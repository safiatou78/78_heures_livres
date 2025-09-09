const Action = require('../models/t_action');
const HistoriqueAction = require('../models/HistoriqueAction');
const AvisLivre = require('../models/Avis_livre');
// 📌 Ajouter un avis sur un livre
exports.createAvisLivre = async (req, res) => {
    try {
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: "Utilisateur non connecté" });
        }

        const { id_livre, note, commentaire } = req.body;

        const avis = await AvisLivre.create({
            id_livre,
            utilisateur_id: req.user.id,
            note,
            commentaire,
            date_interaction: new Date(),
            date_modif: new Date()
        });

        // 🔥 Enregistrer l'action "Créer un avis"
        let action = await Action.findOne({ where: { action_name: "Créer un avis" } });
        if (!action) {
            action = await Action.create({
                action_name: "Créer un avis",
                action_description: "Ajout d'un avis sur un livre",
                permission: "create",
                active: "1",
                entite_asso: "AvisLivre",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // 🔥 Ajouter à l'historique des actions
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(201).json({ message: "Avis ajouté avec succès", avis });
    } catch (error) {
        console.error("Erreur lors de l'ajout de l'avis:", error);
        res.status(500).json({ error: "Erreur lors de l'ajout de l'avis" });
    }
};

// 📌 Récupérer un avis par son ID
exports.getAvisLivreById = async (req, res) => {
    try {
        const { id } = req.params;
        const avis = await AvisLivre.findOne({ where: { id } });

        if (!avis) {
            return res.status(404).json({ error: "Avis non trouvé" });
        }

        // 🔥 Enregistrer l'action "Consulter un avis"
        let action = await Action.findOne({ where: { action_name: "Consulter un avis" } });
        if (!action) {
            action = await Action.create({
                action_name: "Consulter un avis",
                action_description: "Consultation d'un avis sur un livre",
                permission: "read",
                active: "1",
                entite_asso: "AvisLivre",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // 🔥 Ajouter à l'historique des actions
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json(avis);
    } catch (error) {
        console.error("Erreur lors de la récupération de l'avis:", error);
        res.status(500).json({ error: "Erreur lors de la récupération de l'avis" });
    }
};

// 📌 Modifier un avis (note et commentaire)
exports.updateAvisLivre = async (req, res) => {
    try {
        const { id } = req.params;
        const { note, commentaire } = req.body;

        const avis = await AvisLivre.findOne({ where: { id } });
        if (!avis) {
            return res.status(404).json({ error: "Avis non trouvé" });
        }

        await avis.update({
            note: note || avis.note,
            commentaire: commentaire || avis.commentaire,
            date_modif: new Date()
        });

        // 🔥 Enregistrer l'action "Modifier un avis"
        let action = await Action.findOne({ where: { action_name: "Modifier un avis" } });
        if (!action) {
            action = await Action.create({
                action_name: "Modifier un avis",
                action_description: "Modification d'un avis sur un livre",
                permission: "update",
                active: "1",
                entite_asso: "AvisLivre",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // 🔥 Ajouter à l'historique des actions
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json({ message: "Avis mis à jour avec succès", avis });
    } catch (error) {
        console.error("Erreur lors de la mise à jour de l'avis:", error);
        res.status(500).json({ error: "Erreur lors de la mise à jour de l'avis" });
    }
};

// 📌 Lister tous les avis
exports.getAllAvisLivres = async (req, res) => {
    try {
        const avis = await AvisLivre.findAll();

        // 🔥 Enregistrer l'action "Lister les avis"
        let action = await Action.findOne({ where: { action_name: "Lister les avis" } });
        if (!action) {
            action = await Action.create({
                action_name: "Lister les avis",
                action_description: "Consultation de tous les avis sur les livres",
                permission: "read",
                active: "1",
                entite_asso: "AvisLivre",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // 🔥 Ajouter à l'historique des actions
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json(avis);
    } catch (error) {
        console.error("Erreur lors de la récupération des avis:", error);
        res.status(500).json({ error: "Erreur lors de la récupération des avis" });
    }
};

// 📌 Supprimer un avis
exports.deleteAvisLivre = async (req, res) => {
    try {
        const { id } = req.params;

        const avis = await AvisLivre.findOne({ where: { id } });
        if (!avis) {
            return res.status(404).json({ error: "Avis non trouvé" });
        }

        await avis.destroy();

        // 🔥 Enregistrer l'action "Supprimer un avis"
        let action = await Action.findOne({ where: { action_name: "Supprimer un avis" } });
        if (!action) {
            action = await Action.create({
                action_name: "Supprimer un avis",
                action_description: "Suppression d'un avis sur un livre",
                permission: "delete",
                active: "1",
                entite_asso: "AvisLivre",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // 🔥 Ajouter à l'historique des actions
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json({ message: "Avis supprimé avec succès" });
    } catch (error) {
        console.error("Erreur lors de la suppression de l'avis:", error);
        res.status(500).json({ error: "Erreur lors de la suppression de l'avis" });
    }
};
