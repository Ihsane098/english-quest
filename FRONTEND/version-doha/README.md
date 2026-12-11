# CurioFun — version Doha
Prototype frontend indépendant. HTML, CSS, JavaScript sans dépendances npm.
## Lancer
Ouvrir FRONTEND/version-doha/index.html avec Live Server dans VS Code (localhost). Chrome ou Edge conseillé pour la reconnaissance vocale. Aucune clé API requise pour cette maquette.
## Images
Voir assets/README.md. L'image déjà présente dans le dépôt sert de fond provisoire. Les sept avatars ont un emoji de secours si leurs fichiers sont absents.
## Ce qui fonctionne dans la maquette
Création de profil enfant (pseudo, âge, avatar et PIN de démonstration), connexion, test fixe de 20 questions avec score local, carte responsive, trois catégories par niveau, une leçon et trois exercices par catégorie, indice à la première erreur, correction à la deuxième, trophées, progression, streak journalier, synthèse vocale et reconnaissance vocale si le navigateur la prend en charge.
Les niveaux jusqu'au niveau proposé par le test sont accessibles ; ensuite chaque niveau se débloque après ses trois leçons. Trophées uniques par catégorie et niveau.
## Limites
Ce n'est pas un système d'authentification sécurisé en production : stockage local du navigateur, PIN haché pour la démo uniquement (un PIN court est vulnérable). Ne pas saisir de données réelles d'enfants. Pas de MySQL, de compte parent, de session serveur ou d'appel IA. Le vrai backend devra gérer les identités, les profils, la sécurité, la progression et les secrets. Les questions, histoires, cours, indices et corrections sont statiques dans content.js. L'IA réelle devra être appelée uniquement par le backend, avec contenus structurés adaptés à l'âge et validés. La nouvelle génération de cours et de quiz par IA élargit le périmètre précédemment prévu : définir et valider les routes avant intégration.
La voix utilise l'API du navigateur et peut nécessiter Internet, autorisation du micro, et un service de reconnaissance du fournisseur du navigateur. Aucune transcription envoyée à notre backend dans ce prototype.
Aucun fichier existant modifié.

## Version 2
Logo : ajouter assets/logo-fox.png (ou logo-fox.webp). Les avatars et les deux fonds sont conservés. Les réponses du test de niveau restent modifiables jusqu’à sa fin, avec navigation précédente/suivante et calcul du score final. Les exercices gardent leurs indices et corrections. Palais SVG et cercles en bois sur la carte responsive. Toujours un prototype local, sans IA ni MySQL.
