const { Reunion, ParticipeReunion, Utilisateur, Action, HistoriqueAction } = require("../models");
const jwt = require("jsonwebtoken");

const creerReunionAvecParticipants = async (req, res) => {
  try {
    // ✅ 1. Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Authentification requise." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const organisateur = decoded.id;

    // ✅ 2. Récupérer les données envoyées
    const { titre, description, date, id_event, participants } = req.body;

    // ✅ 3. Vérifier si tous les participants existent
    const utilisateursExistants = await Utilisateur.findAll({
      where: { id: participants },
      attributes: ["id"],
    });

    if (utilisateursExistants.length !== participants.length) {
      return res.status(400).json({ message: "Certains participants n'existent pas." });
    }

    // ✅ 4. Créer la réunion
    const reunion = await Reunion.create({
      titre,
      description,
      date,
      organisateur, // L'utilisateur connecté est l'organisateur
      id_event,
    });

    // ✅ 5. Ajouter les participants à la réunion
    const participationPromises = participants.map((id_utilisateur) =>
      ParticipeReunion.create({
        id_reunion: reunion.id,
        id_utilisateur,
      })
    );
    await Promise.all(participationPromises);

    // ✅ 6. Enregistrer l'action dans `Action` avec les champs supplémentaires
    const action = await Action.create({
        action_name: 'Ajouter d\'une reunion',
        action_description: 'Ajout d\'une nouvelle reunion',
        permission: 'create',
        entite_asso: 'Reunion',
        date_creation: new Date(),
    });

    // ✅ 7. Enregistrer l'action dans `HistoriqueAction`
    await HistoriqueAction.create({
      utilisateur_id: organisateur,
      action_id: action.id,
    });

    // ✅ 8. Répondre avec succès
    return res.status(201).json({
      message: "Réunion créée avec succès et participants ajoutés.",
      reunion,
    });

  } catch (error) {
    console.error("Erreur lors de la création de la réunion :", error);
    return res.status(500).json({ message: "Erreur interne du serveur." });
  }
};

module.exports = { creerReunionAvecParticipants };


// modifications

const { Reunion, ParticipeReunion, Utilisateur, Action, HistoriqueAction } = require("../models");
const jwt = require("jsonwebtoken");

const modifierReunionAvecParticipants = async (req, res) => {
  try {
    // ✅ 1. Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Authentification requise." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const organisateur = decoded.id;

    // ✅ 2. Récupérer les données envoyées
    const { id_reunion, titre, description, date, id_event, participants } = req.body;

    // ✅ 3. Vérifier si la réunion existe
    const reunion = await Reunion.findByPk(id_reunion);
    if (!reunion) {
      return res.status(404).json({ message: "Réunion non trouvée." });
    }

    // ✅ 4. Vérifier si l'utilisateur connecté est l'organisateur de la réunion
    if (reunion.organisateur !== organisateur) {
      return res.status(403).json({ message: "Vous n'êtes pas autorisé à modifier cette réunion." });
    }

    // ✅ 5. Vérifier si tous les participants existent
    const utilisateursExistants = await Utilisateur.findAll({
      where: { id: participants },
      attributes: ["id"],
    });

    if (utilisateursExistants.length !== participants.length) {
      return res.status(400).json({ message: "Certains participants n'existent pas." });
    }

    // ✅ 6. Mettre à jour la réunion
    await reunion.update({
      titre,
      description,
      date,
      id_event,
    });

    // ✅ 7. Mettre à jour les participants (ajouter les nouveaux participants et retirer ceux qui ne le sont plus)
    await ParticipeReunion.destroy({
      where: { id_reunion: reunion.id },
    });

    const participationPromises = participants.map((id_utilisateur) =>
      ParticipeReunion.create({
        id_reunion: reunion.id,
        id_utilisateur,
      })
    );
    await Promise.all(participationPromises);

    // ✅ 8. Enregistrer l'action dans `Action` avec `permission` = "update"
    const action = await Action.create({
        action_name: 'Modification reunion', 
        action_description: 'Modification d\'une reunion',
        permission: 'update',
        entite_asso: 'Reunion',
        date_creation: new Date(),
      
    });

    // ✅ 9. Enregistrer l'action dans `HistoriqueAction`
    await HistoriqueAction.create({
      utilisateur_id: organisateur,
      action_id: action.id,
    });

    // ✅ 10. Répondre avec succès
    return res.status(200).json({
      message: "Réunion modifiée avec succès et participants mis à jour.",
      reunion,
    });

  } catch (error) {
    console.error("Erreur lors de la modification de la réunion :", error);
    return res.status(500).json({ message: "Erreur interne du serveur." });
  }
};

module.exports = { modifierReunionAvecParticipants };

// afficher un detail
const { Reunion, Utilisateur, ParticipeReunion, Event, Action, HistoriqueAction } = require("../models");
const jwt = require("jsonwebtoken");

exports.getReunionDetails = async (req, res) => {
  try {
    // Vérification si l'utilisateur est connecté
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer l'ID de la réunion depuis la requête
    const { id_reunion } = req.params;

    // Récupérer la réunion
    const reunion = await Reunion.findByPk(id_reunion, {
      include: [
        {
          model: Utilisateur,
          as: "organisateur", // Inclure l'organisateur de la réunion
          attributes: ["id", "nom", "prenom", "email"],
        },
        {
          model: Utilisateur,
          as: "participants", // Inclure les participants via la relation many-to-many
          through: { attributes: [] }, // Ne pas inclure les champs de la table de jointure
          attributes: ["id", "nom", "prenom", "email"], // Les informations des participants
        },
        {
          model: Event,
          attributes: ["id", "nom", "description"], // Inclure les informations de l'événement lié
        },
      ],
    });

    // Vérifier si la réunion existe
    if (!reunion) {
      return res.status(404).json({ message: "Réunion non trouvée." });
    }

    // 🔥 Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Detais reunion',
        action_description: 'Details d\'un reunion',
        permission: 'create',
        active: "1",
        entite_asso: 'Reunion',
        date_creation: new Date(),
       
    });

    // 🔥 Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      utilisateur_id: utilisateur_id,
      action_id: action.id, // ID de l'action créée
    });

    // Renvoyer les détails de la réunion
    return res.status(200).json({
      reunion: {
        id: reunion.id,
        titre: reunion.titre,
        description: reunion.description,
        date: reunion.date,
        organisateur: reunion.organisateur,
        participants: reunion.participants,
        evenement: reunion.Event, // Informations de l'événement
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des détails de la réunion :", error);
    res.status(500).json({ message: "Erreur serveur, veuillez réessayer plus tard." });
  }
};

//  afficher la liste des reunions

const { Reunion, Utilisateur, Event, ParticipeReunion, Action, HistoriqueAction } = require("../models");
const jwt = require("jsonwebtoken");

exports.getReunionList = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer la liste des réunions avec leurs détails
    const reunions = await Reunion.findAll({
      include: [
        {
          model: Utilisateur,
          as: "organisateur", // Inclure l'organisateur de la réunion
          attributes: ["id", "nom", "prenom", "email"],
        },
        {
          model: Utilisateur,
          as: "participants", // Inclure les participants via la relation many-to-many
          through: { attributes: [] }, // Ne pas inclure les champs de la table de jointure
          attributes: ["id", "nom", "prenom", "email"], // Les informations des participants
        },
        {
          model: Event,
          attributes: ["id", "nom", "description"], // Inclure les informations de l'événement lié
        },
      ],
    });

    // 🔥 Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Lister reunion',
        action_description: 'Lister les reunions',
        permission: 'read',
        active: "1",
        entite_asso: 'Reunion',
        date_creation: new Date(),
      
    });

    // 🔥 Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      utilisateur_id: utilisateur_id,
      action_id: action.id, // ID de l'action créée
    });

    // Renvoyer la liste des réunions
    return res.status(200).json({
      reunions: reunions.map((reunion) => ({
        id: reunion.id,
        titre: reunion.titre,
        description: reunion.description,
        date: reunion.date,
        organisateur: reunion.organisateur,
        participants: reunion.participants,
        evenement: reunion.Event, // Informations de l'événement
      })),
    });
  } catch (error) {
    console.error("Erreur lors de la récupération de la liste des réunions :", error);
    res.status(500).json({ message: "Erreur serveur, veuillez réessayer plus tard." });
  }
};
