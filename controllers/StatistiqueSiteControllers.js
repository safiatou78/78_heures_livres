const HistoriqueAction = require('../models/HistoriqueAction');
const Action = require('../models/t_action');
const StatistiquesSite = require('../models/StatistiquesSite');


exports.createStatistiquesSite = async (req, res) => {
    try {
      // Vérifie si l'utilisateur est connecté
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: 'Utilisateur non connecté' });
      }
  
      const { nbreVisiteurs, taux_de_conversion, date, pages_vues, id_eve, utilisateur, transaction, actualite, livre } = req.body;
  
      // Création de la statistique du site
      const newStatistiquesSite = await StatistiquesSite.create({
        nbreVisiteurs,
        taux_de_conversion,
        date,
        pages_vues,
        id_eve,
        utilisateur,
        transaction,
        actualite,
        livre
      });
  
      // Vérifie si l'action "Ajouter statistique de site" existe, sinon la crée
      let action = await Action.findOne({ where: { action_name: 'Ajouter statistique de site' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Ajouter statistique de site',
          action_description: 'Ajout d\'une nouvelle statistique de site',
          permission: 'create',
          active: "1",
          entite_asso: 'StatistiquesSite',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistre cette action dans l'historique avec l'ID de l'utilisateur connecté
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourne la statistique de site créée avec un statut 201
      res.status(201).json(newStatistiquesSite);
    } catch (error) {
      console.error('Erreur lors de la création de la statistique du site:', error);
      res.status(500).json({ error: 'Erreur lors de la création de la statistique du site' });
    }
  };
//  mis a jour  

exports.updateStatistiquesSite = async (req, res) => {
    try {
      // Vérifie si l'utilisateur est connecté
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: 'Utilisateur non connecté' });
      }
  
      const { id } = req.params;
      const { nbreVisiteurs, taux_de_conversion, date, pages_vues, id_eve, utilisateur, transaction, actualite, livre } = req.body;
  
      // Vérifie si la statistique de site existe avant de la mettre à jour
      const statistiquesSite = await StatistiquesSite.findByPk(id);
      if (!statistiquesSite) {
        return res.status(404).json({ error: 'Statistique de site non trouvée' });
      }
  
      // Mise à jour de la statistique de site
      statistiquesSite.nbreVisiteurs = nbreVisiteurs;
      statistiquesSite.taux_de_conversion = taux_de_conversion;
      statistiquesSite.date = date;
      statistiquesSite.pages_vues = pages_vues;
      statistiquesSite.id_eve = id_eve;
      statistiquesSite.utilisateur = utilisateur;
      statistiquesSite.transaction = transaction;
      statistiquesSite.actualite = actualite;
      statistiquesSite.livre = livre;
  
      await statistiquesSite.save();
  
      // Vérifie si l'action "Mettre à jour statistique de site" existe, sinon la crée
      let action = await Action.findOne({ where: { action_name: 'Mettre à jour statistique de site' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Mettre à jour statistique de site',
          action_description: 'Mise à jour d\'une statistique de site',
          permission: 'update',
          active: "1",
          entite_asso: 'StatistiquesSite',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistre cette action dans l'historique avec l'ID de l'utilisateur connecté
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourne la statistique de site mise à jour
      res.status(200).json({
        message: 'Statistique du site mise à jour avec succès.',
        statistiquesSite
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la statistique du site:', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour de la statistique du site' });
    }
  };

  
//   suppression

exports.deleteStatistiquesSite = async (req, res) => {
    try {
      // Vérifie si l'utilisateur est connecté
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: 'Utilisateur non connecté' });
      }
  
      const { id } = req.params;
  
      // Vérifie si la statistique de site existe avant de la supprimer
      const statistiquesSite = await StatistiquesSite.findByPk(id);
      if (!statistiquesSite) {
        return res.status(404).json({ error: 'Statistique de site non trouvée' });
      }
  
      // Suppression de la statistique de site
      await statistiquesSite.destroy();
  
      // Vérifie si l'action "Supprimer statistique de site" existe, sinon la crée
      let action = await Action.findOne({ where: { action_name: 'Supprimer statistique de site' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Supprimer statistique de site',
          action_description: 'Suppression d\'une statistique de site',
          permission: 'delete',
          active: "1",
          entite_asso: 'StatistiquesSite',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistre cette action dans l'historique avec l'ID de l'utilisateur connecté
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourne une confirmation de suppression
      res.status(200).json({
        message: 'Statistique du site supprimée avec succès.'
      });
    } catch (error) {
      console.error('Erreur lors de la suppression de la statistique du site:', error);
      res.status(500).json({ error: 'Erreur lors de la suppression de la statistique du site' });
    }
  };

  
//   liste

exports.getAllStatistiquesSite = async (req, res) => {
    try {
      // Vérifie si l'utilisateur est connecté
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: 'Utilisateur non connecté' });
      }
  
      // Récupérer toutes les statistiques du site
      const statistiquesSites = await StatistiquesSite.findAll();
  
      // Vérifie si l'action "Afficher toutes les statistiques de site" existe, sinon la crée
      let action = await Action.findOne({ where: { action_name: 'Afficher toutes les statistiques de site' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Afficher toutes les statistiques de site',
          action_description: 'Affichage de toutes les statistiques de site',
          permission: 'read',
          active: "1",
          entite_asso: 'StatistiquesSite',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistre cette action dans l'historique avec l'ID de l'utilisateur connecté
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourne toutes les statistiques du site
      res.status(200).json(statistiquesSites);
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques du site:', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des statistiques du site' });
    }
  };

  
//   details



exports.getStatistiquesSiteById = async (req, res) => {
    try {
      // Vérifie si l'utilisateur est connecté
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: 'Utilisateur non connecté' });
      }
  
      const { id } = req.params;
  
      // Récupère la statistique de site par ID
      const statistiquesSite = await StatistiquesSite.findByPk(id);
      if (!statistiquesSite) {
        return res.status(404).json({ error: 'Statistique de site non trouvée' });
      }
  
      // Vérifie si l'action "Afficher statistique de site" existe, sinon la crée
      let action = await Action.findOne({ where: { action_name: 'Afficher statistique de site' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Afficher statistique de site',
          action_description: 'Affichage d\'une statistique de site',
          permission: 'read',
          active: "1",
          entite_asso: 'StatistiquesSite',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistre cette action dans l'historique avec l'ID de l'utilisateur connecté
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourne la statistique de site par ID
      res.status(200).json(statistiquesSite);
    } catch (error) {
      console.error('Erreur lors de la récupération de la statistique du site:', error);
      res.status(500).json({ error: 'Erreur lors de la récupération de la statistique du site' });
    }
  };
  