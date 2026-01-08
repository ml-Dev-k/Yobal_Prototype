/* ============================================
   OUTILS DE DÉVELOPPEMENT - YOBAL PROTOTYPE
   Boutons de rechargement et vidage du cache
   ============================================ */

// Rechargement profond (hard refresh)
function hardReload() {
  // Forcer le rechargement sans cache
  if (window.location.reload) {
    window.location.reload(true);
  } else {
    // Fallback pour les navigateurs plus anciens
    window.location.href = window.location.href.split('?')[0] + '?reload=' + Date.now();
  }
}

// Vider le cache et recharger
function clearCacheAndReload() {
  // Vider le cache du navigateur
  if ('caches' in window) {
    caches.keys().then(function(names) {
      for (let name of names) {
        caches.delete(name);
      }
    });
  }
  
  // Vider localStorage et sessionStorage
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch (e) {
    console.warn('Impossible de vider le stockage local:', e);
  }
  
  // Recharger la page sans cache
  setTimeout(() => {
    hardReload();
  }, 100);
}

// Noms aléatoires sénégalais
const FIRST_NAMES = ['Amadou', 'Fatou', 'Moussa', 'Awa', 'Ibrahima', 'Mariama', 'Ousmane', 'Aissatou', 'Mamadou', 'Khady', 'Abdoulaye', 'Ndèye', 'Cheikh', 'Coumba', 'Pape'];
const LAST_NAMES = ['Diallo', 'Sarr', 'Ndiaye', 'Fall', 'Sow', 'Ba', 'Diop', 'Mbaye', 'Gueye', 'Thiam', 'Sy', 'Faye', 'Kane', 'Dieng', 'Seck'];
const COMMERCE_TYPES = ['boutique', 'alimentation', 'telecom', 'pharmacie', 'kiosque'];
const COMMERCE_NAMES = ['Chez Amadou', 'Boutique Bamba', 'Super Marché Ndoye', 'Télécoms Plus', 'Kiosque Dakar', 'Alimentation Générale', 'Shop Express', 'Point Service'];
const VEHICLE_TYPES = ['Moto', 'Voiture', 'Van'];
const VEHICLE_BRANDS = ['Honda', 'Yamaha', 'Toyota', 'Suzuki', 'Peugeot', 'Renault'];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomPhone() {
  return '+221 7' + Math.floor(Math.random() * 3 + 7) + ' ' + 
         Math.floor(100 + Math.random() * 900) + ' ' + 
         Math.floor(10 + Math.random() * 90) + ' ' + 
         Math.floor(10 + Math.random() * 90);
}

// Fonction pour afficher des popups (utilise YobalPopup si disponible, sinon alert)
function showPopup(message, type) {
  if (window.YobalPopup) {
    if (type === 'success') {
      window.YobalPopup.success(message);
    } else if (type === 'error') {
      window.YobalPopup.error(message);
    } else if (type === 'warning') {
      window.YobalPopup.warning(message);
    } else {
      window.YobalPopup.info(message);
    }
  }
}

// Confirmation pour vider le cache avec popup
function confirmClearCache() {
  if (window.YobalPopup) {
    window.YobalPopup.confirm('Êtes-vous sûr de vouloir vider tout le cache ?', {
      title: 'Vider le cache',
      confirmText: 'Vider',
      cancelText: 'Annuler'
    }).then(function(confirmed) {
      if (confirmed) {
        clearCacheAndReload();
      }
    });
  } else {
    if (confirm('Vider tout le cache ?')) {
      clearCacheAndReload();
    }
  }
}

// Création rapide d'un colis
function quickCreateParcel(withRelay = true) {
  try {
    const DB = window.YobalDB;
    if (!DB) {
      showPopup('Erreur: Base de données non chargée', 'error');
      return;
    }
    
    DB.init();
    
    const recipientName = randomElement(FIRST_NAMES) + ' ' + randomElement(LAST_NAMES);
    const parcelData = {
      recipient: {
        name: recipientName,
        phone: randomPhone(),
        address: Math.floor(1 + Math.random() * 100) + ' Rue ' + randomElement(['Blanchot', 'Carnot', 'Moussé Diop', 'Félix Faure', 'Amadou Assane Ndoye']) + ', Dakar'
      },
      items: [
        { name: 'Colis', quantity: 1 }
      ],
      deliveryType: withRelay ? 'relay' : 'direct',
      size: randomElement(['S', 'M', 'L']),
      price: randomElement([1500, 2000, 2500, 3000])
    };
    
    const parcel = DB.createParcel(parcelData);
    
    const deliveryTypeText = withRelay ? 'avec point relais' : 'livraison directe';
    showPopup('Colis créé !\n\nNuméro: ' + parcel.trackingNumber + '\nDestinataire: ' + recipientName + '\nType: ' + deliveryTypeText, 'success');
    
    // Rafraîchir la page si on est sur home.html ou my-parcels.html
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'home.html' || currentPage === 'my-parcels.html' || currentPage === 'admin.html') {
      setTimeout(() => window.location.reload(), 1500);
    }
    
  } catch (e) {
    console.error('Erreur création colis:', e);
    showPopup('Erreur lors de la création du colis: ' + e.message, 'error');
  }
}

// Création rapide d'un livreur
function quickCreateDriver() {
  try {
    const DB = window.YobalDB;
    if (DB) DB.init();
    
    const firstName = randomElement(FIRST_NAMES);
    const lastName = randomElement(LAST_NAMES);
    const profileId = 'driver_' + Date.now();
    
    const driverData = {
      personal: {
        firstName: firstName,
        lastName: lastName,
        email: firstName.toLowerCase() + '.' + lastName.toLowerCase() + '@email.sn',
        phone: randomPhone(),
        birthDate: '1990-01-01',
        address: 'Dakar, Sénégal'
      },
      vehicle: {
        type: randomElement(VEHICLE_TYPES),
        brand: randomElement(VEHICLE_BRANDS),
        model: 'Model ' + Math.floor(Math.random() * 1000),
        year: String(2018 + Math.floor(Math.random() * 6)),
        plate: 'DK-' + Math.floor(1000 + Math.random() * 9000) + '-' + String.fromCharCode(65 + Math.floor(Math.random() * 26))
      },
      documents: {
        'carte-identite-recto': 'data:image/png;base64,TEST',
        'carte-identite-verso': 'data:image/png;base64,TEST',
        'permis': 'data:image/png;base64,TEST',
        'carte-grise': 'data:image/png;base64,TEST'
      }
    };
    
    // Sauvegarder comme si le livreur avait fait la demande
    localStorage.setItem('driverApplication', JSON.stringify(driverData));
    localStorage.setItem('driverApplicationStatus', JSON.stringify({ 
      status: 'approved', 
      profileId: profileId,
      validatedAt: new Date().toISOString() 
    }));
    
    // Ajouter aussi dans la vraie base de données
    if (DB) {
      const db = DB.loadDatabase();
      const driverProfile = {
        id: profileId,
        type: 'driver',
        status: 'approved',
        createdAt: new Date().toISOString(),
        firstName: firstName,
        lastName: lastName,
        email: driverData.personal.email,
        phone: driverData.personal.phone,
        vehicle: driverData.vehicle,
        documents: driverData.documents,
        stats: {
          totalDeliveries: 0,
          totalEarnings: 0,
          rating: 0,
          completedTours: 0
        }
      };
      db.profiles.push(driverProfile);
      DB.saveDatabase(db);
    }
    
    showPopup('Livreur créé et approuvé !\n\nNom: ' + firstName + ' ' + lastName + '\nVéhicule: ' + driverData.vehicle.type + ' ' + driverData.vehicle.brand + '\n\nVous pouvez maintenant accéder à "Mon espace livreur".', 'success');
    
    // Rafraîchir si on est sur admin.html ou home.html
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'admin.html' || currentPage === 'home.html') {
      setTimeout(() => window.location.reload(), 1500);
    }
    
  } catch (e) {
    console.error('Erreur création livreur:', e);
    showPopup('Erreur lors de la création du livreur: ' + e.message, 'error');
  }
}

// Création rapide d'un point relais
function quickCreateRelay() {
  try {
    const DB = window.YobalDB;
    if (DB) DB.init();
    
    const managerFirstName = randomElement(FIRST_NAMES);
    const managerLastName = randomElement(LAST_NAMES);
    const commerceName = randomElement(COMMERCE_NAMES);
    const profileId = 'relay_' + Date.now();
    
    const relayData = {
      manager: {
        firstName: managerFirstName,
        lastName: managerLastName,
        phone: randomPhone(),
        email: managerFirstName.toLowerCase() + '@' + commerceName.toLowerCase().replace(/\s/g, '') + '.sn'
      },
      commerce: {
        name: commerceName,
        type: randomElement(COMMERCE_TYPES),
        typeName: 'Commerce'
      },
      address: {
        street: Math.floor(1 + Math.random() * 100) + ' Avenue Cheikh Anta Diop',
        city: 'Dakar',
        district: randomElement(['Plateau', 'Médina', 'Grand Dakar', 'Pikine', 'Guédiawaye'])
      },
      documents: {
        'registre-commerce': 'data:image/png;base64,TEST',
        'carte-identite-recto': 'data:image/png;base64,TEST',
        'carte-identite-verso': 'data:image/png;base64,TEST',
        'photo-commerce': 'data:image/png;base64,TEST'
      }
    };
    
    // Sauvegarder comme si le point relais avait fait la demande
    localStorage.setItem('relayApplication', JSON.stringify(relayData));
    localStorage.setItem('relayApplicationStatus', JSON.stringify({ 
      status: 'approved',
      profileId: profileId, 
      validatedAt: new Date().toISOString() 
    }));
    
    // Ajouter aussi dans la vraie base de données
    if (DB) {
      const db = DB.loadDatabase();
      const relayProfile = {
        id: profileId,
        type: 'relay',
        status: 'approved',
        createdAt: new Date().toISOString(),
        manager: relayData.manager,
        commerce: relayData.commerce,
        address: relayData.address,
        documents: relayData.documents,
        stats: {
          totalParcelsReceived: 0,
          totalParcelsCollected: 0,
          totalCommissions: 0
        }
      };
      db.profiles.push(relayProfile);
      DB.saveDatabase(db);
    }
    
    showPopup('Point relais créé et approuvé !\n\nCommerce: ' + commerceName + '\nGérant: ' + managerFirstName + ' ' + managerLastName + '\n\nVous pouvez maintenant accéder à "Mon espace point relais".', 'success');
    
    // Rafraîchir si on est sur admin.html ou home.html
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'admin.html' || currentPage === 'home.html') {
      setTimeout(() => window.location.reload(), 1500);
    }
    
  } catch (e) {
    console.error('Erreur création point relais:', e);
    showPopup('Erreur lors de la création du point relais: ' + e.message, 'error');
  }
}

// Créer le panneau d'informations de développement
function createDevPanel() {
  // Vérifier si le panneau existe déjà
  if (document.getElementById('devPanel')) {
    return;
  }
  
  // Créer le panneau latéral
  const devPanel = document.createElement('div');
  devPanel.id = 'devPanel';
  devPanel.className = 'dev-panel';
  
  // Header du panneau
  const panelHeader = document.createElement('div');
  panelHeader.className = 'dev-panel-header';
  panelHeader.innerHTML = '<h3>Outils de développement</h3>';
  
  // Bouton de fermeture
  const closeBtn = document.createElement('button');
  closeBtn.className = 'dev-panel-close';
  closeBtn.innerHTML = '×';
  closeBtn.onclick = toggleDevPanel;
  panelHeader.appendChild(closeBtn);
  
  // Contenu du panneau
  const panelContent = document.createElement('div');
  panelContent.className = 'dev-panel-content';
  
  // Section identifiants de test
  const credentialsSection = document.createElement('div');
  credentialsSection.className = 'dev-panel-section';
  credentialsSection.innerHTML = `
    <h4>Identifiants de test</h4>
    <div class="dev-credential-item">
      <strong>Compte 1:</strong><br>
      Email: <code>test@yobal.sn</code><br>
      Mot de passe: <code>password123</code>
    </div>
    <div class="dev-credential-item">
      <strong>Compte 2:</strong><br>
      Email: <code>demo@yobal.sn</code><br>
      Mot de passe: <code>demo123</code>
    </div>
  `;
  
  // Section actions
  const actionsSection = document.createElement('div');
  actionsSection.className = 'dev-panel-section';
  actionsSection.innerHTML = `
    <h4>Actions rapides</h4>
    <button class="dev-panel-btn" onclick="window.devTools.hardReload()">
      Recharger (sans cache)
    </button>
    <button class="dev-panel-btn" onclick="window.devTools.confirmClearCache()">
      Vider le cache
    </button>
  `;
  
  // Section création rapide
  const quickCreateSection = document.createElement('div');
  quickCreateSection.className = 'dev-panel-section';
  quickCreateSection.innerHTML = `
    <h4>Création rapide</h4>
    <button class="dev-panel-btn dev-panel-btn-create" onclick="window.devTools.quickCreateParcel(true)">
      Colis (avec relais)
    </button>
    <button class="dev-panel-btn dev-panel-btn-create" onclick="window.devTools.quickCreateParcel(false)">
      Colis (direct)
    </button>
    <button class="dev-panel-btn dev-panel-btn-create" onclick="window.devTools.quickCreateDriver()">
      Créer livreur
    </button>
    <button class="dev-panel-btn dev-panel-btn-create" onclick="window.devTools.quickCreateRelay()">
      Créer point relais
    </button>
  `;
  
  // Section informations
  const infoSection = document.createElement('div');
  infoSection.className = 'dev-panel-section';
  infoSection.id = 'devPanelInfo';
  
  function updateInfo() {
    infoSection.innerHTML = `
      <h4>Informations</h4>
      <div class="dev-info-item">
        <strong>Page actuelle:</strong><br>
        <code>${window.location.pathname}</code>
      </div>
      <div class="dev-info-item">
        <strong>Prototype:</strong> Yobal v1.0<br>
        <strong>Mode:</strong> Développement<br>
        <strong>Utilisateur:</strong> ${window.mockData && window.mockData.getCurrentUser() ? window.mockData.getCurrentUser().email : 'Non connecté'}
      </div>
    `;
  }
  
  updateInfo();
  
  // Assembler le panneau
  panelContent.appendChild(credentialsSection);
  panelContent.appendChild(actionsSection);
  panelContent.appendChild(quickCreateSection);
  panelContent.appendChild(infoSection);
  devPanel.appendChild(panelHeader);
  devPanel.appendChild(panelContent);
  
  // Ajouter au body
  document.body.appendChild(devPanel);
}

// Créer le bouton pour ouvrir le panneau
function createDevPanelToggle() {
  // Vérifier si le bouton existe déjà
  if (document.getElementById('devPanelToggle')) {
    return;
  }
  
  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'devPanelToggle';
  toggleBtn.className = 'dev-panel-toggle';
  toggleBtn.innerHTML = 'ℹ️';
  toggleBtn.title = 'Ouvrir les outils de développement';
  toggleBtn.onclick = toggleDevPanel;
  
  document.body.appendChild(toggleBtn);
}

// Créer l'overlay
function createOverlay() {
  if (document.getElementById('devPanelOverlay')) {
    return;
  }
  const overlay = document.createElement('div');
  overlay.id = 'devPanelOverlay';
  overlay.className = 'dev-panel-overlay';
  overlay.onclick = toggleDevPanel;
  document.body.appendChild(overlay);
}

// Supprimer l'overlay
function removeOverlay() {
  const overlay = document.getElementById('devPanelOverlay');
  if (overlay) {
    overlay.remove();
  }
}

// Basculer l'ouverture/fermeture du panneau
function toggleDevPanel() {
  const panel = document.getElementById('devPanel');
  
  if (panel) {
    const isOpen = panel.classList.contains('open');
    
    if (isOpen) {
      panel.classList.remove('open');
      removeOverlay();
    } else {
      panel.classList.add('open');
      createOverlay();
    }
  }
}

// Créer les boutons de développement
function createDevTools() {
  createDevPanel();
  createDevPanelToggle();
}

// Initialiser les outils au chargement
if (typeof window !== 'undefined') {
  window.devTools = {
    hardReload,
    clearCacheAndReload,
    confirmClearCache,
    createDevTools,
    quickCreateParcel,
    quickCreateDriver,
    quickCreateRelay
  };
  
  // Créer les boutons automatiquement
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createDevTools);
  } else {
    createDevTools();
  }
}

