const { CritereLecture, t_action, historique_action } = require('../models');
const jwt = require('jsonwebtoken'); // Pour la gestion du token

exports.createCritereLecture = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1]; // Récupérer le token de l'en-tête
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Vérification du token
    const utilisateur_id = decoded.id; // Récupérer l'ID de l'utilisateur connecté

    // Récupérer les informations du corps de la requête
    const { id_livre, duree_estimee, age_recommande, difficulte } = req.body;
    
    // Créer un nouvel enregistrement
    const critere = await CritereLecture.create({
      id_livre,
      utilisateur_id,
      duree_estimee,
      age_recommande,
      difficulte
    });

    // Enregistrer l'action dans t_action et historique_action
    await t_action.create({
      utilisateur_id,
      action: 'Création d\'un critère de lecture',
      target_model: 'CritereLecture',
      target_id: critere.id
    });

    await historique_action.create({
      utilisateur_id,
      action: 'Création d\'un critère de lecture',
      target_model: 'CritereLecture',
      target_id: critere.id,
      date_action: new Date()
    });

    // Retourner la réponse
    res.status(201).json({
      message: 'Critère de lecture créé avec succès',
      critere
    });
  } catch (error) {
    console.error('Erreur lors de la création du critère de lecture :', error);
    res.status(500).json({ error: 'Erreur lors de la création du critère de lecture' });
  }
};

// affichage du detail d'un critere

exports.getCritereLecture = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params;
  
      // Trouver le critère de lecture
      const critere = await CritereLecture.findOne({
        where: { id }
      });
  
      if (!critere) {
        return res.status(404).json({ error: 'Critère de lecture non trouvé' });
      }
  
      // Enregistrer l'action dans t_action et historique_action
      await t_action.create({
        utilisateur_id,
        action: 'Consultation d\'un critère de lecture',
        target_model: 'CritereLecture',
        target_id: critere.id
      });
  
      await historique_action.create({
        utilisateur_id,
        action: 'Consultation d\'un critère de lecture',
        target_model: 'CritereLecture',
        target_id: critere.id,
        date_action: new Date()
      });
  
      // Retourner le critère trouvé
      res.status(200).json({
        critere
      });
    } catch (error) {
      console.error('Erreur lors de la récupération du critère de lecture :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération du critère de lecture' });
    }
  };
// afficher tous les criters  

exports.getAllCritereLecture = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Trouver tous les critères de lecture
      const criteres = await CritereLecture.findAll();
  
      // Enregistrer l'action dans t_action et historique_action
      await t_action.create({
        utilisateur_id,
        action: 'Consultation de tous les critères de lecture',
        target_model: 'CritereLecture',
        target_id: null // Pas d'ID spécifique ici
      });
  
      await historique_action.create({
        utilisateur_id,
        action: 'Consultation de tous les critères de lecture',
        target_model: 'CritereLecture',
        target_id: null,
        date_action: new Date()
      });
  
      // Retourner la liste des critères
      res.status(200).json({
        criteres
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des critères de lecture :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des critères de lecture' });
    }
  };
// mis a jour  

exports.updateCritereLecture = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params;
      const { duree_estimee, age_recommande, difficulte } = req.body;
  
      // Trouver le critère de lecture
      const critere = await CritereLecture.findOne({ where: { id } });
  
      if (!critere) {
        return res.status(404).json({ error: 'Critère de lecture non trouvé' });
      }
  
      // Mettre à jour les informations
      critere.duree_estimee = duree_estimee || critere.duree_estimee;
      critere.age_recommande = age_recommande || critere.age_recommande;
      critere.difficulte = difficulte || critere.difficulte;
  
      // Sauvegarder les modifications
      await critere.save();
  
      // Enregistrer l'action dans t_action et historique_action
      await t_action.create({
        utilisateur_id,
        action: 'Mise à jour d\'un critère de lecture',
        target_model: 'CritereLecture',
        target_id: critere.id
      });
  
      await historique_action.create({
        utilisateur_id,
        action: 'Mise à jour d\'un critère de lecture',
        target_model: 'CritereLecture',
        target_id: critere.id,
        date_action: new Date()
      });
  
      // Retourner la réponse
      res.status(200).json({
        message: 'Critère de lecture mis à jour avec succès',
        critere
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour du critère de lecture :', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour du critère de lecture' });
    }
  };
// suppresion d'un critere  

exports.deleteCritereLecture = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params;
  
      // Trouver le critère de lecture
      const critere = await CritereLecture.findOne({ where: { id } });
  
      if (!critere) {
        return res.status(404).json({ error: 'Critère de lecture non trouvé' });
      }
  
      // Supprimer le critère
      await critere.destroy();
  
      // Enregistrer l'action dans t_action et historique_action
      await t_action.create({
        utilisateur_id,
        action: 'Suppression d\'un critère de lecture',
        target_model: 'CritereLecture',
        target_id: critere.id
      });
  
      await historique_action.create({
        utilisateur_id,
        action: 'Suppression d\'un critère de lecture',
        target_model: 'CritereLecture',
        target_id: critere.id,
        date_action: new Date()
      });
  
      // Retourner la réponse
      res.status(200).json({
        message: 'Critère de lecture supprimé avec succès'
      });
    } catch (error) {
      console.error('Erreur lors de la suppression du critère de lecture :', error);
      res.status(500).json({ error: 'Erreur lors de la suppression du critère de lecture' });
    }
  };
  