import { useState, useEffect } from 'react';
import api from '../../api/axios';
import OpportunityCard from '../../components/OpportunityCard';

export default function BrowseOpportunities() {
    const [opportunities, setOpportunities] = useState([]);
    const [myApplications, setMyApplications] = useState([]);
    const [mySkills, setMySkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(null);
    const [applyModal, setApplyModal] = useState(null); // the opportunity to apply to
    const [coverNote, setCoverNote] = useState('');
    const [applyError, setApplyError] = useState('');
    const [filter, setFilter] = useState({ search: '', location: '', skill: '', duration: '' });

    const loadData = async () => {
        try {
            const [oppRes, appRes, profileRes] = await Promise.all([
                api.get('/opportunities', { params: filter }),
                api.get('/applications/my'),
                api.get('/volunteer/profile'),
            ]);
            setOpportunities(oppRes.data);
            setMyApplications(appRes.data.map(a => a.opportunityId?._id).filter(Boolean));
            setMySkills((profileRes.data.skills || []).map(s => s.toLowerCase()));
        } catch (e) { }
        setLoading(false);
    };

    useEffect(() => { loadData(); }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        setLoading(true);
        loadData();
    };

    const handleApply = async () => {
        if (!applyModal) return;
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

    const getMatchedSkills = (opp) => {
        return (opp.skills || []).filter(s => mySkills.includes(s.toLowerCase()));
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Browse Opportunities</h1>
                <p>Find volunteer opportunities that match your skills and interests</p>
            </div>

            <form onSubmit={handleSearch}>
                <div className="filter-bar">
                    <input className="form-input" placeholder="🔍 Search title or description..." value={filter.search} onChange={e => setFilter({ ...filter, search: e.target.value })} />
                    <input className="form-input" placeholder="📍 Location" value={filter.location} onChange={e => setFilter({ ...filter, location: e.target.value })} style={{ maxWidth: 200 }} />
                    <input className="form-input" placeholder="🛠 Skill" value={filter.skill} onChange={e => setFilter({ ...filter, skill: e.target.value })} style={{ maxWidth: 160 }} />
                    <input className="form-input" placeholder="⏱ Duration" value={filter.duration} onChange={e => setFilter({ ...filter, duration: e.target.value })} style={{ maxWidth: 160 }} />
                    <button type="submit" className="btn btn-primary">Search</button>
                    <button type="button" className="btn btn-outline" onClick={() => { setFilter({ search: '', location: '', skill: '', duration: '' }); setLoading(true); setTimeout(loadData, 100); }}>Clear</button>
                </div>
            </form>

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
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        {opportunities.length} opportunit{opportunities.length !== 1 ? 'ies' : 'y'} found
                        {mySkills.length > 0 && ' • ✦ highlighted cards match your skills'}
                    </p>
                    <div className="grid grid-2">
                        {opportunities.map(opp => (
                            <OpportunityCard
                                key={opp._id}
                                opp={opp}
                                matchedSkills={getMatchedSkills(opp)}
                                onApply={() => { setApplyModal(opp); setCoverNote(''); setApplyError(''); }}
                                applying={applying === opp._id}
                                hasApplied={myApplications.includes(opp._id)}
                            />
                        ))}
                    </div>
                </>
            )}

            {/* Apply Modal */}
            {applyModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
                    <div className="card" style={{ maxWidth: 500, width: '100%' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Apply to: {applyModal.title}</h3>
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
