const { Livre, Action, HistoriqueAction, Auteur } = require("../models");  // Assure-toi d'importer les bons modèles

exports.createLivre = async (req, res) => {
    try {
        // Vérifie si l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: 'Utilisateur non connecté' });
        }

        // Récupérer les informations du livre
        const { id_categorie, id_auteur, titre, description, statut, prix, image_couverture, format } = req.body;

        // Vérifie si l'auteur existe avant de créer le livre
        const auteur = await Auteur.findByPk(id_auteur);
        if (!auteur) {
            return res.status(400).json({ error: 'Auteur non trouvé' });
        }

        // Création du livre
        const newLivre = await Livre.create({
            id_categorie,
            id_auteur,
            titre,
            description,
            statut,
            prix,
            image_couverture,
            format,
            date_ajout: new Date(),
        });

        // Création d'une action "Ajouter livre" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: 'Ajouter livre' } });
        if (!action) {
            action = await Action.create({
                action_name: 'Ajouter livre',
                action_description: 'Ajout d\'un nouveau livre',
                permission: 'create',
                active: "1",
                entite_asso: 'Livre',
                date_creation: new Date(),
                date_modification: new Date()
            });
        }

        // Enregistrer cette action dans l'historique avec l'ID de l'utilisateur connecté
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
            action_id: action.id_action
        });

        // Retourne le livre créé avec un statut 201
        res.status(201).json(newLivre);
    } catch (error) {
        console.error('Erreur lors de la création du livre:', error);
        res.status(500).json({ error: 'Erreur lors de la création du livre' });
    }
};

// modification d'un livre
exports.updateLivre = async (req, res) => {
    const livreId = req.params.id_livre;
    const { id_categorie, id_auteur, titre, description, statut, prix, image_couverture, format } = req.body;
  
    try {
      // Recherche du livre par son ID
      const livre = await Livre.findByPk(livreId);
      if (!livre) {
        return res.status(404).json({ error: 'Livre non trouvé' });
      }
  
      // Mise à jour des données du livre uniquement si elles sont spécifiées dans la requête
      livre.id_categorie = id_categorie || livre.id_categorie;
      livre.id_auteur = id_auteur || livre.id_auteur;
      livre.titre = titre || livre.titre;
      livre.description = description || livre.description;
      livre.statut = statut || livre.statut;
      livre.prix = prix || livre.prix;
      livre.image_couverture = image_couverture || livre.image_couverture;
      livre.format = format || livre.format;
      livre.date_modif = new Date();  // Mise à jour de la date de modification
  
      // Sauvegarde les modifications dans la base de données
      await livre.save();
  
      // Création d'une action "Modifier livre" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: 'Modifier livre' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Modifier livre',
          action_description: 'Modification des informations d\'un livre',
          permission: 'update',
          active: 1,
          entite_asso: 'Livre',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistrer cette action dans l'historique
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // L'utilisateur qui a effectué la modification
        action_id: action.id_action
      });
  
      // Retourner le livre mis à jour
      res.json(livre);
    } catch (error) {
      console.error('Erreur lors de la modification du livre:', error);
      res.status(500).json({ error: 'Erreur lors de la modification du livre' });
    }
  };
  

//   afficher le details du livre

exports.getLivreDetails = async (req, res) => {
    const livreId = req.params.id_livre;
  
    try {
      // Recherche du livre par son ID avec les relations (Auteur, CatégorieLivre)
      const livre = await Livre.findByPk(livreId, {
        include: [
          {
            model: CatégorieLivre, // Inclure la catégorie du livre
            attributes: ['nom']    // Sélectionner uniquement le nom de la catégorie
          },
          {
            model: Auteur,        // Inclure l'auteur du livre
            attributes: ['nom', 'prenom'] // Sélectionner le nom et prénom de l'auteur
          }
        ]
      });
  
      if (!livre) {
        return res.status(404).json({ error: 'Livre non trouvé' });
      }
  
      // Création d'une action "Voir détails du livre" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: 'Voir détails du livre' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Voir détails du livre',
          action_description: 'Consultation des détails d\'un livre',
          permission: 'read',
          active: 1,
          entite_asso: 'Livre',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistrer cette action dans l'historique
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourner les détails du livre avec ses relations
      res.status(200).json(livre);
    } catch (error) {
      console.error('Erreur lors de la récupération des détails du livre:', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des détails du livre' });
    }
  };
//  afficher la liste des livres  
exports.getAllLivres = async (req, res) => {
    try {
      // Recherche de tous les livres avec leurs relations (Auteur, CatégorieLivre)
      const livres = await Livre.findAll({
        include: [
          {
            model: CatégorieLivre, // Inclure la catégorie du livre
            attributes: ['nom']    // Sélectionner uniquement le nom de la catégorie
          },
          {
            model: Auteur,        // Inclure l'auteur du livre
            attributes: ['nom', 'prenom'] // Sélectionner le nom et prénom de l'auteur
          }
        ]
      });
  
      if (!livres || livres.length === 0) {
        return res.status(404).json({ error: 'Aucun livre trouvé' });
      }
  
      // Création d'une action "Voir liste des livres" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: 'Voir liste des livres' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Voir liste des livres',
          action_description: 'Consultation de la liste de tous les livres',
          permission: 'read',
          active: 1,
          entite_asso: 'Livre',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistrer cette action dans l'historique
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
        action_id: action.id_action
      });
  
      // Retourner la liste des livres avec leurs relations
      res.status(200).json(livres);
    } catch (error) {
      console.error('Erreur lors de la récupération de la liste des livres:', error);
      res.status(500).json({ error: 'Erreur lors de la récupération de la liste des livres' });
    }
  };
   