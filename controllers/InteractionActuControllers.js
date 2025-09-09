const { InteractionActualite, Actualite, Utilisateur, Action, HistoriqueAction } = require('../models');
const jwt = require('jsonwebtoken');

exports.createInteraction = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les informations de la requête
    const { contenu, actu_id } = req.body;

    // Vérifier si l'actualité existe
    const actualite = await Actualite.findByPk(actu_id);
    if (!actualite) {
      return res.status(404).json({ error: "L'actualité spécifiée n'existe pas." });
    }

    // Créer l'interaction
    const interaction = await InteractionActualite.create({
      contenu,
      utilisateur: utilisateur_id,
      actu_id,
    });

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Interaction avec une actualité',
        action_description: 'Un utilisateur a interagi avec une actualité.',
        permission: 'create',
        entite_asso: 'InteractionActualite',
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


// modification

exports.updateInteraction = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params; // L'ID de l'interaction à mettre à jour
      const { contenu } = req.body; // Le contenu mis à jour
  
      // Vérifier si l'interaction existe
      const interaction = await InteractionActualite.findByPk(id);
      if (!interaction) {
        return res.status(404).json({ error: "L'interaction spécifiée n'existe pas." });
      }
  
      // Vérifier si l'utilisateur est bien celui qui a créé l'interaction
      if (interaction.utilisateur !== utilisateur_id) {
        return res.status(403).json({ error: "Vous n'êtes pas autorisé à modifier cette interaction." });
      }
  
      // Mettre à jour l'interaction
      interaction.contenu = contenu;
      interaction.date_modif = new Date();
      await interaction.save();
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
          action_name: 'Mise à jour d\'interaction',
          action_description: 'Un utilisateur a mis à jour une interaction.',
          permission: 'update',
          entite_asso: 'InteractionActualite',
          date_modif: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json({
        message: 'Interaction mise à jour avec succès.',
        interaction,
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'interaction :', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'interaction.' });
    }
  };
 
//   suppression
exports.deleteInteraction = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params; // L'ID de l'interaction à supprimer
  
      // Vérifier si l'interaction existe
      const interaction = await InteractionActualite.findByPk(id);
      if (!interaction) {
        return res.status(404).json({ error: "L'interaction spécifiée n'existe pas." });
      }
  
      // Vérifier si l'utilisateur est bien celui qui a créé l'interaction
      if (interaction.utilisateur !== utilisateur_id) {
        return res.status(403).json({ error: "Vous n'êtes pas autorisé à supprimer cette interaction." });
      }
  
      // Supprimer l'interaction
      await interaction.destroy();
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
          action_name: 'Suppression d\'interaction',
          action_description: 'Un utilisateur a supprimé une interaction.',
          permission: 'delete',
          entite_asso: 'InteractionActualite',
          date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json({ message: 'Interaction supprimée avec succès.' });
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'interaction :', error);
      res.status(500).json({ error: 'Erreur lors de la suppression de l\'interaction.' });
    }
  };
 
  
//   detail d'une interaction sur une actualite

exports.getInteractionDetails = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params; // L'ID de l'interaction à afficher
  
      // Vérifier si l'interaction existe
      const interaction = await InteractionActualite.findByPk(id, {
        include: [
          { model: Actualite, attributes: ['id', 'titre', 'contenu'] }, // Inclure les détails de l'actualité associée
          { model: Utilisateur, attributes: ['id', 'email', 'nom'] }, // Inclure les informations de l'utilisateur
        ],
      });
  
      if (!interaction) {
        return res.status(404).json({ error: "L'interaction spécifiée n'existe pas." });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
          action_name: 'Voir les détails de l\'interaction',
          action_description: 'Un utilisateur a consulté les détails d\'une interaction.',
          permission: 'read',
          entite_asso: 'InteractionActualite',
          date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json({
        message: 'Détails de l\'interaction récupérés avec succès.',
        interaction,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des détails de l\'interaction :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des détails de l\'interaction.' });
    }
  };
 
//   liste des interactions sur une actualite

exports.getInteractionsByActuId = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { actu_id } = req.params; // ID de l'actualité pour laquelle récupérer les interactions
  
      // Vérifier si l'actualité existe
      const actualite = await Actualite.findByPk(actu_id);
      if (!actualite) {
        return res.status(404).json({ error: "L'actualité spécifiée n'existe pas." });
      }
  
      // Récupérer toutes les interactions liées à cette actualité
      const interactions = await InteractionActualite.findAll({
        where: { actu_id },
        include: [
          { model: Utilisateur, attributes: ['id', 'email', 'nom'] }, // inclure les informations de l'utilisateur
        ],
      });
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
          action_name: 'Voir les interactions de l\'actualité',
          action_description: 'Un utilisateur a consulté les interactions liées à une actualité.',
          permission: 'read',
          entite_asso: 'InteractionActualite',
          date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json({
        message: 'Liste des interactions récupérées avec succès.',
        interactions,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des interactions :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des interactions.' });
    }
  };
  
