import { useState, useEffect, useCallback } from 'react';
import { fetchAddresses, apiAddAddress, apiUpdateAddress, apiDeleteAddress } from '../services/api';
import './AddressBook.css';

const EMPTY_FORM = {
  fullName: '', mobile: '', addressLine1: '', addressLine2: '',
  city: '', state: '', pincode: '', addressType: 'home', isDefault: false,
};

function AddressForm({ initial, onSave, onCancel, saving, error }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);

  const handle = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  return (
    <form className="ab-form" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
      <div className="ab-form-row">
        <div className="ab-field">
          <label>Full Name *</label>
          <input name="fullName" value={form.fullName} onChange={handle} required placeholder="Name on address" />
        </div>
        <div className="ab-field">
          <label>Mobile *</label>
          <input name="mobile" value={form.mobile} onChange={handle} required placeholder="10-digit number" />
        </div>
      </div>
      <div className="ab-field">
        <label>Address Line 1 *</label>
        <input name="addressLine1" value={form.addressLine1} onChange={handle} required placeholder="House / Flat / Block No." />
      </div>
      <div className="ab-field">
        <label>Address Line 2</label>
        <input name="addressLine2" value={form.addressLine2} onChange={handle} placeholder="Colony / Street / Landmark" />
      </div>
      <div className="ab-form-row">
        <div className="ab-field">
          <label>City *</label>
          <input name="city" value={form.city} onChange={handle} required />
        </div>
        <div className="ab-field">
          <label>State *</label>
          <input name="state" value={form.state} onChange={handle} required />
        </div>
        <div className="ab-field ab-field-sm">
          <label>Pincode *</label>
          <input name="pincode" value={form.pincode} onChange={handle} required maxLength={6} placeholder="6 digits" />
        </div>
      </div>
      <div className="ab-form-row ab-form-row-sm">
        <div className="ab-field ab-field-sm">
          <label>Type</label>
          <select name="addressType" value={form.addressType} onChange={handle}>
            <option value="home">Home</option>
            <option value="work">Work</option>
            <option value="other">Other</option>
          </select>
        </div>
        <label className="ab-default-check">
          <input type="checkbox" name="isDefault" checked={form.isDefault} onChange={handle} />
          Set as default
        </label>
      </div>
      {error && <p className="ab-error">{error}</p>}
      <div className="ab-form-actions">
        <button type="submit" className="ab-btn ab-btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save Address'}
        </button>
        <button type="button" className="ab-btn ab-btn-outline" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function AddressBook() {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');

  const [showAdd, setShowAdd]           = useState(false);
  const [editingId, setEditingId]       = useState(null);
  const [formError, setFormError]       = useState('');
  const [formSaving, setFormSaving]     = useState(false);
  const [deletingId, setDeletingId]     = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchAddresses();
      setAddresses(res.data.data || []);
    } catch {
      setError('Failed to load addresses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleAdd = async (form) => {
    setFormSaving(true);
    setFormError('');
    try {
      const res = await apiAddAddress(form);
      const saved = res.data.data;
      setAddresses((prev) => [saved, ...prev.filter((a) => !form.isDefault || !a.is_default)].map(a => form.isDefault && a.id !== saved.id ? { ...a, is_default: false } : a));
      setShowAdd(false);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save address.');
    } finally {
      setFormSaving(false);
    }
  };

  const handleEdit = async (form) => {
    setFormSaving(true);
    setFormError('');
    try {
      const res = await apiUpdateAddress(editingId, form);
      const updated = res.data.data;
      setAddresses((prev) => prev.map((a) => a.id === editingId ? updated : (form.isDefault ? { ...a, is_default: false } : a)));
      setEditingId(null);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to update address.');
    } finally {
      setFormSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this address?')) return;
    setDeletingId(id);
    try {
      await apiDeleteAddress(id);
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    } catch {
      setError('Failed to delete address.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="address-book">
      <div className="ab-header">
        <h2 className="ab-title">Saved Addresses</h2>
        {!showAdd && !editingId && (
          <button className="ab-btn ab-btn-primary" onClick={() => setShowAdd(true)}>+ Add Address</button>
        )}
      </div>

      {error && <p className="ab-error-main">{error}</p>}

      {showAdd && (
        <div className="ab-form-wrapper">
          <h3 className="ab-form-heading">New Address</h3>
          <AddressForm
            onSave={handleAdd}
            onCancel={() => { setShowAdd(false); setFormError(''); }}
            saving={formSaving}
            error={formError}
          />
        </div>
      )}

      {loading ? (
        <div className="ab-skeleton-list">
          {[1, 2].map((i) => <div key={i} className="ab-card-skeleton" />)}
        </div>
      ) : (
        <div className="ab-list">
          {!addresses.length && !showAdd && (
            <div className="ab-empty">
              <p>No saved addresses yet.</p>
              <button className="ab-btn ab-btn-primary" onClick={() => setShowAdd(true)}>Add Your First Address</button>
            </div>
          )}

          {addresses.map((addr) => (
            <div key={addr.id}>
              {editingId === addr.id ? (
                <div className="ab-form-wrapper">
                  <h3 className="ab-form-heading">Edit Address</h3>
                  <AddressForm
                    initial={{
                      fullName: addr.full_name, mobile: addr.mobile,
                      addressLine1: addr.address_line1, addressLine2: addr.address_line2 || '',
                      city: addr.city, state: addr.state, pincode: addr.pincode,
                      addressType: addr.address_type, isDefault: addr.is_default,
                    }}
                    onSave={handleEdit}
                    onCancel={() => { setEditingId(null); setFormError(''); }}
                    saving={formSaving}
                    error={formError}
                  />
                </div>
              ) : (
                <div className={`ab-card ${addr.is_default ? 'default' : ''}`}>
                  {addr.is_default && <span className="ab-default-badge">DEFAULT</span>}
                  <div className="ab-card-type">{addr.address_type}</div>
                  <p className="ab-card-name">{addr.full_name}</p>
                  <p className="ab-card-text">{addr.address_line1}{addr.address_line2 ? `, ${addr.address_line2}` : ''}</p>
                  <p className="ab-card-text">{addr.city}, {addr.state} — {addr.pincode}</p>
                  <p className="ab-card-mobile">{addr.mobile}</p>
                  <div className="ab-card-actions">
                    <button className="ab-action-btn" onClick={() => { setEditingId(addr.id); setFormError(''); setShowAdd(false); }}>
                      Edit
                    </button>
                    <button
                      className="ab-action-btn ab-action-delete"
                      onClick={() => handleDelete(addr.id)}
                      disabled={deletingId === addr.id}
                    >
                      {deletingId === addr.id ? 'Removing…' : 'Remove'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AddressBook;
