const express = require('express');
const router = express.Router();
const { createAuteur, updateAuteur, getAuteurDetails, getAuteursList, deactivateAuteur } = require('../controllers/auteurControllers');
const verifyToken = require('../middlewares/verifyToken'); // verifyToken pour vérifier la connexion

// Route pour modifier un auteur
router.post('/auteurs', verifyToken, createAuteur);
router.put('/auteurs/:id', verifyToken, updateAuteur);
router.get('/auteurs/:id', verifyToken, getAuteurDetails);
router.get('/auteurs', verifyToken, getAuteursList);
router.put('/auteur/:auteurId/desactiver', verifyToken, deactivateAuteur);

module.exports = router;
