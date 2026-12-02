import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/product')
      .then(({ data }) => setProducts(data.product || []))
      .catch(() => setMessage('We could not load the collection. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(products.map((item) => item.category).filter(Boolean))];
  const visibleProducts = useMemo(() => products.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [products, category, query]);

  const addToCart = async (productId) => {
    let user;
    try { user = JSON.parse(localStorage.getItem('user')); } catch { user = null; }
    if (!user?.token) {
      navigate('/login');
      return;
    }
    try {
      await api.post('/cart/add', { productId, quantity: 1 });
      setMessage('Added to your cart');
      setTimeout(() => setMessage(''), 1800);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not add this item');
    }
  };

  return (
    <div className="shop-page">
      {message && <div className="toast">{message}</div>}
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">CURATED FOR EVERY DAY</p>
          <h1>Objects that<br />make life better.</h1>
          <p className="hero-text">Thoughtful essentials, selected for their form, function and lasting quality.</p>
          <button className="primary-button" type="button" onClick={() => document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' })}>
            Explore collection
          </button>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=85" alt="Modern curated living room" />
          <div className="hero-badge"><span>NEW</span><strong>The Home Edit</strong></div>
        </div>
      </section>

      <section className="collection" id="collection">
        <div className="collection-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>Everyday favorites</h2>
            <p className="collection-intro">Thoughtful picks for the little moments in your everyday.</p>
          </div>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
          </label>
        </div>
        <div className="category-heading">
          <div>
            <p className="eyebrow">FIND YOUR NEXT FAVORITE</p>
            <h3>Shop by category</h3>
          </div>
        </div>
        <div className="category-list" role="group" aria-label="Filter products by category">
          {categories.map((item) => (
            <button key={item} className={category === item ? 'active' : ''} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        {loading ? <div className="state-card">Loading the collection...</div> : (
          visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product._id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    {product.stock <= 5 && <span className="stock-label">Low stock</span>}
                    <button type="button" onClick={() => addToCart(product._id)} aria-label={`Add ${product.name} to cart`}>+</button>
                  </div>
                  <div className="product-info">
                    <div>
                      <p>{product.category}</p>
                      <h3>{product.name}</h3>
                    </div>
                    <strong>${Number(product.price).toFixed(2)}</strong>
                  </div>
                </article>
              ))}
            </div>
          ) : <div className="state-card">No products match your selection.</div>
        )}
      </section>
    </div>
  );
}

export default Products;