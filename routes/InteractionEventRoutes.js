const express = require('express');
const { 
  createInteraction, 
  updateInteraction, 
  getAllInteractions, 
  getInteractionById, 
  deleteInteraction 
} = require('../controllers/InteractionEventControllers');

const routers = express.Router();

// Middleware pour la vérification de la connexion
const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    if (!token) return res.status(403).json({ message: 'Token manquant' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    console.error('Erreur de vérification du token', error);
    return res.status(401).json({ message: 'Token invalide ou expiré' });
  }
};

// Routes pour les interactions
routers.post('/interactions', verifyToken, createInteraction);  // Créer une interaction
routers.put('/interactions/:id', verifyToken, updateInteraction);  // Mettre à jour une interaction
routers.get('/interactions', verifyToken, getAllInteractions);  // Récupérer toutes les interactions
routers.get('/interactions/:id', verifyToken, getInteractionById);  // Récupérer une interaction par son ID
routers.delete('/interactions/:id', verifyToken, deleteInteraction);  // Supprimer une interaction

module.exports = routers;
