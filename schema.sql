CREATE DATABASE IF NOT EXISTS campus_find
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE campus_find;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  student_id VARCHAR(40) NOT NULL UNIQUE,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL DEFAULT '',
  role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);

CREATE TABLE IF NOT EXISTS items (
  id VARCHAR(64) PRIMARY KEY,
  owner_id VARCHAR(64) NOT NULL,
  type ENUM('Lost', 'Found') NOT NULL,
  category VARCHAR(40) NOT NULL,
  title VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  lost_location_ids JSON NULL,
  found_location_id VARCHAR(100) NULL,
  kept_at VARCHAR(120) NULL,
  last_seen_time TIME NULL,
  item_date DATE NOT NULL,
  contact VARCHAR(30) NOT NULL,
  photo MEDIUMTEXT NULL,
  icon VARCHAR(16) NOT NULL DEFAULT '📦',
  status ENUM('Pending', 'Approved', 'Rejected', 'Returned') NOT NULL DEFAULT 'Pending',
  rejection_reason TEXT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  CONSTRAINT fk_items_owner FOREIGN KEY (owner_id) REFERENCES users(id),
  INDEX idx_items_status_created (status, created_at),
  INDEX idx_items_type_category (type, category)
);

CREATE TABLE IF NOT EXISTS claims (
  id VARCHAR(64) PRIMARY KEY,
  item_id VARCHAR(64) NOT NULL,
  claimant_id VARCHAR(64) NOT NULL,
  proof VARCHAR(800) NOT NULL,
  contact VARCHAR(30) NOT NULL,
  status ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
  rejection_reason TEXT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  CONSTRAINT fk_claims_item FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
  CONSTRAINT fk_claims_claimant FOREIGN KEY (claimant_id) REFERENCES users(id),
  CONSTRAINT uq_claim_item_claimant UNIQUE (item_id, claimant_id),
  INDEX idx_claims_status_created (status, created_at)
);
