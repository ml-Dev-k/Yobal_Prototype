/* ============================================
   NAVIGATION - YOBAL PROTOTYPE
   Gestion de la navigation entre les pages
   ============================================ */

// Navigation simple vers une page
function navigateTo(page) {
  window.location.href = page;
}

// Navigation avec paramètres (simulation)
function navigateToWithParams(page, params) {
  const queryString = new URLSearchParams(params).toString();
  window.location.href = `${page}?${queryString}`;
}

// Obtenir les paramètres de l'URL
function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    action: params.get('action') || null,
    email: params.get('email') || null
  };
}

// Exporter les fonctions
if (typeof window !== 'undefined') {
  window.navigation = {
    navigateTo,
    navigateToWithParams,
    getUrlParams
  };
}

