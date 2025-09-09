const express = require('express');
const {
  createSponsoriser,
  updateSponsoriser,
  getAllSponsoriser,
  getSponsoriserById,
  deleteSponsoriser
} = require('../controllers/SponsoriserControllers');

const routers = express.Router();

// Route pour créer un partenariat de sponsoring
routers.post('/sponsor', (req, res, next) => {
    console.log('Requête POST reçue pour /sponsor');
    next();
}, createSponsoriser);

// Route pour mettre à jour un partenariat de sponsoring
routers.put('/sponsor/:id', (req, res, next) => {
    console.log('Requête PUT reçue pour /sponsor/:id');
    next();
}, updateSponsoriser);

// Route pour récupérer tous les partenariats de sponsoring
routers.get('/sponsors', getAllSponsoriser);

// Route pour récupérer un partenariat de sponsoring par ID
routers.get('/sponsor/:id', getSponsoriserById);

// Route pour supprimer un partenariat de sponsoring
routers.delete('/sponsor/:id', (req, res, next) => {
    console.log('Requête DELETE reçue pour /sponsor/:id');
    next();
}, deleteSponsoriser);

module.exports = routers;
