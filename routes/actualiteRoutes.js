const express = require('express');
const router = express.Router();
const actualiteController = require('../controllers/ActialiteControllers');
const verifyToken = require('../middlewares/verifyToken');  // Middleware pour vérifier le token

// Route pour créer une actualité
router.post('/create', verifyToken, actualiteController.createActualite);

// Route pour mettre à jour une actualité
router.put('/update/:id', verifyToken, actualiteController.updateActualite);

// Route pour afficher les détails d'une actualité
router.get('/details/:id', verifyToken, actualiteController.getActualiteDetails);

// Route pour afficher la liste des actualités
router.get('/list', verifyToken, actualiteController.getAllActualites);

module.exports = router;
