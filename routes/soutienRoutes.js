const express = require('express');
const router = express.Router();
const soutenirController = require('../controllers/soutenirControllers'); // Assure-toi que le chemin est correct

// Route pour créer un soutien
router.post('/soutenir', soutenirController.createSoutien);

// Route pour mettre à jour un soutien
router.put('/soutenir/:id', soutenirController.updateSoutien);

// Route pour obtenir les détails d'un soutien
router.get('/soutenir/:id', soutenirController.getSoutienDetails);

// Route pour obtenir la liste des soutiens d'un utilisateur
router.get('/soutiens/:utilisateur_id_param', soutenirController.getSoutiensUtilisateur);

module.exports = router;
