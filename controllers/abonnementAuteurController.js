const jwt = require('jsonwebtoken');
const AbonnementAuteur = require('../models/AbonnementAuteur');
const Auteur = require('../models/Auteur');
const Action = require('../models/t_action');
const HistoriqueAction = require('../models/HistoriqueAction');

exports.createAbonnement = async (req, res) => {
  try {
    // ✅ Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // ✅ Récupérer les informations de la requête
    const { id_auteur, description } = req.body;

    // ✅ Vérifier si l'auteur existe
    const auteur = await Auteur.findByPk(id_auteur);
    if (!auteur) {
      return res.status(404).json({ error: "L'auteur spécifié n'existe pas." });
    }

    // ✅ Créer l'abonnement
    const abonnement = await AbonnementAuteur.create({
      id_auteur,
      description,
      utilisateur: utilisateur_id,
      
      
    });

    // ✅ Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Ajout abonnement auteur',
      action_description: `Ajout d'un abonnement pour l'auteur ${id_auteur}`,
      permission: 'create',
      entite_asso: 'AbonnementAuteur',
      date_creation: new Date(),
    });

    // ✅ Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    res.status(201).json({
      message: "Abonnement créé avec succès.",
      abonnement,
    });

  } catch (error) {
    console.error("Erreur lors de la création de l'abonnement :", error);
    res.status(500).json({ error: "Erreur lors de la création de l'abonnement." });
  }
};

// ✅ Mettre à jour un abonnement
exports.updateAbonnement = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les informations de la requête
    const { id } = req.params;
    const { id_auteur, description, fin_abonnement} = req.body;

    // Vérifier si l'abonnement existe
    const abonnement = await AbonnementAuteur.findByPk(id);
    if (!abonnement) {
      return res.status(404).json({ error: "L'abonnement spécifié n'existe pas." });
    }

    // Mettre à jour l'abonnement
    await abonnement.update({
      id_auteur,
      description,
      fin_abonnement,
      date_modif: new Date(),
    });

    // Enregistrer l'action
    const action = await Action.create({
      action_name: 'Modification abonnement auteur',
      action_description: `Mise à jour de l'abonnement ${id}`,
      permission: 'update',
      entite_asso: 'AbonnementAuteur',
      date_creation: new Date(),
    });

    await HistoriqueAction.create({
      id_action: action.id,
      id_utilisateur: utilisateur_id,
    });

    res.status(200).json({ message: "Abonnement mis à jour avec succès.", abonnement });

  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'abonnement :", error);
    res.status(500).json({ error: "Erreur lors de la mise à jour de l'abonnement." });
  }
};

// ✅ Récupérer un abonnement par ID
exports.getAbonnementById = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer l'abonnement
    const { id } = req.params;
    const abonnement = await AbonnementAuteur.findByPk(id);
    if (!abonnement) {
      return res.status(404).json({ error: "L'abonnement spécifié n'existe pas." });
    }

    res.status(200).json(abonnement);

  } catch (error) {
    console.error("Erreur lors de la récupération de l'abonnement :", error);
    res.status(500).json({ error: "Erreur lors de la récupération de l'abonnement." });
  }
};

// ✅ Récupérer tous les abonnements
exports.getAllAbonnements = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer tous les abonnements
    const abonnements = await AbonnementAuteur.findAll();
    res.status(200).json(abonnements);

  } catch (error) {
    console.error("Erreur lors de la récupération des abonnements :", error);
    res.status(500).json({ error: "Erreur lors de la récupération des abonnements." });
  }
};

// ✅ Supprimer un abonnement
exports.deleteAbonnement = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer l'abonnement
    const { id } = req.params;
    const abonnement = await AbonnementAuteur.findByPk(id);
    if (!abonnement) {
      return res.status(404).json({ error: "L'abonnement spécifié n'existe pas." });
    }

    // Supprimer l'abonnement
    await abonnement.destroy();

    // Enregistrer l'action
    const action = await Action.create({
      action_name: 'Suppression abonnement auteur',
      action_description: `Suppression de l'abonnement ${id}`,
      permission: 'delete',
      entite_asso: 'AbonnementAuteur',
      date_creation: new Date(),
    });

    await HistoriqueAction.create({
      id_action: action.id,
      id_utilisateur: utilisateur_id,
    });

    res.status(200).json({ message: "Abonnement supprimé avec succès." });

  } catch (error) {
    console.error("Erreur lors de la suppression de l'abonnement :", error);
    res.status(500).json({ error: "Erreur lors de la suppression de l'abonnement." });
  }
};
