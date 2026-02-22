import { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function MyApplications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        api.get('/applications/my').then(r => setApplications(r.data)).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const filtered = filter === 'all' ? applications : applications.filter(a => a.status === filter);

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>My Applications</h1>
                <p>Track the status of all your volunteer applications</p>
            </div>

            {/* Filter tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                {['all', 'pending', 'accepted', 'rejected'].map(s => (
                    <button key={s} onClick={() => setFilter(s)}
                        className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}
                        style={{ textTransform: 'capitalize' }}>
                        {s === 'all' ? `All (${applications.length})` : `${s} (${applications.filter(a => a.status === s).length})`}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">📋</div>
                    <h3>No {filter === 'all' ? '' : filter} applications</h3>
                    <p>{filter === 'all' ? "You haven't applied to any opportunities yet." : `No ${filter} applications found.`}</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filtered.map(app => {
                        const opp = app.opportunityId;
                        return (
                            <div key={app._id} className="card" style={{ padding: '1.25rem 1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
                                            {opp?.title || 'Opportunity no longer available'}
                                        </h3>
                                        <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)', display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                                            {app.ngoName && <span>🏢 {app.ngoName}</span>}
                                            {opp?.location && <span>📍 {opp.location}</span>}
                                            {opp?.duration && <span>⏱ {opp.duration}</span>}
                                            <span>📅 Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        {opp?.skills?.length > 0 && (
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                                                {opp.skills.map(s => <span key={s} className="badge badge-skill">{s}</span>)}
                                            </div>
                                        )}
                                        {app.coverNote && (
                                            <p style={{ marginTop: '0.6rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic', borderLeft: '2px solid var(--border)', paddingLeft: '0.75rem' }}>
                                                "{app.coverNote}"
                                            </p>
                                        )}
                                    </div>
                                    <div style={{ flexShrink: 0, textAlign: 'right' }}>
                                        <span className={`badge badge-${app.status}`} style={{ fontSize: '0.85rem', padding: '0.35rem 0.9rem' }}>
                                            {app.status === 'pending' ? '⏳ Pending' : app.status === 'accepted' ? '✓ Accepted' : '✗ Rejected'}
                                        </span>
                                        {app.status === 'accepted' && (
                                            <p style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.4rem' }}>🎉 Congratulations!</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
