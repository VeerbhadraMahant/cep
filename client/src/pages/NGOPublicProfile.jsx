import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function NGOPublicProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ngo, setNgo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get(`/ngo/${id}`)
            .then(r => setNgo(r.data))
            .catch(() => setError('NGO not found'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;
    if (error) return (
        <div className="page"><div className="card empty-state">
            <div className="empty-icon">🏢</div><h3>{error}</h3>
            <button className="btn btn-outline" onClick={() => navigate('/ngos')}>Back to NGOs</button>
        </div></div>
    );

    return (
        <div className="page" style={{ maxWidth: 800 }}>
            <button className="btn btn-outline" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }} onClick={() => navigate(-1)}>
                ← Back
            </button>

            {/* Header Card */}
            <div className="card" style={{ marginBottom: '1.5rem', padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{
                        width: 80, height: 80, borderRadius: 'var(--radius)', background: 'var(--primary-light)',
                        border: '2px solid rgba(26,158,120,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                        {ngo.logoUrl
                            ? <img src={ngo.logoUrl} alt={ngo.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius)' }} />
                            : <span style={{ fontSize: '2.2rem' }}>🏢</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.3rem' }}>{ngo.name}</h1>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {ngo.location && <span>📍 {ngo.location}</span>}
                            {ngo.phone && <span>📞 {ngo.phone}</span>}
                        </div>
                    </div>
                </div>
            </div>

            {/* About */}
            {ngo.description && (
                <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>About Us</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{ngo.description}</p>
                </div>
            )}

            {/* Focus Areas */}
            {ngo.focusAreas?.length > 0 && (
                <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Focus Areas</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {ngo.focusAreas.map(area => <span key={area} className="badge badge-accepted" style={{ padding: '0.35rem 0.75rem' }}>{area}</span>)}
                    </div>
                </div>
            )}

            {/* Contact */}
            <div className="card" style={{ padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Get In Touch</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {ngo.contactEmail && (
                        <a href={`mailto:${ngo.contactEmail}`} style={{ color: 'var(--primary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            ✉️ {ngo.contactEmail}
                        </a>
                    )}
                    {ngo.website && (
                        <a href={ngo.website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            🌐 {ngo.website}
                        </a>
                    )}
                    {ngo.phone && (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            📞 {ngo.phone}
                        </span>
                    )}
                    {!ngo.contactEmail && !ngo.website && !ngo.phone && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>No contact information added yet.</p>
                    )}
                </div>
                <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                    <Link to="/volunteer/opportunities" className="btn btn-primary">Browse Their Opportunities</Link>
                </div>
            </div>
        </div>
    );
}
