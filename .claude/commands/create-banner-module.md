# Create Banner Module

Implement the complete banner/ads module for CommerceCore: banners DB table, backend route/controller/service/model (active banners only), BannerCarousel React component, and API service integration.

## Banner Specification
- DB Table: `banners (id, title, image_url, redirect_url, is_active, display_order, created_at)`
- Endpoint: `GET /api/v1/banners` — returns only active banners ordered by display_order (PUBLIC)

## DB Schema

```sql
CREATE TABLE IF NOT EXISTS banners (
  id            SERIAL PRIMARY KEY,
  title         VARCHAR(255) NOT NULL,
  image_url     TEXT NOT NULL,
  redirect_url  TEXT,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_banners_is_active      ON banners(is_active);
CREATE INDEX IF NOT EXISTS idx_banners_display_order  ON banners(display_order);
```

## Backend Model — `src/models/bannerModel.js`

```js
const pool = require('../config/db');

const findActive = async () => {
  const { rows } = await pool.query(
    `SELECT id, title, image_url, redirect_url, display_order
     FROM banners
     WHERE is_active = TRUE
     ORDER BY display_order ASC`
  );
  return rows;
};

module.exports = { findActive };
```

## Backend Paths
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/`

## Frontend — BannerCarousel Component

```jsx
import { useState, useEffect } from 'react';
import { getActiveBanners } from '../services/api';
import './BannerCarousel.css';

function BannerCarousel() {
  const [banners, setBanners]   = useState([]);
  const [current, setCurrent]   = useState(0);

  useEffect(() => {
    getActiveBanners().then(res => setBanners(res.data.data));
  }, []);

  if (!banners.length) return null;

  return (
    <div className="banner-carousel">
      {banners.map((b, i) => (
        <a key={b.id} href={b.redirect_url} className={`banner-carousel__slide ${i === current ? 'active' : ''}`}>
          <img src={b.image_url} alt={b.title} />
        </a>
      ))}
    </div>
  );
}

export default BannerCarousel;
```

## Frontend API — add to `src/services/api.js`

```js
export const getActiveBanners = () => api.get('/api/v1/banners');
```

## After Implementing
Confirm: SQL schema, all 4 backend files, route registered, BannerCarousel component created, api.js updated.

## Examples
- Implement the complete banner module
- Add auto-rotation to the BannerCarousel
- Fix banners not filtering by is_active
