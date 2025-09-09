const express = require('express');
const router = express.Router();
const livreController = require('../controllers/livreControllers'); // Assurez-vous que le chemin est correct
const verifyToken = require('../middlewares/verifyToken');  // Middleware d'authentification, si nécessaire

// Route pour récupérer tous les livres (avec action dans l'historique)
router.get('/', verifyToken, livreController.getAllLivres);

// Route pour récupérer les détails d'un livre spécifique
router.get('/:id', verifyToken, livreController.getLivreDetails);

// Route pour ajouter un nouveau livre
router.post('/', verifyToken, livreController.createLivre);

// Route pour modifier un livre existant
router.put('/:id', verifyToken, livreController.updateLivre);

// Route pour supprimer un livre


module.exports = router;
