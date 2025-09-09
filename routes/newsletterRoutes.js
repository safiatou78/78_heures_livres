const express = require('express');
const router = express.Router();
const newsletterControllers = require('../controllers/newsletterControllers');

// Routes pour gérer les newsletters
router.post('/create', newsletterControllers.createNewsletter);
router.put('/update/:id', newsletterControllers.updateNewsletter);
router.get('/details/:id', newsletterControllers.getNewsletterDetails);
router.get('/all', newsletterControllers.getAllNewsletters);
router.get('/myNews', newsletterControllers.getMyNewsletters);


module.exports = router;
