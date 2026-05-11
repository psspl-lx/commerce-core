-- Migration 013: Order returns and cancellation tracking
-- Run: psql -U <user> -d commerce_core_db -f 013_create_returns_table.sql

-- Allow cancellation via order_status constraint update (if needed)
-- The orders table already has 'cancelled' in its CHECK constraint from migration 008.

CREATE TABLE IF NOT EXISTS returns (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id     UUID NOT NULL REFERENCES orders(id),
  user_id      UUID NOT NULL REFERENCES users(id),
  reason       VARCHAR(100) NOT NULL,
  comment      TEXT,
  return_type  VARCHAR(20) DEFAULT 'return' CHECK (return_type IN ('return', 'exchange')),
  status       VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  created_by   UUID REFERENCES users(id),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (order_id)
);

CREATE INDEX IF NOT EXISTS idx_returns_order ON returns(order_id);
CREATE INDEX IF NOT EXISTS idx_returns_user  ON returns(user_id);
