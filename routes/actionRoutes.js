const express = require('express');
const { createAction, updateAction, allActions, getActionById } = require('../controllers/actionControllers');

const routers = express.Router();

// Routes pour les actions
// Exemple dans ton fichier de routes
routers.post('/actions', (req, res, next) => {
    console.log('Requête POST reçue pour /actions');
    next(); // Passe à la fonction createAction
}, createAction);
  // Créer une action
routers.put('/actions/:id',(req, res, next) => {
  console.log('Requête POST reçue pour /actions');
  next(); // Passe à la fonction createAction
}, updateAction);  // Modifier une action
routers.get('/action', allActions);  // Récupérer toutes les actions
routers.get('/actions/:id', getActionById);  // Récupérer une action par son ID

// Routes pour l'assignation des actions aux utilisateurs et l'historique des actions


module.exports = routers;
