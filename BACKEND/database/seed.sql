-- Catalogue de démonstration issu du prototype, sans compte ni mot de passe.
USE curiofun;
START TRANSACTION;
INSERT INTO worlds(id,title,sort_order,active) VALUES
 ('forest','The Vocabulary Forest',1,TRUE),
 ('castle','The Grammar Castle',2,TRUE),
 ('village','The Speaking Village',3,TRUE),
 ('desert','Désert (à valider)',1,FALSE),
 ('city','Ville (à valider)',3,FALSE)
 ON DUPLICATE KEY UPDATE id=worlds.id;
INSERT INTO activities(id,world_id,title,kind,question_count,active) VALUES
 ('placement',NULL,'Test de départ','placement',4,TRUE),
 ('forest','forest','The Vocabulary Forest','quiz',4,TRUE),
 ('castle','castle','The Grammar Castle','quiz',4,TRUE),
 ('village','village','The Speaking Village','quiz',4,TRUE),
 ('final',NULL,'Level-Up Test','final',5,TRUE),
 ('speaking',NULL,'Speaking challenge','speaking',1,TRUE)
 ON DUPLICATE KEY UPDATE id=activities.id;
-- Exemples de trophées à faire valider par Doha.
INSERT INTO rewards(id,title,kind) VALUES
 ('first-quest','Première quête','trophy'),
 ('forest-badge','Explorateur de la forêt','badge'),
 ('final-trophy','Champion du royaume','trophy')
 ON DUPLICATE KEY UPDATE id=rewards.id;
COMMIT;
