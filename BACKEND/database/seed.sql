-- Catalogue de démonstration issu du prototype, sans compte ni mot de passe.
USE curiofun;
START TRANSACTION;
INSERT INTO worlds(id,title,sort_order,active) VALUES
 ('forest','The Vocabulary Forest',1,FALSE),
 ('castle','The Grammar Castle',2,FALSE),
 ('village','The Speaking Village',3,FALSE),
 ('desert','Désert (à valider)',1,FALSE),
 ('city','Ville (à valider)',3,FALSE)
 ON DUPLICATE KEY UPDATE id=worlds.id;
INSERT INTO activities(id,world_id,title,kind,question_count,active) VALUES
 ('placement',NULL,'Test de départ','placement',4,FALSE),
 ('forest','forest','The Vocabulary Forest','quiz',4,FALSE),
 ('castle','castle','The Grammar Castle','quiz',4,FALSE),
 ('village','village','The Speaking Village','quiz',4,FALSE),
 ('final',NULL,'Level-Up Test','final',5,FALSE),
 ('speaking',NULL,'Speaking challenge','speaking',1,FALSE)
 ON DUPLICATE KEY UPDATE id=activities.id;
-- Exemples de trophées à faire valider par Doha.
INSERT INTO rewards(id,title,kind) VALUES
 ('first-quest','Première quête','trophy'),
 ('forest-badge','Explorateur de la forêt','badge'),
 ('final-trophy','Champion du royaume','trophy')
 ON DUPLICATE KEY UPDATE id=rewards.id;
INSERT INTO worlds(id,title,sort_order,active) VALUES
 ('prairie-soleil','Forêt Verte',1,1),
 ('cascade-cristal','Cascade Bleue',2,1),
 ('sommets-etoiles','Sommets Étoilés',3,1),
 ('chateau-nuages','Château Soleil',4,1)
 ON DUPLICATE KEY UPDATE title=VALUES(title),sort_order=VALUES(sort_order),active=TRUE;
UPDATE worlds SET active=FALSE WHERE id NOT IN ('prairie-soleil','cascade-cristal','sommets-etoiles','chateau-nuages');
UPDATE activities SET active=FALSE WHERE (world_id IS NOT NULL AND world_id NOT IN ('prairie-soleil','cascade-cristal','sommets-etoiles','chateau-nuages')) OR id IN ('placement','final','speaking','forest','castle','village');
INSERT INTO activities(id,world_id,title,kind,active) VALUES
 ('prairie-soleil-vocabulary','prairie-soleil','Forêt Verte — Vocabulary','drill',1),
 ('prairie-soleil-grammar','prairie-soleil','Forêt Verte — Grammar','quiz',1),
 ('prairie-soleil-reading','prairie-soleil','Forêt Verte — Reading','quiz',1),
 ('prairie-soleil-speaking','prairie-soleil','Forêt Verte — Speaking','speaking',1),
 ('cascade-cristal-vocabulary','cascade-cristal','Cascade Bleue — Vocabulary','drill',1),
 ('cascade-cristal-grammar','cascade-cristal','Cascade Bleue — Grammar','quiz',1),
 ('cascade-cristal-reading','cascade-cristal','Cascade Bleue — Reading','quiz',1),
 ('cascade-cristal-speaking','cascade-cristal','Cascade Bleue — Speaking','speaking',1),
 ('sommets-etoiles-vocabulary','sommets-etoiles','Sommets Étoilés — Vocabulary','drill',1),
 ('sommets-etoiles-grammar','sommets-etoiles','Sommets Étoilés — Grammar','quiz',1),
 ('sommets-etoiles-reading','sommets-etoiles','Sommets Étoilés — Reading','quiz',1),
 ('sommets-etoiles-speaking','sommets-etoiles','Sommets Étoilés — Speaking','speaking',1),
 ('chateau-nuages-vocabulary','chateau-nuages','Château Soleil — Vocabulary','drill',1),
 ('chateau-nuages-grammar','chateau-nuages','Château Soleil — Grammar','quiz',1),
 ('chateau-nuages-reading','chateau-nuages','Château Soleil — Reading','quiz',1),
 ('chateau-nuages-speaking','chateau-nuages','Château Soleil — Speaking','speaking',1)
 ON DUPLICATE KEY UPDATE title=VALUES(title),world_id=VALUES(world_id),kind=VALUES(kind),question_count=NULL,active=TRUE;

INSERT INTO world_objectives(id,world_id,english_level,title,category,description,is_required,active) VALUES
 ('prairie-soleil-starter-v1','prairie-soleil','Starter','Lexique : la famille et les animaux','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique : la famille et les animaux. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-starter-v2','prairie-soleil','Starter','Lexique en contexte : la vie quotidienne','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique en contexte : la vie quotidienne. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-starter-g1','prairie-soleil','Starter','Structures : les routines','Grammar','Identifier et utiliser des mots ou phrases très simples sur structures : les routines. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-starter-g2','prairie-soleil','Starter','Phrases : les goûts','Grammar','Identifier et utiliser des mots ou phrases très simples sur phrases : les goûts. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-starter-r1','prairie-soleil','Starter','Lire : la vie quotidienne','Reading','Identifier et utiliser des mots ou phrases très simples sur lire : la vie quotidienne. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-starter-s1','prairie-soleil','Starter','Parler : la vie quotidienne','Speaking','Identifier et utiliser des mots ou phrases très simples sur parler : la vie quotidienne. Proposition à valider par l’équipe.',0,1),
 ('prairie-soleil-explorer-v1','prairie-soleil','Explorer','Lexique : la famille et les animaux','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique : la famille et les animaux. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-explorer-v2','prairie-soleil','Explorer','Lexique en contexte : la vie quotidienne','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique en contexte : la vie quotidienne. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-explorer-g1','prairie-soleil','Explorer','Structures : les routines','Grammar','Comprendre et produire des phrases courtes en contexte sur structures : les routines. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-explorer-g2','prairie-soleil','Explorer','Phrases : les goûts','Grammar','Comprendre et produire des phrases courtes en contexte sur phrases : les goûts. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-explorer-r1','prairie-soleil','Explorer','Lire : la vie quotidienne','Reading','Comprendre et produire des phrases courtes en contexte sur lire : la vie quotidienne. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-explorer-s1','prairie-soleil','Explorer','Parler : la vie quotidienne','Speaking','Comprendre et produire des phrases courtes en contexte sur parler : la vie quotidienne. Proposition à valider par l’équipe.',0,1),
 ('prairie-soleil-adventurer-v1','prairie-soleil','Adventurer','Lexique : la famille et les animaux','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique : la famille et les animaux. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-adventurer-v2','prairie-soleil','Adventurer','Lexique en contexte : la vie quotidienne','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique en contexte : la vie quotidienne. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-adventurer-g1','prairie-soleil','Adventurer','Structures : les routines','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur structures : les routines. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-adventurer-g2','prairie-soleil','Adventurer','Phrases : les goûts','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur phrases : les goûts. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-adventurer-r1','prairie-soleil','Adventurer','Lire : la vie quotidienne','Reading','Comprendre et produire des phrases liées et justifier une réponse simple sur lire : la vie quotidienne. Proposition à valider par l’équipe.',1,1),
 ('prairie-soleil-adventurer-s1','prairie-soleil','Adventurer','Parler : la vie quotidienne','Speaking','Comprendre et produire des phrases liées et justifier une réponse simple sur parler : la vie quotidienne. Proposition à valider par l’équipe.',0,1),
 ('cascade-cristal-starter-v1','cascade-cristal','Starter','Lexique : les objets scolaires','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique : les objets scolaires. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-starter-v2','cascade-cristal','Starter','Lexique en contexte : l’école','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique en contexte : l’école. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-starter-g1','cascade-cristal','Starter','Structures : les consignes','Grammar','Identifier et utiliser des mots ou phrases très simples sur structures : les consignes. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-starter-g2','cascade-cristal','Starter','Phrases : les lieux','Grammar','Identifier et utiliser des mots ou phrases très simples sur phrases : les lieux. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-starter-r1','cascade-cristal','Starter','Lire : l’école','Reading','Identifier et utiliser des mots ou phrases très simples sur lire : l’école. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-starter-s1','cascade-cristal','Starter','Parler : l’école','Speaking','Identifier et utiliser des mots ou phrases très simples sur parler : l’école. Proposition à valider par l’équipe.',0,1),
 ('cascade-cristal-explorer-v1','cascade-cristal','Explorer','Lexique : les objets scolaires','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique : les objets scolaires. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-explorer-v2','cascade-cristal','Explorer','Lexique en contexte : l’école','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique en contexte : l’école. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-explorer-g1','cascade-cristal','Explorer','Structures : les consignes','Grammar','Comprendre et produire des phrases courtes en contexte sur structures : les consignes. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-explorer-g2','cascade-cristal','Explorer','Phrases : les lieux','Grammar','Comprendre et produire des phrases courtes en contexte sur phrases : les lieux. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-explorer-r1','cascade-cristal','Explorer','Lire : l’école','Reading','Comprendre et produire des phrases courtes en contexte sur lire : l’école. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-explorer-s1','cascade-cristal','Explorer','Parler : l’école','Speaking','Comprendre et produire des phrases courtes en contexte sur parler : l’école. Proposition à valider par l’équipe.',0,1),
 ('cascade-cristal-adventurer-v1','cascade-cristal','Adventurer','Lexique : les objets scolaires','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique : les objets scolaires. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-adventurer-v2','cascade-cristal','Adventurer','Lexique en contexte : l’école','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique en contexte : l’école. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-adventurer-g1','cascade-cristal','Adventurer','Structures : les consignes','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur structures : les consignes. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-adventurer-g2','cascade-cristal','Adventurer','Phrases : les lieux','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur phrases : les lieux. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-adventurer-r1','cascade-cristal','Adventurer','Lire : l’école','Reading','Comprendre et produire des phrases liées et justifier une réponse simple sur lire : l’école. Proposition à valider par l’équipe.',1,1),
 ('cascade-cristal-adventurer-s1','cascade-cristal','Adventurer','Parler : l’école','Speaking','Comprendre et produire des phrases liées et justifier une réponse simple sur parler : l’école. Proposition à valider par l’équipe.',0,1),
 ('sommets-etoiles-starter-v1','sommets-etoiles','Starter','Lexique : les directions et les transports','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique : les directions et les transports. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-starter-v2','sommets-etoiles','Starter','Lexique en contexte : les voyages','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique en contexte : les voyages. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-starter-g1','sommets-etoiles','Starter','Structures : les descriptions','Grammar','Identifier et utiliser des mots ou phrases très simples sur structures : les descriptions. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-starter-g2','sommets-etoiles','Starter','Phrases : les comparaisons','Grammar','Identifier et utiliser des mots ou phrases très simples sur phrases : les comparaisons. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-starter-r1','sommets-etoiles','Starter','Lire : les voyages','Reading','Identifier et utiliser des mots ou phrases très simples sur lire : les voyages. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-starter-s1','sommets-etoiles','Starter','Parler : les voyages','Speaking','Identifier et utiliser des mots ou phrases très simples sur parler : les voyages. Proposition à valider par l’équipe.',0,1),
 ('sommets-etoiles-explorer-v1','sommets-etoiles','Explorer','Lexique : les directions et les transports','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique : les directions et les transports. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-explorer-v2','sommets-etoiles','Explorer','Lexique en contexte : les voyages','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique en contexte : les voyages. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-explorer-g1','sommets-etoiles','Explorer','Structures : les descriptions','Grammar','Comprendre et produire des phrases courtes en contexte sur structures : les descriptions. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-explorer-g2','sommets-etoiles','Explorer','Phrases : les comparaisons','Grammar','Comprendre et produire des phrases courtes en contexte sur phrases : les comparaisons. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-explorer-r1','sommets-etoiles','Explorer','Lire : les voyages','Reading','Comprendre et produire des phrases courtes en contexte sur lire : les voyages. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-explorer-s1','sommets-etoiles','Explorer','Parler : les voyages','Speaking','Comprendre et produire des phrases courtes en contexte sur parler : les voyages. Proposition à valider par l’équipe.',0,1),
 ('sommets-etoiles-adventurer-v1','sommets-etoiles','Adventurer','Lexique : les directions et les transports','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique : les directions et les transports. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-adventurer-v2','sommets-etoiles','Adventurer','Lexique en contexte : les voyages','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique en contexte : les voyages. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-adventurer-g1','sommets-etoiles','Adventurer','Structures : les descriptions','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur structures : les descriptions. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-adventurer-g2','sommets-etoiles','Adventurer','Phrases : les comparaisons','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur phrases : les comparaisons. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-adventurer-r1','sommets-etoiles','Adventurer','Lire : les voyages','Reading','Comprendre et produire des phrases liées et justifier une réponse simple sur lire : les voyages. Proposition à valider par l’équipe.',1,1),
 ('sommets-etoiles-adventurer-s1','sommets-etoiles','Adventurer','Parler : les voyages','Speaking','Comprendre et produire des phrases liées et justifier une réponse simple sur parler : les voyages. Proposition à valider par l’équipe.',0,1),
 ('chateau-nuages-starter-v1','chateau-nuages','Starter','Lexique : les émotions et les actions','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique : les émotions et les actions. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-starter-v2','chateau-nuages','Starter','Lexique en contexte : les aventures','Vocabulary','Identifier et utiliser des mots ou phrases très simples sur lexique en contexte : les aventures. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-starter-g1','chateau-nuages','Starter','Structures : les événements passés','Grammar','Identifier et utiliser des mots ou phrases très simples sur structures : les événements passés. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-starter-g2','chateau-nuages','Starter','Phrases : les projets','Grammar','Identifier et utiliser des mots ou phrases très simples sur phrases : les projets. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-starter-r1','chateau-nuages','Starter','Lire : les aventures','Reading','Identifier et utiliser des mots ou phrases très simples sur lire : les aventures. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-starter-s1','chateau-nuages','Starter','Parler : les aventures','Speaking','Identifier et utiliser des mots ou phrases très simples sur parler : les aventures. Proposition à valider par l’équipe.',0,1),
 ('chateau-nuages-explorer-v1','chateau-nuages','Explorer','Lexique : les émotions et les actions','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique : les émotions et les actions. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-explorer-v2','chateau-nuages','Explorer','Lexique en contexte : les aventures','Vocabulary','Comprendre et produire des phrases courtes en contexte sur lexique en contexte : les aventures. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-explorer-g1','chateau-nuages','Explorer','Structures : les événements passés','Grammar','Comprendre et produire des phrases courtes en contexte sur structures : les événements passés. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-explorer-g2','chateau-nuages','Explorer','Phrases : les projets','Grammar','Comprendre et produire des phrases courtes en contexte sur phrases : les projets. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-explorer-r1','chateau-nuages','Explorer','Lire : les aventures','Reading','Comprendre et produire des phrases courtes en contexte sur lire : les aventures. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-explorer-s1','chateau-nuages','Explorer','Parler : les aventures','Speaking','Comprendre et produire des phrases courtes en contexte sur parler : les aventures. Proposition à valider par l’équipe.',0,1),
 ('chateau-nuages-adventurer-v1','chateau-nuages','Adventurer','Lexique : les émotions et les actions','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique : les émotions et les actions. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-adventurer-v2','chateau-nuages','Adventurer','Lexique en contexte : les aventures','Vocabulary','Comprendre et produire des phrases liées et justifier une réponse simple sur lexique en contexte : les aventures. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-adventurer-g1','chateau-nuages','Adventurer','Structures : les événements passés','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur structures : les événements passés. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-adventurer-g2','chateau-nuages','Adventurer','Phrases : les projets','Grammar','Comprendre et produire des phrases liées et justifier une réponse simple sur phrases : les projets. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-adventurer-r1','chateau-nuages','Adventurer','Lire : les aventures','Reading','Comprendre et produire des phrases liées et justifier une réponse simple sur lire : les aventures. Proposition à valider par l’équipe.',1,1),
 ('chateau-nuages-adventurer-s1','chateau-nuages','Adventurer','Parler : les aventures','Speaking','Comprendre et produire des phrases liées et justifier une réponse simple sur parler : les aventures. Proposition à valider par l’équipe.',0,1)
 ON DUPLICATE KEY UPDATE id=world_objectives.id;

-- Initialisation des enfants existants, sans réinitialiser les progrès.
INSERT INTO child_world_progress(child_id,world_id,status,unlocked_at)
 SELECT c.id,w.id,IF(w.id='prairie-soleil','unlocked','locked'),IF(w.id='prairie-soleil',CURRENT_TIMESTAMP,NULL)
 FROM children c CROSS JOIN worlds w WHERE w.active=TRUE AND w.id IN ('prairie-soleil','cascade-cristal','sommets-etoiles','chateau-nuages')
 ON DUPLICATE KEY UPDATE child_id=child_world_progress.child_id;
COMMIT;
