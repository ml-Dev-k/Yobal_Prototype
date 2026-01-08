/**
 * YOBAL - Système de Popup Personnalisé
 * Remplace les alertes natives du navigateur par des popups élégants
 */

(function() {
  'use strict';

  // Créer le conteneur des popups
  function createPopupContainer() {
    if (document.getElementById('yobalPopupContainer')) return;
    
    var container = document.createElement('div');
    container.id = 'yobalPopupContainer';
    container.innerHTML = `
      <style>
        .yobal-popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          padding: 20px;
        }
        
        .yobal-popup-overlay.active {
          opacity: 1;
          visibility: visible;
        }
        
        .yobal-popup {
          background: white;
          border-radius: 20px;
          padding: 28px;
          max-width: 340px;
          width: 100%;
          text-align: center;
          transform: scale(0.9) translateY(20px);
          transition: transform 0.3s ease;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }
        
        .yobal-popup-overlay.active .yobal-popup {
          transform: scale(1) translateY(0);
        }
        
        .yobal-popup-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-size: 28px;
        }
        
        .yobal-popup-icon.success {
          background: linear-gradient(135deg, #D1FAE5, #A7F3D0);
          color: #059669;
        }
        
        .yobal-popup-icon.error {
          background: linear-gradient(135deg, #FEE2E2, #FECACA);
          color: #DC2626;
        }
        
        .yobal-popup-icon.warning {
          background: linear-gradient(135deg, #FEF3C7, #FDE68A);
          color: #D97706;
        }
        
        .yobal-popup-icon.info {
          background: linear-gradient(135deg, #DBEAFE, #BFDBFE);
          color: #2563EB;
        }
        
        .yobal-popup-icon.question {
          background: linear-gradient(135deg, #EDE9FE, #DDD6FE);
          color: #7C3AED;
        }
        
        .yobal-popup-title {
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 12px;
        }
        
        .yobal-popup-message {
          font-size: 14px;
          color: #64748B;
          line-height: 1.6;
          margin-bottom: 24px;
          white-space: pre-line;
        }
        
        .yobal-popup-buttons {
          display: flex;
          gap: 12px;
          justify-content: center;
        }
        
        .yobal-popup-btn {
          padding: 12px 28px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          min-width: 100px;
        }
        
        .yobal-popup-btn.primary {
          background: linear-gradient(135deg, #00A859, #00C96A);
          color: white;
        }
        
        .yobal-popup-btn.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 168, 89, 0.3);
        }
        
        .yobal-popup-btn.secondary {
          background: #F1F5F9;
          color: #64748B;
        }
        
        .yobal-popup-btn.secondary:hover {
          background: #E2E8F0;
        }
        
        .yobal-popup-btn.danger {
          background: linear-gradient(135deg, #EF4444, #F87171);
          color: white;
        }
      </style>
      <div class="yobal-popup-overlay" id="yobalPopupOverlay">
        <div class="yobal-popup">
          <div class="yobal-popup-icon" id="yobalPopupIcon">
            <i class="fa-solid fa-check"></i>
          </div>
          <div class="yobal-popup-title" id="yobalPopupTitle">Titre</div>
          <div class="yobal-popup-message" id="yobalPopupMessage">Message</div>
          <div class="yobal-popup-buttons" id="yobalPopupButtons"></div>
        </div>
      </div>
    `;
    document.body.appendChild(container);
  }

  // Afficher un popup d'alerte
  function showAlert(message, options) {
    options = options || {};
    createPopupContainer();
    
    var type = options.type || 'success';
    var title = options.title || getDefaultTitle(type);
    var buttonText = options.buttonText || 'OK';
    
    var icons = {
      success: 'fa-check',
      error: 'fa-times',
      warning: 'fa-exclamation',
      info: 'fa-info',
      question: 'fa-question'
    };
    
    var overlay = document.getElementById('yobalPopupOverlay');
    var iconEl = document.getElementById('yobalPopupIcon');
    var titleEl = document.getElementById('yobalPopupTitle');
    var messageEl = document.getElementById('yobalPopupMessage');
    var buttonsEl = document.getElementById('yobalPopupButtons');
    
    iconEl.className = 'yobal-popup-icon ' + type;
    iconEl.innerHTML = '<i class="fa-solid ' + icons[type] + '"></i>';
    titleEl.textContent = title;
    messageEl.textContent = message;
    
    buttonsEl.innerHTML = '<button class="yobal-popup-btn primary" onclick="window.YobalPopup.close()">' + buttonText + '</button>';
    
    overlay.classList.add('active');
    
    return new Promise(function(resolve) {
      window._popupResolve = resolve;
    });
  }
  
  // Afficher un popup de confirmation
  function showConfirm(message, options) {
    options = options || {};
    createPopupContainer();
    
    var type = options.type || 'question';
    var title = options.title || 'Confirmation';
    var confirmText = options.confirmText || 'Confirmer';
    var cancelText = options.cancelText || 'Annuler';
    
    var icons = {
      success: 'fa-check',
      error: 'fa-times',
      warning: 'fa-exclamation-triangle',
      info: 'fa-info',
      question: 'fa-question'
    };
    
    var overlay = document.getElementById('yobalPopupOverlay');
    var iconEl = document.getElementById('yobalPopupIcon');
    var titleEl = document.getElementById('yobalPopupTitle');
    var messageEl = document.getElementById('yobalPopupMessage');
    var buttonsEl = document.getElementById('yobalPopupButtons');
    
    iconEl.className = 'yobal-popup-icon ' + type;
    iconEl.innerHTML = '<i class="fa-solid ' + icons[type] + '"></i>';
    titleEl.textContent = title;
    messageEl.textContent = message;
    
    buttonsEl.innerHTML = 
      '<button class="yobal-popup-btn secondary" onclick="window.YobalPopup.close(false)">' + cancelText + '</button>' +
      '<button class="yobal-popup-btn primary" onclick="window.YobalPopup.close(true)">' + confirmText + '</button>';
    
    overlay.classList.add('active');
    
    return new Promise(function(resolve) {
      window._popupResolve = resolve;
    });
  }
  
  // Fermer le popup
  function closePopup(result) {
    var overlay = document.getElementById('yobalPopupOverlay');
    if (overlay) {
      overlay.classList.remove('active');
    }
    if (window._popupResolve) {
      window._popupResolve(result);
      window._popupResolve = null;
    }
  }
  
  // Obtenir le titre par défaut selon le type
  function getDefaultTitle(type) {
    var titles = {
      success: 'Succès !',
      error: 'Erreur',
      warning: 'Attention',
      info: 'Information',
      question: 'Confirmation'
    };
    return titles[type] || 'Information';
  }
  
  // Exporter l'API
  window.YobalPopup = {
    alert: showAlert,
    confirm: showConfirm,
    close: closePopup,
    
    // Raccourcis
    success: function(message, title) {
      return showAlert(message, { type: 'success', title: title });
    },
    error: function(message, title) {
      return showAlert(message, { type: 'error', title: title || 'Erreur' });
    },
    warning: function(message, title) {
      return showAlert(message, { type: 'warning', title: title || 'Attention' });
    },
    info: function(message, title) {
      return showAlert(message, { type: 'info', title: title || 'Information' });
    }
  };
  
  // Créer le conteneur au chargement
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createPopupContainer);
  } else {
    createPopupContainer();
  }
})();

