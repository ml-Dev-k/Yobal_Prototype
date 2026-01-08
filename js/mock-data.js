/* ============================================
   DONNÉES MOCKÉES - YOBAL PROTOTYPE
   Toutes les données sont simulées en JavaScript
   ============================================ */

// Utilisateurs mockés
const mockUsers = [
  {
    id: 1,
    email: 'test@yobal.sn',
    password: 'password123',
    firstName: 'Amadou',
    lastName: 'Diallo',
    phone: '+221771234567',
    verified: false
  },
  {
    id: 2,
    email: 'demo@yobal.sn',
    password: 'demo123',
    firstName: 'Fatou',
    lastName: 'Sarr',
    phone: '+221772345678',
    verified: false
  }
];

// Codes de confirmation mockés
const mockConfirmationCodes = {
  // Format: email -> code
  'test@yobal.sn': '123456',
  'demo@yobal.sn': '654321'
};

// Générer un code de confirmation aléatoire
function generateConfirmationCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Stocker le code généré pour un email
const generatedCodes = {};

// Obtenir ou générer un code pour un email
function getConfirmationCode(email) {
  if (!generatedCodes[email]) {
    generatedCodes[email] = generateConfirmationCode();
  }
  return generatedCodes[email];
}

// Vérifier un code de confirmation
function verifyConfirmationCode(email, code) {
  const expectedCode = getConfirmationCode(email);
  return code === expectedCode;
}

// Vérifier les identifiants de connexion
function verifyLogin(email, password) {
  console.log('verifyLogin appelé avec:', email, 'password length:', password ? password.length : 0);
  console.log('mockUsers disponibles:', mockUsers.length);
  console.log('Recherche dans:', mockUsers.map(u => u.email));
  
  const user = mockUsers.find(u => {
    const emailMatch = u.email === email;
    const passwordMatch = u.password === password;
    console.log('Comparaison:', u.email, '===', email, '?', emailMatch, '|', 'password match?', passwordMatch);
    return emailMatch && passwordMatch;
  });
  
  console.log('Utilisateur trouvé:', user ? user.email : 'aucun');
  return user || null;
}

// Créer un nouvel utilisateur
function createUser(userData) {
  const newUser = {
    id: mockUsers.length + 1,
    email: userData.email,
    password: userData.password,
    firstName: userData.firstName,
    lastName: userData.lastName,
    phone: userData.phone,
    verified: false
  };
  mockUsers.push(newUser);
  return newUser;
}

// Vérifier si un email existe déjà
function emailExists(email) {
  return mockUsers.some(u => u.email === email);
}

// Stocker les données de session (simulation)
let currentUser = null;
let isRegistering = false;

// Stocker les profils complétés (userId -> boolean)
const completedProfiles = {};

// Stocker les adresses des utilisateurs (userId -> array of addresses)
const userAddresses = {};

// Générer une adresse fictive
function generateMockAddress() {
  const streets = ['Avenue Léopold Sédar Senghor', 'Boulevard Général de Gaulle', 'Rue de la République', 'Avenue Cheikh Anta Diop', 'Rue Mermoz'];
  const cities = ['Dakar', 'Thiès', 'Saint-Louis', 'Kaolack', 'Ziguinchor'];
  const street = streets[Math.floor(Math.random() * streets.length)];
  const number = Math.floor(Math.random() * 200) + 1;
  const city = cities[Math.floor(Math.random() * cities.length)];
  
  return {
    id: Date.now(),
    street: `${number} ${street}`,
    city: city,
    country: 'Sénégal',
    isPrimary: false,
    lat: 14.7167 + (Math.random() - 0.5) * 0.1,
    lng: -17.4677 + (Math.random() - 0.5) * 0.1
  };
}

// Ajouter une adresse pour un utilisateur
function addAddress(userId, address) {
  if (!userAddresses[userId]) {
    userAddresses[userId] = [];
  }
  userAddresses[userId].push(address);
  return address;
}

// Obtenir les adresses d'un utilisateur
function getUserAddresses(userId) {
  return userAddresses[userId] || [];
}

// Définir une adresse principale
function setPrimaryAddress(userId, addressId) {
  if (userAddresses[userId]) {
    userAddresses[userId].forEach(addr => {
      addr.isPrimary = addr.id === addressId;
    });
  }
}

// Vérifier si le profil est complété
function isProfileCompleted(userId) {
  return completedProfiles[userId] || false;
}

// Marquer le profil comme complété
function completeProfile(userId) {
  completedProfiles[userId] = true;
}

// Fonctions d'export pour utilisation dans d'autres fichiers
if (typeof window !== 'undefined') {
  window.mockData = {
    mockUsers,
    getConfirmationCode,
    verifyConfirmationCode,
    verifyLogin,
    createUser,
    emailExists,
    getCurrentUser: () => currentUser,
    setCurrentUser: (user) => { currentUser = user; },
    isRegistering: () => isRegistering,
    setIsRegistering: (value) => { isRegistering = value; },
    generateMockAddress,
    addAddress,
    getUserAddresses,
    setPrimaryAddress,
    isProfileCompleted,
    completeProfile,
    userAddresses // Exporter pour permettre la modification directe
  };
}

