const express = require('express');
const router = express.Router();
const evenementController = require('../controllers/EvenementController');

// Route pour ajouter un événement
router.post('/evenement', evenementController.createEvenement);

// Route pour mettre à jour un événement
router.put('/evenement/:id_eve', evenementController.updateEvenement);

// Route pour afficher les détails d'un événement
router.get('/evenement/:id_eve', evenementController.getEvenementDetails);

// Route pour afficher la liste des événements
router.get('/evenements', evenementController.getEvenementsList);

module.exports = router;
