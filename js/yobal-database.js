/**
 * YOBAL - Base de données mockée
 * 
 * Cette base de données simule un système multi-profils où :
 * - Un utilisateur de base (client) peut créer des profils livreur ou point relais
 * - Chaque profil est une entité SÉPARÉE avec ses propres données
 * - Le client standard reste intact même après création d'autres profils
 */

(function () {
  'use strict';

  // Clé de stockage
  var DB_KEY = 'yobalDatabase';

  // Structure de la base de données
  var defaultDatabase = {
    // Utilisateur de base connecté (le client standard)
    currentClientId: null,

    // Tous les profils (clients, livreurs, points relais)
    profiles: [],

    // Colis
    parcels: [],

    // Tournées
    tours: [],

    // Notifications
    notifications: []
  };

  /**
   * Charger la base de données depuis localStorage
   */
  function loadDatabase() {
    var stored = localStorage.getItem(DB_KEY);
    if (stored) {
      try {
        var db = JSON.parse(stored);
        // S'assurer que tous les champs existent (migration)
        if (!db.tours) db.tours = [];
        if (!db.parcels) db.parcels = [];
        if (!db.profiles) db.profiles = [];
        if (!db.notifications) db.notifications = [];
        return db;
      } catch (e) {
        console.error('Erreur lors du chargement de la BD:', e);
      }
    }
    return JSON.parse(JSON.stringify(defaultDatabase));
  }

  /**
   * Sauvegarder la base de données
   */
  function saveDatabase(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  /**
   * Initialiser la base de données avec des données de test
   */
  function initializeDatabase() {
    var db = loadDatabase();

    // Si déjà initialisée, ne rien faire
    if (db.profiles.length > 0) return db;

    // Créer le profil client de base
    var clientProfile = {
      id: 'client_' + Date.now(),
      type: 'client',
      email: 'amadou@yobal.sn',
      phone: '+221 77 123 45 67',
      firstName: 'Amadou',
      lastName: 'Diallo',
      createdAt: new Date().toISOString(),

      // Le client peut avoir des profils liés
      linkedProfiles: {
        driverId: null,
        relayId: null
      }
    };

    db.profiles.push(clientProfile);
    db.currentClientId = clientProfile.id;

    saveDatabase(db);
    return db;
  }

  // =====================
  // Gestion des profils
  // =====================

  /**
   * Récupérer le profil client actuel
   */
  function getCurrentClient() {
    var db = loadDatabase();
    return db.profiles.find(function (p) { return p.id === db.currentClientId; });
  }

  /**
   * Récupérer un profil par son ID
   */
  function getProfileById(profileId) {
    var db = loadDatabase();
    return db.profiles.find(function (p) { return p.id === profileId; });
  }

  /**
   * Récupérer tous les profils d'un certain type
   */
  function getProfilesByType(type) {
    var db = loadDatabase();
    return db.profiles.filter(function (p) { return p.type === type; });
  }

  /**
   * Créer un profil livreur (lié au client actuel)
   */
  function createDriverProfile(driverData) {
    var db = loadDatabase();
    var client = getCurrentClient();

    if (!client) {
      console.error('Aucun client connecté');
      return null;
    }

    // Vérifier si un profil livreur existe déjà pour ce client
    if (client.linkedProfiles.driverId) {
      console.warn('Un profil livreur existe déjà pour ce client');
      return getProfileById(client.linkedProfiles.driverId);
    }

    var driverProfile = {
      id: 'driver_' + Date.now(),
      type: 'driver',
      linkedClientId: client.id,
      status: 'pending', // pending, approved, rejected
      createdAt: new Date().toISOString(),

      // Données personnelles
      firstName: driverData.personal.firstName,
      lastName: driverData.personal.lastName,
      email: driverData.personal.email || client.email,
      phone: driverData.personal.phone || client.phone,
      birthDate: driverData.personal.birthDate,
      address: driverData.personal.address,

      // Véhicule
      vehicle: {
        type: driverData.vehicle.type,
        brand: driverData.vehicle.brand,
        model: driverData.vehicle.model,
        year: driverData.vehicle.year,
        plate: driverData.vehicle.plate
      },

      // Documents
      documents: driverData.documents || {},
      documentsValidation: {},

      // Statistiques
      stats: {
        totalDeliveries: 0,
        totalEarnings: 0,
        rating: 0,
        completedTours: 0
      }
    };

    db.profiles.push(driverProfile);

    // Mettre à jour le lien dans le profil client
    var clientIndex = db.profiles.findIndex(function (p) { return p.id === client.id; });
    db.profiles[clientIndex].linkedProfiles.driverId = driverProfile.id;

    saveDatabase(db);

    return driverProfile;
  }

  /**
   * Créer un profil point relais (lié au client actuel)
   */
  function createRelayProfile(relayData) {
    var db = loadDatabase();
    var client = getCurrentClient();

    if (!client) {
      console.error('Aucun client connecté');
      return null;
    }

    // Vérifier si un profil point relais existe déjà pour ce client
    if (client.linkedProfiles.relayId) {
      console.warn('Un profil point relais existe déjà pour ce client');
      return getProfileById(client.linkedProfiles.relayId);
    }

    var relayProfile = {
      id: 'relay_' + Date.now(),
      type: 'relay',
      linkedClientId: client.id,
      status: 'pending', // pending, approved, rejected
      createdAt: new Date().toISOString(),

      // Données du gérant
      manager: {
        firstName: relayData.manager.firstName,
        lastName: relayData.manager.lastName,
        phone: relayData.manager.phone,
        email: relayData.manager.email
      },

      // Données du commerce
      commerce: {
        name: relayData.commerce.name,
        type: relayData.commerce.type,
        typeName: relayData.commerce.typeName
      },

      // Adresse
      address: relayData.address || {},

      // Documents
      documents: relayData.documents || {},
      documentsValidation: {},

      // Statistiques
      stats: {
        totalParcelsReceived: 0,
        totalParcelsCollected: 0,
        totalCommissions: 0
      }
    };

    db.profiles.push(relayProfile);

    // Mettre à jour le lien dans le profil client
    var clientIndex = db.profiles.findIndex(function (p) { return p.id === client.id; });
    db.profiles[clientIndex].linkedProfiles.relayId = relayProfile.id;

    saveDatabase(db);

    return relayProfile;
  }

  /**
   * Récupérer le profil livreur du client actuel
   */
  function getLinkedDriverProfile() {
    var client = getCurrentClient();
    if (!client || !client.linkedProfiles.driverId) return null;
    return getProfileById(client.linkedProfiles.driverId);
  }

  /**
   * Récupérer le profil point relais du client actuel
   */
  function getLinkedRelayProfile() {
    var client = getCurrentClient();
    if (!client || !client.linkedProfiles.relayId) return null;
    return getProfileById(client.linkedProfiles.relayId);
  }

  /**
   * Mettre à jour le statut d'un profil (pour l'admin)
   */
  function updateProfileStatus(profileId, newStatus) {
    var db = loadDatabase();
    var profileIndex = db.profiles.findIndex(function (p) { return p.id === profileId; });

    if (profileIndex === -1) return null;

    db.profiles[profileIndex].status = newStatus;
    db.profiles[profileIndex].updatedAt = new Date().toISOString();

    if (newStatus === 'approved') {
      db.profiles[profileIndex].validatedAt = new Date().toISOString();
    }

    saveDatabase(db);

    return db.profiles[profileIndex];
  }

  /**
   * Mettre à jour la validation d'un document
   */
  function updateDocumentValidation(profileId, docKey, status, reason) {
    var db = loadDatabase();
    var profileIndex = db.profiles.findIndex(function (p) { return p.id === profileId; });

    if (profileIndex === -1) return null;

    if (!db.profiles[profileIndex].documentsValidation) {
      db.profiles[profileIndex].documentsValidation = {};
    }

    db.profiles[profileIndex].documentsValidation[docKey] = {
      status: status,
      reason: reason || null,
      updatedAt: new Date().toISOString()
    };

    saveDatabase(db);

    return db.profiles[profileIndex];
  }

  /**
   * Vérifier si tous les documents d'un profil sont validés
   */
  function areAllDocumentsValidated(profileId) {
    var profile = getProfileById(profileId);
    if (!profile) return false;

    var requiredDocs = profile.type === 'driver'
      ? ['carte-identite-recto', 'carte-identite-verso', 'permis', 'carte-grise']
      : ['registre-commerce', 'carte-identite-recto', 'carte-identite-verso', 'photo-commerce'];

    var validation = profile.documentsValidation || {};

    for (var i = 0; i < requiredDocs.length; i++) {
      var docKey = requiredDocs[i];
      if (!validation[docKey] || validation[docKey].status !== 'validated') {
        return false;
      }
    }

    return true;
  }

  // =====================
  // Gestion des colis
  // =====================

  /**
   * Créer un colis (par le client)
   */
  function createParcel(parcelData) {
    var db = loadDatabase();
    var client = getCurrentClient();

    var parcel = {
      id: 'parcel_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      trackingNumber: 'YB-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      status: 'created',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),

      senderId: client ? client.id : null,
      sender: {
        name: client ? client.firstName + ' ' + client.lastName : 'Client',
        phone: client ? client.phone : ''
      },

      recipient: parcelData.recipient,
      items: parcelData.items || [],
      deliveryType: parcelData.deliveryType || 'relay',
      size: parcelData.size || 'M',
      price: parcelData.price || 2500,

      assignedDriverId: null,
      tourId: null,

      statusHistory: [
        { status: 'created', timestamp: new Date().toISOString(), note: 'Colis créé' }
      ]
    };

    db.parcels.push(parcel);

    // Créer automatiquement une tournée
    createOrUpdateTour(db, parcel);

    saveDatabase(db);

    return parcel;
  }

  /**
   * Créer une nouvelle tournée pour chaque colis
   * Chaque colis est une mission séparée pour le livreur
   */
  function createOrUpdateTour(db, parcel) {
    // S'assurer que tours existe
    if (!db.tours) {
      db.tours = [];
    }

    // Créer une nouvelle tournée pour ce colis
    // Chaque colis = une mission séparée visible par le livreur
    db.tours.push({
      id: 'tour_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      status: 'pending',
      createdAt: new Date().toISOString(),
      parcelIds: [parcel.id],
      totalParcels: 1,
      assignedDriverId: null,
      estimatedEarnings: parcel.price || 1500,
      estimatedDuration: '30 min',
      area: 'Dakar'
    });

  }

  /**
   * Récupérer les colis du client actuel
   */
  function getClientParcels() {
    var db = loadDatabase();
    var client = getCurrentClient();
    if (!client) return [];

    return db.parcels.filter(function (p) {
      return p.senderId === client.id;
    });
  }

  /**
   * Récupérer un colis par ID
   */
  function getParcelById(parcelId) {
    var db = loadDatabase();
    return db.parcels.find(function (p) { return p.id === parcelId; });
  }

  /**
   * Mettre à jour le statut d'un colis
   */
  function updateParcelStatus(parcelId, newStatus, note) {
    var db = loadDatabase();
    var parcelIndex = db.parcels.findIndex(function (p) { return p.id === parcelId; });

    if (parcelIndex === -1) return null;

    db.parcels[parcelIndex].status = newStatus;
    db.parcels[parcelIndex].updatedAt = new Date().toISOString();
    db.parcels[parcelIndex].statusHistory.push({
      status: newStatus,
      timestamp: new Date().toISOString(),
      note: note || ''
    });

    saveDatabase(db);

    return db.parcels[parcelIndex];
  }

  // =====================
  // Gestion des tournées
  // =====================

  /**
   * Récupérer les tournées disponibles
   */
  function getAvailableTours() {
    var db = loadDatabase();
    return db.tours.filter(function (t) {
      return t.status === 'pending' && !t.assignedDriverId;
    });
  }

  /**
   * Récupérer les tournées d'un livreur
   */
  function getDriverTours(driverId) {
    var db = loadDatabase();
    return db.tours.filter(function (t) {
      return t.assignedDriverId === driverId;
    });
  }

  /**
   * Accepter une tournée
   */
  function acceptTour(tourId, driverId) {
    var db = loadDatabase();
    var tourIndex = db.tours.findIndex(function (t) { return t.id === tourId; });

    if (tourIndex === -1) return null;

    db.tours[tourIndex].assignedDriverId = driverId;
    db.tours[tourIndex].status = 'assigned';
    db.tours[tourIndex].assignedAt = new Date().toISOString();

    // Mettre à jour les colis
    db.tours[tourIndex].parcelIds.forEach(function (parcelId) {
      var parcelIndex = db.parcels.findIndex(function (p) { return p.id === parcelId; });
      if (parcelIndex !== -1) {
        db.parcels[parcelIndex].assignedDriverId = driverId;
        db.parcels[parcelIndex].status = 'awaiting_pickup';
        db.parcels[parcelIndex].statusHistory.push({
          status: 'awaiting_pickup',
          timestamp: new Date().toISOString(),
          note: 'Livreur assigné'
        });
      }
    });

    saveDatabase(db);

    return db.tours[tourIndex];
  }

  /**
   * Démarrer une tournée
   */
  function startTour(tourId) {
    var db = loadDatabase();
    var tourIndex = db.tours.findIndex(function (t) { return t.id === tourId; });

    if (tourIndex === -1) return null;

    db.tours[tourIndex].status = 'in_progress';
    db.tours[tourIndex].startedAt = new Date().toISOString();

    // Mettre à jour les colis
    db.tours[tourIndex].parcelIds.forEach(function (parcelId) {
      var parcelIndex = db.parcels.findIndex(function (p) { return p.id === parcelId; });
      if (parcelIndex !== -1) {
        db.parcels[parcelIndex].status = 'in_transit';
        db.parcels[parcelIndex].statusHistory.push({
          status: 'in_transit',
          timestamp: new Date().toISOString(),
          note: 'En cours de livraison'
        });
      }
    });

    saveDatabase(db);

    return db.tours[tourIndex];
  }

  /**
   * Terminer une tournée
   * Note: Pour les colis avec point relais, le statut reste "at_relay" jusqu'à remise au client
   * Pour les colis en livraison directe, le statut passe à "delivered"
   */
  function completeTour(tourId) {
    var db = loadDatabase();
    var tourIndex = db.tours.findIndex(function (t) { return t.id === tourId; });

    if (tourIndex === -1) return null;

    db.tours[tourIndex].status = 'completed';
    db.tours[tourIndex].completedAt = new Date().toISOString();

    // Mettre à jour les colis selon leur type de livraison
    db.tours[tourIndex].parcelIds.forEach(function (parcelId) {
      var parcelIndex = db.parcels.findIndex(function (p) { return p.id === parcelId; });
      if (parcelIndex !== -1) {
        var parcel = db.parcels[parcelIndex];
        
        // Si livraison via point relais, le colis reste en "at_relay"
        // Si livraison directe, le colis passe à "delivered"
        if (parcel.deliveryType !== 'relay') {
          db.parcels[parcelIndex].status = 'delivered';
          db.parcels[parcelIndex].statusHistory.push({
            status: 'delivered',
            timestamp: new Date().toISOString(),
            note: 'Colis livré au destinataire'
          });
        }
        // Pour les colis relais, le statut est déjà "at_relay" (mis à jour lors du scan)
      }
    });

    // Mettre à jour les stats du livreur
    var driverId = db.tours[tourIndex].assignedDriverId;
    var driverIndex = db.profiles.findIndex(function (p) { return p.id === driverId; });
    if (driverIndex !== -1) {
      db.profiles[driverIndex].stats.totalDeliveries += db.tours[tourIndex].totalParcels;
      db.profiles[driverIndex].stats.totalEarnings += db.tours[tourIndex].estimatedEarnings;
      db.profiles[driverIndex].stats.completedTours += 1;
    }

    saveDatabase(db);

    return db.tours[tourIndex];
  }

  // =====================
  // Admin
  // =====================

  /**
   * Récupérer tous les profils pour l'admin
   */
  function getAllProfiles() {
    var db = loadDatabase();
    return db.profiles;
  }

  /**
   * Récupérer tous les colis
   */
  function getAllParcels() {
    var db = loadDatabase();
    return db.parcels;
  }

  /**
   * Récupérer toutes les tournées
   */
  function getAllTours() {
    var db = loadDatabase();
    return db.tours;
  }

  // =====================
  // Constantes de statut
  // =====================

  var PARCEL_STATUS = {
    CREATED: 'created',
    AWAITING_PICKUP: 'awaiting_pickup',
    PICKED_UP: 'picked_up',
    IN_TRANSIT: 'in_transit',
    AT_RELAY: 'at_relay',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
  };

  var STATUS_LABELS = {
    created: 'Colis créé',
    awaiting_pickup: 'En attente de récupération',
    picked_up: 'Récupéré par le livreur',
    in_transit: 'En cours de livraison',
    at_relay: 'Arrivé au point relais',
    delivered: 'Livré',
    cancelled: 'Annulé'
  };

  var STATUS_ICONS = {
    created: 'fa-box',
    awaiting_pickup: 'fa-clock',
    picked_up: 'fa-hand-holding-box',
    in_transit: 'fa-truck',
    at_relay: 'fa-store',
    delivered: 'fa-circle-check',
    cancelled: 'fa-times-circle'
  };

  // =====================
  // Export API
  // =====================

  window.YobalDB = {
    // Initialisation
    init: initializeDatabase,

    // Profils
    getCurrentClient: getCurrentClient,
    getProfileById: getProfileById,
    getProfilesByType: getProfilesByType,
    createDriverProfile: createDriverProfile,
    createRelayProfile: createRelayProfile,
    getLinkedDriverProfile: getLinkedDriverProfile,
    getLinkedRelayProfile: getLinkedRelayProfile,
    updateProfileStatus: updateProfileStatus,
    updateDocumentValidation: updateDocumentValidation,
    areAllDocumentsValidated: areAllDocumentsValidated,
    getAllProfiles: getAllProfiles,

    // Colis
    createParcel: createParcel,
    getParcelById: getParcelById,
    getClientParcels: getClientParcels,
    getAllParcels: getAllParcels,
    updateParcelStatus: updateParcelStatus,
    markParcelAtRelay: function (parcelId) {
      return updateParcelStatus(parcelId, 'at_relay', 'Colis arrivé au point relais');
    },
    markParcelCollectedFromRelay: function (parcelId) {
      return updateParcelStatus(parcelId, 'delivered', 'Colis récupéré par le destinataire');
    },

    // Tournées
    getAvailableTours: getAvailableTours,
    getDriverTours: getDriverTours,
    getAllTours: getAllTours,
    acceptTour: acceptTour,
    startTour: startTour,
    completeTour: completeTour,

    // Constantes
    PARCEL_STATUS: PARCEL_STATUS,
    STATUS_LABELS: STATUS_LABELS,
    STATUS_ICONS: STATUS_ICONS,

    // Utilitaires
    loadDatabase: loadDatabase,
    saveDatabase: saveDatabase
  };

  // Initialiser automatiquement
  initializeDatabase();

})();

