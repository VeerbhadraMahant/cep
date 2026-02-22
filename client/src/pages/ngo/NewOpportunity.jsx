import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const SKILL_SUGGESTIONS = ['Teaching', 'Coding', 'Design', 'Marketing', 'Medical', 'Legal', 'Fundraising', 'Photography', 'Writing', 'Cooking', 'Driving', 'Counselling', 'Construction', 'Accounting', 'Research'];

export default function NewOpportunity() {
    const [form, setForm] = useState({ title: '', description: '', location: '', duration: '', deadline: '', status: 'open' });
    const [skills, setSkills] = useState([]);
    const [skillInput, setSkillInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const addSkill = (s) => {
        const trimmed = s.trim();
        if (trimmed && !skills.includes(trimmed)) setSkills([...skills, trimmed]);
        setSkillInput('');
    };

    const removeSkill = (s) => setSkills(skills.filter(sk => sk !== s));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/opportunities', { ...form, skills });
            navigate('/ngo/opportunities');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create opportunity');
        } finally {
            setLoading(false);
        }
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="page">
            <div className="page-header">
                <h1>Post New Opportunity</h1>
                <p>Fill in the details to attract the right volunteers</p>
            </div>
            <div style={{ maxWidth: 750 }}>
                {error && <div className="alert alert-error">{error}</div>}
                <form className="form card" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Title *</label>
                        <input className="form-input" placeholder="e.g. Teaching Assistant for Rural Schools" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Description *</label>
                        <textarea className="form-textarea" placeholder="Describe the role, responsibilities, and impact..." style={{ minHeight: 150 }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Location *</label>
                            <input className="form-input" placeholder="e.g. Pune, Maharashtra" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Duration *</label>
                            <input className="form-input" placeholder="e.g. 3 months, 2 weekends" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} required />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Application Deadline *</label>
                            <input type="date" className="form-input" min={today} value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select className="form-select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                                <option value="open">Open</option>
                                <option value="closed">Closed</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Required Skills</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input className="form-input" placeholder="Add a skill and press Enter" value={skillInput}
                                onChange={e => setSkillInput(e.target.value)}
                                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); } }} />
                            <button type="button" className="btn btn-outline" onClick={() => addSkill(skillInput)}>Add</button>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                            {SKILL_SUGGESTIONS.filter(s => !skills.includes(s)).slice(0, 8).map(s => (
                                <button key={s} type="button" className="badge badge-skill" style={{ cursor: 'pointer' }} onClick={() => addSkill(s)}>{s} +</button>
                            ))}
                        </div>
                        {skills.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
                                {skills.map(s => (
                                    <span key={s} className="badge badge-accepted" style={{ cursor: 'pointer' }} onClick={() => removeSkill(s)}>{s} ✕</span>
                                ))}
                            </div>
                        )}
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Posting...' : 'Post Opportunity'}</button>
                        <button type="button" className="btn btn-outline" onClick={() => navigate('/ngo/opportunities')}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
