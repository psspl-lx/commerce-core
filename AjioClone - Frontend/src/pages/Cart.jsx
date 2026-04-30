import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ROUTES } from '../utils/constants';

/**
 * Cart Page
 *
 * Displays items currently in the cart, subtotal, and proceeds to checkout.
 */
function Cart() {
  const { items, itemCount, subtotal, total, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <main className="page-wrapper container py-16 flex-col items-center text-center">
        <h1 className="font-extrabold text-3xl mb-4">Your Cart is Empty</h1>
        <p className="text-secondary mb-8 max-w-md">
          Looks like you haven&apos;t added anything to your cart yet. Browse our products to find something you love.
        </p>
        <Link to={ROUTES.PRODUCTS} className="btn btn-primary btn-lg">
          Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page-wrapper container py-8">
      <h1 className="font-extrabold text-3xl mb-8">Shopping Cart ({itemCount} Items)</h1>

      <div className="flex" style={{ gap: 'var(--space-8)', flexWrap: 'wrap' }}>
        {/* Cart Items List */}
        <div style={{ flex: '1 1 60%' }}>
          {items.map((item) => (
            <div key={item.key} className="card mb-4" style={{ display: 'flex', padding: 'var(--space-4)' }}>
              {/* Item Image Placeholder */}
              <div style={{ 
                width: '100px', 
                height: '100px', 
                backgroundColor: 'var(--color-surface-raised)',
                borderRadius: 'var(--radius-sm)',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--font-size-xs)'
              }}>
                IMG
              </div>
              
              <div style={{ paddingLeft: 'var(--space-4)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{item.product.name}</h3>
                  <p className="font-bold">₹{item.product.price * item.quantity}</p>
                </div>
                
                <p className="text-sm text-secondary mb-auto">Price: ₹{item.product.price}</p>
                
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="btn btn-ghost btn-sm"
                      style={{ padding: '0 8px' }}
                    >
                      -
                    </button>
                    <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="btn btn-ghost btn-sm"
                      style={{ padding: '0 8px' }}
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.key)}
                    className="text-error text-sm font-medium hover:underline"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ flex: '1 1 30%', minWidth: '300px' }}>
          <div className="card">
            <div className="card-header">
              <h2 className="font-bold text-lg">Order Summary</h2>
            </div>
            <div className="card-body">
              <div className="flex justify-between mb-3 text-secondary">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between mb-3 text-secondary">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="divider" />
              <div className="flex justify-between mb-6 font-bold text-xl">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
              
              <button 
                onClick={() => navigate(ROUTES.CHECKOUT)}
                className="btn btn-primary btn-block btn-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cart;
