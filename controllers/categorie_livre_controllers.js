const { CategorieLivre, Action, HistoriqueAction } = require('../models');


// Créer une catégorie
exports.createCategory = async (req, res) => {
  try {
    const { nom, description, statut } = req.body;

    // Création de la nouvelle catégorie
    const newCategory = await CategorieLivre.create({
      nom,
      description,
      statut: statut || 'actif', // Si le statut n'est pas fourni, par défaut il est 'actif'
      date_ajout: new Date(),
    });

    // Créer une action "Ajouter catégorie" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Ajouter catégorie' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Ajouter catégorie',
        action_description: 'Ajout d\'une nouvelle catégorie',
        permission: 'create',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      entite_id: newCategory.id_categorie,
      description: newCategory.description,
      date_action: new Date(),
    });

    res.status(201).json(newCategory);
  } catch (error) {
    console.error('Erreur lors de la création de la catégorie:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la catégorie' });
  }
};

// Mettre à jour une catégorie
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, description, statut } = req.body;

    // Vérifier si la catégorie existe
    const category = await CategorieLivre.findByPk(id);
    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }

    // Mise à jour des informations de la catégorie
    category.nom = nom;
    category.description = description;
    category.statut = statut;
    category.date_modif = new Date();

    await category.save();

    // Créer une action "Modifier catégorie" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Modifier catégorie' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Modifier catégorie',
        action_description: 'Modification d\'une catégorie',
        permission: 'update',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      entite_id: category.id_categorie,
      description: category.description,
      date_action: new Date(),
    });

    res.status(200).json(category);
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la catégorie:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de la catégorie' });
  }
};

// Supprimer une catégorie
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier si la catégorie existe
    const category = await CategorieLivre.findByPk(id);
    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }

    // Créer une action "Supprimer catégorie" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Supprimer catégorie' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Supprimer catégorie',
        action_description: 'Suppression d\'une catégorie',
        permission: 'delete',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      entite_id: category.id_categorie,
      description: category.description,
      date_action: new Date(),
    });

    // Supprimer la catégorie
    await category.destroy();

    res.status(200).json({ message: 'Catégorie supprimée' });
  } catch (error) {
    console.error('Erreur lors de la suppression de la catégorie:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression de la catégorie' });
  }
};


// Afficher tous les catégories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await CategorieLivre.findAll();
    
    // Créer une action "Afficher toutes les catégories" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Afficher toutes les catégories' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Afficher toutes les catégories',
        action_description: 'Affichage de toutes les catégories de livres',
        permission: 'read',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      description: 'Affichage de toutes les catégories',
      date_action: new Date(),
    });

    res.status(200).json(categories);
  } catch (error) {
    console.error('Erreur lors de l\'affichage des catégories:', error);
    res.status(500).json({ error: 'Erreur lors de l\'affichage des catégories' });
  }
};

// Afficher les détails d'une catégorie
exports.getCategoryDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await CategorieLivre.findByPk(id);

    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }

    // Créer une action "Afficher détails catégorie" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Afficher détails catégorie' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Afficher détails catégorie',
        action_description: 'Affichage des détails d\'une catégorie de livre',
        permission: 'read',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      entite_id: category.id_categorie,
      description: `Détails de la catégorie: ${category.nom}`,
      date_action: new Date(),
    });

    res.status(200).json(category);
  } catch (error) {
    console.error('Erreur lors de l\'affichage des détails de la catégorie:', error);
    res.status(500).json({ error: 'Erreur lors de l\'affichage des détails de la catégorie' });
  }
};

// Activer une catégorie
exports.activateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await CategorieLivre.findByPk(id);

    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }

    // Mettre à jour le statut de la catégorie pour "actif"
    category.statut = 'actif';
    await category.save();

    // Créer une action "Activer catégorie" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Activer catégorie' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Activer catégorie',
        action_description: 'Activation d\'une catégorie de livre',
        permission: 'update',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      entite_id: category.id_categorie,
      description: `Activation de la catégorie: ${category.nom}`,
      date_action: new Date(),
    });

    res.status(200).json({ message: 'Catégorie activée avec succès' });
  } catch (error) {
    console.error('Erreur lors de l\'activation de la catégorie:', error);
    res.status(500).json({ error: 'Erreur lors de l\'activation de la catégorie' });
  }
};

// Désactiver une catégorie
exports.deactivateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await CategorieLivre.findByPk(id);

    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }

    // Mettre à jour le statut de la catégorie pour "inactif"
    category.statut = 'inactif';
    await category.save();

    // Créer une action "Désactiver catégorie" si elle n'existe pas
    let action = await Action.findOne({ where: { action_name: 'Désactiver catégorie' } });
    if (!action) {
      action = await Action.create({
        action_name: 'Désactiver catégorie',
        action_description: 'Désactivation d\'une catégorie de livre',
        permission: 'update',
        active: "activé",
        entite_asso: 'CategorieLivre',
        date_creation: new Date(),
        date_modification: new Date(),
      });
    }

    // Enregistrer cette action dans l'historique
    await HistoriqueAction.create({
      action_id: action.id_action,
      entite_asso: 'CategorieLivre',
      entite_id: category.id_categorie,
      description: `Désactivation de la catégorie: ${category.nom}`,
      date_action: new Date(),
    });

    res.status(200).json({ message: 'Catégorie désactivée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la désactivation de la catégorie:', error);
    res.status(500).json({ error: 'Erreur lors de la désactivation de la catégorie' });
  }
};
