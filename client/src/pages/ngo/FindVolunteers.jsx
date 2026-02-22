import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const SKILL_OPTIONS = ['Teaching', 'Coding', 'Design', 'Marketing', 'Medical', 'Legal', 'Fundraising', 'Photography', 'Writing', 'Cooking', 'Driving', 'Counselling', 'Construction', 'Accounting', 'Research'];
const AVAILABILITY_OPTIONS = ['', 'weekdays', 'weekends', 'evenings', 'flexible', 'full-time'];

export default function FindVolunteers() {
    const [volunteers, setVolunteers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ search: '', location: '', skill: '', availability: '' });

    const loadVolunteers = async (params = filter) => {
        setLoading(true);
        try {
            const { data } = await api.get('/volunteer/browse', { params });
            setVolunteers(data);
        } catch { }
        setLoading(false);
    };

    useEffect(() => { loadVolunteers(); }, []);

    const handleSearch = (e) => { e.preventDefault(); loadVolunteers(); };
    const handleClear = () => {
        const cleared = { search: '', location: '', skill: '', availability: '' };
        setFilter(cleared);
        loadVolunteers(cleared);
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Find Volunteers</h1>
                <p>Search and connect with passionate volunteers ready to support your cause</p>
            </div>

            <form onSubmit={handleSearch}>
                <div className="filter-bar">
                    <input className="form-input" placeholder="🔍 Search name or bio..." value={filter.search}
                        onChange={e => setFilter({ ...filter, search: e.target.value })} style={{ flex: 1 }} />
                    <input className="form-input" placeholder="📍 Location" value={filter.location}
                        onChange={e => setFilter({ ...filter, location: e.target.value })} style={{ maxWidth: 180 }} />
                    <input className="form-input" placeholder="🛠 Skill" value={filter.skill}
                        onChange={e => setFilter({ ...filter, skill: e.target.value })} style={{ maxWidth: 150 }} />
                    <select className="form-select" value={filter.availability}
                        onChange={e => setFilter({ ...filter, availability: e.target.value })} style={{ maxWidth: 160 }}>
                        {AVAILABILITY_OPTIONS.map(a => <option key={a} value={a}>{a || 'Any availability'}</option>)}
                    </select>
                    <button type="submit" className="btn btn-primary">Search</button>
                    <button type="button" className="btn btn-outline" onClick={handleClear}>Clear</button>
                </div>
            </form>

            {loading ? (
                <div className="loader-page"><div className="spinner" /></div>
            ) : volunteers.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">🔍</div>
                    <h3>No volunteers found</h3>
                    <p>Try adjusting your filters — volunteers are joining every day!</p>
                </div>
            ) : (
                <>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        {volunteers.length} volunteer{volunteers.length !== 1 ? 's' : ''} found
                    </p>
                    <div className="grid grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                        {volunteers.map(v => (
                            <div key={v._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        width: 52, height: 52, borderRadius: '50%', overflow: 'hidden', flexShrink: 0,
                                        background: 'var(--surface-2)', border: '2px solid var(--border)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        {v.photo
                                            ? <img src={`http://localhost:5000${v.photo}`} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            : <span style={{ fontSize: '1.4rem' }}>👤</span>}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: '0.15rem' }}>{v.name}</h3>
                                        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                                            {v.location && <span>📍 {v.location}</span>}
                                            {v.availability && <span>🕐 {v.availability}</span>}
                                        </div>
                                    </div>
                                </div>

                                {v.bio && (
                                    <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {v.bio}
                                    </p>
                                )}

                                {v.skills?.length > 0 && (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                                        {v.skills.slice(0, 4).map(s => <span key={s} className="badge badge-skill" style={{ fontSize: '0.72rem' }}>{s}</span>)}
                                        {v.skills.length > 4 && <span className="badge badge-skill" style={{ fontSize: '0.72rem' }}>+{v.skills.length - 4}</span>}
                                    </div>
                                )}

                                <div style={{ marginTop: 'auto', paddingTop: '0.6rem', borderTop: '1px solid var(--border)' }}>
                                    <Link to={`/volunteer/${v._id}`} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>
                                        View Full Profile →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
