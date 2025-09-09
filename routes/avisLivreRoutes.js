const express = require("express");
const router = express.Router();
const avisLivreController = require("../controllers/avisLivreControllers");
const verifyToken = require('../middlewares/verifyToken'); // Pour protéger les routes

// 📌 Ajouter un avis (Protégé)
router.post("/", verifyToken, avisLivreController.createAvisLivre);

// 📌 Récupérer un avis par ID
router.get("/:id", avisLivreController.getAvisLivreById);

// 📌 Modifier un avis (Protégé)
router.put("/:id", verifyToken, avisLivreController.updateAvisLivre);

// 📌 Lister tous les avis
router.get("/", avisLivreController.getAllAvisLivres);

// 📌 Supprimer un avis (Protégé)
router.delete("/:id", verifyToken, avisLivreController.deleteAvisLivre);

module.exports = router;
