-- Add username column to todos table
ALTER TABLE todos ADD COLUMN username VARCHAR(100) NOT NULL DEFAULT 'Anonymous';
