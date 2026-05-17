'use client';

import { useState, useEffect } from 'react';
import { Package, Plus, Loader2, AlertCircle, ShoppingCart, Info } from 'lucide-react';

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', sku: '', quantity: 0 });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error('Failed to load inventory.');
      }
      const data = await response.json();
      setItems(data);
      setError(null);
    } catch (err) {
      setError('Could not connect to the API. Make sure the database is migrated and running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.sku) return;

    try {
      setSubmitting(true);
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to add item.');
      }

      setFormData({ name: '', sku: '', quantity: 0 });
      await fetchItems();
    } catch (err) {
      setError(err.message || 'Failed to add item. Check if the SKU is unique.');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'In Stock': return 'status-in-stock';
      case 'Low Stock': return 'status-low-stock';
      case 'Out of Stock': return 'status-out-of-stock';
      default: return '';
    }
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <header style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            background: 'var(--primary)', 
            padding: '0.75rem', 
            borderRadius: '1rem',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)'
          }}>
            <Package size={32} color="white" />
          </div>
          <h1>Inventory Manager</h1>
        </div>
      </header>

      {error && (
        <div className="card" style={{ 
          borderColor: 'var(--error)', 
          background: 'rgba(239, 68, 68, 0.1)',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          color: '#fca5a5'
        }}>
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="container">
        <section className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} color="var(--primary)" />
            Add New Item
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Item Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Wireless Mouse"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>SKU</label>
              <input
                type="text"
                name="sku"
                placeholder="e.g. MOUSE-001"
                value={formData.sku}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                min="0"
                value={formData.quantity}
                onChange={handleInputChange}
                required
              />
            </div>
            <button type="submit" disabled={submitting}>
              {submitting ? <Loader2 className="spinner" /> : <Plus size={18} />}
              {submitting ? 'Adding...' : 'Add to Inventory'}
            </button>
          </form>
          
          <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
             <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Info size={14} />
                Status is calculated automatically based on quantity.
             </p>
          </div>
        </section>

        <section className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingCart size={20} color="var(--primary)" />
              Inventory Items
            </h2>
            <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              {items.length} Total Items
            </span>
          </div>

          <div className="item-header item-row" style={{ background: 'transparent' }}>
            <div>NAME</div>
            <div>SKU</div>
            <div>QTY</div>
            <div>STATUS</div>
          </div>

          <div className="items-list">
            {loading ? (
              <div className="empty-state">
                <Loader2 className="spinner" size={32} style={{ marginBottom: '1rem', color: 'var(--primary)' }} />
                <p>Loading inventory...</p>
              </div>
            ) : items.length === 0 ? (
              <div className="empty-state">
                <Package size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                <p>No items found. Add your first item to get started!</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id || item.sku} className="item-row">
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div><span className="sku-tag">{item.sku}</span></div>
                  <div style={{ fontWeight: 700 }}>{item.quantity}</div>
                  <div>
                    <span className={`status-badge ${getStatusClass(item.stockStatus)}`}>
                      {item.stockStatus}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
