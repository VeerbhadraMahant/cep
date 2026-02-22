import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function BuildingIcon() {
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
        </svg>
    );
}

export default function NGOsPage() {
    const [ngos, setNgos] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/ngo/list')
            .then(res => setNgos(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const filtered = ngos.filter(n =>
        !search ||
        n.name?.toLowerCase().includes(search.toLowerCase()) ||
        n.description?.toLowerCase().includes(search.toLowerCase()) ||
        n.location?.toLowerCase().includes(search.toLowerCase()) ||
        (n.focusAreas || []).some(f => f.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.4rem' }}>
                    Find NGOs
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>
                    Discover organizations making a real difference — and find the one that matches your passion.
                </p>
            </div>

            {/* Search */}
            <div className="filter-bar">
                <div className="filter-search" style={{ flex: 1 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        placeholder="Search by name, location, or focus area..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Results count */}
            {!loading && (
                <p className="results-count" style={{ marginBottom: '1.25rem' }}>
                    Showing <strong>{filtered.length}</strong> NGO{filtered.length !== 1 ? 's' : ''}
                </p>
            )}

            {/* Cards */}
            {loading ? (
                <div className="loader-page"><div className="spinner" /></div>
            ) : filtered.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">🏢</div>
                    <h3>No NGOs found</h3>
                    <p>Try a different search term, or check back soon as more organizations join.</p>
                </div>
            ) : (
                <div className="grid grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
                    {filtered.map(ngo => (
                        <div key={ngo._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {/* Name + icon */}
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div className="feature-icon-wrap" style={{ flexShrink: 0 }}>
                                    <BuildingIcon />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '0.2rem' }}>{ngo.name}</h3>
                                    {ngo.location && (
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                                            </svg>
                                            {ngo.location}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Description */}
                            {ngo.description && (
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {ngo.description}
                                </p>
                            )}

                            {/* Focus areas */}
                            {ngo.focusAreas?.length > 0 && (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                                    {ngo.focusAreas.map(area => (
                                        <span key={area} className="badge badge-skill">{area}</span>
                                    ))}
                                </div>
                            )}

                            {/* Contact/links */}
                            <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.82rem' }}>
                                {ngo.contactEmail && (
                                    <a href={`mailto:${ngo.contactEmail}`} style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                                        </svg>
                                        Contact
                                    </a>
                                )}
                                {ngo.website && (
                                    <a href={ngo.website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                        </svg>
                                        Website
                                    </a>
                                )}
                                <Link to={`/ngos/${ngo._id}`} style={{ color: 'var(--primary)', marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                    View Profile →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* CTA */}
            {!loading && (
                <div style={{
                    marginTop: '2.5rem', textAlign: 'center', padding: '2rem',
                    background: 'var(--primary-light)', borderRadius: 'var(--radius-lg)',
                    border: '1px solid rgba(26,158,120,0.2)'
                }}>
                    <p style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>Are you an NGO?</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                        Register your organization and start posting volunteering opportunities today.
                    </p>
                    <Link to="/register" className="btn btn-primary">Register Your NGO</Link>
                </div>
            )}
        </div>
    );
}
