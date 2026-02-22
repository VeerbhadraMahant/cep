import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';

export default function Applicants() {
    const { id } = useParams();
    const [applications, setApplications] = useState([]);
    const [oppTitle, setOppTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                const [appRes, oppRes] = await Promise.all([
                    api.get(`/opportunities/${id}/applications`),
                    api.get(`/opportunities/${id}`),
                ]);
                setApplications(appRes.data);
                setOppTitle(oppRes.data.title);
            } catch (e) { }
            setLoading(false);
        };
        load();
    }, [id]);

    const updateStatus = async (appId, status) => {
        setUpdating(appId);
        try {
            const { data } = await api.put(`/applications/${appId}/status`, { status });
            setApplications(apps => apps.map(a => a._id === appId ? { ...a, status: data.status } : a));
        } catch (e) { }
        setUpdating(null);
    };

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;

    return (
        <div className="page">
            <div style={{ marginBottom: '0.5rem' }}>
                <Link to="/ngo/opportunities" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>← Back to Opportunities</Link>
            </div>
            <div className="page-header">
                <h1>Applicants</h1>
                <p>{oppTitle} — {applications.length} application{applications.length !== 1 ? 's' : ''}</p>
            </div>

            {applications.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">👥</div>
                    <h3>No applications yet</h3>
                    <p>Applications will appear here once volunteers apply.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {applications.map(app => {
                        const vp = app.volunteerProfile;
                        const name = vp?.name || app.volunteerId?.email || 'Unknown';
                        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
                        return (
                            <div key={app._id} className="applicant-item">
                                <div className="applicant-avatar">{initials}</div>
                                <div className="applicant-info">
                                    <div className="applicant-name">{name}</div>
                                    <div className="applicant-meta">
                                        {vp?.location && <span>📍 {vp.location} &nbsp;</span>}
                                        {vp?.availability && <span>🕐 {vp.availability} &nbsp;</span>}
                                        <span>Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    {vp?.skills?.length > 0 && (
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                                            {vp.skills.map(s => <span key={s} className="badge badge-skill">{s}</span>)}
                                        </div>
                                    )}
                                    {app.coverNote && (
                                        <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.88rem', fontStyle: 'italic' }}>
                                            "{app.coverNote}"
                                        </p>
                                    )}
                                </div>
                                <div className="applicant-actions">
                                    <span className={`badge badge-${app.status}`}>{app.status}</span>
                                    {app.status === 'pending' && (
                                        <>
                                            <button className="btn btn-success btn-sm" disabled={updating === app._id} onClick={() => updateStatus(app._id, 'accepted')}>Accept</button>
                                            <button className="btn btn-danger btn-sm" disabled={updating === app._id} onClick={() => updateStatus(app._id, 'rejected')}>Reject</button>
                                        </>
                                    )}
                                    {app.status !== 'pending' && (
                                        <button className="btn btn-outline btn-sm" disabled={updating === app._id} onClick={() => updateStatus(app._id, 'pending')}>Reset</button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
