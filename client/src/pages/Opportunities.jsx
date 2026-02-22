import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import OpportunityCard from '../components/OpportunityCard';

export default function PublicOpportunities() {
    const { user } = useAuth();
    const [opportunities, setOpportunities] = useState([]);
    const [myApplications, setMyApplications] = useState([]);
    const [mySkills, setMySkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(null);
    const [applyModal, setApplyModal] = useState(null);
    const [coverNote, setCoverNote] = useState('');
    const [applyError, setApplyError] = useState('');
    const [filter, setFilter] = useState({ search: '', location: '', skill: '' });

    const loadData = async () => {
        setLoading(true);
        try {
            const [oppRes] = await Promise.all([
                api.get('/opportunities', { params: filter }),
            ]);
            setOpportunities(oppRes.data);

            // Only fetch personal data if logged in as volunteer
            if (user?.role === 'volunteer') {
                const [appRes, profileRes] = await Promise.all([
                    api.get('/applications/my'),
                    api.get('/volunteer/profile'),
                ]);
                setMyApplications(appRes.data.map(a => a.opportunityId?._id).filter(Boolean));
                setMySkills((profileRes.data.skills || []).map(s => s.toLowerCase()));
            }
        } catch (e) { }
        setLoading(false);
    };

    useEffect(() => { loadData(); }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        loadData();
    };

    const handleApply = async () => {
        if (!applyModal) return;
        if (!user) return;
        setApplying(applyModal._id);
        setApplyError('');
        try {
            await api.post(`/applications/${applyModal._id}`, { coverNote });
            setMyApplications([...myApplications, applyModal._id]);
            setApplyModal(null);
            setCoverNote('');
        } catch (err) {
            setApplyError(err.response?.data?.message || 'Failed to apply');
        } finally {
            setApplying(null);
        }
    };

    const getMatchedSkills = (opp) =>
        (opp.skills || []).filter(s => mySkills.includes(s.toLowerCase()));

    return (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
            {/* Page header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.4rem' }}>
                    Find Your Perfect Opportunity
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>
                    Discover meaningful volunteer opportunities that match your skills, interests, and availability.
                </p>
            </div>

            {/* Filter bar */}
            <form onSubmit={handleSearch}>
                <div className="filter-bar">
                    <div className="filter-search">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            placeholder="Search opportunities, organizations..."
                            value={filter.search}
                            onChange={e => setFilter({ ...filter, search: e.target.value })}
                        />
                    </div>
                    <div className="filter-divider" />
                    <select className="form-select" style={{ flex: 1, minWidth: 120 }} value={filter.location} onChange={e => setFilter({ ...filter, location: e.target.value })}>
                        <option value="">All Locations</option>
                        <option value="Remote">Remote</option>
                        <option value="Onsite">Onsite</option>
                        <option value="Hybrid">Hybrid</option>
                    </select>
                    <select className="form-select" style={{ flex: 1, minWidth: 120 }} value={filter.skill} onChange={e => setFilter({ ...filter, skill: e.target.value })}>
                        <option value="">All Types</option>
                        <option value="Education">Education</option>
                        <option value="Environment">Environment</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Technology">Technology</option>
                        <option value="Food Security">Food Security</option>
                        <option value="Animal Welfare">Animal Welfare</option>
                    </select>
                    <button type="submit" className="btn btn-primary">Search</button>
                    <button type="button" className="btn btn-outline" onClick={() => { setFilter({ search: '', location: '', skill: '' }); setTimeout(loadData, 50); }}>Clear</button>
                </div>
            </form>

            {/* Results */}
            {loading ? (
                <div className="loader-page"><div className="spinner" /></div>
            ) : opportunities.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-icon">🔍</div>
                    <h3>No opportunities found</h3>
                    <p>Try adjusting your filters or check back later for new postings.</p>
                </div>
            ) : (
                <>
                    <p className="results-count" style={{ marginBottom: '1.25rem' }}>
                        Showing <strong>{opportunities.length}</strong> opportunit{opportunities.length !== 1 ? 'ies' : 'y'}
                        {mySkills.length > 0 && ' · ✦ highlighted cards match your skills'}
                    </p>
                    <div className="grid grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                        {opportunities.map(opp => (
                            <OpportunityCard
                                key={opp._id}
                                opp={opp}
                                matchedSkills={getMatchedSkills(opp)}
                                onApply={user?.role === 'volunteer' ? () => { setApplyModal(opp); setCoverNote(''); setApplyError(''); } : null}
                                applying={applying === opp._id}
                                hasApplied={myApplications.includes(opp._id)}
                            />
                        ))}
                    </div>

                    {/* CTA for logged-out users */}
                    {!user && (
                        <div style={{
                            marginTop: '2.5rem', textAlign: 'center', padding: '2rem',
                            background: 'var(--primary-light)', borderRadius: 'var(--radius-lg)',
                            border: '1px solid rgba(26,158,120,0.2)'
                        }}>
                            <p style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                                Ready to make an impact?
                            </p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                                Sign up to apply for opportunities and track your volunteer journey.
                            </p>
                            <Link to="/register" className="btn btn-primary">Get Started — It's Free</Link>
                        </div>
                    )}
                </>
            )}

            {/* Apply Modal */}
            {applyModal && user && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
                    <div className="card" style={{ maxWidth: 500, width: '100%' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text)' }}>Apply to: {applyModal.title}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.25rem' }}>{applyModal.ngoName}</p>
                        {applyError && <div className="alert alert-error">{applyError}</div>}
                        <div className="form-group">
                            <label className="form-label">Cover Note (optional)</label>
                            <textarea className="form-textarea" placeholder="Tell the NGO why you're a great fit..." value={coverNote} onChange={e => setCoverNote(e.target.value)} style={{ minHeight: 100 }} />
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
                            <button className="btn btn-primary" onClick={handleApply} disabled={applying}>{applying ? 'Applying...' : 'Submit Application'}</button>
                            <button className="btn btn-outline" onClick={() => setApplyModal(null)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
