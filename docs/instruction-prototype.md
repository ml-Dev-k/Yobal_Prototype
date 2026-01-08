Tu dois créer un PROTOTYPE FRONT-END INTERACTIF d’une application mobile de livraison de colis.

⚠️ CONTRAINTES ABSOLUES
- AUCUN backend
- AUCUNE API
- AUCUNE base de données
- AUCUNE requête HTTP (fetch, axios, etc.)
- UNIQUEMENT des données mockées en JavaScript
- UNIQUEMENT HTML, CSS et JavaScript
- AUCUN framework (React, Vue, Angular interdits)

--------------------------------------------------
🎯 OBJECTIF
--------------------------------------------------

Créer un prototype réaliste permettant de SIMULER l’expérience utilisateur d’une application mobile de livraison de colis :
- navigation entre pages
- formulaires
- boutons
- dropdowns
- cartes simulées

Tout doit fonctionner SANS logique serveur.

--------------------------------------------------
📱 DESIGN & UX (TRÈS IMPORTANT)
--------------------------------------------------

- Design 100 % mobile (mobile-first)
- Interface SIMPLE et ÉPURÉE, inspirée de Wave / SendWave
- Pas de design web desktop
- Conteneur simulant un écran téléphone (≈ 375x812)
- Boutons larges, peu de texte
- Navigation pensée pour l’usage au pouce
- Une action principale par écran

--------------------------------------------------
🎨 CHARTE GRAPHIQUE (OBLIGATOIRE)
--------------------------------------------------

La charte graphique doit être TOTALEMENT FACTORISÉE.

- Créer un fichier CSS dédié (ex : variables.css)
- Utiliser EXCLUSIVEMENT des variables CSS (:root) pour :
  - couleurs principales / secondaires
  - backgrounds
  - boutons
  - bordures et radius
  - ombres
  - tailles de police
  - espacements

➡️ Modifier UNE variable doit impacter TOUT le prototype
➡️ AUCUNE couleur ou valeur graphique en dur ailleurs

--------------------------------------------------
📁 STRUCTURE DU PROJET
--------------------------------------------------

Proposer une structure claire et maintenable, par exemple :

/prototype
  /css
    variables.css
    main.css
    components.css
  /js
    mock-data.js
    navigation.js
    ui.js
  /pages
    login.html
    register.html
    home.html
  index.html

--------------------------------------------------
🧠 DONNÉES MOCKÉES
--------------------------------------------------

- Toutes les données doivent être en JavaScript
- Utiliser objets et tableaux
- Simuler :
  - utilisateurs
  - codes de confirmation
  - adresses
  - colis
- Pas de persistance réelle (localStorage facultatif)

--------------------------------------------------
🧭 NAVIGATION
--------------------------------------------------

- Navigation simple :
  - liens HTML
  - ou window.location
- Pas de SPA
- Un fichier HTML par écran

--------------------------------------------------
📐 QUALITÉ DU CODE
--------------------------------------------------

- Code clair, lisible, commenté
- Noms explicites
- Séparation stricte :
  - HTML = structure
  - CSS = style
  - JS = interactions

--------------------------------------------------
🧩 MÉTHODE DE TRAVAIL (TRÈS IMPORTANT)
--------------------------------------------------

NE PAS tout développer d’un coup.

Le développement se fait PAR ÉTAPES :
- Étape 1
- Étape 2
- Étape 3
- etc.

Tu dois UNIQUEMENT implémenter l’étape demandée.

--------------------------------------------------
📌 CONTEXTE SUPPLÉMENTAIRE
--------------------------------------------------

- Je fournirai un fichier `cahier_des_charges.md` comme référence globale
- Ce fichier sert uniquement à comprendre la vision générale
- Tu dois te concentrer UNIQUEMENT sur l’étape en cours

--------------------------------------------------
📦 LIVRABLE ATTENDU
--------------------------------------------------

- Fichiers générés ou modifiés pour l’étape demandée
- Exemple clair de variables CSS modifiables
- Projet ouvrable directement dans un navigateur
