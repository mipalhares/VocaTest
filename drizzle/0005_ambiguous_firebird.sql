CREATE TABLE `enterprise_subscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`enterpriseCompanyId` int NOT NULL,
	`planId` int NOT NULL,
	`status` enum('active','inactive','expired','pending') NOT NULL DEFAULT 'pending',
	`startDate` timestamp,
	`endDate` timestamp,
	`testsUsed` int NOT NULL DEFAULT 0,
	`testsRemaining` int NOT NULL,
	`paymentStatus` enum('pending','paid','overdue') NOT NULL DEFAULT 'pending',
	`paymentDate` timestamp,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enterprise_subscriptions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscription_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`enterpriseSubscriptionId` int NOT NULL,
	`action` varchar(50) NOT NULL,
	`previousPlanId` int,
	`newPlanId` int,
	`amount` int,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `subscription_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscription_plans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`price` int NOT NULL,
	`monthlyTests` int NOT NULL,
	`description` text,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subscription_plans_id` PRIMARY KEY(`id`)
);
