const { Actualite, ActualiteAuteur , Auteur, Action, HistoriqueAction } = require('../models');
const jwt = require('jsonwebtoken');

exports.createActualite = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les informations de la requête
    const { titre, contenu, image_associe, video_associe, statut, id_auteur } = req.body;

    // Vérifier si l'auteur existe
    const auteur = await Auteur.findByPk(id_auteur);
    if (!auteur) {
      return res.status(404).json({ error: "L'auteur spécifié n'existe pas." });
    }

    // Créer l'actualité
    const actualite = await Actualite.create({
      titre,
      contenu,
      image_associe,
      video_associe,
      statut,
      id_user: utilisateur_id,
    });

    // Créer l'association avec l'auteur
    await ActualiteAuteur.create({
      id_actu: actualite.id,
      id_auteur: id_auteur,
    });

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
        action_name: 'Ajouter une actualite',
        action_description: 'Ajout d\'une nouvel actualite',
        permission: 'create',
        entite_asso: 'Actualite',
        date_creation: new Date(),
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id, // ID de l'action effectuée
      id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
    });

    res.status(201).json({
      message: 'Actualité créée et associée à l\'auteur avec succès.',
      actualite,
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'actualité :', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'actualité.' });
  }
};


// mis a jour de l'actualite

exports.updateActualite = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer les informations de la requête
      const { id, titre, contenu, image_associe, video_associe, statut, id_auteur, date_modif } = req.body;
  
      // Vérifier si l'actualité existe
      const actualite = await Actualite.findByPk(id);
      if (!actualite) {
        return res.status(404).json({ error: 'Actualité introuvable.' });
      }
  
      // Vérifier si l'auteur existe
      const auteur = await Auteur.findByPk(id_auteur);
      if (!auteur) {
        return res.status(404).json({ error: "L'auteur spécifié n'existe pas." });
      }
  
      // Mettre à jour l'actualité
      actualite.titre = titre;
      actualite.contenu = contenu;
      actualite.image_associe = image_associe;
      actualite.video_associe = video_associe;
      actualite.statut = statut;
      actualite.id_user = utilisateur_id;
      actualite.date_modif = new Date();
  
      await actualite.save();
  
      // Mettre à jour l'association avec l'auteur (si besoin)
      const associationAuteur = await ActualiteAuteur.findOne({ where: { id_actu: id } });
      if (associationAuteur) {
        associationAuteur.id_auteur = id_auteur;
        await associationAuteur.save();
      } else {
        // Créer l'association si elle n'existe pas
        await ActualiteAuteur.create({
          id_actu: id,
          id_auteur: id_auteur,
        });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Modifier une actualite',
        action_description: 'Mise à jour d\'une actualité',
        permission: 'update',
        entite_asso: 'Actualite',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Actualité mise à jour avec succès.',
        actualite,
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'actualité :', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'actualité.' });
    }
  };
  

//   details d'une actualité

exports.getActualiteDetails = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer l'ID de l'actualité depuis les paramètres
      const { id } = req.params;
  
      // Récupérer l'actualité avec son auteur
      const actualite = await Actualite.findOne({
        where: { id },
        include: [{
          model: Auteur,
          as: 'auteurs',
          attributes: ['id', 'nom', 'prenom'], // Ajoutez ici les champs que vous souhaitez afficher pour l'auteur
        }],
      });
  
      if (!actualite) {
        return res.status(404).json({ error: 'Actualité introuvable.' });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Voir les détails d\'une actualite',
        action_description: 'Consultation des détails d\'une actualité',
        permission: 'read',
        entite_asso: 'Actualite',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Détails de l\'actualité récupérés avec succès.',
        actualite,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des détails de l\'actualité :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des détails de l\'actualité.' });
    }
  };
 
  
//   liste des actualite

exports.getAllActualites = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer toutes les actualités
      const actualites = await Actualite.findAll({
        include: [{
          model: Auteur,
          as: 'auteurs',
          attributes: ['id', 'nom', 'prenom'], // Ajoutez ici les champs que vous souhaitez afficher pour l'auteur
        }],
      });
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Lister toutes les actualites',
        action_description: 'Consultation de la liste des actualités',
        permission: 'read',
        entite_asso: 'Actualite',
        date_creation: new Date(),
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id, // ID de l'action effectuée
        id_utilisateur: utilisateur_id, // ID de l'utilisateur qui a effectué l'action
      });
  
      res.status(200).json({
        message: 'Liste des actualités récupérée avec succès.',
        actualites,
      });
    } catch (error) {
      console.error('Erreur lors de la récupération de la liste des actualités :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération de la liste des actualités.' });
    }
  };
  