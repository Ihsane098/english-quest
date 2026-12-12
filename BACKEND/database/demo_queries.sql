-- CurioFun : requetes de demonstration, MySQL 8+
-- Uniquement pour la base locale de demonstration.
-- Aucune insertion, modification ou suppression de donnees.
USE curiofun_demo_test;
START TRANSACTION READ ONLY;

-- Q1. Inventaire des donnees de demonstration.
SELECT 'Parents' AS element, COUNT(*) AS total FROM parents
UNION ALL SELECT 'Enfants', COUNT(*) FROM children
UNION ALL SELECT 'Tests de niveau', COUNT(*) FROM level_test_results
UNION ALL SELECT 'Cours', COUNT(*) FROM generated_contents WHERE content_type = 'lesson'
UNION ALL SELECT 'Series exercices', COUNT(*) FROM generated_contents WHERE content_type = 'exercise'
UNION ALL SELECT 'Questions', COUNT(*) FROM generated_questions
UNION ALL SELECT 'Tentatives', COUNT(*) FROM question_attempts;

-- Q2. Profils enfants et resultats du test de niveau, sans secrets.
SELECT p.name AS parent, c.nickname AS enfant, c.school_year,
       l.english_level, l.cefr, l.score, l.max_score,
       ROUND(100.0 * l.score / NULLIF(l.max_score, 0), 2) AS score_pct
FROM children c
JOIN parents p ON p.id = c.parent_id
LEFT JOIN level_test_results l ON l.child_id = c.id
ORDER BY c.id;

-- Q3. Catalogue actif : 6 objectifs, dont 5 obligatoires, par monde/niveau.
SELECT w.title AS monde, o.english_level,
       COUNT(*) AS objectifs, SUM(o.is_required) AS obligatoires
FROM world_objectives o
JOIN worlds w ON w.id = o.world_id
WHERE o.active = 1 AND w.active = 1
GROUP BY w.id, w.title, w.sort_order, o.english_level
ORDER BY w.sort_order, o.english_level;

-- Q4. Etat du parcours de chaque enfant.
SELECT c.nickname, l.english_level, w.title AS monde,
       wp.status, wp.mastery_percentage
FROM child_world_progress wp
JOIN children c ON c.id = wp.child_id
JOIN worlds w ON w.id = wp.world_id
LEFT JOIN level_test_results l ON l.child_id = c.id
WHERE w.active = 1
ORDER BY c.id, w.sort_order;

-- Q5. Cours et series d'exercices lies, avec nombre de questions.
SELECT c.nickname, w.title AS monde, l.title AS cours,
       e.title AS exercice, COUNT(q.id) AS questions
FROM generated_contents l
JOIN generated_contents e ON e.parent_content_id = l.id
JOIN children c ON c.id = l.child_id
JOIN worlds w ON w.id = l.world_id
LEFT JOIN generated_questions q ON q.content_id = e.id
WHERE l.content_type = 'lesson' AND e.content_type = 'exercise'
GROUP BY c.id, c.nickname, w.title, l.id, l.title, e.id, e.title
ORDER BY c.id, l.id, e.id;

-- Q6. Taux de reussite brut calcule depuis les tentatives (distinct de la maitrise).
SELECT c.nickname, COUNT(a.id) AS tentatives,
       COALESCE(SUM(a.is_correct), 0) AS correctes,
       COUNT(a.id) - COALESCE(SUM(a.is_correct), 0) AS incorrectes,
       ROUND(100.0 * SUM(a.is_correct) / NULLIF(COUNT(a.id), 0), 2) AS reussite_pct
FROM children c
LEFT JOIN question_attempts a ON a.child_id = c.id
GROUP BY c.id, c.nickname
ORDER BY c.id;

-- Q7. Memoire pedagogique, objectif par objectif.
SELECT c.nickname, w.title AS monde, o.title AS objectif,
       o.english_level, o.active, cp.total_answers, cp.correct_answers,
       cp.incorrect_answers, cp.mastery_percentage, cp.is_mastered
FROM child_objective_progress cp
JOIN children c ON c.id = cp.child_id
JOIN world_objectives o ON o.id = cp.objective_id
JOIN worlds w ON w.id = o.world_id
ORDER BY c.id, w.sort_order, o.id;

-- Q8. Controle des compteurs par rapport aux tentatives.
-- Attendu sur ce jeu de demonstration : 0 ligne.
WITH observed AS (
    SELECT a.child_id, q.objective_id, COUNT(*) AS total,
           SUM(a.is_correct) AS correctes
    FROM question_attempts a
    JOIN generated_questions q ON q.id = a.question_id AND q.child_id = a.child_id
    GROUP BY a.child_id, q.objective_id
)
SELECT cp.child_id, cp.objective_id, cp.total_answers AS stocke,
       COALESCE(ob.total, 0) AS observe
FROM child_objective_progress cp
LEFT JOIN observed ob ON ob.child_id = cp.child_id AND ob.objective_id = cp.objective_id
WHERE cp.total_answers <> COALESCE(ob.total, 0)
   OR cp.correct_answers <> COALESCE(ob.correctes, 0)
   OR cp.incorrect_answers <> COALESCE(ob.total - ob.correctes, 0)
UNION ALL
SELECT ob.child_id, ob.objective_id, NULL, ob.total
FROM observed ob
LEFT JOIN child_objective_progress cp ON cp.child_id = ob.child_id AND cp.objective_id = ob.objective_id
WHERE cp.child_id IS NULL;

-- Q9. Historique des versions du catalogue (72 actifs, 72 inactifs).
SELECT active, COUNT(*) AS objectifs, SUM(is_required) AS obligatoires
FROM world_objectives
GROUP BY active ORDER BY active;

COMMIT;
