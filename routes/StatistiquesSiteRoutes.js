const express = require('express');
const {
  getAllStatistiquesSite,
  getStatistiquesSiteById,
  createStatistiquesSite,
  updateStatistiquesSite,
  deleteStatistiquesSite
} = require('../controllers/statistiqueSiteControllers');

const router = express.Router();

// Route pour récupérer toutes les statistiques du site
router.get('/statistiques', getAllStatistiquesSite);

// Route pour récupérer une statistique de site par ID
router.get('/statistiques/:id', getStatistiquesSiteById);

// Route pour ajouter une statistique de site
router.post('/statistiques', createStatistiquesSite);

// Route pour modifier une statistique de site
router.put('/statistiques/:id', updateStatistiquesSite);

// Route pour supprimer une statistique de site
router.delete('/statistiques/:id', deleteStatistiquesSite);

module.exports = router;
