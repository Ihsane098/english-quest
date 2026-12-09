# CurioFun — couche de données (proposition à valider)

## 1. Périmètre et décisions à confirmer

Node.js 22+, CommonJS, mysql2, MySQL 8.0.16+ (pas MariaDB), backend Express existant.
Le PDF indique 5e/6e primaire, le message indique 4e/5e : school_year accepte 4, 5, 6 jusqu'à validation.
Les parents se connectent par email et mot de passe ; les enfants par pseudonyme globalement unique et PIN bcrypt. Doha gère les sessions, la vérification bcrypt et les autorisations. Pas de stockage des conversations ou de la voix de mineurs.
Le prototype front-end.html utilise localStorage et les clés placement/forest/castle/village/final, ainsi qu'un défi vocal. index.html affiche XP, gemmes, streak, langue et niveau, mais son app.js n'a pas été fourni. Le guide décrit Désert/Forêt/Ville : désert et ville sont des entrées inactives de démonstration, non des mondes validés. Le catalogue des activités réelles de la seconde version reste à transmettre. Le CSS et les fichiers HTML ne sont pas modifiés.
Le score SQL est un pourcentage 0–100 ; le statut est déterminé par Doha. La table progress représente le dernier état fourni par le service ; si un niveau terminé doit rester terminé après un nouvel échec, le service doit conserver le statut completed (ou faire valider une règle distincte pour attempts et progress). Les seuils, XP, déblocages, gemmes et streak restent dans les services. Les trophées sont non répétables ; les monnaies sont des compteurs. L'avatar est un identifiant d'apparence, pas une URL libre à afficher sans validation. Pas de reset destructif ni de suppression de compte implémentée sans règle de conservation validée.

## 2. Diagramme entité-relation

```mermaid
erDiagram
 PARENTS ||--o{ CHILDREN : possede
 CHILDREN ||--o| CHILD_STATS : statistiques
 WORLDS o|--o{ ACTIVITIES : contient
 CHILDREN ||--o{ PROGRESS : progresse
 ACTIVITIES ||--o{ PROGRESS : concerne
 CHILDREN ||--o{ ATTEMPTS : tente
 ACTIVITIES ||--o{ ATTEMPTS : concerne
 CHILDREN ||--o{ CHILD_REWARDS : obtient
 REWARDS ||--o{ CHILD_REWARDS : attribue
 CHILDREN ||--o{ DAILY_PRESENCE : presence
```

## 3. Dictionnaire des données

| Table | Clés et champs | Rôle |
|---|---|---|
| parents | id INT PK, name VARCHAR(80) NOT NULL, email VARCHAR(254) unique, password_hash VARCHAR(255), created_at TIMESTAMP | Compte parent |
| children | id INT PK, parent_id FK, nickname VARCHAR(60) unique, pin_hash VARCHAR(255) NOT NULL, school_year TINYINT, avatar VARCHAR(80), helper_language ENUM, created_at | Profil enfant et préférences |
| worlds | id VARCHAR(64) PK, title VARCHAR(120), sort_order SMALLINT, active BOOL | Catalogue des mondes |
| activities | id VARCHAR(64) PK, world_id FK nullable, title, kind ENUM, question_count SMALLINT nullable, active BOOL | Références stables des activités |
| progress | child_id + activity_id PK/FK, score DECIMAL(5,2), status ENUM, updated_at | Dernier état par activité |
| attempts | id INT PK, child_id FK, activity_id FK, attempt_key VARCHAR(64), score, status, created_at | Historique, unique par enfant et clé de tentative |
| child_stats | child_id PK/FK, english_level VARCHAR(40) nullable, lumi_level, stars, xp, gems, streak, version (INT), updated_at | Compteurs et niveaux calculés par Doha, version anti-écrasement |
| rewards | id VARCHAR(64) PK, title, kind ENUM | Catalogue des trophées/badges/cosmétiques |
| child_rewards | child_id + reward_id PK/FK, awarded_at | Attribution unique |
| daily_presence | child_id + activity_date DATE PK/FK | Présence quotidienne unique |

Toutes les relations sont InnoDB et les identifiants numériques sont des INT UNSIGNED. Les FK empêchent les orphelins ; les index accélèrent les recherches. Les champs exacts sont dans schema.sql.

## 4. Préparer Git et le projet

Depuis le dossier racine english-quest, avec des modifications locales sauvegardées :

```bash
 git --version
 node -v
 npm -v
 git status
 git fetch origin
 git branch -r
 git switch -c feature/backend-database origin/develop-backend
 git push -u origin feature/backend-database
 git branch
```

Si le projet n'est pas encore cloné, utiliser `git clone URL_DU_REPOSITORY` puis `cd english-quest`. Le vrai lien et l'accès GitHub sont à récupérer auprès de l'équipe. Si la branche existe déjà, utiliser la branche existante (si elle est uniquement distante : `git switch --track origin/feature/backend-database`). Si develop-backend manque, demander à Doha de la publier. Ne pas relancer npm init.

Avant d'intégrer les fichiers, vérifier le backend commun :

```bash
 cd BACKEND
 npm ci
 npm run dev
```

Tester http://localhost:3000/api/test si cette route existe comme annoncé dans le PDF, puis Ctrl+C. Cette route ne vérifie pas forcément MySQL. Vérifier que package.json utilise CommonJS (absence de type:module ou type:commonjs) et que Node est en version 22+.
Si mysql2 manque : après accord de Doha, `npm install mysql2`. Ne pas écraser package.json ni son lockfile. Depuis la racine, utiliser le générateur unique livré ou copier les fichiers du ZIP. Fusionner manuellement les fichiers déjà existants, notamment config/db.js, README.md et .env.example ; ne pas remplacer les paramètres JWT/API de Doha.

## 5. MySQL Workbench

1. Démarrer MySQL Server. Workbench est seulement son client. Créer une connexion Standard TCP/IP vers 127.0.0.1:3306 avec un compte administrateur local et cliquer Test Connection.
2. File > Open SQL Script > BACKEND/database/schema.sql. Vérifier la cible, exécuter tout le script (éclair sans sélection). Rafraîchir SCHEMAS.
3. Exécuter `database/migrations/001_presence_date_index.sql`, puis `database/migrations/002_authentication.sql` et `database/seed.sql` dans le même ordre. Le seed est rejouable sans écraser les entrées existantes. Les migrations s'appliquent dans l'ordre numérique ; le schéma initial seul ne met pas à jour une ancienne base. La migration 001 ajoute un index non destructif et ne fait rien s'il existe. La migration 002 ajoute les champs d'authentification et l'unicité du pseudonyme ; voir la procédure ci-dessous. Noter la migration appliquée dans le journal de l'équipe ; ne pas utiliser le schéma comme migration d'une base déjà différente.
4. Vérifier avec les requêtes :

```sql
USE curiofun;
SELECT DATABASE(), VERSION();
SHOW TABLES;
SHOW CREATE TABLE progress;
SELECT * FROM worlds;
SELECT * FROM activities;
SHOW INDEX FROM daily_presence;
```

5. Depuis BACKEND, générer le SQL de test : `node database/prepare-test-sql.js`. Ouvrir `database/test-setup.local.sql` dans Workbench et exécuter le script complet : il crée seulement `curiofun_test` et son catalogue. Pour regénérer le fichier, retirer uniquement ce fichier SQL généré localement, pas une base.
6. Ouvrir `database/grants.example.sql` dans Workbench, remplacer les deux mots de passe fictifs localement (ne pas enregistrer de secrets dans Git) et exécuter avec l'administrateur. Si les comptes existent, vérifier leur mot de passe et les droits réels. Le compte normal n'a que SELECT/INSERT/UPDATE ; le compte de test a aussi DELETE uniquement sur curiofun_test.
7. Créer ou compléter BACKEND/.env à partir de .env.example, avec le vrai secret local. Si .env existe, conserver les variables API/JWT. Vérifier que .gitignore à la racine ou dans BACKEND contient au moins :

```gitignore
.env
.env.*
!.env.example
node_modules/
test-setup.local.sql
```

Ne jamais publier la base, les mots de passe, ni ouvrir MySQL sur Internet.

### Mise à niveau 002 sur une installation existante

Arrêter le backend, sauvegarder les deux bases et exécuter `database/migrations/002_authentication.sql` en tant qu'administrateur dans Workbench sur curiofun. Le script est réexécutable ; les ALTER TABLE MySQL ne sont pas une transaction unique. Aucun effacement de données. Si des comptes existent sans nom/PIN bcrypt ou des pseudonymes en doublon, la migration s'arrête après l'ajout des colonnes nullables. Ne pas démarrer l'application avant la fin de la migration. Identifier les comptes à compléter sans afficher les secrets :

```sql
SELECT id FROM parents WHERE name IS NULL OR TRIM(name)='';
SELECT id, parent_id FROM children WHERE pin_hash IS NULL OR CHAR_LENGTH(pin_hash)<>60 OR NOT REGEXP_LIKE(pin_hash, '^[$]2[ab][$](0[4-9]|[12][0-9]|3[01])[$][./A-Za-z0-9]{53}$','c');
SELECT nickname, COUNT(*) AS n FROM children GROUP BY nickname HAVING COUNT(*)>1;
```

Compléter les noms réels, faire définir/réinitialiser les PIN par les propriétaires via le service qui produit un hash bcrypt, et résoudre les doublons avec les propriétaires avant de relancer le script. Ne pas inventer de PIN partagé ni stocker un PIN en clair. Le pseudonyme est globalement unique selon la collation de la table (par défaut insensible à la casse et aux accents).

Pour curiofun_test, retirer uniquement l'ancien fichier généré `database/test-setup.local.sql` s'il existe, relancer `node database/prepare-test-sql.js` depuis BACKEND, puis exécuter le nouveau fichier dans Workbench. Il inclut les migrations 001 et 002 et ne cible que curiofun_test. Ne pas supprimer les bases. Vérifier les colonnes et l'index UNIQUE via `SHOW CREATE TABLE parents;` et `SHOW CREATE TABLE children;` dans chaque base.

## 6. Vérifier la connexion Node

Depuis BACKEND :

```bash
node -e "const p=require('./config/db');p.testConnection().then(console.log).catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>p.end())"
```

Résultat attendu : true. En cas de ECONNREFUSED, vérifier le serveur et le port ; ER_ACCESS_DENIED_ERROR, vérifier compte, mot de passe et GRANT ; ER_BAD_DB_ERROR, vérifier schema.sql. Ne pas désactiver la sécurité MySQL pour résoudre ces erreurs.

## 7. Contrats à transmettre à Doha

Tous les retours JavaScript utilisent camelCase. Les paramètres numériques doivent être des nombres entiers (convertir et valider les paramètres Express). Les erreurs `VALIDATION`, `NOT_FOUND`, `DUPLICATE`, `CONFLICT` sont à traduire en HTTP 400/404/409/409 ; les erreurs SQL inattendues en 500 sans détail interne exposé. `parentId` vient de la session/token vérifié, jamais de req.body. Les hashes du mot de passe et du PIN sont calculés par Doha avant createParent/createChild. Le modèle enfant vérifie uniquement le format bcrypt $2a$/$2b$, pas le secret. Ne jamais exposer les résultats de findParentByEmail ou findChildByNickname directement au frontend. Doha doit utiliser bcrypt.compare, limiter les tentatives de connexion (PIN de faible entropie), renvoyer un message générique en cas d’échec et vérifier les sessions/jetons avant chaque accès. Les fonctions ci-dessous ne constituent pas une API d’authentification complète.

| Fonction | Retour |
|---|---|
| parent.createParent({name,email,passwordHash}) | profil parent sans hash |
| parent.findParentByEmail(email) | parent + hash ou null (interne auth) |
| parent.findParentById(parentId) | parent sans hash ou null |
| child.createChild({parentId,nickname,schoolYear,pinHash,avatar?,helperLanguage?}) | profil sans PIN/hash + stats initialisées |
| child.findChildByNickname(nickname) | profil + pinHash ou null (interne auth) |
| child.findChildByIdAndParent(childId,parentId) | profil ou null |
| child.listChildrenByParent(parentId) | tableau |
| child.updateChild({childId,parentId,nickname?,schoolYear?,avatar?,helperLanguage?}) | profil modifié |
| progress.listActivities() | catalogue actif |
| progress.getProgress(childId,parentId) | états par activité |
| progress.listAttempts(childId,parentId) | historique |
| progress.getStats(childId,parentId) | niveau, compteurs, version |
| progress.updateEnglishLevel({childId,parentId,englishLevel}) | stats avec niveau actualisé, version incrémentée |
| progress.saveStats({childId,parentId,englishLevel,lumiLevel,stars,xp,gems,streak,expectedVersion}) | stats actualisées |
| progress.saveProgress({childId,parentId,activityId,attemptKey,score,status,stats?,rewardIds?}) | résultat et duplicate |
| progress.markPresence({childId,parentId,date}) | date enregistrée |
| progress.listPresence(childId,parentId) | dates YYYY-MM-DD |
| reward.listRewardCatalog() | catalogue |
| reward.listRewards(childId,parentId) | récompenses de l'enfant |
| reward.awardReward({childId,parentId,rewardId}) | awarded true/false |

Exemple d'intégration dans un service de Doha (pas une route prête à exposer) :

```js
const progress = require('../models/progress.model');
// Le service a vérifié l'identité, les réponses, le catalogue et le déblocage.
// attemptKey est générée une seule fois par tentative et conservée lors des retries.
async function persistVerifiedResult(parentId, childId, result) {
  return progress.saveProgress({
    parentId, childId, activityId: result.activityId,
    attemptKey: result.attemptKey, score: result.scorePercent,
    status: result.status, stats: result.calculatedStats,
    rewardIds: result.rewardIds || []
  });
}
```

Après le test de niveau, Doha valide la réponse Grok AI (niveau autorisé, longueur maximale 40 caractères) et appelle updateEnglishLevel avec le parent authentifié ou l’identité enfant vérifiée. Cette fonction ne change ni XP, ni étoiles, ni gemmes, ni streak, ni lumiLevel. Relire les stats avant une sauvegarde ultérieure : la version augmente. Le modèle ne fait aucun appel Grok AI.

Le champ stats, s'il est fourni, contient TOUS les compteurs, le niveau et expectedVersion lu avant le calcul. Sur CONFLICT, relire et recalculer. Une tentative déjà enregistrée avec les mêmes score/statut/activité renvoie duplicate:true sans réattribuer les compteurs (les stats/rewardIds du retry ne sont pas réappliqués). Les valeurs doivent être validées côté serveur ; ne jamais croire les scores/XP envoyés par un navigateur. Une récompense inconnue annule l'opération complète. La présence peut être enregistrée séparément et dédupliquée ; sa date doit venir du serveur selon le fuseau choisi. Les règles de déblocage et la présence ne sont pas confondues.

### Correspondance frontend

- `S.stars`, `hud-xp`, `hud-gems`, `hud-streak` -> getStats (stars/xp/gems/streak).
- `S.level`, `level-badge-label`, `stLvl` -> englishLevel / lumiLevel.
- `S.done[forest/castle/village/final]` -> getProgress, statut completed. Le service maintient la réussite acquise si cette règle est validée.
- `helper-lang-select` -> helperLanguage ; Style Studio -> avatar + récompenses cosmétiques.
- Quiz : le service convertit 3/4 en 75 %, vérifie les réponses, calcule les stats et appelle saveProgress. Les seuils du prototype (50 %, placement 2/4 et 4/4) ne sont pas imposés dans la BD.
- Le service doit définir les routes HTTP et le frontend doit appeler ces routes, pas MySQL. localStorage pourra rester un cache non autoritaire. Aucun token/secret MySQL dans le navigateur.

## 8. Tests d'intégration (sur base de test exclusivement)

La base de test est indépendante. Définir explicitement DB_NAME et DB_USER avant le lancement, et le mot de passe du compte de test. Pour éviter les secrets dans l'historique du terminal, créer un fichier local `.env.test` (ignoré par Git) à partir de .env.example, en changeant DB_NAME=curiofun_test, DB_USER=curiofun_test_app et DB_PASSWORD. Lancer depuis BACKEND :

```bash
node --env-file=.env.test --test tests/database.test.js
```

Si des variables DB sont déjà exportées dans le terminal, les retirer ou vérifier qu'elles pointent vers le compte de test : les variables existantes ont priorité sur les fichiers env. Le test refuse une base ou un utilisateur différent. Vérifier que le catalogue et la migration sont installés. Les tests vérifient la connexion, l'index de migration, les emails uniques, les FK, l'isolation entre parents, les scores invalides, les références manquantes, la concurrence, les récompenses et présences uniques, le rollback et la persistance via un second processus Node. Nettoyage uniquement des IDs fictifs créés par le test. La version 002 ajoute les assertions sur le nom, le PIN bcrypt, l’unicité globale du pseudonyme, l’absence de hash dans les profils publics et la mise à jour isolée du niveau. Résultat attendu : 9 tests, zéro échec ; à vérifier sur MySQL après la migration. Les tests API et les tests sur l'interface sont à réaliser avec Doha.

## 9. Publier et synchroniser

Depuis la racine :

```bash
 git status
 git add BACKEND/config BACKEND/database BACKEND/models BACKEND/tests
 git add BACKEND/.env.example BACKEND/README.md
 git diff --cached --name-only
 git diff --cached
 git commit -m "Implement CurioFun database layer"
 git push
```

Ajouter .gitignore s'il a été modifié et package.json/package-lock.json seulement si l'équipe a accepté la modification de dépendance. Vérifier qu'aucun .env, .env.test, test-setup.local.sql, secret, dump ou node_modules n'est suivi. Sur GitHub : New pull request, base develop-backend, compare feature/backend-database, décrire les choix à valider, migrations, tests réellement réussis et demander la revue de Doha. Ne pas fusionner directement dans main.

Doha : sur sa branche, avec ses modifications sauvegardées, `git fetch origin`, `git merge origin/develop-backend`, `cd BACKEND`, `npm ci` si besoin, exécuter schema.sql (base neuve), migrations et seed dans Workbench, créer son .env et tester la connexion. Les données locales ne sont pas synchronisées, seuls les scripts sont partagés.

## 10. Checklist avant PR

- [ ] Valider la cible scolaire, l'authentification parent/enfant, les mondes, identifiants et règles de progression.
- [ ] Valider les signatures, les retours et les codes d'erreur avec Doha et le frontend.
- [ ] Créer la branche depuis develop-backend et vérifier le backend existant.
- [ ] Exécuter schéma, migration et seed sur une base vide ; vérifier SHOW TABLES.
- [ ] Vérifier .env, .gitignore, compte applicatif et compte de test.
- [ ] Exécuter SELECT 1 et les tests d'intégration sur curiofun_test.
- [ ] Faire les tests API/frontend avec Doha ; vérifier qu'un parent ne voit pas les enfants d'un autre.
- [ ] Créer la PR et demander une revue.

État de livraison : couche de données implémentée et validée localement avec 7 tests d'intégration MySQL réussis sur 7. L'intégration avec les API de Doha et le frontend reste à valider.
## Authentification MySQL avec caching_sha2_password

Pour les versions de mysql2 nécessitant une clé publique RSA de confiance, récupérer la clé publique du serveur MySQL local depuis le dossier BACKEND :

```bash
mysql -u root -p --batch --raw --skip-column-names -e "SHOW STATUS LIKE 'Caching_sha2_password_rsa_public_key';" | cut -f2- > config/mysql-public-key.local.pem
```

Vérifier la clé publique :

```bash
openssl pkey -pubin -in config/mysql-public-key.local.pem -noout
```

Ajouter dans les fichiers .env et .env.test :

```ini
DB_SERVER_PUBLIC_KEY_PATH=config/mysql-public-key.local.pem
```

Chaque développeur doit récupérer la clé publique de son propre serveur MySQL. Les fichiers de configuration contenant des secrets et la clé locale ne doivent pas être publiés sur GitHub.

## Résultats de la validation locale

- Connexion Node.js à curiofun : réussie.
- Connexion Node.js à curiofun_test : réussie.
- Création des dix tables : réussie.
- Migration SQL : réussie.
- Insertion des données pédagogiques : réussie.
- Tests d'intégration MySQL : 7 réussis sur 7.
- Nombre d'échecs : 0.

L'intégration avec les API Express de Doha et le frontend reste à valider collectivement.

## 11. Conversation vocale de Lumi

Le prototype propose une route `POST /api/chat` qui reçoit un message STT et renvoie `{ "reply": "..." }`. Le frontend conserve les huit derniers messages uniquement en mémoire dans l'onglet ; aucune transcription ni conversation n'est enregistrée dans MySQL.

Exemple de test local (sans authentification, uniquement avec `LUMI_CHAT_REQUIRE_AUTH=false`) :

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\":\"Hello Lumi, how are you?\",\"history\":[]}"
```

La route est limitée à 30 requêtes par adresse IP sur 15 minutes et les messages sont limités à 500 caractères. Le modèle doit être défini par `AI_MODEL` et la clé par `API_KEY`.

**Sécurité :** le mode sans JWT est réservé à la démonstration sur localhost. Avant toute mise en ligne publique du backend, définir `LUMI_CHAT_REQUIRE_AUTH=true`, faire transmettre le JWT d'un compte enfant par le frontend, et limiter CORS aux origines exactes du site. Ne jamais publier la clé Groq dans le navigateur.
