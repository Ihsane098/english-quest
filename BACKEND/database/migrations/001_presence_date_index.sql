-- Migration non destructive et réexécutable (MySQL admin).
USE curiofun;
SET @migration_sql = IF(EXISTS(SELECT 1 FROM information_schema.statistics
 WHERE table_schema=DATABASE() AND table_name='daily_presence' AND index_name='idx_presence_date'),
 'SELECT 1', 'CREATE INDEX idx_presence_date ON daily_presence(activity_date)');
PREPARE migration_stmt FROM @migration_sql;
EXECUTE migration_stmt;
DEALLOCATE PREPARE migration_stmt;
