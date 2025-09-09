const express = require('express');
const router = express.Router();
const abonnementAuteurController = require('../controllers/abonnementAuteurController');
const verifyToken = require('../middlewares/verifyToken');  

router.post('/abonnements', verifyToken, abonnementAuteurController.createAbonnement);
router.put('/abonnements/:id', verifyToken, abonnementAuteurController.updateAbonnement);
router.get('/abonnements/:id', verifyToken, abonnementAuteurController.getAbonnementById);
router.get('/abonnements', verifyToken, abonnementAuteurController.getAllAbonnements);
router.delete('/abonnements/:id', verifyToken, abonnementAuteurController.deleteAbonnement);

module.exports = router;
