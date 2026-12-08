-- Installation initiale MySQL 8.0.16+ : aucune suppression de données.
CREATE DATABASE IF NOT EXISTS curiofun CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE curiofun;
CREATE TABLE IF NOT EXISTS parents (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(80) NOT NULL,
 email VARCHAR(254) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS children (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 parent_id INT UNSIGNED NOT NULL,
 nickname VARCHAR(60) NOT NULL,
 pin_hash VARCHAR(255) NOT NULL,
 school_year TINYINT UNSIGNED NOT NULL CHECK (school_year BETWEEN 4 AND 6),
 avatar VARCHAR(80) NOT NULL DEFAULT 'lumi',
 helper_language ENUM('fr','ar','es','en') NOT NULL DEFAULT 'fr',
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY uq_children_nickname (nickname),
 INDEX idx_children_parent (parent_id),
 CONSTRAINT fk_children_parent FOREIGN KEY(parent_id) REFERENCES parents(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS worlds (
 id VARCHAR(64) PRIMARY KEY,
 title VARCHAR(120) NOT NULL,
 sort_order SMALLINT UNSIGNED NOT NULL,
 active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS activities (
 id VARCHAR(64) PRIMARY KEY,
 world_id VARCHAR(64) NULL,
 title VARCHAR(120) NOT NULL,
 kind ENUM('placement','quiz','speaking','drill','final') NOT NULL,
 question_count SMALLINT UNSIGNED NULL CHECK(question_count > 0),
 active BOOLEAN NOT NULL DEFAULT TRUE,
 INDEX idx_activities_world (world_id),
 CONSTRAINT fk_activities_world FOREIGN KEY(world_id) REFERENCES worlds(id)
) ENGINE=InnoDB;
-- Etat actuel : une ligne par enfant et activité. Score normalisé de 0 à 100.
CREATE TABLE IF NOT EXISTS progress (
 child_id INT UNSIGNED NOT NULL,
 activity_id VARCHAR(64) NOT NULL,
 score DECIMAL(5,2) NOT NULL CHECK(score BETWEEN 0 AND 100),
 status ENUM('not_started','in_progress','completed') NOT NULL,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 PRIMARY KEY(child_id,activity_id),
 CONSTRAINT fk_progress_child FOREIGN KEY(child_id) REFERENCES children(id),
 CONSTRAINT fk_progress_activity FOREIGN KEY(activity_id) REFERENCES activities(id)
) ENGINE=InnoDB;
-- Historique : identifiant de tentative stable pour éviter les doubles envois.
CREATE TABLE IF NOT EXISTS attempts (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 child_id INT UNSIGNED NOT NULL,
 activity_id VARCHAR(64) NOT NULL,
 attempt_key VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 score DECIMAL(5,2) NOT NULL CHECK(score BETWEEN 0 AND 100),
 status ENUM('not_started','in_progress','completed') NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY uq_attempt (child_id,attempt_key),
 INDEX idx_attempt_activity (child_id,activity_id,created_at),
 CONSTRAINT fk_attempt_child FOREIGN KEY(child_id) REFERENCES children(id),
 CONSTRAINT fk_attempt_activity FOREIGN KEY(activity_id) REFERENCES activities(id)
) ENGINE=InnoDB;
-- Les valeurs sont calculées par Doha, pas par la couche SQL.
CREATE TABLE IF NOT EXISTS child_stats (
 child_id INT UNSIGNED PRIMARY KEY,
 english_level VARCHAR(40) NULL,
 lumi_level INT UNSIGNED NOT NULL DEFAULT 1 CHECK(lumi_level >= 1),
 stars INT UNSIGNED NOT NULL DEFAULT 0,
 xp INT UNSIGNED NOT NULL DEFAULT 0,
 gems INT UNSIGNED NOT NULL DEFAULT 0,
 streak INT UNSIGNED NOT NULL DEFAULT 0,
 version INT UNSIGNED NOT NULL DEFAULT 0,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_stats_child FOREIGN KEY(child_id) REFERENCES children(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS rewards (
 id VARCHAR(64) PRIMARY KEY,
 title VARCHAR(120) NOT NULL,
 kind ENUM('trophy','badge','cosmetic') NOT NULL
) ENGINE=InnoDB;
-- Récompenses non répétables. Les monnaies répétables sont dans child_stats.
CREATE TABLE IF NOT EXISTS child_rewards (
 child_id INT UNSIGNED NOT NULL,
 reward_id VARCHAR(64) NOT NULL,
 awarded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(child_id,reward_id),
 CONSTRAINT fk_cr_child FOREIGN KEY(child_id) REFERENCES children(id),
 CONSTRAINT fk_cr_reward FOREIGN KEY(reward_id) REFERENCES rewards(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS daily_presence (
 child_id INT UNSIGNED NOT NULL,
 activity_date DATE NOT NULL,
 PRIMARY KEY(child_id,activity_date),
 CONSTRAINT fk_presence_child FOREIGN KEY(child_id) REFERENCES children(id)
) ENGINE=InnoDB;
