-- PROPOSITION UNIQUEMENT — NE PAS EXECUTER AVANT VALIDATION DE LA RESPONSABLE DB.
-- A convertir en migration 006 apres revue.
-- Cette proposition conserve tous les IDs, categories, niveaux et flags.
-- Elle ne modifie que title et description dans world_objectives.
USE curiofun;

-- FORÊT VERTE : animaux et nature.
UPDATE world_objectives
SET
  title = CASE SUBSTRING_INDEX(id, '-', -1)
    WHEN 'v1' THEN 'Lexique : les animaux de la forêt'
    WHEN 'v2' THEN 'Lexique en contexte : la nature et les habitats'
    WHEN 'g1' THEN 'Structures : décrire les animaux au présent simple'
    WHEN 'g2' THEN 'Phrases : exprimer les goûts sur la nature'
    WHEN 'r1' THEN 'Lire : comprendre une histoire sur les animaux'
    WHEN 's1' THEN 'Parler : présenter un animal et son environnement'
    ELSE title
  END,
  description = CONCAT(
    CASE english_level
      WHEN 'Starter' THEN 'Identifier et utiliser des mots ou phrases très simples'
      WHEN 'Explorer' THEN 'Comprendre et produire des phrases courtes en contexte'
      WHEN 'Adventurer' THEN 'Comprendre et produire des phrases liées et justifier une réponse simple'
    END,
    ' sur les animaux, la forêt, les habitats et la nature.'
  )
WHERE world_id = 'prairie-soleil'
  AND id REGEXP '-(v1|v2|g1|g2|r1|s1)$';

-- CASCADE BLEUE : couleurs et météo (remplace les objectifs scolaires incohérents).
UPDATE world_objectives
SET
  title = CASE SUBSTRING_INDEX(id, '-', -1)
    WHEN 'v1' THEN 'Lexique : les couleurs'
    WHEN 'v2' THEN 'Lexique en contexte : le temps et la météo'
    WHEN 'g1' THEN 'Structures : décrire le temps avec It is'
    WHEN 'g2' THEN 'Phrases : décrire les changements de météo'
    WHEN 'r1' THEN 'Lire : comprendre un bulletin météo simple'
    WHEN 's1' THEN 'Parler : décrire les couleurs et le temps'
    ELSE title
  END,
  description = CONCAT(
    CASE english_level
      WHEN 'Starter' THEN 'Identifier et utiliser des mots ou phrases très simples'
      WHEN 'Explorer' THEN 'Comprendre et produire des phrases courtes en contexte'
      WHEN 'Adventurer' THEN 'Comprendre et produire des phrases liées et justifier une réponse simple'
    END,
    ' sur les couleurs, le ciel, la pluie, les nuages et la météo.'
  )
WHERE world_id = 'cascade-cristal'
  AND id REGEXP '-(v1|v2|g1|g2|r1|s1)$';

-- SOMMETS ÉTOILÉS : expressions orales et émotions (remplace directions/voyages).
UPDATE world_objectives
SET
  title = CASE SUBSTRING_INDEX(id, '-', -1)
    WHEN 'v1' THEN 'Lexique : les émotions et les sentiments'
    WHEN 'v2' THEN 'Expressions : dire comment on se sent'
    WHEN 'g1' THEN 'Structures : utiliser I am et I feel'
    WHEN 'g2' THEN 'Phrases : expliquer une émotion avec because'
    WHEN 'r1' THEN 'Lire : identifier les émotions dans une histoire'
    WHEN 's1' THEN 'Parler : exprimer ses émotions et ses ressentis'
    ELSE title
  END,
  description = CONCAT(
    CASE english_level
      WHEN 'Starter' THEN 'Identifier et utiliser des mots ou phrases très simples'
      WHEN 'Explorer' THEN 'Comprendre et produire des phrases courtes en contexte'
      WHEN 'Adventurer' THEN 'Comprendre et produire des phrases liées et justifier une réponse simple'
    END,
    ' pour nommer les émotions, exprimer un ressenti et expliquer une raison.'
  )
WHERE world_id = 'sommets-etoiles'
  AND id REGEXP '-(v1|v2|g1|g2|r1|s1)$';

-- CHÂTEAU SOLEIL : vocabulaire complet et révision.
UPDATE world_objectives
SET
  title = CASE SUBSTRING_INDEX(id, '-', -1)
    WHEN 'v1' THEN 'Lexique : réviser les mots essentiels'
    WHEN 'v2' THEN 'Lexique en contexte : réviser le vocabulaire des mondes'
    WHEN 'g1' THEN 'Structures : réviser les formes grammaticales'
    WHEN 'g2' THEN 'Phrases : construire et enrichir des phrases'
    WHEN 'r1' THEN 'Lire : retrouver les informations dans un texte de révision'
    WHEN 's1' THEN 'Parler : réutiliser le vocabulaire appris'
    ELSE title
  END,
  description = CONCAT(
    CASE english_level
      WHEN 'Starter' THEN 'Identifier et réutiliser des mots ou phrases très simples déjà appris'
      WHEN 'Explorer' THEN 'Réutiliser des phrases courtes et le vocabulaire connu dans de nouveaux contextes'
      WHEN 'Adventurer' THEN 'Mobiliser le vocabulaire et les structures appris pour expliquer et justifier ses réponses'
    END,
    ' dans des activités de révision couvrant les quatre mondes.'
  )
WHERE world_id = 'chateau-nuages'
  AND id REGEXP '-(v1|v2|g1|g2|r1|s1)$';

-- CONTRÔLE : vérifier les 72 objectifs (18 par monde, 6 par niveau).
SELECT world_id, english_level, id, title, category, active
FROM world_objectives
WHERE world_id IN ('prairie-soleil','cascade-cristal','sommets-etoiles','chateau-nuages')
ORDER BY world_id, FIELD(english_level,'Starter','Explorer','Adventurer'), id;

SELECT world_id, english_level, COUNT(*) AS objective_count
FROM world_objectives
WHERE world_id IN ('prairie-soleil','cascade-cristal','sommets-etoiles','chateau-nuages')
GROUP BY world_id, english_level
ORDER BY world_id, FIELD(english_level,'Starter','Explorer','Adventurer');
