// middlewares/verifyToken.js
const jwt = require('jsonwebtoken'); // Assurez-vous que jwt est installé via `npm install jsonwebtoken`

const verifyToken = (req, res, next) => {
    try {
        // Récupérer le token dans l'en-tête Authorization
        const token = req.headers.authorization.split(' ')[1];
        if (!token) return res.status(403).json({ message: 'Token manquant' });

        // Vérifier le token avec la clé secrète
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id; // Ajouter l'ID de l'utilisateur décodé dans la requête
        next(); // Passer à la suite
    } catch (error) {
        console.error('Erreur de vérification du token', error);
        return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
};

module.exports = verifyToken;
