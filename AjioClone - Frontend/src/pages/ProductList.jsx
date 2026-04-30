import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

/**
 * ProductList Page
 *
 * Placeholder for the main products catalog.
 */
function ProductList() {
  // Placeholder data
  const dummyProducts = [
    { id: '1', name: 'Premium Cotton T-Shirt', price: 999, category: 'Men' },
    { id: '2', name: 'Slim Fit Denim Jeans', price: 1999, category: 'Women' },
    { id: '3', name: 'Running Sneakers', price: 2499, category: 'Sports' },
    { id: '4', name: 'Casual Summer Dress', price: 1499, category: 'Women' },
  ];

  return (
    <main className="page-wrapper container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-extrabold text-3xl">All Products</h1>
        <span className="text-secondary">{dummyProducts.length} items</span>
      </div>

      <div className="grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: 'var(--space-6)' 
      }}>
        {dummyProducts.map((product) => (
          <div key={product.id} className="card">
            {/* Image Placeholder */}
            <div style={{ 
              height: '300px', 
              backgroundColor: 'var(--color-surface-raised)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-muted)'
            }}>
              Image: {product.name}
            </div>
            
            <div className="card-body">
              <span className="badge badge-primary mb-2">{product.category}</span>
              <h3 className="font-semibold mb-1 truncate" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {product.name}
              </h3>
              <p className="font-bold text-lg mb-4">₹{product.price}</p>
              
              <Link 
                to={ROUTES.PRODUCT_DETAILS.replace(':id', product.id)} 
                className="btn btn-secondary btn-block"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default ProductList;
