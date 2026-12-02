import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [error, setError] = useState('');
  const [busyProductId, setBusyProductId] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    let user;
    try { user = JSON.parse(localStorage.getItem('user')); } catch { user = null; }
    if (!user?.token) {
      navigate('/login');
      return () => { active = false; };
    }
    api.get('/cart')
      .then(({ data }) => {
        if (active) {
          setCart(data);
          setLoading(false);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || 'Could not load your cart. Please try again.');
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [navigate]);

  const updateQuantity = async (productId, action) => {
    setBusyProductId(productId);
    setError('');
    try {
      const { data } = await api.put(`/cart/${action}/${productId}`);
      setCart(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not update the item quantity. Please try again.');
    } finally {
      setBusyProductId('');
    }
  };

  const removeItem = async (productId) => {
    setBusyProductId(productId);
    setError('');
    try {
      const { data } = await api.delete(`/cart/remove/${productId}`);
      setCart(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not remove this item. Please try again.');
    } finally {
      setBusyProductId('');
    }
  };

  const subtotal = (cart.items || []).reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  return (
    <div className="cart-page">
      <div className="page-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>Shopping cart</h1>
      </div>
      {error && <div className="form-error" role="alert">{error}</div>}
      {loading ? (
        <div className="state-card">Loading your cart...</div>
      ) : cart.items?.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map((item) => (
              <article className="cart-item" key={item.product._id}>
                <img src={item.product.image} alt={item.product.name} />
                <div className="cart-item-main">
                  <p>{item.product.category}</p>
                  <h2>{item.product.name}</h2>
                  <strong>${Number(item.product.price).toFixed(2)}</strong>
                </div>
                <div className="quantity-control">
                  <button type="button" disabled={busyProductId === item.product._id} onClick={() => updateQuantity(item.product._id, 'decrease')} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity}</span>
                  <button type="button" disabled={busyProductId === item.product._id} onClick={() => updateQuantity(item.product._id, 'increase')} aria-label="Increase quantity">+</button>
                </div>
                <button className="remove-button" type="button" disabled={busyProductId === item.product._id} onClick={() => removeItem(item.product._id)}>Remove</button>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
            <div><span>Shipping</span><strong>Free</strong></div>
            <div className="summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div>
            <button className="primary-button full-button" type="button" onClick={() => alert('Checkout is ready for payment integration.')}>Checkout</button>
          </aside>
        </div>
      ) : !error ? (
        <div className="empty-cart">
          <span>0</span>
          <h2>Your cart is empty</h2>
          <p>Discover pieces selected for everyday living.</p>
          <Link className="primary-button" to="/">Explore collection</Link>
        </div>
      ) : null}
    </div>
  );
}

export default Cart;