const express = require('express');
const router = express.Router();
const CategorieLivreController = require('../controllers/categorie_livre_controllers');

// Route pour créer une catégorie
router.post('/categories', CategorieLivreController.createCategory);

// Route pour mettre à jour une catégorie
router.put('/categories/:id', CategorieLivreController.updateCategory);

// Route pour supprimer une catégorie
router.delete('/categories/:id', CategorieLivreController.deleteCategory);
// Afficher toutes les catégories
router.get('/categories', CategorieLivreController.getAllCategories);

// Afficher les détails d'une catégorie
router.get('/categories/:id', CategorieLivreController.getCategoryDetails);

// Activer une catégorie
router.put('/categories/activer/:id', CategorieLivreController.activateCategory);

// Désactiver une catégorie
router.put('/categories/desactiver/:id', CategorieLivreController.deactivateCategory);

module.exports = router;
