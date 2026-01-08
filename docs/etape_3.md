#Etape 3 — CRÉATION D’UN COLIS (PAGE D’ACCUEIL → ENVOI)
🎯 Contexte général

Depuis la page d’accueil, l’utilisateur peut envoyer un colis.
Le parcours de création de colis se fait en plusieurs étapes, avec une barre de progression en haut de l’écran (mobile).

La barre comporte 3 ou 4 étapes

Chaque étape est représentée par un segment

À chaque validation d’étape :

le segment suivant devient plus foncé

l’utilisateur comprend clairement où il en est

📍 Déclencheur du parcours
Page d’accueil

Bouton principal :
« Appuyer pour sélectionner un destinataire »

👉 Action :

Redirection vers la page de création de colis

Étape 1 active

Barre de progression positionnée sur le premier segment

🟦 ÉTAPE 1 — Sélection du destinataire
🎯 Objectif UX

Permettre à l’utilisateur de choisir facilement le destinataire du colis.

Contenu de l’écran

Champ de recherche / sélection :

Numéro de téléphone du destinataire

Liste de contacts (mockée)

Nom

Numéro

Interaction

L’utilisateur clique directement sur un contact dans la liste

👉 Action :

Le contact est sélectionné

Passage automatique à l’Étape 2

La barre de progression avance au niveau 2

🟦 ÉTAPE 2 — Création du colis (items)
🎯 Objectif UX

Permettre à l’utilisateur de décrire le contenu du colis.

Un colis peut contenir un ou plusieurs items.

Création d’un item

Pour chaque item, l’utilisateur renseigne :

Catégorie

Produits alimentaires

Vêtements

Accessoires

Autres catégories possibles

Taille approximative

S

M

L

XL

Poids approximatif

Champ simple (valeur indicative)

Quantité

Nombre d’items identiques

Actions possibles

Bouton : Ajouter l’item

Après ajout :

Message : « Voulez-vous ajouter un autre item ? »

Boutons :

Ajouter un autre item

Continuer

👉 Interaction :

L’utilisateur peut ajouter autant d’items que nécessaire

Quand il décide de continuer :

Passage à l’Étape 3

Barre de progression au niveau 3

🟦 ÉTAPE 3 — Livraison & options du colis
🎯 Objectif UX

Définir les modalités de livraison du colis.

1️⃣ Lieu de dépôt / livraison

L’utilisateur choisit :

📍 Point relais proche du destinataire
OU

🏠 Adresse principale du destinataire

2️⃣ Options du colis

Case à cocher :

Colis fragile

Colis urgent

3️⃣ Créneau de récupération du colis

L’utilisateur choisit un intervalle horaire pendant lequel le livreur peut venir récupérer le colis :

Exemple :

08h – 12h

12h – 16h

16h – 20h

4️⃣ Cas spécifique : colis urgent

Si colis urgent est sélectionné :

L’utilisateur renseigne :

Une heure ou un créneau précis

(ex : livraison avant 14h)

📌 Dans ce cas :

Le choix de créneau de remise au destinataire est simplifié

Priorité donnée à la rapidité

👉 Action finale :

Bouton : Envoyer le colis

Fin du parcours de création