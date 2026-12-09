-- Migration 002 : MySQL 8.0.16+, administrateur local, application arrêtée.
-- Ne supprime ni table ni ligne. Réexécutable après une interruption.
-- Sauvegarder la base avant migration (les DDL font des commits implicites).
USE curiofun;

DROP PROCEDURE IF EXISTS curiofun_migrate_002_authentication;
DELIMITER $$
CREATE PROCEDURE curiofun_migrate_002_authentication()
SQL SECURITY INVOKER
BEGIN
  -- Colonnes d'abord nullables pour ne pas inventer de noms ni de PIN.
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema=DATABASE() AND table_name='parents' AND column_name='name') THEN
    ALTER TABLE parents ADD COLUMN name VARCHAR(80) NULL AFTER id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema=DATABASE() AND table_name='children' AND column_name='pin_hash') THEN
    ALTER TABLE children ADD COLUMN pin_hash VARCHAR(255) NULL AFTER nickname;
  END IF;

  -- Si des comptes existent, l'équipe doit compléter les données manquantes
  -- et résoudre les doublons avec leurs propriétaires. Aucun PIN par défaut.
  IF EXISTS (SELECT 1 FROM parents WHERE name IS NULL OR TRIM(name)='') THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='002: completer les noms des parents existants, puis relancer';
  END IF;
  IF EXISTS (SELECT 1 FROM children WHERE pin_hash IS NULL OR CHAR_LENGTH(pin_hash)<>60 OR NOT REGEXP_LIKE(pin_hash,
    '^[$]2[ab][$](0[4-9]|[12][0-9]|3[01])[$][./A-Za-z0-9]{53}$','c')) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='002: enregistrer les PIN bcrypt des enfants existants, puis relancer';
  END IF;
  IF EXISTS (SELECT nickname FROM children GROUP BY nickname HAVING COUNT(*) > 1) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='002: resoudre les pseudonymes en doublon, puis relancer';
  END IF;

  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE()
    AND table_name='parents' AND column_name='name' AND is_nullable='YES') THEN
    ALTER TABLE parents MODIFY COLUMN name VARCHAR(80) NOT NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE()
    AND table_name='children' AND column_name='pin_hash' AND is_nullable='YES') THEN
    ALTER TABLE children MODIFY COLUMN pin_hash VARCHAR(255) NOT NULL;
  END IF;
  -- Un index UNIQUE composé ne suffit pas : nickname doit être unique seul.
  IF NOT EXISTS (SELECT index_name FROM information_schema.statistics
    WHERE table_schema=DATABASE() AND table_name='children' AND non_unique=0
    GROUP BY index_name HAVING COUNT(*)=1 AND MAX(column_name)='nickname'
      AND MAX(sub_part) IS NULL) THEN
    ALTER TABLE children ADD CONSTRAINT uq_children_nickname UNIQUE (nickname);
  END IF;
END$$
DELIMITER ;
CALL curiofun_migrate_002_authentication();
DROP PROCEDURE IF EXISTS curiofun_migrate_002_authentication;
