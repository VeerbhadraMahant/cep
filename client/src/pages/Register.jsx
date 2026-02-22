import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function ShieldIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L3 7V12C3 16.55 6.84 20.74 12 22C17.16 20.74 21 16.55 21 12V7L12 2Z" fill="white" />
            <path d="M10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" fill="#1a9e78" />
        </svg>
    );
}

export default function Register() {
    const [role, setRole] = useState('volunteer');
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirmPassword) return setError('Passwords do not match');
        if (form.password.length < 6) return setError('Password must be at least 6 characters');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/register', { ...form, role });
            login({ _id: data._id, email: data.email, role: data.role }, data.token);
            navigate(data.role === 'ngo' ? '/ngo/dashboard' : '/volunteer/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="card auth-card">
                <div className="auth-logo">
                    <div className="navbar-brand-icon">
                        <ShieldIcon />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text)' }}>ConnectForGood</span>
                </div>
                <h1 className="auth-title">Create account</h1>
                <p className="auth-subtitle">Join ConnectForGood today</p>

                <div className="role-tabs">
                    <button type="button" className={`role-tab ${role === 'volunteer' ? 'active' : ''}`} onClick={() => setRole('volunteer')}>
                        🤝 Volunteer
                    </button>
                    <button type="button" className={`role-tab ${role === 'ngo' ? 'active' : ''}`} onClick={() => setRole('ngo')}>
                        🏢 NGO
                    </button>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form className="form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">{role === 'ngo' ? 'Organization Name' : 'Full Name'}</label>
                        <input type="text" className="form-input" placeholder={role === 'ngo' ? 'Green Earth Foundation' : 'Jane Doe'}
                            value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-input" placeholder="you@example.com"
                            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input type="password" className="form-input" placeholder="••••••••"
                                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Confirm Password</label>
                            <input type="password" className="form-input" placeholder="••••••••"
                                value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                        {loading ? 'Creating account...' : `Create ${role === 'ngo' ? 'NGO' : 'Volunteer'} Account`}
                    </button>
                </form>

                <p style={{ marginTop: '1.25rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link>
                </p>
            </div>
        </div>
    );
}
