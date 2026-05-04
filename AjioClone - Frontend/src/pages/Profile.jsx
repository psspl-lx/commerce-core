import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { fetchProfile, apiUpdateProfile } from '../services/api';
import './Profile.css';

function Profile() {
  const { user: authUser } = useContext(AuthContext);

  const [profile, setProfile]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [editing, setEditing]   = useState(false);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  const [form, setForm] = useState({ name: '', gender: '', email: '' });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchProfile()
      .then((res) => {
        if (!cancelled) {
          const p = res.data.data;
          setProfile(p);
          setForm({ name: p.name || '', gender: p.gender || '', email: p.email || '' });
        }
      })
      .catch(() => { if (!cancelled) setError('Failed to load profile.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await apiUpdateProfile(form);
      setProfile(res.data.data);
      setEditing(false);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm({ name: profile?.name || '', gender: profile?.gender || '', email: profile?.email || '' });
    setEditing(false);
    setError('');
  };

  if (loading) return <div className="profile-loading">Loading profile…</div>;

  return (
    <section className="profile-section">
      <div className="profile-header">
        <h2 className="profile-title">My Profile</h2>
        {!editing && (
          <button className="profile-edit-btn" onClick={() => setEditing(true)}>Edit</button>
        )}
      </div>

      {success && <p className="profile-success">{success}</p>}
      {error   && <p className="profile-error">{error}</p>}

      {!editing ? (
        <div className="profile-view">
          <div className="profile-field">
            <span className="profile-label">Mobile Number</span>
            <span className="profile-value">{profile?.mobile_number || '—'}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Full Name</span>
            <span className="profile-value">{profile?.name || '—'}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Email Address</span>
            <span className="profile-value">{profile?.email || '—'}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Gender</span>
            <span className="profile-value">{profile?.gender ? profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1) : '—'}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Member Since</span>
            <span className="profile-value">
              {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '—'}
            </span>
          </div>
        </div>
      ) : (
        <form className="profile-form" onSubmit={handleSave}>
          <div className="pf-field">
            <label>Mobile Number</label>
            <input value={profile?.mobile_number || ''} disabled className="pf-disabled" />
          </div>
          <div className="pf-field">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" />
          </div>
          <div className="pf-field">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" />
          </div>
          <div className="pf-field">
            <label>Gender</label>
            <div className="pf-gender-opts">
              {['male', 'female', 'other'].map((g) => (
                <label key={g} className={`pf-gender-opt ${form.gender === g ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={handleChange}
                  />
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </label>
              ))}
            </div>
          </div>
          <div className="pf-actions">
            <button type="submit" className="pf-btn pf-btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
            <button type="button" className="pf-btn pf-btn-outline" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default Profile;
