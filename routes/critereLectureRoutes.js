const express = require('express');
const router = express.Router();
const critereLectureController = require('../controllers/criterLectureControllers');

// Routes pour gérer les critères de lecture
router.post('/', critereLectureController.createCritereLecture);  // Créer un critère
router.get('/', critereLectureController.getAllCritereLecture);   // Obtenir tous les critères
router.get('/:id', critereLectureController.getCritereLecture);   // Obtenir un critère par ID
router.put('/:id', critereLectureController.updateCritereLecture); // Mettre à jour un critère
router.delete('/:id', critereLectureController.deleteCritereLecture); // Supprimer un critère

module.exports = router;
