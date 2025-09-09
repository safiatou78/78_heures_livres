const bcrypt = require('bcrypt');
const Auteur = require('../models/Auteur'); // Ton modèle Auteur
const Action = require('../models/t_action'); // Ton modèle Action
const HistoriqueAction = require('../models/HistoriqueAction'); // Ton modèle HistoriqueAction



exports.createAuteur = async (req, res) => {
    try {
        // Vérifie si l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: 'Utilisateur non connecté' });
        }

        // Récupérer les informations de l'auteur
        const { nom, prenom, email, dateNaissance, nationalite } = req.body;

        // Création de l'auteur
        const newAuteur = await Auteur.create({
            biographie,
            photo,
            siteWeb,
            email,
            dateNaissance,
            nationalite,
            date_inscription: new Date(),
        });

        // Création d'une action "Ajouter auteur" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: 'Ajouter auteur' } });
        if (!action) {
            action = await Action.create({
                action_name: 'Ajouter auteur',
                action_description: 'Ajout d\'un nouvel auteur',
                permission: 'create',
                active: "1",
                entite_asso: 'Auteur',
                date_creation: new Date(),
                
            });
        }

        // Enregistrer cette action dans l'historique avec l'ID de l'utilisateur connecté
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,  // Utilisation de l'ID de l'utilisateur connecté
            action_id: action.id_action
        });

        // Retourne l'auteur créé avec un statut 201
        res.status(201).json(newAuteur);
    } catch (error) {
        console.error('Erreur lors de la création de l\'auteur:', error);
        res.status(500).json({ error: 'Erreur lors de la création de l\'auteur' });
    }
};
// modification d'un auteur
exports.updateAuteur = async (req, res) => {
    try {
        // Vérifie si l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: 'Utilisateur non connecté' });
        }

        // Récupérer l'ID de l'auteur à modifier depuis les paramètres de la requête
        const { id } = req.params;

        // Vérifier si l'auteur existe
        const auteur = await Auteur.findByPk(id);
        if (!auteur) {
            return res.status(404).json({ error: 'Auteur non trouvé' });
        }

        // Récupérer les nouvelles informations pour l'auteur
        const { nom, prenom, email, dateNaissance, nationalite } = req.body;

        // Mettre à jour l'auteur avec les nouvelles données
        await auteur.update({
            nom,
            prenom,
            email,
            dateNaissance,
            nationalite,
            date_modification: new Date(), // Met à jour la date de modification
        });

        // Création de l'action "Modifier auteur" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: 'Modifier auteur' } });
        if (!action) {
            action = await Action.create({
                action_name: 'Modifier auteur',
                action_description: 'Modification des informations d\'un auteur',
                permission: 'update',
                active: "1",
                entite_asso: 'Auteur',
                date_creation: new Date(),
                date_modification: new Date()
            });
        }

        // Enregistrer cette action dans l'historique avec l'ID de l'utilisateur connecté
        await HistoriqueAction.create({
            utilisateur_id: req.user.id, // Utilisation de l'ID de l'utilisateur connecté
            action_id: action.id_action
        });

        // Retourner l'auteur mis à jour
        res.status(200).json(auteur);
    } catch (error) {
        console.error('Erreur lors de la modification de l\'auteur:', error);
        res.status(500).json({ error: 'Erreur lors de la modification de l\'auteur' });
    }
};
//  afficher le detail d'un auteur

exports.getAuteurDetails = async (req, res) => {
    try {
        // Vérifie si l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: 'Utilisateur non connecté' });
        }

        // Récupérer l'ID de l'auteur depuis les paramètres de la requête
        const { id } = req.params;

        // Récupérer l'auteur avec toutes ses informations
        const auteur = await Auteur.findByPk(id);
        if (!auteur) {
            return res.status(404).json({ error: 'Auteur non trouvé' });
        }

        // Création d'une action "Afficher les détails de l'auteur" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: 'Afficher les détails de l\'auteur' } });
        if (!action) {
            action = await Action.create({
                action_name: 'Afficher les détails de l\'auteur',
                action_description: 'Consultation des détails d\'un auteur',
                permission: 'read',
                active: "1",
                entite_asso: 'Auteur',
                date_creation: new Date(),
                date_modification: new Date()
            });
        }

        // Enregistrer cette action dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: req.user.id, // ID de l'utilisateur connecté
            action_id: action.id_action,
            entite_id: auteur.id, // ID de l'auteur consulté
            date_action: new Date()
        });

        // Retourner les détails de l'auteur
        res.status(200).json(auteur);
    } catch (error) {
        console.error('Erreur lors de la récupération des détails de l\'auteur:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des détails de l\'auteur' });
    }
};
// afficher la liste des auteurs
exports.getAuteursList = async (req, res) => {
    try {
        // Vérifie si l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: 'Utilisateur non connecté' });
        }

        // Récupérer tous les auteurs
        const auteurs = await Auteur.findAll();
        if (!auteurs || auteurs.length === 0) {
            return res.status(404).json({ error: 'Aucun auteur trouvé' });
        }

        // Création d'une action "Afficher la liste des auteurs" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: 'Afficher la liste des auteurs' } });
        if (!action) {
            action = await Action.create({
                action_name: 'Afficher la liste des auteurs',
                action_description: 'Consultation de la liste des auteurs',
                permission: 'read',
                active: "1",
                entite_asso: 'Auteur',
                date_creation: new Date(),
                date_modification: new Date()
            });
        }

        // Enregistrer cette action dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: req.user.id, // ID de l'utilisateur connecté
            action_id: action.id_action,
            entite_id: null, // Pas d'ID spécifique pour la liste
            date_action: new Date()
        });

        // Retourner la liste des auteurs
        res.status(200).json(auteurs);
    } catch (error) {
        console.error('Erreur lors de la récupération de la liste des auteurs:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération de la liste des auteurs' });
    }
};
// desactiver un auteur

exports.deactivateAuteur = async (req, res) => {
    try {
        const { auteurId } = req.params;

        // Vérifie si l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: 'Utilisateur non connecté' });
        }

        // Trouver l'auteur par son ID
        const auteur = await Auteur.findByPk(auteurId);
        if (!auteur) {
            return res.status(404).json({ error: 'Auteur non trouvé' });
        }

        // Mettre à jour le statut de l'auteur pour le désactiver (par exemple: 'désactivé')
        auteur.statut = 'désactivé';
        await auteur.save();

        // Création d'une action "Désactiver un auteur" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: 'Désactiver un auteur' } });
        if (!action) {
            action = await Action.create({
                action_name: 'Désactiver un auteur',
                action_description: 'Désactivation d\'un auteur',
                permission: 'update',
                active: "activé",
                entite_asso: 'Auteur',
                date_creation: new Date(),
                date_modification: new Date()
            });
        }

        // Enregistrer cette action dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: req.user.id, // ID de l'utilisateur connecté
            action_id: action.id_action,
            entite_id: auteur.id, // ID de l'auteur désactivé
            date_action: new Date()
        });

        // Retourner l'auteur désactivé
        res.status(200).json({ message: 'Auteur désactivé avec succès', auteur });
    } catch (error) {
        console.error('Erreur lors de la désactivation de l\'auteur:', error);
        res.status(500).json({ error: 'Erreur lors de la désactivation de l\'auteur' });
    }
};
