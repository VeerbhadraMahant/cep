import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function VolunteerPublicProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [volunteer, setVolunteer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get(`/volunteer/${id}`)
            .then(r => setVolunteer(r.data))
            .catch(() => setError('Volunteer profile not found'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;
    if (error) return (
        <div className="page"><div className="card empty-state">
            <div className="empty-icon">👤</div><h3>{error}</h3>
            <button className="btn btn-outline" onClick={() => navigate(-1)}>Go Back</button>
        </div></div>
    );

    const v = volunteer;
    const socialLinks = [
        { key: 'linkedin', icon: '🔗', label: 'LinkedIn', url: v.socials?.linkedin },
        { key: 'github', icon: '🐱', label: 'GitHub', url: v.socials?.github },
        { key: 'twitter', icon: '🐦', label: 'Twitter', url: v.socials?.twitter },
        { key: 'website', icon: '🌐', label: 'Website', url: v.socials?.website },
    ].filter(s => s.url);

    return (
        <div className="page" style={{ maxWidth: 800 }}>
            <button className="btn btn-outline" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }} onClick={() => navigate(-1)}>
                ← Back to Volunteers
            </button>

            {/* Header */}
            <div className="card" style={{ marginBottom: '1.5rem', padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{
                        width: 88, height: 88, borderRadius: '50%', overflow: 'hidden', flexShrink: 0,
                        background: 'var(--surface-2)', border: '3px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        {v.photo
                            ? <img src={`http://localhost:5000${v.photo}`} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            : <span style={{ fontSize: '2.5rem' }}>👤</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.3rem' }}>{v.name}</h1>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {v.location && <span>📍 {v.location}</span>}
                            {v.availability && <span>🕐 {v.availability}</span>}
                            {v.phone && <span>📞 {v.phone}</span>}
                        </div>
                        {socialLinks.length > 0 && (
                            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
                                {socialLinks.map(s => (
                                    <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer"
                                        style={{ fontSize: '0.8rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        {s.icon} {s.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                    {v.resumeUrl && (
                        <a href={`http://localhost:5000${v.resumeUrl}`} target="_blank" rel="noopener noreferrer"
                            className="btn btn-outline" style={{ flexShrink: 0, fontSize: '0.85rem' }}>
                            📄 Download Resume
                        </a>
                    )}
                </div>
            </div>

            {/* Bio */}
            {v.bio && (
                <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>About</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{v.bio}</p>
                </div>
            )}

            {/* Skills & Interests */}
            {(v.skills?.length > 0 || v.interests?.length > 0) && (
                <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    {v.skills?.length > 0 && (
                        <div style={{ marginBottom: v.interests?.length > 0 ? '1rem' : 0 }}>
                            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem' }}>Skills</h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                {v.skills.map(s => <span key={s} className="badge badge-accepted" style={{ padding: '0.3rem 0.7rem' }}>{s}</span>)}
                            </div>
                        </div>
                    )}
                    {v.interests?.length > 0 && (
                        <div>
                            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem' }}>Interests</h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                {v.interests.map(i => <span key={i} className="badge badge-pending" style={{ padding: '0.3rem 0.7rem' }}>{i}</span>)}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Languages */}
            {v.languages?.length > 0 && (
                <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem' }}>Languages</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {v.languages.map(l => <span key={l} className="badge badge-skill" style={{ padding: '0.3rem 0.7rem' }}>{l}</span>)}
                    </div>
                </div>
            )}

            {/* Education */}
            {v.education?.filter(e => e.degree || e.institution).length > 0 && (
                <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Education</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {v.education.filter(e => e.degree || e.institution).map((e, i) => (
                            <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: '1.3rem', marginTop: '0.1rem' }}>🎓</span>
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{e.degree}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{e.institution}{e.year ? ` · ${e.year}` : ''}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Experience */}
            {v.experience?.filter(e => e.title || e.organization).length > 0 && (
                <div className="card" style={{ padding: '1.5rem' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Experience</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {v.experience.filter(e => e.title || e.organization).map((e, i) => (
                            <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: '1.3rem', marginTop: '0.1rem' }}>💼</span>
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{e.title}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{e.organization}{e.years ? ` · ${e.years}` : ''}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
