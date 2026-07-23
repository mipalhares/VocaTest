CREATE TABLE `enterprise_companies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20) NOT NULL,
	`cnpj` varchar(20),
	`sector` varchar(100),
	`employees` int,
	`accessCode` varchar(20) NOT NULL,
	`adminEmail` varchar(320) NOT NULL,
	`adminPassword` varchar(255) NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enterprise_companies_id` PRIMARY KEY(`id`),
	CONSTRAINT `enterprise_companies_accessCode_unique` UNIQUE(`accessCode`)
);
--> statement-breakpoint
CREATE TABLE `enterprise_test_results` (
	`id` int AUTO_INCREMENT NOT NULL,
	`enterpriseCompanyId` int NOT NULL,
	`employeeEmail` varchar(320) NOT NULL,
	`employeeName` varchar(255) NOT NULL,
	`employeePhone` varchar(20),
	`department` varchar(100),
	`position` varchar(100),
	`testType` varchar(20) NOT NULL DEFAULT 'riasec',
	`riasecProfile` varchar(10),
	`talentviewProfile` varchar(50),
	`scores` json NOT NULL,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enterprise_test_results_id` PRIMARY KEY(`id`)
);
