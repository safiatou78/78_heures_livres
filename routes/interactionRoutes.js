const express = require('express');
const router = express.Router();
const InteractionActuControllers = require('../controllers/InteractionActuControllers');
const verifyToken = require('../middlewares/verifyToken'); // Middleware pour vérifier l'authentification

router.post('/interactions', verifyToken, InteractionActuControllers.createInteraction);
router.put('/interactions/:id', verifyToken, InteractionActuControllers.updateInteraction);
router.get('/interactions/:id', verifyToken, InteractionActuControllers.getInteractionDetails);
router.get('/interactions/actu/:actu_id', verifyToken, InteractionActuControllers.getInteractionsByActuId);
router.delete('/interactions/:id', verifyToken, InteractionActuControllers.deleteInteraction);

module.exports = router;
