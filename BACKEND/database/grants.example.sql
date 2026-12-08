-- À exécuter comme administrateur APRÈS création des deux bases.
-- Remplacer CHAQUE secret fictif par un secret local différent avant exécution.
-- Si le compte existe déjà, vérifier ses droits et son mot de passe plutôt que le recréer.
CREATE USER IF NOT EXISTS 'curiofun_app'@'127.0.0.1' IDENTIFIED BY 'REMPLACER_SECRET_APPLICATION';
GRANT SELECT, INSERT, UPDATE ON curiofun.* TO 'curiofun_app'@'127.0.0.1';
CREATE USER IF NOT EXISTS 'curiofun_test_app'@'127.0.0.1' IDENTIFIED BY 'REMPLACER_SECRET_TEST';
GRANT SELECT, INSERT, UPDATE, DELETE ON curiofun_test.* TO 'curiofun_test_app'@'127.0.0.1';
SHOW GRANTS FOR 'curiofun_app'@'127.0.0.1';
SHOW GRANTS FOR 'curiofun_test_app'@'127.0.0.1';
