ÉTAPE 5 — Création de la page Administrateur (Back-Office)
🎯 Objectif général

L’objectif de l’étape 5 est de concevoir une page administrateur (back-office) destinée aux administrateurs de la plateforme Yobal, afin de :

gérer l’ensemble des utilisateurs,

valider ou refuser les demandes de changement de profil (livreur / point relais),

suivre les performances et statistiques globales de la plateforme.

👉 Cette page est exclusivement conçue pour un usage PC (desktop).
❌ Elle ne doit pas être pensée comme un écran mobile.

🖥️ Contexte d’utilisation

Les administrateurs accèdent à la plateforme depuis un ordinateur

Interface large, tableau de bord, listes, filtres avancés

Optimisée pour le contrôle, la vérification et la prise de décision

👥 Gestion des utilisateurs (vue principale)
1️⃣ Liste globale des utilisateurs

La page admin doit afficher tous les utilisateurs de la plateforme, regroupant :

Clients standards

Livreurs

Points de relais

Chaque utilisateur apparaît sur une ligne avec au minimum :

Nom & prénom

Numéro de téléphone

Type de profil

Région / département

Statut du profil (ex. : actif, en attente de validation)

Date d’inscription

2️⃣ Filtres avancés

L’administrateur doit pouvoir filtrer les utilisateurs par :

Type de profil :

Client standard

Livreur

Point de relais

Statut du profil :

Profil actif

Profil en attente de validation

Région / département

Demandes en cours (ex. : devenir livreur, devenir point relais)

👉 Un filtre spécifique « Profils en attente de validation » doit afficher tous les utilisateurs nécessitant une action admin.

3️⃣ Recherche rapide

Une barre de recherche permet de retrouver un utilisateur par :

Nom

Prénom

Numéro de téléphone

Résultats affichés instantanément dans la liste.

🟡 Gestion des demandes de validation (livreur / point relais)
1️⃣ Visibilité des demandes

Lorsqu’un utilisateur fait une demande pour :

devenir livreur

devenir point relais

👉 Sa ligne affiche clairement la mention :

Profil en attente de validation

Ces profils doivent être immédiatement visibles depuis :

la liste globale

le filtre “Profils en attente de validation”

2️⃣ Détail d’un profil (clic sur un utilisateur)

En cliquant sur un utilisateur en attente de validation, l’admin accède à une page détaillée contenant :

📄 Informations fournies

Informations personnelles

Informations véhicule (si livreur)

Adresse du point relais (si point relais)

📎 Documents envoyés

Carte d’identité

Carte grise

Permis de conduire

Casier judiciaire (si fourni)

Autres documents spécifiques

👉 Chaque document est :

visualisable

téléchargeable

associé à un statut

3️⃣ Actions administrateur sur les documents

Pour chaque document, l’admin peut :

✅ Valider le document

❌ Demander un renvoi avec motif obligatoire

Motifs proposés (exemples) :

Document illisible

Document non conforme

Document expiré

Document incorrect

👉 Le motif est :

visible par l’utilisateur

affiché dans son espace personnel

accompagné d’une action « Renvoyer le document »

4️⃣ Validation finale du profil

Une fois tous les documents validés :

L’admin peut accepter la demande

Effet immédiat :

L’utilisateur devient officiellement :

Livreur

ou Point de relais

Son statut passe à Profil validé

🔄 Impact côté application utilisateur

Après validation admin :

✅ Ce que l’utilisateur NE voit PLUS

Les actions :

« Devenir livreur »

« Devenir point de relais »

✅ Ce que l’utilisateur voit À LA PLACE

Une seule action principale :

Mon espace livreur

ou Mon espace point relais

👉 Ces espaces seront conçus dans une étape ultérieure.

📊 Statistiques & indicateurs Yobal (Dashboard admin)

La page admin doit aussi inclure un tableau de bord statistiques, avec notamment :

Nombre total d’envois

Revenus générés

Bénéfices

Nombre de livreurs actifs

Nombre de points relais actifs

Volume de colis par période (jour / semaine / mois)

Ces statistiques doivent être visibles en un coup d’œil sur la page admin.

🧩 Résumé clé de l’Étape 5

Page desktop uniquement

Vue globale de tous les utilisateurs

Filtres puissants + recherche

Gestion complète des validations

Communication claire admin ↔ utilisateur

Dashboard statistiques Yobal

Impact direct sur l’UX utilisateur après validation

-------------------------------------------------------------


N'essayez pas d'inventer les chiffres pour les statistiques , mettez juste 0 , la liste des utilisateurs doit uniquement avoir le nombre de user à l'instant t sur le prototype , 1 pour l'instant alors.

Comme vous l'avez fait avec le bouton faisnt aparaitre le sidebar du gauche , je veux un bouton faisant apparaitre un sidebar à droite ou je pourrais switcher entre l'ecran admin et l'ecran utilisateur afin de suivre les flux de la demande d
evolution de profil en temps reel