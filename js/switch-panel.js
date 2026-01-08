/**
 * Switch Panel - Composant de changement de vue
 * Permet de basculer entre les différentes interfaces (Client, Admin, Livreur, Point Relais)
 * 
 * IMPORTANT: Chaque profil est une entité SÉPARÉE
 * - Le client standard reste toujours disponible
 * - Les profils livreur et point relais sont des vues supplémentaires
 */

// Injecter le HTML du switch panel
function initSwitchPanel() {
  // Créer le conteneur du switch panel
  var switchPanelHTML = `
    <!-- Switch Overlay -->
    <div class="switch-overlay" id="switchOverlay" onclick="closeSwitchPanel()"></div>
    
    <!-- Switch Panel -->
    <div class="switch-panel" id="switchPanel">
      <div class="switch-panel-header">
        <h3 class="switch-panel-title">Changer de profil</h3>
        <button class="switch-panel-close" onclick="closeSwitchPanel()">
          <i class="fa-solid fa-times"></i>
        </button>
      </div>
      <div class="switch-panel-content">
        <!-- Profil Client Standard (toujours visible) -->
        <div class="switch-section-title">Mon compte</div>
        <div class="switch-option" data-view="client" onclick="switchToView('client')">
          <div class="switch-icon client">
            <i class="fa-solid fa-user"></i>
          </div>
          <div class="switch-info">
            <h4 id="clientProfileName">Client Standard</h4>
            <p>Envoyer et recevoir des colis</p>
          </div>
          <div class="switch-badge client">Principal</div>
        </div>
        
        <!-- Profils partenaires -->
        <div class="switch-section-title" id="partnerSectionTitle" style="display: none;">Mes profils partenaires</div>
        
        <div class="switch-option" data-view="driver" id="switchDriverOption" style="display: none;" onclick="switchToView('driver')">
          <div class="switch-icon driver">
            <i class="fa-solid fa-motorcycle" id="driverVehicleIcon"></i>
          </div>
          <div class="switch-info">
            <h4 id="driverProfileName">Profil Livreur</h4>
            <p id="driverProfileDesc">Gérer mes missions</p>
          </div>
          <div class="switch-badge driver">Livreur</div>
        </div>
        
        <div class="switch-option" data-view="relay" id="switchRelayOption" style="display: none;" onclick="switchToView('relay')">
          <div class="switch-icon relay">
            <i class="fa-solid fa-store"></i>
          </div>
          <div class="switch-info">
            <h4 id="relayProfileName">Profil Point Relais</h4>
            <p id="relayProfileDesc">Gérer mon commerce</p>
          </div>
          <div class="switch-badge relay">Point Relais</div>
        </div>
        
        <!-- Section Admin (pour le prototype) -->
        <div class="switch-section-title">Administration</div>
        <div class="switch-option" data-view="admin" onclick="switchToView('admin')">
          <div class="switch-icon admin">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <div class="switch-info">
            <h4>Vue Admin</h4>
            <p>Gérer les demandes</p>
          </div>
          <div class="switch-badge admin">Admin</div>
        </div>
      </div>
    </div>

    <!-- Bouton Switch -->
    <button class="switch-toggle-btn" onclick="toggleSwitchPanel()" title="Changer de profil">
      <i class="fa-solid fa-right-left"></i>
    </button>
  `;

  // Injecter le CSS
  var switchPanelCSS = `
    <style id="switchPanelStyles">
      .switch-panel {
        position: fixed;
        top: 0;
        right: -340px;
        width: 340px;
        height: 100vh;
        background: white;
        box-shadow: -4px 0 24px rgba(0,0,0,0.15);
        z-index: 10001;
        transition: right 0.3s ease;
        overflow-y: auto;
      }
      .switch-panel.open {
        right: 0;
      }
      .switch-panel-header {
        padding: 20px;
        border-bottom: 1px solid #E5E7EB;
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: sticky;
        top: 0;
        background: white;
        z-index: 1;
      }
      .switch-panel-title {
        font-size: 18px;
        font-weight: 700;
        margin: 0;
        color: #1a1a2e;
      }
      .switch-panel-close {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: none;
        background: #F5F7FA;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        color: #64748B;
      }
      .switch-panel-close:hover {
        background: #E5E7EB;
        color: #1a1a2e;
      }
      .switch-panel-content {
        padding: 16px 20px;
      }
      .switch-section-title {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #94A3B8;
        margin: 16px 0 8px;
        padding-left: 4px;
      }
      .switch-section-title:first-child {
        margin-top: 0;
      }
      .switch-option {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 16px;
        border-radius: 14px;
        cursor: pointer;
        transition: all 0.2s;
        margin-bottom: 8px;
        border: 2px solid transparent;
        background: #FAFBFC;
      }
      .switch-option:hover {
        background: #F1F5F9;
        border-color: #E2E8F0;
      }
      .switch-option.active {
        background: linear-gradient(135deg, rgba(0,168,89,0.08) 0%, rgba(0,201,106,0.08) 100%);
        border-color: #00A859;
      }
      .switch-icon {
        width: 50px;
        height: 50px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        flex-shrink: 0;
      }
      .switch-icon.admin { 
        background: linear-gradient(135deg, #E8F5E9, #C8E6C9); 
        color: #00A859; 
      }
      .switch-icon.client { 
        background: linear-gradient(135deg, #E3F2FD, #BBDEFB); 
        color: #1976D2; 
      }
      .switch-icon.driver { 
        background: linear-gradient(135deg, #E8F5E9, #C8E6C9); 
        color: #2E7D32; 
      }
      .switch-icon.relay { 
        background: linear-gradient(135deg, #FFF3E0, #FFE0B2); 
        color: #F57C00; 
      }
      .switch-info {
        flex: 1;
        min-width: 0;
      }
      .switch-info h4 {
        font-size: 14px;
        font-weight: 600;
        margin: 0 0 3px 0;
        color: #1a1a2e;
      }
      .switch-info p {
        font-size: 12px;
        color: #64748B;
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .switch-badge {
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 10px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.3px;
        flex-shrink: 0;
      }
      .switch-badge.client {
        background: #DBEAFE;
        color: #1D4ED8;
      }
      .switch-badge.driver {
        background: #D1FAE5;
        color: #047857;
      }
      .switch-badge.relay {
        background: #FED7AA;
        color: #C2410C;
      }
      .switch-badge.admin {
        background: #E5E7EB;
        color: #374151;
      }
      .switch-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.4);
        z-index: 10000;
        display: none;
        backdrop-filter: blur(2px);
      }
      .switch-overlay.active {
        display: block;
      }
      .switch-toggle-btn {
        position: fixed;
        top: 50%;
        right: 16px;
        transform: translateY(-50%);
        width: 52px;
        height: 52px;
        background: linear-gradient(135deg, #00A859, #00C96A);
        border: none;
        border-radius: 50%;
        box-shadow: 0 4px 16px rgba(0,168,89,0.35);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        z-index: 9999;
        transition: all 0.2s;
      }
      .switch-toggle-btn:hover {
        transform: translateY(-50%) scale(1.08);
        box-shadow: 0 6px 20px rgba(0,168,89,0.45);
      }
      .switch-toggle-btn i {
        font-size: 20px;
      }
    </style>
  `;

  // Vérifier si déjà injecté
  if (document.getElementById('switchPanelStyles')) return;

  // Injecter dans le body
  document.body.insertAdjacentHTML('beforeend', switchPanelCSS);
  document.body.insertAdjacentHTML('beforeend', switchPanelHTML);

  // Mettre à jour les options visibles et l'option active
  updateSwitchOptions();
  setActiveOption();
}

// Mettre à jour les options visibles selon les profils validés
function updateSwitchOptions() {
  // TOUJOURS lire depuis localStorage pour garantir la cohérence
  // Les données de l'application livreur sont TOUJOURS dans localStorage
  var driverStatus = JSON.parse(localStorage.getItem('driverApplicationStatus'));
  var relayStatus = JSON.parse(localStorage.getItem('relayApplicationStatus'));
  var driverData = JSON.parse(localStorage.getItem('driverApplication'));
  var relayData = JSON.parse(localStorage.getItem('relayApplication'));
  var currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  var driverProfile = null;
  var relayProfile = null;
  var clientProfile = currentUser;
  
  // Construire le profil livreur depuis les données localStorage
  if (driverStatus && driverStatus.status === 'approved' && driverData) {
    driverProfile = {
      status: 'approved',
      firstName: driverData.personal ? driverData.personal.firstName : '',
      lastName: driverData.personal ? driverData.personal.lastName : '',
      vehicle: driverData.vehicle || {}
    };
  }
  
  // Construire le profil point relais depuis les données localStorage
  if (relayStatus && relayStatus.status === 'approved' && relayData) {
    relayProfile = {
      status: 'approved',
      commerce: relayData.commerce || {}
    };
  }
  
  var driverOption = document.getElementById('switchDriverOption');
  var relayOption = document.getElementById('switchRelayOption');
  var partnerSectionTitle = document.getElementById('partnerSectionTitle');
  
  var hasPartnerProfile = false;
  
  // Mettre à jour le nom du client
  if (clientProfile) {
    var clientNameEl = document.getElementById('clientProfileName');
    if (clientNameEl) {
      clientNameEl.textContent = (clientProfile.firstName || 'Client') + ' ' + (clientProfile.lastName || '');
    }
  }
  
  // Afficher le profil livreur s'il est validé
  if (driverOption && driverProfile && driverProfile.status === 'approved') {
    driverOption.style.display = 'flex';
    hasPartnerProfile = true;
    
    // Mettre à jour les infos du livreur
    var driverNameEl = document.getElementById('driverProfileName');
    var driverDescEl = document.getElementById('driverProfileDesc');
    var vehicleIconEl = document.getElementById('driverVehicleIcon');
    
    if (driverNameEl) {
      driverNameEl.textContent = (driverProfile.firstName || '') + ' ' + (driverProfile.lastName || 'Livreur');
    }
    
    // Récupérer le type de véhicule
    var vehicleType = '';
    if (driverProfile.vehicle) {
      vehicleType = (driverProfile.vehicle.type || '').toLowerCase();
    }
    
    if (driverDescEl) {
      // Afficher le nom du type de véhicule
      var vehicleDisplayName = vehicleType.charAt(0).toUpperCase() + vehicleType.slice(1);
      driverDescEl.textContent = vehicleDisplayName || 'Livreur Yobal';
    }
    
    // Icône du véhicule - basée sur le type exact
    if (vehicleIconEl) {
      if (vehicleType === 'moto') {
        vehicleIconEl.className = 'fa-solid fa-motorcycle';
      } else if (vehicleType === 'voiture' || vehicleType === 'taxi') {
        vehicleIconEl.className = 'fa-solid fa-car';
      } else if (vehicleType === 'van') {
        vehicleIconEl.className = 'fa-solid fa-van-shuttle';
      } else if (vehicleType === 'camion') {
        vehicleIconEl.className = 'fa-solid fa-truck';
      } else {
        vehicleIconEl.className = 'fa-solid fa-motorcycle'; // Défaut
      }
    }
  }
  
  // Afficher le profil point relais s'il est validé
  if (relayOption && relayProfile && relayProfile.status === 'approved') {
    relayOption.style.display = 'flex';
    hasPartnerProfile = true;
    
    // Mettre à jour les infos du point relais
    var relayNameEl = document.getElementById('relayProfileName');
    var relayDescEl = document.getElementById('relayProfileDesc');
    
    if (relayNameEl && relayProfile.commerce) {
      relayNameEl.textContent = relayProfile.commerce.name || 'Point Relais';
    }
    
    if (relayDescEl && relayProfile.commerce) {
      relayDescEl.textContent = relayProfile.commerce.typeName || 'Commerce partenaire';
    }
  }
  
  // Afficher le titre de section si des profils partenaires existent
  if (partnerSectionTitle) {
    partnerSectionTitle.style.display = hasPartnerProfile ? 'block' : 'none';
  }
}

// Définir l'option active selon la page actuelle et le profil stocké
function setActiveOption() {
  var currentPage = window.location.pathname.split('/').pop();
  var activeView = 'client';
  
  if (currentPage === 'admin.html') {
    activeView = 'admin';
  } else if (currentPage === 'driver-space.html') {
    activeView = 'driver';
  } else if (currentPage === 'relay-space.html') {
    activeView = 'relay';
  } else if (currentPage === 'home.html') {
    // Sur la page home, utiliser le profil stocké
    var storedProfile = localStorage.getItem('activeProfile');
    if (storedProfile && (storedProfile === 'driver' || storedProfile === 'relay')) {
      activeView = storedProfile;
    }
  }
  
  var options = document.querySelectorAll('.switch-option');
  options.forEach(function(option) {
    option.classList.remove('active');
    if (option.dataset.view === activeView) {
      option.classList.add('active');
    }
  });
}

// Ouvrir/Fermer le panel
function toggleSwitchPanel() {
  document.getElementById('switchPanel').classList.toggle('open');
  document.getElementById('switchOverlay').classList.toggle('active');
  updateSwitchOptions(); // Rafraîchir les options à chaque ouverture
}

function closeSwitchPanel() {
  document.getElementById('switchPanel').classList.remove('open');
  document.getElementById('switchOverlay').classList.remove('active');
}

// Changer de vue
function switchToView(view) {
  closeSwitchPanel();
  
  var currentPage = window.location.pathname.split('/').pop();
  var targetPage = '';
  
  // Stocker le profil actif dans localStorage
  localStorage.setItem('activeProfile', view);
  
  switch(view) {
    case 'admin':
      // L'admin va directement sur sa page spéciale
      targetPage = 'admin.html';
      break;
    case 'driver':
    case 'relay':
    case 'client':
    default:
      // Tous les profils utilisateur vont vers home.html
      // L'affichage s'adaptera au profil actif
      targetPage = 'home.html';
      break;
  }
  
  // Ne pas naviguer si on est déjà sur la page cible
  if (currentPage !== targetPage) {
    window.location.href = targetPage;
  } else if (currentPage === 'home.html') {
    // Si on est déjà sur home, recharger pour mettre à jour l'affichage
    window.location.reload();
  }
}

// Initialiser au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
  initSwitchPanel();
});
