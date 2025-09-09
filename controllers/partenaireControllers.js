const { Partenaire, Action, HistoriqueAction } = require('../models');
const jwt = require('jsonwebtoken');

exports.createPartenaire = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    // Récupérer les données du partenaire
    const { nom, type, description, contact, adresse, siteweb } = req.body;

    // Créer le partenaire
    const partenaire = await Partenaire.create({
      nom,
      type,
      description,
      contact,
      adresse,
      siteweb
    });

    // Enregistrer l'action dans la table Action
    const action = await Action.create({
      action_name: 'Créer un partenaire',
      action_description: 'Ajout d’un nouveau partenaire',
      permission: 'create',
      entite_asso: 'Partenaire',
      date_creation: new Date()
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id,
      id_utilisateur: utilisateur_id
    });

    res.status(201).json({
      message: 'Partenaire créé avec succès.',
      partenaire
    });
  } catch (error) {
    console.error('Erreur lors de la création du partenaire :', error);
    res.status(500).json({ error: 'Erreur lors de la création du partenaire.' });
  }
};

exports.getAllPartenaires = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      // Récupérer tous les partenaires
      const partenaires = await Partenaire.findAll();
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Consulter les partenaires',
        action_description: 'Consultation de la liste des partenaires',
        permission: 'read',
        entite_asso: 'Partenaire',
        date_creation: new Date()
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id
      });
  
      res.status(200).json(partenaires);
    } catch (error) {
      console.error('Erreur lors de la récupération des partenaires :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération des partenaires.' });
    }
  };
  

  exports.getPartenaireById = async (req, res) => {
    try {
      // Vérifier si l'utilisateur est connecté
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const utilisateur_id = decoded.id;
  
      const { id } = req.params;
      const partenaire = await Partenaire.findByPk(id);
  
      if (!partenaire) {
        return res.status(404).json({ error: 'Partenaire non trouvé.' });
      }
  
      // Enregistrer l'action dans la table Action
      const action = await Action.create({
        action_name: 'Consulter un partenaire',
        action_description: `Consultation des détails du partenaire ID: ${id}`,
        permission: 'read',
        entite_asso: 'Partenaire',
        date_creation: new Date()
      });
  
      // Enregistrer l'action dans HistoriqueAction
      await HistoriqueAction.create({
        id_action: action.id,
        id_utilisateur: utilisateur_id
      });
  
      res.status(200).json(partenaire);
    } catch (error) {
      console.error('Erreur lors de la récupération du partenaire :', error);
      res.status(500).json({ error: 'Erreur lors de la récupération du partenaire.' });
    }
  };
  

exports.updatePartenaire = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    const { id } = req.params;
    const { nom, type, description, contact, adresse, siteweb } = req.body;

    const partenaire = await Partenaire.findByPk(id);
    if (!partenaire) {
      return res.status(404).json({ error: 'Partenaire non trouvé.' });
    }

    // Mettre à jour le partenaire
    await partenaire.update({ nom, type, description, contact, adresse, siteweb });

    // Enregistrer l'action dans Action
    const action = await Action.create({
      action_name: 'Modifier un partenaire',
      action_description: `Mise à jour du partenaire ${id}`,
      permission: 'update',
      entite_asso: 'Partenaire',
      date_modif: new Date()
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id,
      id_utilisateur: utilisateur_id
    });

    res.status(200).json({ message: 'Partenaire mis à jour avec succès.', partenaire });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du partenaire :', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du partenaire.' });
  }
};

exports.deletePartenaire = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est connecté
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur_id = decoded.id;

    const { id } = req.params;
    const partenaire = await Partenaire.findByPk(id);

    if (!partenaire) {
      return res.status(404).json({ error: 'Partenaire non trouvé.' });
    }

    await partenaire.destroy();

    // Enregistrer l'action dans Action
    const action = await Action.create({
      action_name: 'Supprimer un partenaire',
      action_description: `Suppression du partenaire ${id}`,
      permission: 'delete',
      entite_asso: 'Partenaire',
      date_creation: new Date()
    });

    // Enregistrer l'action dans HistoriqueAction
    await HistoriqueAction.create({
      id_action: action.id,
      id_utilisateur: utilisateur_id
    });

    res.status(200).json({ message: 'Partenaire supprimé avec succès.' });
  } catch (error) {
    console.error('Erreur lors de la suppression du partenaire :', error);
    res.status(500).json({ error: 'Erreur lors de la suppression du partenaire.' });
  }
};
