import React, { useState, useEffect, useContext } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe('pk_test_51PLACEHOLDER_KEY_HERE');

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);

    try {
      const { data } = await axios.post('http://localhost:5000/api/payment/create-payment-intent', {
        items: cart,
      });

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        }
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else {
        if (result.paymentIntent.status === 'succeeded') {
          setSuccess(true);
          clearCart();
          setProcessing(false);
          setTimeout(() => navigate('/'), 3000);
        }
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h3>Checkout (Total: ${cartTotal})</h3>
      <div className="card-element-container">
        <CardElement />
      </div>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">Payment successful! Redirecting...</div>}
      <button disabled={!stripe || processing || cart.length === 0} className="btn-pay">
        {processing ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
};

const Checkout = () => {
  return (
    <div className="checkout-container">
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default Checkout;
