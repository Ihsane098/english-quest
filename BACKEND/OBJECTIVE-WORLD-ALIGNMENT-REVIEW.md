# Alignement des objectifs pédagogiques avec les mondes CurioFun

## Objet de cette revue

Le frontend (appfr.js, mapWorldsConfig) définit quatre thèmes. La migration BACKEND/database/migrations/005_adaptive_learning.sql fournit 72 objectifs réels dans world_objectives : 6 suffixes (v1, v2, g1, g2, r1, s1) pour chaque combinaison monde/niveau (Starter, Explorer, Adventurer).

Les identifiants sont conservés tels quels. La proposition SQL associée ne modifie que les titres et descriptions, pas les clés primaires, catégories, niveaux, indicateurs is_required ou active.

## Thèmes de référence du frontend

| world_id | Nom affiché | Thème frontend |
|---|---|---|
| prairie-soleil | Forêt Verte | Animaux et nature |
| cascade-cristal | Cascade Bleue | Couleurs et météo |
| sommets-etoiles | Sommets Étoilés | Expressions orales et émotions |
| chateau-nuages | Château Soleil | Vocabulaire complet et révision |

## Écarts constatés dans la migration 005

- prairie-soleil : certains objectifs parlent de vie quotidienne, de routines et de goûts sans les rattacher explicitement aux animaux et à la nature.
- cascade-cristal : les 6 objectifs de chaque niveau concernent les objets scolaires, l'école, les consignes et les lieux. Ils ne correspondent pas au thème frontend couleurs/météo.
- sommets-etoiles : les objectifs portent sur les directions, les transports et les voyages, au lieu des expressions orales et émotions.
- chateau-nuages : les objectifs parlent d'émotions, d'aventures, d'événements passés et de projets. Une partie est pertinente, mais l'ensemble doit être reformulé comme une révision de vocabulaire/structures acquises.

## Convention d'identifiants confirmée dans SQL

| Suffixe | Catégorie SQL |
|---|---|
| v1, v2 | Vocabulary |
| g1, g2 | Grammar |
| r1 | Reading |
| s1 | Speaking |

Exemple pour Explorer : prairie-soleil-explorer-r1.

Les services IA valident désormais que chaque identifiant appartient bien au monde et niveau reçus et que sa catégorie correspond à son suffixe.

## Association des questions de secours

Les 3 questions des histoires de secours sont des questions de compréhension du texte. Elles sont donc explicitement associées à l'objectif r1 du monde et du niveau, par exemple cascade-cristal-starter-r1.

Aucune association n'est calculée avec l'index d'une liste (objectiveIndex) ni par ordre de réception des objectifs.

## Explications de secours

Les clés génériques present-simple, animal-vocabulary et reading-comprehension ont été remplacées par des identifiants MySQL exacts pour les exemples pédagogiques actuellement revus :

- prairie-soleil-explorer-g1
- prairie-soleil-explorer-v1
- prairie-soleil-explorer-r1

Pour un identifiant non présent dans la banque de secours validée, le service retourne une erreur contrôlée NO_EXPLANATION_FALLBACK plutôt que de servir une explication hors sujet.

## Proposition à valider par la responsable DB

Voir BACKEND/OBJECTIVE-WORLD-ALIGNMENT.proposed.sql.

Ce SQL est un brouillon de coordination, volontairement placé hors de database/migrations/. Il ne doit pas être exécuté avant revue par la responsable DB et validation de l'équipe pédagogique.

Il préserve les 72 identifiants et les catégories existantes, et propose les thèmes suivants :

- Forêt Verte : animaux, habitats, nature.
- Cascade Bleue : couleurs, météo et descriptions du temps.
- Sommets Étoilés : émotions, sentiments et expressions orales.
- Château Soleil : révision du vocabulaire et des structures déjà apprises.

## Action requise côté équipe

1. La responsable DB vérifie et approuve les titres/descriptions proposés.
2. Elle prépare une migration numérotée suivante (ne pas modifier rétroactivement la migration 005 déjà livrée).
3. Elle vérifie les éventuelles autres tables qui référencent world_objectives.
4. Après application de la migration, exécuter une requête de contrôle des 72 lignes.
5. Le moteur central doit transmettre aux services les objectifs de world_objectives filtrés sur le world_id et english_level de l'enfant.

Les services IA n'interrogent pas MySQL directement : ils reçoivent le contexte validé du moteur central.
