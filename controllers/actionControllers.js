const { DataTypes } = require('sequelize');  

const Action = require('../models/t_action'); // Adapte le chemin si nécessaire



// Créer une nouvelle action
async function createAction(req, res) {
    console.log('Données reçues dans la requête:', req.body);

    const { action_name, action_description, permission, active, entite_asso } = req.body;
    if (!action_name || !entite_asso) {
        return res.status(400).json({ error: "Les champs 'action_name' et 'entite_asso' sont obligatoires." });
    }

    try {
        console.log('Création de l\'action...');
        const action = await Action.create(req.body);({ 
            action_name, 
            action_description, 
            permission, 
            active, 
            entite_asso 
        });

        console.log('Action créée:', action);
        res.status(201).json(action);
    } catch (error) {
        console.error('Erreur lors de la création de l\'action:', error);
        res.status(500).json({ error: 'Erreur lors de la création de l\'action' });
    }
}


// Modifier une action
async function updateAction(req, res) {
    console.log('Requête PUT reçue pour /actions/:id');
    const actionId = req.params.id;
    console.log('ID de l\'action:', actionId);
    const { action_name, action_description, permission, active, entite_asso, date_modification } = req.body;
    console.log('Données reçues:', req.body);

    try {
        const action = await Action.findByPk(actionId);
        if (!action) {
            console.log('Action non trouvée');
            return res.status(404).json({ error: 'Action non trouvée' });
        }
        action.action_name = action_name || action.action_name;
        action.action_description = action_description || action.action_description;
        action.permission = permission || action.permission;
        action.active = active || action.active;
        action.entite_asso = entite_asso || action.entite_asso;
        action.date_modification = new Date();
        await action.save();
        console.log('Action mise à jour:', action);
        res.json(action);
    } catch (error) {
        console.error('Erreur lors de la mise à jour de l\'action:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'action' });
    }
}


// Récupérer toutes les actions
async function allActions(req, res) {
    try {
        const actions = await Action.findAll();
        if (actions.length === 0) {
            return res.status(404).json({ error: 'Aucune action trouvée' });
        }
        res.json(actions); // Retourne la liste des actions
    } catch (error) {
        console.error('Erreur lors de la récupération des actions:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des actions' });
    }
}


// Récupérer une action par son ID
async function getActionById(req, res) {
    const actionId = req.params.id;
    try {
        const action = await Action.findByPk(actionId);
        if (!action) {
            return res.status(404).json({ error: 'Action non trouvée' });
        }
        res.json(action);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération de l\'action' });
    }
}

// Export des fonctions pour les utiliser dans les routes
module.exports = {
    createAction,
    updateAction,
    allActions,
    getActionById
};
