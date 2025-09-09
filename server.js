const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sequelize = require('./config/database'); // Importation de la base de données

// Importation des fichiers de routes
const abonnementAuteurRoutes = require('./routes/abonnementAuteurRoutes'); //
const actionRoutes = require('./routes/ActionRoutes');
const actualiteRoutes = require('./routes/actualiteRoutes'); //
const auteurRoutes = require('./routes/auteurRoutes');
const avisLivreRoutes = require('./routes/avisLivreRoutes');
const categorieLivreRoutes = require('./routes/categorieLivreRoutes');
const criterLectureR = require('./routes/critereLectureRoutes');
const eventRoutes = require('./routes/eventRoutes');
const interactionEvent = require('./routes/InteractionEventRoutes');
const interactionActu = require('./routes/interactionRoutes');
const livre = require('./routes/livreRoutes');
const news = require('./routes/newsletterRoutes');
const partenaire = require('./routes/partenaireRoutes');
const soutien = require('./routes/soutienRoutes');
const sponsoriser = require('./routes/SponsoriserRoutes');
const statistiquesSiteRoutes = require('./routes/StatistiquesSiteRoutes');
const transaction = require('./routes/transactionRoutes');
const user = require('./routes/userRoutes');



const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Routes API


app.use('/api/abonnementAuteur',abonnementAuteurRoutes); // Routes des================================
app.use('/api/action', actionRoutes); // Routes des statistiques pour
app.use('/api/actualite',actualiteRoutes); // Routes des =================================
app.use('/api/auteur', auteurRoutes); // Routes des =================================
app.use('/api/avisLivre', avisLivreRoutes); // Rout
app.use('/api/categorieLivre', categorieLivreRoutes); // Routes des =================================
app.use('/api/criterLecture',criterLectureR); // Routes des =================================
app.use('/api/event',eventRoutes);
app.use('/api/interactionEvent',interactionEvent);
app.use('/api/interactionActu',interactionActu);
app.use('/api/livre',livre);
app.use('/api/news',news);
app.use('/api/partenaire',partenaire);
app.use('/api/soutien',soutien);
app.use('/api/sponsoriser',sponsoriser);
app.use('/api/statistiques', statistiquesSiteRoutes); // Routes des statistiques
app.use('/api/transaction',transaction);
app.use('/api/user',user);



// Test de fonctionnement du serveur
app.get('/', (req, res) => {
    res.send('🚀 Serveur en marche et prêt à recevoir des requêtes !');
});

// Synchronisation de la base de données
sequelize.sync({ force: false, alter: false })
    .then(() => {
        console.log('📌 Base de données synchronisée avec succès !');
    })
    .catch((error) => {
        console.error('❌ Erreur de synchronisation :', error);
    });

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
