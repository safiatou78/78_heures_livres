const express = require('express');
const router = express.Router();
const partenaireController = require('../controllers/partenaireControllers');
const verifyToken = require('../middlewares/verifyToken');  // Vérification de l'authentification

router.post('/partenaires', verifyToken, partenaireController.createPartenaire);
router.get('/partenaires', verifyToken, partenaireController.getAllPartenaires);
router.get('/partenaires/:id', verifyToken, partenaireController.getPartenaireById);
router.put('/partenaires/:id', verifyToken, partenaireController.updatePartenaire);
router.delete('/partenaires/:id', verifyToken, partenaireController.deletePartenaire);

module.exports = router;
