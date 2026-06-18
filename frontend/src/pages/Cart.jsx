import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, cartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) return <div className="empty-cart">Your cart is empty.</div>;

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item._id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <h4>{item.name}</h4>
              <p>${item.price} x {item.quantity}</p>
            </div>
            <div className="cart-item-actions">
              <p className="item-total">${item.price * item.quantity}</p>
              <button onClick={() => removeFromCart(item._id)} className="btn-remove">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ${cartTotal}</h3>
        <button onClick={handleCheckout} className="btn-checkout">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
