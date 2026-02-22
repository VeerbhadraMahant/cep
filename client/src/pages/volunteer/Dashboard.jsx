import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function VolunteerDashboard() {
    const [myApps, setMyApps] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/applications/my').then(r => setMyApps(r.data)).catch(() => { }).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="loader-page"><div className="spinner" /><p>Loading dashboard...</p></div>;

    const pending = myApps.filter(a => a.status === 'pending').length;
    const accepted = myApps.filter(a => a.status === 'accepted').length;
    const rejected = myApps.filter(a => a.status === 'rejected').length;

    return (
        <div className="page">
            <div className="page-header">
                <h1>Volunteer Dashboard</h1>
                <p>Track your applications and find new opportunities</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-value">{myApps.length}</div>
                    <div className="stat-label">Total Applications</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--warning)' }}>{pending}</div>
                    <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--success)' }}>{accepted}</div>
                    <div className="stat-label">Accepted</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--error)' }}>{rejected}</div>
                    <div className="stat-label">Rejected</div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <Link to="/volunteer/opportunities" className="btn btn-primary">🔍 Browse Opportunities</Link>
                <Link to="/volunteer/applications" className="btn btn-outline">📋 My Applications</Link>
                <Link to="/volunteer/profile" className="btn btn-outline">👤 Edit Profile</Link>
            </div>

            {myApps.length > 0 && (
                <>
                    <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>Recent Applications</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {myApps.slice(0, 5).map(app => (
                            <div key={app._id} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <div style={{ fontWeight: 600 }}>{app.opportunityId?.title || 'Opportunity Deleted'}</div>
                                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{app.ngoName} • Applied {new Date(app.createdAt).toLocaleDateString()}</div>
                                </div>
                                <span className={`badge badge-${app.status}`}>{app.status}</span>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {myApps.length === 0 && (
                <div className="card empty-state">
                    <div className="empty-icon">🔍</div>
                    <h3>Start your journey</h3>
                    <p>Browse opportunities and apply to causes that match your skills.</p>
                    <Link to="/volunteer/opportunities" className="btn btn-primary">Browse Opportunities</Link>
                </div>
            )}
        </div>
    );
}
