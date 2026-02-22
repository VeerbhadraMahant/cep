import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function NGODashboard() {
    const [stats, setStats] = useState({ opportunities: 0, open: 0, totalApplications: 0, pending: 0 });
    const [recentOpps, setRecentOpps] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get('/opportunities/my');
                const total = data.length;
                const open = data.filter(o => o.status === 'open').length;
                const totalApps = data.reduce((s, o) => s + (o.applicationCount || 0), 0);
                setStats({ opportunities: total, open, totalApplications: totalApps, pending: 0 });
                setRecentOpps(data.slice(0, 3));
            } catch (e) { }
            setLoading(false);
        };
        load();
    }, []);

    if (loading) return <div className="loader-page"><div className="spinner" /><p>Loading dashboard...</p></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>NGO Dashboard</h1>
                <p>Manage your opportunities and volunteer applications</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-value">{stats.opportunities}</div>
                    <div className="stat-label">Total Opportunities</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.open}</div>
                    <div className="stat-label">Open Opportunities</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.totalApplications}</div>
                    <div className="stat-label">Total Applications</div>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Recent Opportunities</h2>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Link to="/ngo/opportunities/new" className="btn btn-primary btn-sm">+ Post New</Link>
                    <Link to="/ngo/opportunities" className="btn btn-outline btn-sm">View All</Link>
                </div>
            </div>

            {recentOpps.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">📋</div>
                    <h3>No opportunities yet</h3>
                    <p>Post your first volunteering opportunity to start receiving applications.</p>
                    <Link to="/ngo/opportunities/new" className="btn btn-primary">Post Opportunity</Link>
                </div>
            ) : (
                <div className="grid grid-3">
                    {recentOpps.map(opp => (
                        <div key={opp._id} className="card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{opp.title}</h3>
                                <span className={`badge badge-${opp.status}`}>{opp.status}</span>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>📍 {opp.location} • ⏱ {opp.duration}</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                👥 {opp.applicationCount || 0} applicants
                            </p>
                            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                                <Link to={`/ngo/opportunities/${opp._id}/applicants`} className="btn btn-outline btn-sm">View Applicants</Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
