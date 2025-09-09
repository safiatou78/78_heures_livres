const express = require("express");
const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  login,
  getUserDetails,
  disableUser,
  removeActionsFromUser,
  assignActionsToUser
} = require("../controllers/userControllers");

const router = express.Router();

router.get("/", getAllUsers);
router.post('/', createUser);  // Route pour créer un utilisateur
router.put('/:id', updateUser);  // Route pour modifier un utilisateur
router.delete('/:id', deleteUser);  // Route pour supprimer un utilisateur
router.get('/:id', getUserDetails); // Afficher le détail d'un utilisateur
router.put('/disable/:id', disableUser);
router.post('/login', login); // Route pour la connexion de l'utilisateur
router.post('/:id/assign-actions', assignActionsToUser);
router.post('/:id/remove-actions', removeActionsFromUser);

module.exports = router;
