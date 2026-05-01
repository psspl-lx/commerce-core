-- Migration: 002_add_mobile_auth
-- Description: Adds mobile_number to users and makes email/password optional for OTP flow.

-- Step 1: Add mobile_number column
ALTER TABLE users ADD COLUMN IF NOT EXISTS mobile_number VARCHAR(20) UNIQUE;

-- Step 2: Make email and password_hash nullable
ALTER TABLE users ALTER COLUMN email DROP NOT NULL;
ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;

-- Step 3: Make name nullable since a user may register with just a mobile number initially
ALTER TABLE users ALTER COLUMN name DROP NOT NULL;

-- Step 4: Add index for mobile_number lookups
CREATE INDEX IF NOT EXISTS idx_users_mobile ON users(mobile_number);
