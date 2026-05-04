-- Migration: 003_add_gender_to_users
-- Description: Adds gender column to users table (required by OTP sign-up flow).

ALTER TABLE users ADD COLUMN IF NOT EXISTS gender VARCHAR(20);
