import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function ManageOpportunities() {
    const [opps, setOpps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const load = async () => {
        try {
            const { data } = await api.get('/opportunities/my');
            setOpps(data);
        } catch (e) { }
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this opportunity and all its applications?')) return;
        setDeletingId(id);
        try {
            await api.delete(`/opportunities/${id}`);
            setOpps(opps.filter(o => o._id !== id));
        } catch (e) { }
        setDeletingId(null);
    };

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;

    return (
        <div className="page">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1>Manage Opportunities</h1>
                    <p>View and manage all your posted opportunities</p>
                </div>
                <Link to="/ngo/opportunities/new" className="btn btn-primary">+ Post New</Link>
            </div>

            {opps.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">📋</div>
                    <h3>No opportunities yet</h3>
                    <p>Start by posting your first volunteering opportunity.</p>
                    <Link to="/ngo/opportunities/new" className="btn btn-primary">Post Opportunity</Link>
                </div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Location</th>
                                <th>Duration</th>
                                <th>Deadline</th>
                                <th>Status</th>
                                <th>Applicants</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {opps.map(opp => (
                                <tr key={opp._id}>
                                    <td style={{ fontWeight: 600 }}>{opp.title}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{opp.location}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{opp.duration}</td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(opp.deadline).toLocaleDateString()}</td>
                                    <td><span className={`badge badge-${opp.status}`}>{opp.status}</span></td>
                                    <td style={{ textAlign: 'center' }}>{opp.applicationCount || 0}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <Link to={`/ngo/opportunities/${opp._id}/applicants`} className="btn btn-outline btn-sm">Applicants</Link>
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(opp._id)} disabled={deletingId === opp._id}>
                                                {deletingId === opp._id ? '...' : 'Delete'}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
