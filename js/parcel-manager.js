/**
 * Gestionnaire de colis et tournées - Yobal
 * Gère la synchronisation des colis entre les différentes vues (client, livreur, point relais)
 */

(function() {
  'use strict';

  // Statuts possibles des colis
  var PARCEL_STATUS = {
    CREATED: 'created',           // Colis créé
    AWAITING_PICKUP: 'awaiting_pickup', // En attente de récupération
    PICKED_UP: 'picked_up',       // Récupéré par le livreur
    IN_TRANSIT: 'in_transit',     // En cours de livraison
    AT_RELAY: 'at_relay',         // Arrivé au point relais
    OUT_FOR_DELIVERY: 'out_for_delivery', // En cours de livraison finale
    DELIVERED: 'delivered',       // Livré
    CANCELLED: 'cancelled'        // Annulé
  };

  // Traduction des statuts
  var STATUS_LABELS = {
    created: 'Créé',
    awaiting_pickup: 'En attente de récupération',
    picked_up: 'Récupéré',
    in_transit: 'En cours de livraison',
    at_relay: 'Arrivé au point relais',
    out_for_delivery: 'En livraison',
    delivered: 'Livré',
    cancelled: 'Annulé'
  };

  // Icônes des statuts
  var STATUS_ICONS = {
    created: 'fa-box',
    awaiting_pickup: 'fa-clock',
    picked_up: 'fa-hand-holding-box',
    in_transit: 'fa-truck',
    at_relay: 'fa-store',
    out_for_delivery: 'fa-person-biking',
    delivered: 'fa-circle-check',
    cancelled: 'fa-times-circle'
  };

  // Couleurs des statuts
  var STATUS_COLORS = {
    created: '#64748B',
    awaiting_pickup: '#F59E0B',
    picked_up: '#3B82F6',
    in_transit: '#8B5CF6',
    at_relay: '#00A859',
    out_for_delivery: '#EC4899',
    delivered: '#10B981',
    cancelled: '#EF4444'
  };

  /**
   * Génère un numéro de suivi unique
   */
  function generateTrackingNumber() {
    var year = new Date().getFullYear();
    var random = Math.floor(1000 + Math.random() * 9000);
    return 'YB-' + year + '-' + random;
  }

  /**
   * Génère un ID unique
   */
  function generateId() {
    return 'parcel_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Récupère tous les colis
   */
  function getAllParcels() {
    return JSON.parse(localStorage.getItem('yobalParcels')) || [];
  }

  /**
   * Sauvegarde les colis
   */
  function saveParcels(parcels) {
    localStorage.setItem('yobalParcels', JSON.stringify(parcels));
  }

  /**
   * Crée un nouveau colis
   */
  function createParcel(parcelData) {
    var parcels = getAllParcels();
    var currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
    
    var newParcel = {
      id: generateId(),
      trackingNumber: generateTrackingNumber(),
      status: PARCEL_STATUS.CREATED,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      
      // Expéditeur
      sender: {
        name: currentUser.firstName + ' ' + currentUser.lastName,
        phone: currentUser.phone || '+221 77 000 00 00',
        address: parcelData.pickupAddress || 'Dakar, Sénégal'
      },
      
      // Destinataire
      recipient: {
        name: parcelData.recipient.name,
        phone: parcelData.recipient.phone,
        address: parcelData.recipient.address || ''
      },
      
      // Contenu
      items: parcelData.items || [],
      description: parcelData.description || '',
      
      // Options de livraison
      deliveryType: parcelData.deliveryType || 'relay', // 'relay' ou 'address'
      relayPoint: parcelData.relayPoint || null,
      size: parcelData.size || 'M',
      weight: parcelData.weight || 1,
      isFragile: parcelData.isFragile || false,
      isUrgent: parcelData.isUrgent || false,
      
      // Prix
      price: parcelData.price || 2500,
      paymentMethod: parcelData.paymentMethod || 'wave',
      isPaid: true,
      
      // Assignation
      assignedDriver: null,
      tourId: null,
      
      // Historique des statuts
      statusHistory: [
        {
          status: PARCEL_STATUS.CREATED,
          timestamp: new Date().toISOString(),
          note: 'Colis créé et paiement confirmé'
        }
      ]
    };
    
    parcels.push(newParcel);
    saveParcels(parcels);
    
    // Créer automatiquement une tournée si nécessaire
    checkAndCreateTour(newParcel);
    
    // Déclencher un événement
    dispatchParcelEvent('parcelCreated', newParcel);
    
    return newParcel;
  }

  /**
   * Récupère un colis par son ID
   */
  function getParcelById(parcelId) {
    var parcels = getAllParcels();
    return parcels.find(function(p) { return p.id === parcelId; });
  }

  /**
   * Récupère un colis par son numéro de suivi
   */
  function getParcelByTracking(trackingNumber) {
    var parcels = getAllParcels();
    return parcels.find(function(p) { return p.trackingNumber === trackingNumber; });
  }

  /**
   * Met à jour le statut d'un colis
   */
  function updateParcelStatus(parcelId, newStatus, note) {
    var parcels = getAllParcels();
    var parcelIndex = parcels.findIndex(function(p) { return p.id === parcelId; });
    
    if (parcelIndex === -1) return null;
    
    parcels[parcelIndex].status = newStatus;
    parcels[parcelIndex].updatedAt = new Date().toISOString();
    parcels[parcelIndex].statusHistory.push({
      status: newStatus,
      timestamp: new Date().toISOString(),
      note: note || STATUS_LABELS[newStatus]
    });
    
    saveParcels(parcels);
    
    // Déclencher un événement
    dispatchParcelEvent('parcelStatusChanged', parcels[parcelIndex]);
    
    // Créer une notification
    createNotification(parcels[parcelIndex], newStatus);
    
    return parcels[parcelIndex];
  }

  /**
   * Assigne un livreur à un colis
   */
  function assignDriverToParcel(parcelId, driverId) {
    var parcels = getAllParcels();
    var parcelIndex = parcels.findIndex(function(p) { return p.id === parcelId; });
    
    if (parcelIndex === -1) return null;
    
    parcels[parcelIndex].assignedDriver = driverId;
    parcels[parcelIndex].updatedAt = new Date().toISOString();
    
    // Changer automatiquement le statut
    updateParcelStatus(parcelId, PARCEL_STATUS.AWAITING_PICKUP, 'Livreur assigné');
    
    saveParcels(parcels);
    
    return parcels[parcelIndex];
  }

  /**
   * Récupère les colis d'un utilisateur (expéditeur)
   */
  function getUserParcels(userPhone) {
    var parcels = getAllParcels();
    var currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
    var phone = userPhone || currentUser.phone;
    
    return parcels.filter(function(p) {
      return p.sender.phone === phone || p.recipient.phone === phone;
    });
  }

  /**
   * Récupère les colis envoyés par l'utilisateur
   */
  function getSentParcels() {
    var currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
    var parcels = getAllParcels();
    
    return parcels.filter(function(p) {
      return p.sender.phone === currentUser.phone;
    });
  }

  /**
   * Récupère les colis reçus par l'utilisateur
   */
  function getReceivedParcels() {
    var currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
    var parcels = getAllParcels();
    
    return parcels.filter(function(p) {
      return p.recipient.phone === currentUser.phone;
    });
  }

  // =====================
  // Gestion des tournées
  // =====================

  /**
   * Récupère toutes les tournées
   */
  function getAllTours() {
    return JSON.parse(localStorage.getItem('yobalTours')) || [];
  }

  /**
   * Sauvegarde les tournées
   */
  function saveTours(tours) {
    localStorage.setItem('yobalTours', JSON.stringify(tours));
  }

  /**
   * Vérifie si une nouvelle tournée doit être créée
   */
  function checkAndCreateTour(newParcel) {
    var tours = getAllTours();
    var now = new Date();
    
    // Chercher une tournée existante non assignée dans la même zone
    var existingTour = tours.find(function(t) {
      return t.status === 'pending' && !t.assignedDriver;
    });
    
    if (existingTour) {
      // Ajouter le colis à la tournée existante
      existingTour.parcels.push(newParcel.id);
      existingTour.totalParcels = existingTour.parcels.length;
      existingTour.updatedAt = now.toISOString();
      saveTours(tours);
    } else {
      // Créer une nouvelle tournée
      var newTour = {
        id: 'tour_' + Date.now(),
        status: 'pending', // pending, assigned, in_progress, completed
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        parcels: [newParcel.id],
        totalParcels: 1,
        assignedDriver: null,
        estimatedDuration: '45 min',
        estimatedEarnings: 1500,
        area: 'Dakar',
        pickupPoints: [],
        deliveryPoints: []
      };
      
      tours.push(newTour);
      saveTours(tours);
    }
  }

  /**
   * Récupère les tournées disponibles pour les livreurs
   */
  function getAvailableTours() {
    var tours = getAllTours();
    return tours.filter(function(t) {
      return t.status === 'pending' && !t.assignedDriver;
    });
  }

  /**
   * Récupère les tournées d'un livreur
   */
  function getDriverTours(driverId) {
    var tours = getAllTours();
    return tours.filter(function(t) {
      return t.assignedDriver === driverId;
    });
  }

  /**
   * Un livreur accepte une tournée
   */
  function acceptTour(tourId, driverId) {
    var tours = getAllTours();
    var tourIndex = tours.findIndex(function(t) { return t.id === tourId; });
    
    if (tourIndex === -1) return null;
    
    tours[tourIndex].assignedDriver = driverId;
    tours[tourIndex].status = 'assigned';
    tours[tourIndex].updatedAt = new Date().toISOString();
    
    saveTours(tours);
    
    // Mettre à jour le statut de tous les colis de la tournée
    tours[tourIndex].parcels.forEach(function(parcelId) {
      updateParcelStatus(parcelId, PARCEL_STATUS.AWAITING_PICKUP, 'Livreur assigné à la tournée');
    });
    
    dispatchParcelEvent('tourAccepted', tours[tourIndex]);
    
    return tours[tourIndex];
  }

  /**
   * Démarre une tournée
   */
  function startTour(tourId) {
    var tours = getAllTours();
    var tourIndex = tours.findIndex(function(t) { return t.id === tourId; });
    
    if (tourIndex === -1) return null;
    
    tours[tourIndex].status = 'in_progress';
    tours[tourIndex].startedAt = new Date().toISOString();
    tours[tourIndex].updatedAt = new Date().toISOString();
    
    saveTours(tours);
    
    // Mettre à jour le statut des colis
    tours[tourIndex].parcels.forEach(function(parcelId) {
      updateParcelStatus(parcelId, PARCEL_STATUS.IN_TRANSIT, 'Livreur en route');
    });
    
    return tours[tourIndex];
  }

  /**
   * Termine une tournée
   */
  function completeTour(tourId) {
    var tours = getAllTours();
    var tourIndex = tours.findIndex(function(t) { return t.id === tourId; });
    
    if (tourIndex === -1) return null;
    
    tours[tourIndex].status = 'completed';
    tours[tourIndex].completedAt = new Date().toISOString();
    tours[tourIndex].updatedAt = new Date().toISOString();
    
    saveTours(tours);
    
    return tours[tourIndex];
  }

  // =====================
  // Point Relais
  // =====================

  /**
   * Récupère les colis destinés à un point relais
   */
  function getRelayParcels(relayId) {
    var parcels = getAllParcels();
    return parcels.filter(function(p) {
      return p.relayPoint && p.relayPoint.id === relayId;
    });
  }

  /**
   * Récupère les colis en attente au point relais
   */
  function getRelayPendingParcels() {
    var parcels = getAllParcels();
    return parcels.filter(function(p) {
      return p.deliveryType === 'relay' && 
             (p.status === PARCEL_STATUS.AT_RELAY || 
              p.status === PARCEL_STATUS.IN_TRANSIT);
    });
  }

  /**
   * Marque un colis comme arrivé au point relais
   */
  function markParcelAtRelay(parcelId) {
    return updateParcelStatus(parcelId, PARCEL_STATUS.AT_RELAY, 'Colis réceptionné au point relais');
  }

  /**
   * Marque un colis comme récupéré au point relais
   */
  function markParcelCollectedFromRelay(parcelId) {
    return updateParcelStatus(parcelId, PARCEL_STATUS.DELIVERED, 'Colis récupéré par le destinataire');
  }

  // =====================
  // Notifications
  // =====================

  /**
   * Récupère toutes les notifications
   */
  function getNotifications() {
    return JSON.parse(localStorage.getItem('yobalNotifications')) || [];
  }

  /**
   * Crée une notification
   */
  function createNotification(parcel, status) {
    var notifications = getNotifications();
    
    var messages = {
      created: 'Votre colis ' + parcel.trackingNumber + ' a été créé',
      awaiting_pickup: 'Un livreur va récupérer votre colis ' + parcel.trackingNumber,
      picked_up: 'Votre colis ' + parcel.trackingNumber + ' a été récupéré par le livreur',
      in_transit: 'Votre colis ' + parcel.trackingNumber + ' est en cours de livraison',
      at_relay: 'Votre colis ' + parcel.trackingNumber + ' est arrivé au point relais',
      out_for_delivery: 'Votre colis ' + parcel.trackingNumber + ' est en cours de livraison finale',
      delivered: 'Votre colis ' + parcel.trackingNumber + ' a été livré !',
      cancelled: 'Votre colis ' + parcel.trackingNumber + ' a été annulé'
    };
    
    var notification = {
      id: 'notif_' + Date.now(),
      parcelId: parcel.id,
      trackingNumber: parcel.trackingNumber,
      message: messages[status] || 'Mise à jour du colis ' + parcel.trackingNumber,
      status: status,
      createdAt: new Date().toISOString(),
      read: false
    };
    
    notifications.unshift(notification);
    localStorage.setItem('yobalNotifications', JSON.stringify(notifications));
    
    dispatchParcelEvent('notificationCreated', notification);
    
    return notification;
  }

  /**
   * Marque une notification comme lue
   */
  function markNotificationAsRead(notificationId) {
    var notifications = getNotifications();
    var notifIndex = notifications.findIndex(function(n) { return n.id === notificationId; });
    
    if (notifIndex !== -1) {
      notifications[notifIndex].read = true;
      localStorage.setItem('yobalNotifications', JSON.stringify(notifications));
    }
  }

  /**
   * Compte les notifications non lues
   */
  function getUnreadNotificationsCount() {
    var notifications = getNotifications();
    return notifications.filter(function(n) { return !n.read; }).length;
  }

  // =====================
  // Events
  // =====================

  /**
   * Déclenche un événement personnalisé
   */
  function dispatchParcelEvent(eventName, data) {
    var event = new CustomEvent('yobal:' + eventName, { detail: data });
    window.dispatchEvent(event);
  }

  // =====================
  // Données de test
  // =====================

  /**
   * Génère des données de test
   */
  function generateTestData() {
    // Vérifier si des données existent déjà
    if (getAllParcels().length > 0) return;
    
    var currentUser = JSON.parse(localStorage.getItem('currentUser')) || {
      firstName: 'Amadou',
      lastName: 'Diallo',
      phone: '+221 77 123 45 67'
    };
    
    // Créer quelques colis de test
    var testParcels = [
      {
        recipient: { name: 'Fatou Sarr', phone: '+221 77 234 56 78', address: 'Almadies, Dakar' },
        items: [{ name: 'Vêtements', quantity: 2 }],
        deliveryType: 'relay',
        size: 'M',
        price: 2500,
        isUrgent: false
      },
      {
        recipient: { name: 'Ousmane Ndiaye', phone: '+221 77 345 67 89', address: 'Plateau, Dakar' },
        items: [{ name: 'Documents', quantity: 1 }, { name: 'Clés', quantity: 1 }],
        deliveryType: 'address',
        size: 'S',
        price: 2000,
        isUrgent: true
      }
    ];
    
    testParcels.forEach(function(data) {
      createParcel(data);
    });
  }

  // Exposer l'API publique
  window.YobalParcelManager = {
    // Constantes
    PARCEL_STATUS: PARCEL_STATUS,
    STATUS_LABELS: STATUS_LABELS,
    STATUS_ICONS: STATUS_ICONS,
    STATUS_COLORS: STATUS_COLORS,
    
    // Colis
    createParcel: createParcel,
    getParcelById: getParcelById,
    getParcelByTracking: getParcelByTracking,
    getAllParcels: getAllParcels,
    getUserParcels: getUserParcels,
    getSentParcels: getSentParcels,
    getReceivedParcels: getReceivedParcels,
    updateParcelStatus: updateParcelStatus,
    assignDriverToParcel: assignDriverToParcel,
    
    // Tournées
    getAllTours: getAllTours,
    getAvailableTours: getAvailableTours,
    getDriverTours: getDriverTours,
    acceptTour: acceptTour,
    startTour: startTour,
    completeTour: completeTour,
    
    // Point relais
    getRelayParcels: getRelayParcels,
    getRelayPendingParcels: getRelayPendingParcels,
    markParcelAtRelay: markParcelAtRelay,
    markParcelCollectedFromRelay: markParcelCollectedFromRelay,
    
    // Notifications
    getNotifications: getNotifications,
    createNotification: createNotification,
    markNotificationAsRead: markNotificationAsRead,
    getUnreadNotificationsCount: getUnreadNotificationsCount,
    
    // Test
    generateTestData: generateTestData
  };

})();

