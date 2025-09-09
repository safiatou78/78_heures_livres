const { Newsletter, Actualite, Action, HistoriqueAction, Utilisateur } = require('../models');
const jwt = require('jsonwebtoken');

exports.createNewsletter = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les informations de la requête
    const { email_utilisateur, date_abonnement, fin_abonnement, statut, id_actu } = req.body;

    // Vérifier si l'actualité existe (si l'id_actu est fourni)
    let actualite = null;
    if (id_actu) {
      actualite = await Actualite.findByPk(id_actu);
      if (!actualite) {
        return res.status(404).json({ error: "L'actualité spécifiée n'existe pas." });
      }
    }

    // Créer la newsletter
    const newsletter = await Newsletter.create({
      email_utilisateur,
      date_abonnement,
      fin_abonnement,
      statut,
      id_actu: id_actu || null,
      id_user: utilisateur_id,
    });

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Créer une newsletter',
      action_description: 'Ajout d\'une nouvelle newsletter',
      permission: 'create',
      entite_asso: 'Newsletter',
      date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    res.status(201).json({
      message: 'Newsletter créée avec succès.',
      newsletter,
    });
  } catch (error) {
    console.error('Erreur lors de la création de la newsletter :', error);
    res.status(500).json({ error: 'Erreur lors de la création de la newsletter.' });
  }
};

// modifications

exports.updateNewsletter = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer l'ID de la newsletter
      const { id } = req.params;
      const { email_utilisateur, date_abonnement, fin_abonnement, statut, id_actu } = req.body;
  
      // Trouver la newsletter à modifier
      const newsletter = await Newsletter.findByPk(id);
      if (!newsletter) {
        return res.status(404).json({ error: "La newsletter spécifiée n'existe pas." });
      }
  
      // Mettre à jour la newsletter
      await newsletter.update({
        email_utilisateur,
        date_abonnement,
        fin_abonnement,
        statut,
        id_actu,
      });
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Mettre à jour une newsletter',
        action_description: `Mise à jour de la newsletter ${id}`,
        permission: 'update',
        entite_asso: 'Newsletter',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Newsletter mise à jour avec succès.',
        newsletter,
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la newsletter :', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour de la newsletter.' });
    }
  };
//  details  

exports.getNewsletterDetails = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer l'ID de la newsletter
      const { id } = req.params;
  
      // Trouver la newsletter
      const newsletter = await Newsletter.findByPk(id);
      if (!newsletter) {
        return res.status(404).json({ error: "La newsletter spécifiée n'existe pas." });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Voir les détails de la newsletter',
        action_description: `Consultation des détails de la newsletter ${id}`,
        permission: 'read',
        entite_asso: 'Newsletter',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Détails de la newsletter récupérés avec succès.',
        newsletter,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des détails de la newsletter :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des détails de la newsletter.' });
    }
  };
  
  
//   liste

exports.getAllNewsletters = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer toutes les newsletters
      const newsletters = await Newsletter.findAll();
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Lister les newsletters',
        action_description: 'Consultation de la liste des newsletters',
        permission: 'read',
        entite_asso: 'Newsletter',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Liste des newsletters récupérées avec succès.',
        newsletters,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération de la liste des newsletters :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération de la liste des newsletters.' });
    }
  };
//   afficher la liste des newsletters de l'utilisateur connecté

exports.getMyNewsletters = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer les newsletters associées à l'utilisateur connecté
      const newsletters = await Newsletter.findAll({
        where: {
          id_user: utilisateur_id,  // Filtrer par l'ID de l'utilisateur connecté
        },
      });
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Lister les newsletters',
        action_description: 'Consultation de la liste des newsletters de l\'utilisateur connecté',
        permission: 'read',
        entite_asso: 'Newsletter',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Liste des newsletters récupérées avec succès.',
        newsletters,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération de la liste des newsletters :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération de la liste des newsletters.' });
    }
  };
  