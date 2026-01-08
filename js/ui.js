/* ============================================
   INTERACTIONS UI - YOBAL PROTOTYPE
   Gestion des interactions utilisateur
   ============================================ */

// Basculer entre les onglets
function switchTab(tabElement, tabName) {
  // Retirer la classe active de tous les onglets
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => tab.classList.remove('active'));

  // Ajouter la classe active à l'onglet cliqué
  tabElement.classList.add('active');

  // Afficher/masquer les formulaires correspondants
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (tabName === 'login') {
    if (loginForm) loginForm.classList.remove('hidden');
    if (registerForm) registerForm.classList.add('hidden');
  } else if (tabName === 'register') {
    if (loginForm) loginForm.classList.add('hidden');
    if (registerForm) registerForm.classList.remove('hidden');
  }
}

// Initialiser les onglets
function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const tabName = this.dataset.tab;
      switchTab(this, tabName);
    });
  });
}

// Gérer la soumission du formulaire de connexion
function handleLoginSubmit(event) {
  if (event) {
    event.preventDefault();
  }

  // Vérifier que mockData est disponible
  if (!window.mockData) {
    console.error('mockData n\'est pas disponible');
    showMessage('Erreur de chargement. Veuillez recharger la page.', 'error');
    return;
  }

  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');

  if (!emailInput || !passwordInput) {
    console.error('Les champs de formulaire ne sont pas trouvés');
    showMessage('Erreur: formulaire non trouvé', 'error');
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Validation basique
  if (!email || !password) {
    showMessage('Veuillez remplir tous les champs', 'error');
    return;
  }

  // Vérifier les identifiants
  const user = window.mockData.verifyLogin(email, password);

  if (user) {
    window.mockData.setCurrentUser(user);
    window.mockData.setIsRegistering(false);

    // Vérifier que navigation est disponible
    if (!window.navigation) {
      console.error('navigation n\'est pas disponible');
      showMessage('Erreur de navigation. Veuillez recharger la page.', 'error');
      return;
    }

    // Vérifier si le profil est complété
    const profileCompleted = window.mockData.isProfileCompleted ? window.mockData.isProfileCompleted(user.id) : false;

    if (profileCompleted) {
      // Rediriger vers la page d'accueil
      window.location.href = 'home.html';
    } else {
      // Rediriger vers la complétion du profil
      window.location.href = 'profile-completion.html';
    }
  } else {
    showMessage('Email ou mot de passe incorrect', 'error');
  }
}

// Gérer la soumission du formulaire d'inscription
function handleRegisterSubmit(event) {
  event.preventDefault();

  // Vérifier que mockData est disponible
  if (!window.mockData) {
    console.error('mockData n\'est pas disponible');
    showMessage('Erreur de chargement. Veuillez recharger la page.', 'error');
    return;
  }

  const firstName = document.getElementById('registerFirstName').value.trim();
  const lastName = document.getElementById('registerLastName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const phone = document.getElementById('registerPhone').value.trim();
  const password = document.getElementById('registerPassword').value;

  // Validation basique
  if (!firstName || !lastName || !email || !phone || !password) {
    showMessage('Veuillez remplir tous les champs', 'error');
    return;
  }

  // Vérifier si l'email existe déjà
  if (window.mockData.emailExists(email)) {
    showMessage('Cet email est déjà utilisé', 'error');
    return;
  }

  // Créer l'utilisateur
  const newUser = window.mockData.createUser({
    firstName,
    lastName,
    email,
    phone,
    password
  });

  window.mockData.setCurrentUser(newUser);
  window.mockData.setIsRegistering(true);

  // Générer un code de confirmation
  const code = window.mockData.getConfirmationCode(email);

  // Vérifier que navigation est disponible
  if (!window.navigation) {
    console.error('navigation n\'est pas disponible');
    showMessage('Erreur de navigation. Veuillez recharger la page.', 'error');
    return;
  }

  // Rediriger vers l'écran de confirmation
  window.navigation.navigateToWithParams('confirmation.html', {
    action: 'register',
    email: email
  });
}

// Afficher un message
function showMessage(text, type = 'info') {
  // Supprimer les messages existants
  const existingMessage = document.querySelector('.message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Créer le nouveau message
  const message = document.createElement('div');
  message.className = `message message-${type}`;
  message.textContent = text;

  // Insérer le message en haut du formulaire
  const form = document.querySelector('.form');
  if (form) {
    form.parentNode.insertBefore(message, form);
  } else {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.insertBefore(message, mainContent.firstChild);
    }
  }

  // Supprimer le message après 5 secondes
  setTimeout(() => {
    message.remove();
  }, 5000);
}

// Initialiser les formulaires
function initForms() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm) {
    // Supprimer les anciens listeners s'ils existent
    const newLoginForm = loginForm.cloneNode(true);
    loginForm.parentNode.replaceChild(newLoginForm, loginForm);

    // Ajouter le nouveau listener
    document.getElementById('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      handleLoginSubmit(e);
    });
  }

  if (registerForm) {
    // Supprimer les anciens listeners s'ils existent
    const newRegisterForm = registerForm.cloneNode(true);
    registerForm.parentNode.replaceChild(newRegisterForm, registerForm);

    // Ajouter le nouveau listener
    document.getElementById('registerForm').addEventListener('submit', function (e) {
      e.preventDefault();
      handleRegisterSubmit(e);
    });
  }
}

// Initialiser l'interface au chargement
function initUI() {
  initTabs();
  initForms();
}

// Exporter les fonctions
if (typeof window !== 'undefined') {
  window.ui = {
    switchTab,
    showMessage,
    initUI
  };

  // Fonction d'initialisation sécurisée
  function safeInit() {
    // Initialiser les onglets immédiatement
    initTabs();

    // Attendre que mockData et navigation soient disponibles pour les formulaires
    function initFormsWhenReady() {
      if (window.mockData && window.navigation) {
        initForms();
      } else {
        // Réessayer après un court délai
        setTimeout(initFormsWhenReady, 50);
      }
    }

    initFormsWhenReady();
  }

  // Initialiser automatiquement au chargement
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', safeInit);
  } else {
    safeInit();
  }

  // Aussi essayer après le chargement complet de la page
  window.addEventListener('load', function () {
    if (!document.getElementById('loginForm').hasAttribute('data-initialized')) {
      safeInit();
    }
  });
}

