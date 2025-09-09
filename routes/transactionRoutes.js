const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/TransactionControllers');
const verifyToken = require('../middlewares/verifyToken');  // Middleware pour vérifier l'authentification

router.post('/transactions', verifyToken, transactionController.createTransaction);
router.put('/transactions/:id', verifyToken, transactionController.updateTransaction);
router.get('/transactions/:id', verifyToken, transactionController.getTransactionDetails);
router.get('/transactions', verifyToken, transactionController.getAllTransactions);
router.delete('/transactions/:id', verifyToken, transactionController.deleteTransaction);

module.exports = router;
