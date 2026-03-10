CREATE TABLE `favorites` (
	`id` integer PRIMARY KEY NOT NULL,
	`product_id` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `favorites_product_id_unique` ON `favorites` (`product_id`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_requests` (
	`id` integer PRIMARY KEY NOT NULL,
	`fullname` text NOT NULL,
	`email` text NOT NULL,
	`phone` text NOT NULL,
	`location` text NOT NULL,
	`status` text DEFAULT 'pending',
	`assigned_to` text DEFAULT ''
);
--> statement-breakpoint
INSERT INTO `__new_requests`("id", "fullname", "email", "phone", "location", "status", "assigned_to") SELECT "id", "fullname", "email", "phone", "location", "status", "assigned_to" FROM `requests`;--> statement-breakpoint
DROP TABLE `requests`;--> statement-breakpoint
ALTER TABLE `__new_requests` RENAME TO `requests`;--> statement-breakpoint
PRAGMA foreign_keys=ON;