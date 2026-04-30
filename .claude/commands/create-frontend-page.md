# Create Frontend Page

Create a production-ready React page component for the CommerceCore Frontend and register it in AppRoutes.jsx.

## Target Paths
- Page: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/src/pages/`
- Routes: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/src/routes/AppRoutes.jsx`

## Strict Rules
1. Functional components only.
2. Pages live in `src/pages/` — not in `src/components/`.
3. Protected pages MUST be wrapped with `<ProtectedRoute>` in AppRoutes.jsx.
4. Public pages (Login/Register) must redirect authenticated users away.
5. All API calls go through `src/services/api.js` only.
6. Always show loading and error states.
7. Set `document.title` on mount.
8. Export as default.

## Page Template

```jsx
import { useState, useEffect } from 'react';
import './PageName.css';

function PageName() {
  const [data, setData]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    document.title = 'Page Title | CommerceCore';
    const fetchData = async () => {
      try {
        setLoading(true);
        // const res = await serviceFunction();
        // setData(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="page-loader">Loading...</div>;
  if (error)   return <div className="page-error">{error}</div>;

  return (
    <div className="page-name page-wrapper">
      <div className="container">{/* content */}</div>
    </div>
  );
}

export default PageName;
```

## Route Registration in AppRoutes.jsx

```jsx
// Public:
<Route path="/path" element={<PageName />} />

// Protected:
<Route path="/path" element={<ProtectedRoute><PageName /></ProtectedRoute>} />
```

## After Creating
Confirm: page created, CSS created, route registered, auth guard applied where needed.

## Examples
- Create a ProductList page fetching all products with filters
- Create a ProductDetail page showing a single product by URL param ID
- Create an Orders page (protected) showing the logged-in user's order history
