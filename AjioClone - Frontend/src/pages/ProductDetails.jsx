import { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ROUTES } from '../utils/constants';

/**
 * ProductDetails Page
 *
 * Placeholder for the individual product view.
 */
function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  // Placeholder product data based on ID
  const product = {
    id: id || 'unknown',
    name: 'Premium Cotton T-Shirt',
    price: 999,
    description: 'A high-quality cotton t-shirt perfect for everyday wear. Features a comfortable fit and durable stitching.',
    category: 'Men',
    inStock: true,
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    
    // Simulate API delay for UX
    setTimeout(() => {
      addToCart(product, quantity);
      setIsAdding(false);
      // Optional: navigate to cart or show a toast
      // navigate(ROUTES.CART);
    }, 500);
  };

  return (
    <main className="page-wrapper container py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-ghost mb-6"
        style={{ paddingLeft: 0 }}
      >
        &larr; Back to Products
      </button>

      <div className="card" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', overflow: 'hidden' }}>
        {/* Product Image Placeholder */}
        <div style={{ 
          flex: '1 1 400px', 
          minHeight: '400px',
          backgroundColor: 'var(--color-surface-raised)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-text-muted)'
        }}>
          Product Image: {product.name}
        </div>

        {/* Product Info */}
        <div style={{ flex: '1 1 400px', padding: 'var(--space-8)' }}>
          <span className="badge badge-primary mb-2">{product.category}</span>
          <h1 className="font-extrabold text-3xl mb-2">{product.name}</h1>
          <p className="font-bold text-2xl mb-4 text-brand">₹{product.price}</p>
          
          <div className="divider" />
          
          <p className="text-secondary mb-6 line-height-relaxed">
            {product.description}
          </p>

          <div className="form-group mb-6" style={{ maxWidth: '150px' }}>
            <label htmlFor="quantity" className="form-label">Quantity</label>
            <select 
              id="quantity" 
              className="form-input"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>

          <button 
            className="btn btn-primary btn-lg btn-block"
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdding}
          >
            {isAdding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
