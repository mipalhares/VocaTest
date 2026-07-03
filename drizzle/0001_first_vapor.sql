CREATE TABLE `whatsapp_clicks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`testResultId` int NOT NULL,
	`companyId` int NOT NULL,
	`clickedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `whatsapp_clicks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `test_results` ADD `whatsappClicked` int DEFAULT 0 NOT NULL;