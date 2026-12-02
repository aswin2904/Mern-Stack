import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const emptyProduct = { name: '', description: '', price: '', stock: '', category: 'Lifestyle', image: '' };

function AdminProduct() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let user;
    try { user = JSON.parse(localStorage.getItem('user')); } catch { user = null; }
    if (!user?.token) return navigate('/login');
    if (!user.isAdmin) return navigate('/');
    api.get('/product').then(({ data }) => setProducts(data.product || []));
  }, [navigate]);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      if (editingId) {
        await api.put(`/product/${editingId}`, form);
        setMessage('Product updated');
      } else {
        await api.post('/product', form);
        setMessage('Product added');
      }
      const { data } = await api.get('/product');
      setProducts(data.product || []);
      setForm(emptyProduct);
      setEditingId(null);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not save product');
    }
  };

  const edit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category || 'Lifestyle',
      image: product.image
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await api.delete(`/product/${id}`);
    setProducts((current) => current.filter((product) => product._id !== id));
  };

  return (
    <div className="admin-page">
      <div className="page-heading">
        <p className="eyebrow">PRODUCT MANAGEMENT</p>
        <h1>{editingId ? 'Edit product' : 'Add a product'}</h1>
      </div>
      <form className="admin-form" onSubmit={submit}>
        {message && <div className="form-error">{message}</div>}
        <div className="form-grid">
          <label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Category<input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
          <label>Price<input required type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
          <label>Stock<input required type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
          <label className="full-field">Image URL<input required type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></label>
          <label className="full-field">Description<textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        </div>
        <div className="admin-actions">
          {editingId && <button className="secondary-button" type="button" onClick={() => { setEditingId(null); setForm(emptyProduct); }}>Cancel</button>}
          <button className="primary-button" type="submit">{editingId ? 'Update product' : 'Add product'}</button>
        </div>
      </form>

      <div className="admin-table">
        <div className="admin-table-head"><span>Product</span><span>Category</span><span>Price</span><span>Stock</span><span /></div>
        {products.map((product) => (
          <div className="admin-row" key={product._id}>
            <div><img src={product.image} alt="" /><strong>{product.name}</strong></div>
            <span>{product.category}</span>
            <span>${Number(product.price).toFixed(2)}</span>
            <span>{product.stock}</span>
            <div className="row-actions"><button type="button" onClick={() => edit(product)}>Edit</button><button type="button" onClick={() => remove(product._id)}>Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProduct;