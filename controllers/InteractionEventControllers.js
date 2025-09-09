const InteractionEvenement = require('../models/InteractionEvenement');
const Action = require('../models/t_action');
const HistoriqueAction = require('../models/HistoriqueAction');
const jwt = require('jsonwebtoken');

exports.createInteraction = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les informations de la requête
    const { id_eve, contenu } = req.body;

    // Créer l'interaction
    const interaction = await InteractionEvenement.create({
      id_eve,
      contenu,
      utilisateur: utilisateur_id,
    });

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Ajouter une interaction',
      action_description: 'Ajout d\'une interaction sur un événement',
      permission: 'create',
      entite_asso: 'InteractionEvenement',
      date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    res.status(201).json({
      message: 'Interaction créée avec succès.',
      interaction,
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'interaction :', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'interaction.' });
  }
};



exports.getAllInteractions = async (req, res) => {
  try {
    // Vérification de la connexion de l'utilisateur
    const token = req.headers.authorization.split(' ')[1]; // Récupérer le token depuis les headers
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Vérification du token
    const utilisateur_id = decoded.id; // Récupérer l'ID de l'utilisateur

    // Récupérer les interactions
    const interactions = await InteractionEvenement.findAll();

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Consulter les interactions',
      action_description: 'L\'utilisateur a consulté toutes les interactions.',
      permission: 'read',
      entite_asso: 'InteractionEvenement',
      date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    // Retourner les interactions
    res.status(200).json(interactions);
  } catch (error) {
    console.error('Erreur lors de la récupération des interactions :', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des interactions.' });
  }
};




exports.getInteractionById = async (req, res) => {
  try {
    // Vérification de la connexion de l'utilisateur
    const token = req.headers.authorization.split(' ')[1]; // Récupérer le token depuis les headers
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Vérification du token
    const utilisateur_id = decoded.id; // Récupérer l'ID de l'utilisateur

    // Récupérer l'ID de l'interaction depuis les paramètres de la requête
    const { id } = req.params;

    // Chercher l'interaction par ID
    const interaction = await InteractionEvenement.findByPk(id);

    if (!interaction) {
      return res.status(404).json({ error: 'Interaction non trouvée.' });
    }

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Consulter une interaction',
      action_description: `L'utilisateur a consulté l'interaction avec l'ID ${id}.`,
      permission: 'read',
      entite_asso: 'InteractionEvenement',
      date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    // Retourner l'interaction
    res.status(200).json(interaction);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'interaction :', error);
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'interaction.' });
  }
};




exports.updateInteraction = async (req, res) => {
  try {
    // Vérification de la connexion de l'utilisateur
    const token = req.headers.authorization.split(' ')[1]; // Récupérer le token depuis les headers
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Vérification du token
    const utilisateur_id = decoded.id; // Récupérer l'ID de l'utilisateur

    const { id } = req.params; // Récupérer l'ID de l'interaction à mettre à jour
    const { contenu, date_interaction } = req.body; // Récupérer les nouveaux champs

    // Vérifier si l'interaction existe
    const interaction = await InteractionEvenement.findByPk(id);
    if (!interaction) {
      return res.status(404).json({ error: 'Interaction non trouvée.' });
    }

    // Mettre à jour les champs de l'interaction
    interaction.contenu = contenu;
    interaction.date_interaction = date_interaction;
    await interaction.save(); // Sauvegarder les modifications

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Mettre à jour une interaction',
      action_description: `L'utilisateur a mis à jour l'interaction avec l'ID ${id}.`,
      permission: 'update',
      entite_asso: 'InteractionEvenement',
      date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    // Retourner la réponse avec le message de succès et les détails de l'interaction mise à jour
    res.status(200).json({
      message: 'Interaction mise à jour avec succès.',
      interaction,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'interaction :', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'interaction.' });
  }
};




exports.deleteInteraction = async (req, res) => {
  try {
    // Vérification de la connexion de l'utilisateur
    const token = req.headers.authorization.split(' ')[1]; // Récupérer le token depuis les headers
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Vérification du token
    const utilisateur_id = decoded.id; // Récupérer l'ID de l'utilisateur

    const { id } = req.params; // Récupérer l'ID de l'interaction à supprimer

    // Vérifier si l'interaction existe
    const interaction = await InteractionEvenement.findByPk(id);
    if (!interaction) {
      return res.status(404).json({ error: 'Interaction non trouvée.' });
    }

    // Supprimer l'interaction
    await interaction.destroy();

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Supprimer une interaction',
      action_description: `L'utilisateur a supprimé l'interaction avec l'ID ${id}.`,
      permission: 'delete',
      entite_asso: 'InteractionEvenement',
      date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    // Retourner la réponse avec un message de succès
    res.status(200).json({
      message: 'Interaction supprimée avec succès.',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'interaction :', error);
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'interaction.' });
  }
};


