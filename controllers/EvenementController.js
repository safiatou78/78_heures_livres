const  Evenement  = require('../models/Evenement'); // Assurez-vous que le modèle Evenement est importé correctement
const Action  = require('../models/t_action');
const HistoriqueAction = require('../models/HistoriqueAction') // Import des modèles Action et HistoriqueAction
const EvenementParticipant = require('../models/EvenementParticipant')  // Assure-toi que le chemin est correct

// Créer un nouvel événement
exports.createEvenement = async (req, res) => {
  try {
    const { titre, description, date, lieu, organisateur, participants, auteurs } = req.body; // auteurs est un tableau d'IDs d'auteurs
    
    // Création de l'événement
    const evenement = await Evenement.create({
      titre,
      description,
      date,
      lieu,
      organisateur,
    });

    // Créer une action "Ajouter événement" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Ajouter événement' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Ajouter événement',
        action_description: 'Ajout d\'un nouvel événement',
        permission: 'create',
        active: '1',
        entite_asso: 'Evenement',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    // Vérifier si l'utilisateur est connecté et a un ID valide
    if (req.user && req.user.id) {
      // Si l'utilisateur est connecté et a un ID valide, on ajoute l'historique
      await HistoriqueAction.create({
        utilisateur_id: req.user.id, // Utiliser l'ID de l'utilisateur connecté
        action_id: action.id_action,
      });
    } else {
      // Si aucun utilisateur n'est connecté, on ne sauvegarde pas l'historique
      console.log('Aucun utilisateur connecté, historique non sauvegardé.');
    }

    // Ajouter les participants à l'événement dans la table EvenementParticipant
    if (participants && participants.length > 0) {
      const participantsData = participants.map((participantId) => ({
        evenement_id: evenement.id_eve,
        utilisateur_id: participantId,
      }));
      
      await EvenementParticipant.bulkCreate(participantsData); // Utilisation de bulkCreate pour ajouter plusieurs participants
    }

    // Ajouter les auteurs à l'événement (relation many-to-many)
    if (auteurs && auteurs.length > 0) {
      const auteursData = auteurs.map((auteurId) => ({
        evenement_id: evenement.id_eve,
        auteur_id: auteurId,
      }));

      // Vous pouvez utiliser une table de jonction, par exemple `EvenementAuteur`
      await EvenementAuteur.bulkCreate(auteursData); // Ajout des auteurs à l'événement
    }

    // Retourner la réponse
    res.status(201).json({
      message: 'Événement créé avec succès, participants et auteurs ajoutés',
      evenement,
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'événement:', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'événement' });
  }
};

  

// Mettre à jour un événement
exports.updateEvenement = async (req, res) => {
  try {
    const { id_eve } = req.params; // Récupérer l'ID de l'événement depuis les paramètres de la requête
    const { titre, description, date, lieu, organisateur, participants, auteurs } = req.body; // auteurs est un tableau d'IDs d'auteurs
    
    // Trouver l'événement à mettre à jour
    const evenement = await Evenement.findOne({ where: { id_eve } });
    if (!evenement) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    // Mise à jour des informations de l'événement
    evenement.titre = titre || evenement.titre;
    evenement.description = description || evenement.description;
    evenement.date = date || evenement.date;
    evenement.lieu = lieu || evenement.lieu;
    evenement.organisateur = organisateur || evenement.organisateur;
    
    // Sauvegarder les modifications de l'événement
    await evenement.save();

    // Créer une action "Mettre à jour événement" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Mettre à jour événement' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Mettre à jour événement',
        action_description: 'Mise à jour d\'un événement existant',
        permission: 'update',
        active: '1',
        entite_asso: 'Evenement',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    if (req.user && req.user.id) {
      // Si l'utilisateur est connecté et a un ID valide, on ajoute l'historique
      await HistoriqueAction.create({
        utilisateur_id: req.user.id, // Utiliser l'ID de l'utilisateur connecté
        action_id: action.id_action,
      });
    } else {
      // Si aucun utilisateur n'est connecté, on ne sauvegarde pas l'historique
      console.log('Aucun utilisateur connecté, historique non sauvegardé.');
    }

    // Mettre à jour les participants
    if (participants && participants.length > 0) {
      // Supprimer les participants actuels de cet événement
      await EvenementParticipant.destroy({ where: { evenement_id: evenement.id_eve } });
  
      // Ajouter les nouveaux participants
      const participantsData = participants.map((participantId) => ({
        evenement_id: evenement.id_eve,
        utilisateur_id: participantId,
      }));
  
      await EvenementParticipant.bulkCreate(participantsData); // Ajouter les nouveaux participants
    }

    // Mettre à jour les auteurs (relation many-to-many)
    if (auteurs && auteurs.length > 0) {
      // Supprimer les auteurs actuels de cet événement
      await EvenementAuteur.destroy({ where: { evenement_id: evenement.id_eve } });

      // Ajouter les nouveaux auteurs
      const auteursData = auteurs.map((auteurId) => ({
        evenement_id: evenement.id_eve,
        auteur_id: auteurId,
      }));

      // Ajouter les auteurs à la table de jonction
      await EvenementAuteur.bulkCreate(auteursData); // Ajouter les nouveaux auteurs
    }

    // Retourner la réponse
    res.status(200).json({
      message: 'Événement mis à jour avec succès, participants et auteurs ajustés',
      evenement,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'événement:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'événement' });
  }
};

  

// Supprimer un événement
exports.deleteEvenement = async (req, res) => {
  try {
    const { id } = req.params;

    // Recherche de l'événement à supprimer
    const evenement = await Evenement.findOne({
      where: { id_eve: id },
    });

    if (!evenement) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }

    // Suppression de l'événement
    await evenement.destroy();

    // Créer une action "Supprimer événement" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Supprimer événement' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Supprimer événement',
        action_description: 'Suppression d\'un événement',
        permission: 'delete',
        active: 'activé',
        entite_asso: 'Evenement',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      utilisateur_id: req.user.id,  // Assurez-vous que req.user contient l'utilisateur courant
      action_id: action.id_action,
    });

    return res.status(200).json({ message: 'Événement supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'événement:', error);
    return res.status(500).json({ error: 'Erreur lors de la suppression de l\'événement' });
  }
};

// affiher le details d'un evenemnent
exports.getEvenementDetails = async (req, res) => {
  try {
      const { id_eve } = req.params;

      // Vérifier si l'événement existe
      const evenement = await Evenement.findOne({ where: { id_eve } });
      if (!evenement) {
          return res.status(404).json({ error: "Événement non trouvé" });
      }

      // Ajouter l'action "Afficher détails événement" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: "Afficher détails événement" } });
      if (!action) {
          action = await Action.create({
              action_name: "Afficher détails événement",
              action_description: "Affichage des détails d'un événement",
              permission: "read",
              active: "1",
              entite_asso: "Evenement",
              date_creation: new Date(),
              date_modification: new Date(),
          });
      }

      // Enregistrer cette action dans l'historique si l'utilisateur est connecté
      if (req.user && req.user.id) {
          await HistoriqueAction.create({
              utilisateur_id: req.user.id,
              action_id: action.id_action,
          });
      }

      res.status(200).json(evenement);
  } catch (error) {
      console.error("Erreur lors de l'affichage des détails de l'événement :", error);
      res.status(500).json({ error: "Erreur serveur" });
  }
};


//Recuperer tous les evenements
exports.getEvenementsList = async (req, res) => {
  try {
      const evenements = await Evenement.findAll();

      // Ajouter l'action "Lister événements" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: "Lister événements" } });
      if (!action) {
          action = await Action.create({
              action_name: "Lister événements",
              action_description: "Affichage de la liste des événements",
              permission: "read",
              active: "1",
              entite_asso: "Evenement",
              date_creation: new Date(),
              date_modification: new Date(),
          });
      }

      // Enregistrer cette action dans l'historique si l'utilisateur est connecté
      if (req.user && req.user.id) {
          await HistoriqueAction.create({
              utilisateur_id: req.user.id,
              action_id: action.id_action,
          });
      }

      res.status(200).json(evenements);
  } catch (error) {
      console.error("Erreur lors de la récupération des événements :", error);
      res.status(500).json({ error: "Erreur serveur" });
  }
};
