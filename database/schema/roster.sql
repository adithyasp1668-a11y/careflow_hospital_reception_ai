CREATE TABLE IF NOT EXISTS roster17(owner TEXT,dept INTEGER,slot TEXT,number INTEGER UNIQUE,status TEXT,entry TEXT, UNIQUE(dept,slot));
 CREATE TABLE IF NOT EXISTS holds17(dept INTEGER,slot TEXT, PRIMARY KEY(dept,slot));
 CREATE TABLE IF NOT EXISTS counter17(serial INTEGER);
 INSERT INTO counter17 SELECT 0 WHERE NOT EXISTS(SELECT 1 FROM counter17);
 CREATE TRIGGER IF NOT EXISTS holdGuard BEFORE INSERT ON holds17 WHEN EXISTS(SELECT 1 FROM roster17 WHERE dept=NEW.dept AND slot=NEW.slot)
 BEGIN SELECT RAISE(ABORT,'slot conflict'); END;
 CREATE TRIGGER IF NOT EXISTS reservationGuard BEFORE INSERT ON roster17
 WHEN EXISTS(SELECT 1 FROM holds17 WHERE dept=NEW.dept AND slot=NEW.slot) OR EXISTS(SELECT 1 FROM roster17 WHERE (dept=NEW.dept AND slot=NEW.slot) OR number=NEW.number OR (NEW.status='In consultation' AND dept=NEW.dept AND status=NEW.status))
 BEGIN SELECT RAISE(ABORT,'slot conflict'); END;

 CREATE TRIGGER IF NOT EXISTS roster17_INSERT AFTER INSERT ON demos
 BEGIN
 DELETE FROM roster17 WHERE owner=NEW.id;
 INSERT INTO roster17 SELECT NEW.id,value->>'dept',value->>'slot',value->>'number',value->>'status',value FROM json_each(NEW.data,'$.records') WHERE value->>'slot' IS NOT NULL;
 UPDATE counter17 SET serial=max(serial,coalesce(NEW.data->>'serial',0));
 END;

 CREATE TRIGGER IF NOT EXISTS roster17_UPDATE AFTER UPDATE ON demos
 BEGIN
 DELETE FROM roster17 WHERE owner=NEW.id;
 INSERT INTO roster17 SELECT NEW.id,value->>'dept',value->>'slot',value->>'number',value->>'status',value FROM json_each(NEW.data,'$.records') WHERE value->>'slot' IS NOT NULL;
 UPDATE counter17 SET serial=max(serial,coalesce(NEW.data->>'serial',0));
 END;
