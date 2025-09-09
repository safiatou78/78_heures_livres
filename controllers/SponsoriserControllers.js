const { Sponsoriser, Action, HistoriqueAction, Evenement, Partenaire } = require('../models');
const jwt = require('jsonwebtoken');

exports.createSponsoriser = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer les informations de la requête
      const { montant, description,id_eve, id_partenaire } = req.body;
  
      // Vérifier si l'événement existe
      const event = await Evenement.findByPk(id_eve);
      if (!event) {
        return res.status(404).json({ error: 'Événement non trouvé.' });
      }
  
      // Vérifier si le partenaire existe
      const partenaire = await Partenaire.findByPk(id_partenaire);
      if (!partenaire) {
        return res.status(404).json({ error: 'Partenaire non trouvé.' });
      }
  
      // Créer la sponsorisation
      const sponsorisation = await Sponsoriser.create({
        montant,
        description,
        id_eve,
        id_partenaire,
        id_utilisateur: utilisateur_id
      });
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Créer une sponsorisation',
        action_description: `Création d'une sponsorisation de ${montant} pour l'événement ${id_event}`,
        permission: 'create',
        entite_asso: 'Sponsoriser',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(201).json({
        message: 'Sponsorisation créée avec succès.',
        sponsorisation,
      });
    } catch (error) {
      console.error('Erreur lors de la création de la sponsorisation :', error);
      res.status(500).json({ error: 'Erreur lors de la création de la sponsorisation.' });
    }
  };

//   afficher la liste
exports.getAllSponsoriser = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer toutes les sponsorisations
      const sponsorisations = await Sponsoriser.findAll();
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Récupérer toutes les sponsorisations',
        action_description: 'Récupération de toutes les sponsorisations',
        permission: 'read',
        entite_asso: 'Sponsoriser',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json(sponsorisations);
    } catch (error) {
      console.error('Erreur lors de la récupération des sponsorisations :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des sponsorisations.' });
    }
  };
 // afficher une sponsorisation
 
 exports.getSponsoriserById = async (req, res) => {
    try {
      const { id } = req.params;
  
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer la sponsorisation par ID
      const sponsorisation = await Sponsoriser.findByPk(id);
  
      if (!sponsorisation) {
        return res.status(404).json({ error: 'Sponsorisation non trouvée.' });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Récupérer une sponsorisation',
        action_description: `Récupération de la sponsorisation avec l'ID ${id}`,
        permission: 'read',
        entite_asso: 'Sponsoriser',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json(sponsorisation);
    } catch (error) {
      console.error('Erreur lors de la récupération de la sponsorisation :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération de la sponsorisation.' });
    }
  };

  // modifier une sponsorisation

  exports.updateSponsoriser = async (req, res) => {
    try {
      const { id } = req.params;
      const { montant,description, id_eve, id_partenaire } = req.body;
  
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Vérifier si l'événement et le partenaire existent
      const event = await Evenement.findByPk(id_eve);
      if (!event) {
        return res.status(404).json({ error: 'Événement non trouvé.' });
      }
  
      const partenaire = await Partenaire.findByPk(id_partenaire);
      if (!partenaire) {
        return res.status(404).json({ error: 'Partenaire non trouvé.' });
      }
  
      // Mettre à jour la sponsorisation
      const sponsorisation = await Sponsoriser.update(
        {
          montant,
          description,
          id_eve,
          id_partenaire,
        },
        {
          where: { id },
          returning: true,
        }
      );
  
      if (!sponsorisation[0]) {
        return res.status(404).json({ error: 'Sponsorisation non trouvée.' });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Mettre à jour une sponsorisation',
        action_description: `Mise à jour de la sponsorisation avec l'ID ${id}`,
        permission: 'update',
        entite_asso: 'Sponsoriser',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json({
        message: 'Sponsorisation mise à jour avec succès.',
        sponsorisation: sponsorisation[1][0],
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la sponsorisation :', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour de la sponsorisation.' });
    }
  };
  
  // supprimer une sponsorisation

  exports.deleteSponsoriser = async (req, res) => {
    try {
      const { id } = req.params;
  
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Supprimer la sponsorisation
      const sponsorisation = await Sponsoriser.destroy({ where: { id } });
  
      if (!sponsorisation) {
        return res.status(404).json({ error: 'Sponsorisation non trouvée.' });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Supprimer une sponsorisation',
        action_description: `Suppression de la sponsorisation avec l'ID ${id}`,
        permission: 'delete',
        entite_asso: 'Sponsoriser',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id,
      });
  
      res.status(200).json({
        message: 'Sponsorisation supprimée avec succès.',
      });
    } catch (error) {
      console.error('Erreur lors de la suppression de la sponsorisation :', error);
      res.status(500).json({ error: 'Erreur lors de la suppression de la sponsorisation.' });
    }
  };
  