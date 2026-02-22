import { useState, useEffect } from 'react';
import api from '../../api/axios';

const FOCUS_OPTIONS = ['Education', 'Environment', 'Health', 'Children', 'Elderly', 'Women Empowerment', 'Animal Welfare', 'Disaster Relief', 'Community Development', 'Arts & Culture'];

export default function NGOProfile() {
    const [form, setForm] = useState({ name: '', description: '', location: '', focusAreas: [], contactEmail: '', website: '', phone: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        api.get('/ngo/profile').then(r => setForm(r.data)).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const toggleFocus = (area) => {
        setForm(f => ({ ...f, focusAreas: f.focusAreas.includes(area) ? f.focusAreas.filter(a => a !== area) : [...f.focusAreas, area] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);
        try {
            await api.put('/ngo/profile', form);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>NGO Profile</h1>
                <p>Update your organization's information</p>
            </div>
            <div style={{ maxWidth: 700 }}>
                {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}
                <form className="form card" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Organization Name *</label>
                            <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input className="form-input" placeholder="Mumbai, India" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea className="form-textarea" placeholder="Tell volunteers about your mission..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Contact Email</label>
                            <input type="email" className="form-input" value={form.contactEmail} onChange={e => setForm({ ...form, contactEmail: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Phone</label>
                            <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Website</label>
                        <input className="form-input" placeholder="https://yourorg.org" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Focus Areas</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                            {FOCUS_OPTIONS.map(area => (
                                <button key={area} type="button"
                                    className={`badge ${form.focusAreas?.includes(area) ? 'badge-accepted' : 'badge-skill'}`}
                                    style={{ cursor: 'pointer', padding: '0.35rem 0.75rem' }}
                                    onClick={() => toggleFocus(area)}>{area}</button>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                        {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                </form>
            </div>
        </div>
    );
}
