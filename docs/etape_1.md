## 🧩 ÉTAPE 1 — INSCRIPTION & CONNEXION (AUTHENTIFICATION)

### 🎯 Objectif UX

Permettre à l’utilisateur :

* soit de se connecter à un compte existant
* soit de créer un nouveau compte
  avec une simulation de sécurisation par code (OTP mocké).

---

### 1️⃣ Écran : Connexion / Inscription

#### Structure de l’écran

* Logo / nom de l’application
* Titre : **Bienvenue**
* Deux onglets ou boutons :

  * **Se connecter**
  * **Créer un compte**

---

### 🟢 Cas 1 : Se connecter

**Champs :**

* Email
* Mot de passe

**Bouton principal :**

* **Se connecter**

👉 **Action :**

* Redirection vers l’écran de confirmation par code

---

### 🔵 Cas 2 : Créer un compte

**Champs :**

* Nom
* Prénom
* Email
* Numéro de téléphone
* Mot de passe

**Bouton principal :**

* **Créer mon compte**

👉 **Action :**

* Redirection vers l’écran de confirmation par code

---

### 2️⃣ Écran : Confirmation par code (mocké)

#### 🎯 Objectif UX

Simuler une validation sécurisée de type OTP / confirmation email.

#### Structure

* Message :

  > « Un code de confirmation a été envoyé à votre adresse email »
* Champ :

  * Code de confirmation (ex : 6 chiffres)
* Bouton :

  * **Confirmer**

#### 📌 Règles UX importantes

* Le code est **mocké et visible** (ex : *Code de test : 123456*)
* Aucune vraie vérification backend

👉 **Action :**

* Si l’utilisateur vient de s’inscrire → redirection vers **Connexion**
* Si l’utilisateur vient de se connecter → redirection vers **Étape 2 : Complétion du profil**
