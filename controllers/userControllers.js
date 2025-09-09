const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/Utilisateur.js');
const Action = require('../models/t_action.js');
const HistoriqueAction = require('../models/HistoriqueAction.js');
const UtilisateurAction = require('../models/UtilisateurAction'); 




exports.createUser = async (req, res) => {
  try {
      const { nom, prenom, e_mail, statut, adresse, role, m_pass, photo } = req.body;

      // Hachage du mot de passe avec bcrypt (10 salt rounds)
      const hashedPassword = await bcrypt.hash(m_pass, 10);

      // Création de l'utilisateur avec le mot de passe haché
      const newUser = await Utilisateur.create({
          nom,
          prenom,
          e_mail, 
          statut,
          adresse,
          m_pass: hashedPassword,
          role,
          photo,
          date_inscription: new Date(),
      });

      // Création d'une action "Ajouter utilisateur" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: 'Ajouter utilisateur' } });
      if (!action) {
          action = await Action.create({
              action_name: 'Ajouter utilisateur',
              action_description: 'Ajout d\'un nouvel utilisateur',
              permission: 'create',
              active: "activé",
              entite_asso: 'Utilisateur',
              date_creation: new Date(),
              date_modification: new Date()
          });
      }

      // Enregistrer cette action dans l'historique
      await HistoriqueAction.create({
          utilisateur_id: newUser.id,
          action_id: action.id_action
      });

      res.status(201).json(newUser);
  } catch (error) {
      console.error('Erreur lors de la création de l\'utilisateur:', error);
      res.status(500).json({ error: 'Erreur lors de la création de l\'utilisateur' });
  }
};


// Modifier un utilisateur
exports.updateUser = async (req, res) => {
  const userId = req.params.id;
  const { nom, prenom, e_mail, statut, adresse, role,   m_pass, photo } = req.body;
     // Hachage du mot de passe avec bcrypt (10 salt rounds)
     const hashedPassword = await bcrypt.hash(m_pass, 10);

  try {
      const user = await Utilisateur.findByPk(userId);
      if (!user) {
          return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      // Mise à jour des données de l'utilisateur
      user.nom = nom || user.nom;
      user.prenom = prenom || user.prenom;
      user.e_mail = e_mail || user.e_mail;
      user.statut = statut || user.statut;
      user.adresse = adresse || user.adresse;
      user.role = role || user.role;
      user.m_pass = hashedPassword || user.hashedPassword;
      user.photo = photo || user.photo;
      
     
      await user.save();

      // Création d'une action "Modifier utilisateur" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: 'Modifier utilisateur' } });
      if (!action) {
          action = await Action.create({
              action_name: 'Modifier utilisateur',
              action_description: 'Modification des informations d\'un utilisateur',
              permission: 'update',
              active: 1,
              entite_asso: 'Utilisateur',
              date_creation: new Date(),
              date_modification: new Date()
          });
      }

      // Enregistrer cette action dans l'historique
      await HistoriqueAction.create({
          utilisateur_id: user.id,
          action_id: action.id_action
      });

      res.json(user);
  } catch (error) {
      res.status(500).json({ error: 'Erreur lors de la modification de l\'utilisateur' });
  }
};


// Supprimer un utilisateur
exports.deleteUser = async (req, res) => {
  const userId = req.params.id;

  try {
      const user = await Utilisateur.findByPk(userId);
      if (!user) {
          return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      // Supprimer l'utilisateur
      await user.destroy();

      // Création d'une action "Supprimer utilisateur" si elle n'existe pas
      let action = await Action.findOne({ where: { action_name: 'Supprimer utilisateur' } });
      if (!action) {
          action = await Action.create({
              action_name: 'Supprimer utilisateur',
              action_description: 'Suppression d\'un utilisateur',
              permission: 'delete',
              active: 1,
              entite_asso: 'Utilisateur',
              date_creation: new Date(),
              date_modification: new Date()
          });
      }

      // Enregistrer cette action dans l'historique
      await HistoriqueAction.create({
          utilisateur_id: user.id,
          action_id: action.id_action
      });

      res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
      res.status(500).json({ error: 'Erreur lors de la suppression de l\'utilisateur' });
  }
};
// Assigner plusieurs actions à un utilisateur
exports.assignActionsToUser = async (req, res) => {
    const userId = req.params.id;
    const { action_ids } = req.body;
  
    if (!Array.isArray(action_ids) || action_ids.length === 0) {
      return res.status(400).json({ error: 'Aucune action à assigner' });
    }
  
    try {
      // Vérification si toutes les actions existent
      const actions = await Action.findAll({
        where: {
          id_action: action_ids
        }
      });
  
      if (actions.length !== action_ids.length) {
        return res.status(404).json({ error: 'Certaines actions n\'ont pas été trouvées' });
      }
  
      // Créer les entrées dans la table UtilisateurAction
      const assignations = action_ids.map(action_id => ({
        utilisateur_id: userId,
        action_id,
        date_assignation: new Date(),
      }));
  
      await UtilisateurAction.bulkCreate(assignations);
  
      // Création d'une action "ssignations des actions" si elle n'existe pas
      // Créer les entrées dans la table UtilisateurAction


// Trouver ou créer l'action spécifique "Assignations des actions"
let action = await Action.findOne({ where: { action_name: 'Assignations des actions' } });
if (!action) {
    action = await Action.create({
        action_name: 'Assignations des actions',
        action_description: `Action assignée à l'utilisateur ${userId}`,
        permission: 'AssignerAction',
        active: 1,
        entite_asso: 'utilisateuraction',
        date_creation: new Date(),
        date_modification: new Date()
    });
}

// Enregistrer cette action unique dans l'historique
await HistoriqueAction.create({
    utilisateur_id: userId,
    action_id: action.id_action, // ID de l'action "Assignations des actions"
    date_action: new Date(),
    active: 1
});

res.json({ message: "Actions assignées avec succès à l'utilisateur et enregistrées dans l'historique." });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erreur lors de l\'assignation des actions à l\'utilisateur' });
    }
  };
  


// Désactiver plusieurs actions pour un utilisateur
exports.removeActionsFromUser = async (req, res) => {
    const userId = req.params.id;
    const { action_ids } = req.body;

    if (!Array.isArray(action_ids) || action_ids.length === 0) {
        return res.status(400).json({ error: 'Aucune action à retirer' });
    }

    try {
        const actionsAssignées = await UtilisateurAction.findAll({
            where: {
                utilisateur_id: userId,
                action_id: action_ids,
                active: true
            }
        });

        if (actionsAssignées.length === 0) {
            return res.status(404).json({ error: 'Aucune action trouvée ou déjà désactivée' });
        }

        await UtilisateurAction.update(
            { active: false },
            {
                where: {
                    utilisateur_id: userId,
                    action_id: action_ids
                }
            }
        );

        // Vérifier si l'action "Retrait action" existe déjà
        let actionRetrait = await Action.findOne({
            where: { action_name: 'Retrait action' }
        });

        // Si elle n'existe pas, la créer
        if (!actionRetrait) {
            actionRetrait = await Action.create({
                action_name: 'Retrait action',
                action_description: `Retrait des actions pour l'utilisateur ${userId}`,
                permission: 'RetirerAction',
                active: 1,
                entite_asso: 'utilisateuraction',
                date_creation: new Date(),
                date_modification: new Date()
            });
        }

        // Maintenant qu'on est sûr que l'action "Retrait action" existe bien, on l'ajoute dans l'historique
        await HistoriqueAction.create({
            utilisateur_id: userId,
          
            action_id: actionRetrait.id_action, // L'ID est maintenant bien défini
            date_action: new Date(),
            active: true
        });

        res.json({ message: 'Actions retirées et enregistrées avec succès dans l\'historique.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la suppression des actions de l\'utilisateur' });
    }
};

  

// Désactiver un utilisateur et enregistrer l'action dans l'historique
exports.disableUser = async (req, res) => {
  const userId = req.params.id;  // ID de l'utilisateur à désactiver

  try {
      const user = await Utilisateur.findByPk(userId);
      if (!user) {
          return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      // Désactiver l'utilisateur en changeant son statut
      user.statut = 'désactivé';  // Mettre à jour le statut en "désactivé"
      await user.save();

      // Récupérer l'action "Désactivation de l'utilisateur"
      let action = await Action.findOne({ where: { action_name: 'Désactivation de l\'utilisateur' } });
      if (!action) {
          // Créer l'action si elle n'existe pas
          action = await Action.create({
              action_name: 'Désactivation de l\'utilisateur',
              action_description: 'Désactivation d\'un utilisateur',
              permission: 'update',
              active: 1,
              entite_asso: 'Utilisateur',
              date_creation: new Date(),
              date_modification: new Date()
          });
      }

      // Enregistrer l'action dans l'historique
      await HistoriqueAction.create({
          utilisateur_id: userId,
          action_id: action.id_action
      });

      res.json({ message: 'Utilisateur désactivé avec succès' });
  } catch (error) {
      res.status(500).json({ error: 'Erreur lors de la désactivation de l\'utilisateur' });
  }
};


// Afficher les détails d'un utilisateur et enregistrer l'action dans l'historique
exports.getUserDetails = async (req, res) => {
  const userId = req.params.id;  // ID de l'utilisateur à récupérer

  try {
      const user = await Utilisateur.findByPk(userId);
      if (!user) {
          return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      // Récupérer l'action "Consultation des détails de l'utilisateur"
      let action = await Action.findOne({ where: { action_name: 'Consultation des détails de l\'utilisateur' } });
      if (!action) {
          // Créer l'action si elle n'existe pas
          action = await Action.create({
              action_name: 'Consultation des détails de l\'utilisateur',
              action_description: 'Consultation des informations détaillées d\'un utilisateur',
              permission: 'read',
              active: 1,
              entite_asso: 'Utilisateur',
              date_creation: new Date(),
              date_modification: new Date()
          });
      }

      // Enregistrer l'action dans l'historique
      await HistoriqueAction.create({
          utilisateur_id: userId,
          action_id: action.id_action
      });

      res.json(user);
  } catch (error) {
      res.status(500).json({ error: 'Erreur lors de la récupération des détails de l\'utilisateur' });
  }
};

// Afficher tous les utilisateurs et enregistrer l'action dans l'historique
exports.getAllUsers = async (req, res) => {
    try {
      const users = await Utilisateur.findAll();
  
      // Récupérer l'action "Consultation de la liste des utilisateurs"
      let action = await Action.findOne({ where: { action_name: 'Consultation de la liste des utilisateurs' } });
      if (!action) {
        // Créer l'action si elle n'existe pas
        action = await Action.create({
          action_name: 'Consultation de la liste des utilisateurs',
          action_description: 'Consultation de la liste complète des utilisateurs',
          permission: 'read',
          active: 1,
          entite_asso: 'Utilisateur',
          date_creation: new Date(),
          date_modification: new Date()
        });
      }
  
      // Enregistrer l'action dans l'historique seulement si req.user est défini
      if (req.user && req.user.id) {
        await HistoriqueAction.create({
          utilisateur_id: req.user.id,
          action_id: action.id_action
        });
      } else {
        console.warn("Aucun utilisateur authentifié, l'action n'est pas enregistrée dans l'historique.");
      }
  
      res.json(users);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erreur lors de la récupération des utilisateurs' });
    }
  };
  





// Connexion d'un utilisateur
exports.login = async (req, res) => {
    console.log('Requête de login reçue');
    const { e_mail, m_pass } = req.body;
    console.log(`Email reçu: ${e_mail}`);

    try {
        // Recherche de l'utilisateur dans la base de données
        console.log('Recherche de l\'utilisateur dans la base de données...');
        const user = await Utilisateur.findOne({ where: { e_mail: e_mail } });
        if (!user) {
            console.log('Utilisateur non trouvé pour l\'email:', e_mail);
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }
        console.log('Utilisateur trouvé:', user);

        // Vérification du mot de passe
        console.log('Vérification du mot de passe...');
        const isValid = await bcrypt.compare(m_pass, user.m_pass);
        console.log('Résultat de la comparaison de mot de passe:', isValid);
        if (!isValid) {
            console.log('Mot de passe incorrect pour l\'utilisateur:', m_pass);
            return res.status(401).json({ error: 'Mot de passe incorrect' });
        }

        // Génération du token JWT
        console.log('Génération du token JWT...');
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        console.log('Token généré:', token);

        // Récupérer l'action "Connexion réussie" ou la créer si elle n'existe pas
        console.log('Recherche de l\'action "Connexion réussie"...');
        let action = await Action.findOne({ where: { action_name: 'Connexion réussie' } });
        if (!action) {
            console.log('Aucune action "Connexion réussie" trouvée, création...');
            action = await Action.create({
                action_name: 'Connexion réussie',
                action_description: 'Utilisateur connecté avec succès',
                permission: 'read',
                active: 1,
                entite_asso: 'Utilisateur',
                date_creation: new Date(),
                date_modification: new Date()
            });
            console.log('Action créée:', action);
        } else {
            console.log('Action "Connexion réussie" trouvée:', action);
        }

        // Enregistrement de l'action dans l'historique de l'utilisateur
        console.log('Enregistrement de l\'action dans l\'historique...');
        await HistoriqueAction.create({
            utilisateur_id: user.id,
            action_id: action.id_action
        });
        console.log('Action enregistrée dans l\'historique');

        // Retourner le token de connexion
        console.log('Connexion réussie, envoi du token...');
        res.json({ token });
    } catch (error) {
        console.error('Erreur lors de la connexion de l\'utilisateur:', error);
        res.status(500).json({ error: 'Erreur lors de la connexion de l\'utilisateur' });
    }
};
