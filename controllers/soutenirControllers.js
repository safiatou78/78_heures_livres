const { Soutenir, Utilisateur, Auteur, Action, HistoriqueAction } = require('../models');
const jwt = require('jsonwebtoken');

// 1. Création d'un soutien
exports.createSoutien = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les informations du corps de la requête
    const { id_auteur, montant } = req.body;

    // Vérifier si l'auteur existe
    const auteur = await Auteur.findByPk(id_auteur);
    if (!auteur) {
      return res.status(404).json({ error: "L'auteur spécifié n'existe pas." });
    }

    // Créer le soutien
    const soutien = await Soutenir.create({
      id_auteur,
      id_utilisateur: utilisateur_id, // L'utilisateur connecté effectue le soutien
      montant,
    });

    // 🔥 Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Ajouter d\'un soutien',
        action_description: 'Ajout d\'un nouvel soutien',
        permission: 'create',
        entite_asso: 'Soutenir',
        date_creation: new Date(),
    });

    // 🔥 Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      utilisateur_id: utilisateur_id,
      action_id: action.id, // ID de l'action créée
    });

    res.status(201).json({
      message: 'Soutien créé avec succès.',
      soutien,
    });
  } catch (error) {
    console.error('Erreur lors de la création du soutien :', error);
    res.status(500).json({ error: 'Erreur lors de la création du soutien' });
  }
};

// 2. Modifier un soutien
exports.updateSoutien = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    const { id } = req.params; // Récupérer l'id du soutien à modifier
    const { montant, date_prise_en_compte } = req.body;

    // Vérifier si le soutien existe
    const soutien = await Soutenir.findByPk(id);
    if (!soutien) {
      return res.status(404).json({ error: "Le soutien spécifié n'existe pas." });
    }

    // Mettre à jour le soutien
    await soutien.update({
      montant,
      date_prise_en_compte, // Mettre à jour la date de prise en compte
      date_modif: new Date(), // Mettre à jour la date de modification
    });

    // 🔥 Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Modification d\'un soutien',
        action_description: 'Modification d\'un soutien',
        permission: 'update',
        entite_asso: 'Soutenir',
        date_creation: new Date(),
     
    });

    // 🔥 Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      utilisateur_id: utilisateur_id,
      action_id: action.id, // ID de l'action créée
    });

    res.status(200).json({
      message: 'Soutien mis à jour avec succès.',
      soutien,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du soutien :', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du soutien' });
  }
};

// 3. Récupérer les détails d'un soutien
exports.getSoutienDetails = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    const { id } = req.params; // Récupérer l'id du soutien à afficher

    // Vérifier si le soutien existe
    const soutien = await Soutenir.findByPk(id);
    if (!soutien) {
      return res.status(404).json({ error: "Le soutien spécifié n'existe pas." });
    }

    // 🔥 Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Details auteur',
        action_description: 'Details d\'un soutien',
        permission: 'read',
        entite_asso: 'Soutenir',
        date_creation: new Date(),
       
    });

    // 🔥 Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      utilisateur_id: utilisateur_id,
      action_id: action.id, // ID de l'action créée
    });

    res.status(200).json({
      soutien,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des détails du soutien :', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des détails du soutien' });
  }
};

// 4. Récupérer la liste des soutiens d'un utilisateur
exports.getSoutiensUtilisateur = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    const { utilisateur_id_param } = req.params; // Récupérer l'id de l'utilisateur

    if (utilisateur_id !== parseInt(utilisateur_id_param)) {
      return res.status(403).json({ error: 'Vous ne pouvez accéder qu\'à vos propres soutiens.' });
    }

    // Récupérer la liste des soutiens pour l'utilisateur donné
    const soutiens = await Soutenir.findAll({
      where: { id_utilisateur: utilisateur_id },
      include: [
        { model: Auteur, attributes: ['id', 'nom'] }, // Inclure les informations de l'auteur
      ],
    });

    if (soutiens.length === 0) {
      return res.status(404).json({ error: 'Aucun soutien trouvé pour cet utilisateur.' });
    }

    // 🔥 Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Liste des soutiens',
        action_description: 'Liste des soutiens',
        permission: 'read',
        entite_asso: 'Soutenir',
        date_creation: new Date(),
    });

    // 🔥 Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      utilisateur_id: utilisateur_id,
      action_id: action.id, // ID de l'action créée
    });

    res.status(200).json({
      soutiens,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des soutiens de l\'utilisateur :', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des soutiens de l\'utilisateur' });
  }
};
