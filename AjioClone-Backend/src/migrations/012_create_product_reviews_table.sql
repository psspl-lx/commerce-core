-- Migration 012: Product reviews and ratings
-- Run: psql -U <user> -d commerce_core_db -f 012_create_product_reviews_table.sql

CREATE TABLE IF NOT EXISTS product_reviews (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id   UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id      UUID NOT NULL REFERENCES users(id),
  order_id     UUID REFERENCES orders(id),
  rating       NUMERIC(2,1) NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title        VARCHAR(150),
  body         TEXT,
  status       VARCHAR(50)  DEFAULT 'active',
  created_by   UUID REFERENCES users(id),
  created_at   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (product_id, user_id)  -- one review per user per product
);

CREATE INDEX IF NOT EXISTS idx_reviews_product ON product_reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user    ON product_reviews(user_id);

-- Function to recalculate product rating after insert/update/delete on product_reviews
CREATE OR REPLACE FUNCTION refresh_product_rating()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE products
  SET rating       = COALESCE((
        SELECT ROUND(AVG(rating)::NUMERIC, 1)
        FROM product_reviews
        WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
          AND status = 'active'
      ), 0),
      rating_count = (
        SELECT COUNT(*)
        FROM product_reviews
        WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
          AND status = 'active'
      ),
      updated_at   = NOW()
  WHERE id = COALESCE(NEW.product_id, OLD.product_id);
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_refresh_product_rating ON product_reviews;
CREATE TRIGGER trg_refresh_product_rating
AFTER INSERT OR UPDATE OR DELETE ON product_reviews
FOR EACH ROW EXECUTE FUNCTION refresh_product_rating();
