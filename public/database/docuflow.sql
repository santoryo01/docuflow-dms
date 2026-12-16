PRAGMA foreign_keys = ON;

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  user_id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'Active',
  joined_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  category_id TEXT PRIMARY KEY,
  category_name TEXT NOT NULL UNIQUE,
  category_description TEXT,
  color TEXT,
  created_date TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS documents (
  document_id TEXT PRIMARY KEY,
  document_name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  file_name TEXT,
  file_type TEXT,
  uploaded_by TEXT,
  uploaded_by_id TEXT,
  date_created TEXT NOT NULL,
  last_modified TEXT NOT NULL,
  status TEXT NOT NULL,
  current_version TEXT,
  FOREIGN KEY (category) REFERENCES categories(category_name),
  FOREIGN KEY (uploaded_by_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS approvals (
  approval_id TEXT PRIMARY KEY,
  document_id TEXT NOT NULL,
  submitted_by TEXT,
  approver_id TEXT,
  approval_status TEXT NOT NULL,
  comments TEXT,
  approval_date TEXT,
  FOREIGN KEY (document_id) REFERENCES documents(document_id) ON DELETE CASCADE,
  FOREIGN KEY (approver_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS versions (
  version_id TEXT PRIMARY KEY,
  document_id TEXT NOT NULL,
  version_number TEXT NOT NULL,
  modified_by TEXT,
  modification_date TEXT NOT NULL,
  version_description TEXT,
  FOREIGN KEY (document_id) REFERENCES documents(document_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS activities (
  activity_id TEXT PRIMARY KEY,
  user_id TEXT,
  action TEXT NOT NULL,
  document_id TEXT,
  activity_date TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (document_id) REFERENCES documents(document_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  session_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  remember INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
INSERT INTO settings (key, value) VALUES ('emailNotifications', 'true');
INSERT INTO settings (key, value) VALUES ('approvalReminders', 'true');
INSERT INTO settings (key, value) VALUES ('compactTables', 'false');
INSERT INTO settings (key, value) VALUES ('dateFormat', 'MMM D, YYYY');
