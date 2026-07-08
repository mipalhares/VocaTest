ALTER TABLE `test_results` MODIFY COLUMN `riasecProfile` varchar(10);--> statement-breakpoint
ALTER TABLE `test_results` ADD `testType` varchar(20) DEFAULT 'riasec' NOT NULL;--> statement-breakpoint
ALTER TABLE `test_results` ADD `talentviewProfile` varchar(50);