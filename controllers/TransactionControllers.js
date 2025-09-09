


const Action = require('../models/t_action');
const HistoriqueAction = require('../models/HistoriqueAction'); 
const Livre = require('../models/Livre');

exports.createTransaction = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Utilisateur non connecté' });
    }

    const { id_livre, montant, statut, description } = req.body;

    // Vérifier si le livre existe
    const livre = await Livre.findByPk(id_livre);
    if (!livre) {
      return res.status(404).json({ error: 'Livre non trouvé' });
    }

    // Création de la transaction
    const transaction = await Transaction.create({
      id_livre,
      id_utilisateur: req.user.id, // Utilisateur connecté
      montant,
      statut,
      description
    });

    // Ajouter l'action dans l'historique
    let action = await Action.findOne({ where: { action_name: 'Créer transaction' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Créer transaction',
        action_description: 'Création d\'une transaction pour un livre',
        permission: 'create',
        active: '1',
        entite_asso: 'Transaction',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    await HistoriqueAction.create({
      utilisateur_id: req.user.id,
      action_id: action.id_action,
    });

    res.status(201).json({
      message: 'Transaction créée avec succès',
      transaction,
    });
  } catch (error) {
    console.error('Erreur lors de la création de la transaction:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la transaction' });
  }
};

// modification d'une transaction

exports.updateTransaction = async (req, res) => {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: 'Utilisateur non connecté' });
      }
  
      const { id } = req.params;
      const { montant, statut, description } = req.body;
  
      // Trouver la transaction
      const transaction = await Transaction.findByPk(id);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction non trouvée' });
      }
  
      // Vérifier que l'utilisateur connecté est bien celui qui a créé la transaction
      if (transaction.id_utilisateur !== req.user.id) {
        return res.status(403).json({ error: 'Action non autorisée' });
      }
  
      // Mise à jour
      transaction.montant = montant || transaction.montant;
      transaction.statut = statut || transaction.statut;
      transaction.description = description || transaction.description;
      await transaction.save();
  
      // Ajouter à l'historique
      let action = await Action.findOne({ where: { action_name: 'Modifier transaction' } });
      if (!action) {
        action = await Action.create({
          action_name: 'Modifier transaction',
          action_description: 'Mise à jour d\'une transaction existante',
          permission: 'update',
          active: '1',
          entite_asso: 'Transaction',
          date_creation: new Date(),
          date_modification: new Date(),
        });
      }
  
      await HistoriqueAction.create({
        utilisateur_id: req.user.id,
        action_id: action.id_action,
      });
  
      res.status(200).json({
        message: 'Transaction mise à jour avec succès',
        transaction,
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la transaction:', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour de la transaction' });
    }
  };
// liste sur les transaction  
exports.getAllTransactions = async (req, res) => {
    try {
        // Vérifier que l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: "Utilisateur non authentifié" });
        }

        const transactions = await Transaction.findAll();

        // Ajouter l'action "Afficher liste transactions" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: "Afficher liste transactions" } });
        if (!action) {
            action = await Action.create({
                action_name: "Afficher liste transactions",
                action_description: "Consultation de la liste des transactions",
                permission: "read",
                active: "1",
                entite_asso: "Transaction",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // Enregistrer cette action dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json(transactions);
    } catch (error) {
        console.error("Erreur lors de la récupération des transactions:", error);
        res.status(500).json({ error: "Erreur lors de la récupération des transactions" });
    }
};


// details d'une transaction
exports.getTransactionDetails = async (req, res) => {
    try {
        const { id } = req.params;

        // Vérifier que l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: "Utilisateur non authentifié" });
        }

        const transaction = await Transaction.findByPk(id);
        if (!transaction) {
            return res.status(404).json({ error: "Transaction non trouvée" });
        }

        // Ajouter l'action "Afficher détail transaction" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: "Afficher détail transaction" } });
        if (!action) {
            action = await Action.create({
                action_name: "Afficher détail transaction",
                action_description: "Consultation du détail d'une transaction",
                permission: "read",
                active: "1",
                entite_asso: "Transaction",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // Enregistrer cette action dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json(transaction);
    } catch (error) {
        console.error("Erreur lors de la récupération de la transaction:", error);
        res.status(500).json({ error: "Erreur lors de la récupération de la transaction" });
    }
};
 // suppression d'une transaction
 exports.deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        // Vérifier que l'utilisateur est connecté
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: "Utilisateur non authentifié" });
        }

        const transaction = await Transaction.findByPk(id);
        if (!transaction) {
            return res.status(404).json({ error: "Transaction non trouvée" });
        }

        await transaction.destroy();

        // Ajouter l'action "Supprimer transaction" si elle n'existe pas
        let action = await Action.findOne({ where: { action_name: "Supprimer transaction" } });
        if (!action) {
            action = await Action.create({
                action_name: "Supprimer transaction",
                action_description: "Suppression d'une transaction",
                permission: "delete",
                active: "1",
                entite_asso: "Transaction",
                date_creation: new Date(),
                date_modification: new Date(),
            });
        }

        // Enregistrer cette action dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: req.user.id,
            action_id: action.id_action,
        });

        res.status(200).json({ message: "Transaction supprimée avec succès" });
    } catch (error) {
        console.error("Erreur lors de la suppression de la transaction:", error);
        res.status(500).json({ error: "Erreur lors de la suppression de la transaction" });
    }
};
