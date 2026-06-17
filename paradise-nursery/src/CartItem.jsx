import { useDispatch, useSelector } from 'react-redux';
import { removeItem, increaseQuantity, decreaseQuantity } from './CartSlice';import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
    const navigate = useNavigate();
    const handleContinueShopping = () => {
        navigate('/plants');
    };
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalCost = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => alert('Coming Soon! 🌿');

  return (
    <>
      <Navbar />
      <main className="cart-page">
        <h1 className="page-title">Your Cart</h1>
        <div className="cart-summary">
          <span>🌱 {totalItems} plant{totalItems !== 1 ? 's' : ''} in cart</span>
          <span className="total-cost">Total: <strong>${totalCost.toFixed(2)}</strong></span>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/plants" className="continue-btn">Browse Plants</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-card">
                  <img src={item.image} alt={item.name} className="cart-img" />
                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <p className="unit-price">Unit price: ${item.price.toFixed(2)}</p>
                    <p className="item-total">Subtotal: <strong>${(item.price * item.quantity).toFixed(2)}</strong></p>
                  </div>
                  <div className="cart-controls">
                    <button className="qty-btn" onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                    <span className="qty">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                    <button className="delete-btn" onClick={() => dispatch(removeItem(item.id))}>🗑</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-actions">
              <button className="continue-btn" onClick={handleContinueShopping}>← Continue Shopping</button>
              <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default CartItem;
