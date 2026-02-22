import { useState, useEffect, useRef } from 'react';
import api from '../../api/axios';

const SKILL_OPTIONS = ['Teaching', 'Coding', 'Design', 'Marketing', 'Medical', 'Legal', 'Fundraising', 'Photography', 'Writing', 'Cooking', 'Driving', 'Counselling', 'Construction', 'Accounting', 'Research'];
const INTEREST_OPTIONS = ['Education', 'Environment', 'Health', 'Children', 'Elderly', 'Women Empowerment', 'Animal Welfare', 'Disaster Relief', 'Community Development', 'Arts & Culture'];
const LANGUAGE_OPTIONS = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali', 'Gujarati', 'Punjabi', 'Urdu', 'French', 'Spanish', 'Arabic', 'Mandarin'];
const EMPTY_EDU = { degree: '', institution: '', year: '' };
const EMPTY_EXP = { title: '', organization: '', years: '' };
const AVAILABILITY_OPTIONS = ['weekdays', 'weekends', 'evenings', 'flexible', 'full-time'];

export default function VolunteerProfile() {
    const [form, setForm] = useState({
        name: '', bio: '', skills: [], interests: [], availability: 'flexible',
        location: '', phone: '', photo: '',
        languages: [],
        education: [{ ...EMPTY_EDU }],
        experience: [{ ...EMPTY_EXP }],
        socials: { linkedin: '', github: '', twitter: '', website: '' },
        resumeUrl: '', resumeName: '',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);
    const [photoUploading, setPhotoUploading] = useState(false);
    const [resumeUploading, setResumeUploading] = useState(false);
    const photoRef = useRef();
    const resumeRef = useRef();

    useEffect(() => {
        api.get('/volunteer/profile')
            .then(r => setForm(f => ({
                ...f, ...r.data,
                socials: r.data.socials || { linkedin: '', github: '', twitter: '', website: '' },
                languages: r.data.languages || [],
                education: r.data.education?.length ? r.data.education : [{ ...EMPTY_EDU }],
                experience: r.data.experience?.length ? r.data.experience : [{ ...EMPTY_EXP }],
            })))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const toggle = (field, val) => {
        setForm(f => ({ ...f, [field]: f[field].includes(val) ? f[field].filter(v => v !== val) : [...f[field], val] }));
    };

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setPhotoUploading(true);
        const fd = new FormData();
        fd.append('file', file);
        try {
            const { data } = await api.post('/volunteer/upload?type=photo', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
            setForm(f => ({ ...f, photo: data.url }));
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Photo upload failed' });
        } finally { setPhotoUploading(false); }
    };

    const handleResumeUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setResumeUploading(true);
        const fd = new FormData();
        fd.append('file', file);
        try {
            const { data } = await api.post('/volunteer/upload?type=resume', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
            setForm(f => ({ ...f, resumeUrl: data.url, resumeName: data.name }));
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Resume upload failed' });
        } finally { setResumeUploading(false); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true); setMessage(null);
        try {
            await api.put('/volunteer/profile', form);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update' });
        } finally { setSaving(false); }
    };

    if (loading) return <div className="loader-page"><div className="spinner" /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>Volunteer Profile</h1>
                <p>Help NGOs find you by filling out your profile completely</p>
            </div>
            <div style={{ maxWidth: 720 }}>
                {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}
                <form className="form" onSubmit={handleSubmit}>

                    {/* ── Photo Section ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Profile Photo</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{
                                width: 96, height: 96, borderRadius: '50%', overflow: 'hidden',
                                background: 'var(--surface-2)', border: '3px solid var(--border)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            }}>
                                {form.photo
                                    ? <img src={form.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <span style={{ fontSize: '2.5rem' }}>👤</span>}
                            </div>
                            <div>
                                <input ref={photoRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoUpload} />
                                <button type="button" className="btn btn-outline" onClick={() => photoRef.current.click()} disabled={photoUploading}>
                                    {photoUploading ? 'Uploading...' : '📷 Upload Photo'}
                                </button>
                                {form.photo && (
                                    <button type="button" className="btn" style={{ marginLeft: '0.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}
                                        onClick={() => setForm(f => ({ ...f, photo: '' }))}>Remove</button>
                                )}
                                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>JPG, PNG or GIF • Max 5MB</p>
                            </div>
                        </div>
                    </div>

                    {/* ── Basic Info ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Basic Info</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Full Name *</label>
                                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <input className="form-input" placeholder="Mumbai, India" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Short Bio</label>
                            <textarea className="form-textarea" placeholder="Tell NGOs about yourself and why you volunteer..." value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Phone</label>
                                <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Availability</label>
                                <select className="form-select" value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value })}>
                                    {AVAILABILITY_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* ── Social Links ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>
                            Social Links <span style={{ fontSize: '0.78rem', fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span>
                        </h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span>🔗</span> LinkedIn
                                </label>
                                <input className="form-input" placeholder="https://linkedin.com/in/username"
                                    value={form.socials.linkedin}
                                    onChange={e => setForm(f => ({ ...f, socials: { ...f.socials, linkedin: e.target.value } }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span>🐱</span> GitHub
                                </label>
                                <input className="form-input" placeholder="https://github.com/username"
                                    value={form.socials.github}
                                    onChange={e => setForm(f => ({ ...f, socials: { ...f.socials, github: e.target.value } }))} />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span>🐦</span> Twitter / X
                                </label>
                                <input className="form-input" placeholder="https://twitter.com/username"
                                    value={form.socials.twitter}
                                    onChange={e => setForm(f => ({ ...f, socials: { ...f.socials, twitter: e.target.value } }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span>🌐</span> Portfolio / Website
                                </label>
                                <input className="form-input" placeholder="https://yourwebsite.com"
                                    value={form.socials.website}
                                    onChange={e => setForm(f => ({ ...f, socials: { ...f.socials, website: e.target.value } }))} />
                            </div>
                        </div>
                    </div>

                    {/* ── Resume ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Resume / CV</h3>
                        <input ref={resumeRef} type="file" accept=".pdf,.doc,.docx" style={{ display: 'none' }} onChange={handleResumeUpload} />
                        {form.resumeUrl ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'var(--surface-2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                                <span style={{ fontSize: '1.5rem' }}>📄</span>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontWeight: 600, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{form.resumeName}</p>
                                    <a href={`http://localhost:5000${form.resumeUrl}`} target="_blank" rel="noopener noreferrer"
                                        style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>View / Download</a>
                                </div>
                                <button type="button" className="btn btn-outline" onClick={() => resumeRef.current.click()} disabled={resumeUploading} style={{ flexShrink: 0 }}>
                                    {resumeUploading ? 'Uploading...' : 'Replace'}
                                </button>
                                <button type="button" onClick={() => setForm(f => ({ ...f, resumeUrl: '', resumeName: '' }))}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem' }}>✕</button>
                            </div>
                        ) : (
                            <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius)', padding: '2rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📄</div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>Upload your resume so NGOs can review your background</p>
                                <button type="button" className="btn btn-outline" onClick={() => resumeRef.current.click()} disabled={resumeUploading}>
                                    {resumeUploading ? 'Uploading...' : '📎 Upload Resume'}
                                </button>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>PDF, DOC or DOCX • Max 5MB</p>
                            </div>
                        )}
                    </div>

                    {/* ── Skills ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>
                            Skills <span style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 400 }}>(used for opportunity matching)</span>
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {SKILL_OPTIONS.map(s => (
                                <button key={s} type="button"
                                    className={`badge ${form.skills?.includes(s) ? 'badge-accepted' : 'badge-skill'}`}
                                    style={{ cursor: 'pointer', padding: '0.35rem 0.75rem' }}
                                    onClick={() => toggle('skills', s)}>{s}</button>
                            ))}
                        </div>
                    </div>

                    {/* ── Interests ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Interests</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {INTEREST_OPTIONS.map(i => (
                                <button key={i} type="button"
                                    className={`badge ${form.interests?.includes(i) ? 'badge-pending' : 'badge-skill'}`}
                                    style={{ cursor: 'pointer', padding: '0.35rem 0.75rem' }}
                                    onClick={() => toggle('interests', i)}>{i}</button>
                            ))}
                        </div>
                    </div>

                    {/* ── Languages ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Languages</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {LANGUAGE_OPTIONS.map(l => (
                                <button key={l} type="button"
                                    className={`badge ${form.languages?.includes(l) ? 'badge-accepted' : 'badge-skill'}`}
                                    style={{ cursor: 'pointer', padding: '0.35rem 0.75rem' }}
                                    onClick={() => toggle('languages', l)}>{l}</button>
                            ))}
                        </div>
                    </div>

                    {/* ── Education ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Education</h3>
                        {form.education.map((edu, i) => (
                            <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                <input className="form-input" placeholder="Degree / Qualification" value={edu.degree}
                                    onChange={e => { const ed = [...form.education]; ed[i] = { ...ed[i], degree: e.target.value }; setForm(f => ({ ...f, education: ed })); }}
                                    style={{ flex: 2, minWidth: 140 }} />
                                <input className="form-input" placeholder="Institution" value={edu.institution}
                                    onChange={e => { const ed = [...form.education]; ed[i] = { ...ed[i], institution: e.target.value }; setForm(f => ({ ...f, education: ed })); }}
                                    style={{ flex: 2, minWidth: 140 }} />
                                <input className="form-input" placeholder="Year" value={edu.year}
                                    onChange={e => { const ed = [...form.education]; ed[i] = { ...ed[i], year: e.target.value }; setForm(f => ({ ...f, education: ed })); }}
                                    style={{ flex: 1, minWidth: 80 }} />
                                {form.education.length > 1 && (
                                    <button type="button" onClick={() => setForm(f => ({ ...f, education: f.education.filter((_, j) => j !== i) }))}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', paddingTop: '0.6rem' }}>✕</button>
                                )}
                            </div>
                        ))}
                        {form.education.length < 3 && (
                            <button type="button" className="btn btn-outline" style={{ fontSize: '0.82rem' }}
                                onClick={() => setForm(f => ({ ...f, education: [...f.education, { ...EMPTY_EDU }] }))}>
                                + Add Education
                            </button>
                        )}
                    </div>

                    {/* ── Experience ── */}
                    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 700 }}>Experience</h3>
                        {form.experience.map((exp, i) => (
                            <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                <input className="form-input" placeholder="Job Title / Role" value={exp.title}
                                    onChange={e => { const ex = [...form.experience]; ex[i] = { ...ex[i], title: e.target.value }; setForm(f => ({ ...f, experience: ex })); }}
                                    style={{ flex: 2, minWidth: 140 }} />
                                <input className="form-input" placeholder="Organization" value={exp.organization}
                                    onChange={e => { const ex = [...form.experience]; ex[i] = { ...ex[i], organization: e.target.value }; setForm(f => ({ ...f, experience: ex })); }}
                                    style={{ flex: 2, minWidth: 140 }} />
                                <input className="form-input" placeholder="Duration (e.g. 2 yrs)" value={exp.years}
                                    onChange={e => { const ex = [...form.experience]; ex[i] = { ...ex[i], years: e.target.value }; setForm(f => ({ ...f, experience: ex })); }}
                                    style={{ flex: 1, minWidth: 100 }} />
                                {form.experience.length > 1 && (
                                    <button type="button" onClick={() => setForm(f => ({ ...f, experience: f.experience.filter((_, j) => j !== i) }))}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', paddingTop: '0.6rem' }}>✕</button>
                                )}
                            </div>
                        ))}
                        {form.experience.length < 3 && (
                            <button type="button" className="btn btn-outline" style={{ fontSize: '0.82rem' }}
                                onClick={() => setForm(f => ({ ...f, experience: [...f.experience, { ...EMPTY_EXP }] }))}>
                                + Add Experience
                            </button>
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" disabled={saving} style={{ width: '100%', justifyContent: 'center' }}>
                        {saving ? 'Saving...' : '💾 Save Profile'}
                    </button>
                </form>
            </div>
        </div>
    );
}
