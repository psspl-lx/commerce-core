import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ROUTES } from '../utils/constants';

/**
 * Checkout Page
 *
 * Placeholder checkout form. Protected route.
 */
function Checkout() {
  const { items, total, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (items.length === 0 && !orderComplete) {
    return (
      <main className="page-wrapper container py-16 flex-col items-center text-center">
        <h1 className="font-extrabold text-3xl mb-4">No items to checkout</h1>
        <Link to={ROUTES.PRODUCTS} className="btn btn-primary mt-4">
          Return to Shop
        </Link>
      </main>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 2000);
  };

  if (orderComplete) {
    return (
      <main className="page-wrapper container py-16 flex-col items-center text-center">
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-success-bg)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', marginBottom: 'var(--space-6)' }}>
          ✓
        </div>
        <h1 className="font-extrabold text-3xl mb-4 text-success">Order Placed Successfully!</h1>
        <p className="text-secondary mb-8">
          Thank you for your purchase. Your order number is #{Math.floor(Math.random() * 1000000)}.
        </p>
        <Link to={ROUTES.PRODUCTS} className="btn btn-primary btn-lg">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page-wrapper container py-8">
      <h1 className="font-extrabold text-3xl mb-8">Checkout</h1>

      <div className="flex" style={{ gap: 'var(--space-8)', flexWrap: 'wrap-reverse' }}>
        {/* Checkout Form Placeholder */}
        <div style={{ flex: '1 1 60%' }}>
          <form className="card" onSubmit={handlePlaceOrder}>
            <div className="card-header">
              <h2 className="font-bold text-lg">Shipping & Payment Info</h2>
            </div>
            <div className="card-body">
              <p className="text-secondary mb-6 text-sm">
                This is a placeholder checkout form. No real data is required or processed.
              </p>
              
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="John Doe" required />
              </div>
              
              <div className="form-group">
                <label className="form-label">Shipping Address</label>
                <textarea className="form-input" rows={3} placeholder="123 Main St" required />
              </div>
              
              <div className="divider" />
              
              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input type="text" className="form-input" placeholder="0000 0000 0000 0000" required />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg mt-4"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing Payment...' : `Pay ₹${total}`}
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div style={{ flex: '1 1 30%', minWidth: '300px' }}>
          <div className="card mb-4" style={{ backgroundColor: 'var(--color-surface-raised)', border: 'none' }}>
            <div className="card-body">
              <h2 className="font-bold mb-4">Order Total</h2>
              <div className="flex justify-between font-extrabold text-2xl text-brand">
                <span>₹{total}</span>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <h3 className="font-semibold mb-3">Items in Order</h3>
              <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
                {items.map(item => (
                  <li key={item.key} className="flex justify-between text-sm py-2" style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <span className="truncate pr-4">{item.quantity}x {item.product.name}</span>
                    <span>₹{item.product.price * item.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
