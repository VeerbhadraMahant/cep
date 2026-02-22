import { Link } from 'react-router-dom';

const values = [
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        title: 'Community First',
        desc: 'Every decision we make is rooted in what\'s best for the communities we serve. We believe local action drives global change.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Trust & Transparency',
        desc: 'We verify every NGO on our platform and maintain clear, open communication between all parties. No hidden agendas, no fine print.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
        ),
        title: 'Accountability',
        desc: 'We measure what matters. From volunteer hours to lives impacted, we help organizations quantify and communicate their real-world outcomes.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
            </svg>
        ),
        title: 'Continuous Impact',
        desc: 'Volunteering isn\'t a one-time event — it\'s a habit. We\'re built for long-term relationships between passionate people and mission-driven organizations.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        title: 'Inclusive Access',
        desc: 'Anyone, anywhere should be able to give back. Our platform is free for volunteers and affordable for NGOs of all sizes — from grassroots collectives to large nonprofits.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
        ),
        title: 'Passion-Driven',
        desc: 'We\'re not just a tech platform — we\'re volunteers ourselves. This project was born from a desire to make it easier for good people to do more good in the world.',
    },
];

const stats = [
    { value: '500+', label: 'NGOs Registered', sub: 'Across diverse social causes' },
    { value: '10,000+', label: 'Active Volunteers', sub: 'Ready to make a difference' },
    { value: '2,000+', label: 'Opportunities Posted', sub: 'New ones added weekly' },
    { value: '50+', label: 'Cities Reached', sub: 'And growing every month' },
];

const team = [
    { name: 'Veerbhadra Mahant', role: 'Core', avatar: 'VM' },
    { name: 'Saleha Shaikh', role: 'Core', avatar: 'SS' },
    { name: 'Kaumudi Gite', role: 'Core', avatar: 'KG' },
    { name: 'Sanket Yamgar', role: 'Core', avatar: 'SY' },
];

export default function About() {
    return (
        <div style={{ overflow: 'hidden' }}>

            {/* ── Hero ── */}
            <section style={{
                background: 'linear-gradient(135deg, #0d2218 0%, #1a3a28 100%)',
                color: 'white', padding: '5rem 2rem', textAlign: 'center'
            }}>
                <div style={{ maxWidth: 720, margin: '0 auto' }}>
                    <div style={{
                        display: 'inline-block', background: 'rgba(26,158,120,0.25)',
                        border: '1px solid rgba(26,158,120,0.4)', color: '#5eead4',
                        padding: '0.35rem 1rem', borderRadius: 100,
                        fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em',
                        textTransform: 'uppercase', marginBottom: '1.25rem'
                    }}>Our Story</div>
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
                        Built by People Who Care,<br />
                        <span style={{ color: '#4ade80' }}>For People Who Care</span>
                    </h1>
                    <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, marginBottom: '2rem' }}>
                        ConnectForGood started as a simple question: <em>"Why is it so hard for a willing volunteer to find the right place to help?"</em> We set out to answer it — and haven't stopped since.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/opportunities" className="btn btn-primary btn-lg">Browse Opportunities</Link>
                        <Link to="/register" className="btn btn-outline-white btn-lg">Join the Movement</Link>
                    </div>
                </div>
            </section>

            {/* ── Mission ── */}
            <section style={{ background: 'white', padding: '5rem 2rem' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <div className="section-label">Our Mission</div>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 800, color: 'var(--text)', marginBottom: '1.1rem', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
                            Bridging the Gap Between Goodwill and Impact
                        </h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '1rem', fontSize: '0.95rem' }}>
                            Millions of people want to volunteer. Thousands of NGOs need help. Yet these two groups rarely find each other efficiently. ConnectForGood exists to close that gap — permanently.
                        </p>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '0.95rem' }}>
                            We provide a trusted, easy-to-use platform where NGOs can post detailed opportunities and volunteers can discover causes that genuinely align with their skills, schedules, and values. No cold emails, no confusing spreadsheets — just meaningful connections made simple.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {stats.map((s, i) => (
                            <div key={i} style={{
                                background: i % 2 === 0 ? 'var(--primary-light)' : 'var(--bg-secondary)',
                                border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
                                padding: '1.5rem', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>{s.value}</div>
                                <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.875rem', margin: '0.35rem 0 0.2rem' }}>{s.label}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Story ── */}
            <section style={{ background: 'var(--bg-secondary)', padding: '5rem 2rem' }}>
                <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
                    <div className="section-label">How We Got Here</div>
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>A Platform Born from Frustration</h2>
                    <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            'It started during a college community project. We tried signing up to volunteer at three different NGOs — and every single one required us to call a phone number, fill out a PDF form, and wait weeks for a reply. We gave up. We shouldn\'t have had to.',
                            'That experience planted a seed. We began talking to NGO coordinators and realized they were equally frustrated — drowning in emails, struggling to manage applicants, and unable to reach the right people. The problem wasn\'t a lack of willing hands; it was a broken system.',
                            'So we built ConnectForGood — a platform that respects everyone\'s time. Volunteers can find, filter, and apply to opportunities in minutes. NGOs can post, manage, and communicate with applicants in one place. And the whole thing is built on transparency and trust.',
                            'Today, ConnectForGood connects passionate individuals with organizations fighting for education, the environment, healthcare, animal welfare, food security, and more. Every feature we\'ve built traces back to a real conversation with a real volunteer or NGO coordinator — people who just want to do good, efficiently.',
                        ].map((para, i) => (
                            <p key={i} style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem' }}>{para}</p>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Values ── */}
            <section style={{ background: 'white', padding: '5rem 2rem' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div className="section-header">
                        <div className="section-label">What We Stand For</div>
                        <h2 className="section-title">Our Core Values</h2>
                        <p className="section-subtitle">These aren't just words on a wall. They're the principles that guide every product decision, partnership, and policy we make.</p>
                    </div>
                    <div className="features-grid">
                        {values.map((v, i) => (
                            <div key={i} className="feature-card">
                                <div className="feature-icon-wrap">{v.icon}</div>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Team ── */}
            <section style={{ background: 'var(--bg-secondary)', padding: '5rem 2rem' }}>
                <div style={{ maxWidth: 900, margin: '0 auto' }}>
                    <div className="section-header">
                        <div className="section-label">The People Behind It</div>
                        <h2 className="section-title">Meet the Team</h2>
                        <p className="section-subtitle">A small group of students and developers who believe technology should be in service of people, not the other way around.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
                        {team.map((member, i) => (
                            <div key={i} className="card" style={{ textAlign: 'center', padding: '2rem 1.25rem' }}>
                                <div style={{
                                    width: 60, height: 60, borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--primary), #16a34a)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', fontWeight: 800, fontSize: '1.1rem',
                                    margin: '0 auto 1rem'
                                }}>{member.avatar}</div>
                                <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem', fontSize: '0.95rem' }}>{member.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{member.role}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="cta-section">
                <div className="cta-inner">
                    <div className="cta-label">✦ Be Part of the Change</div>
                    <h2>Your Skills Can Change Lives</h2>
                    <p>Whether you have two hours a week or two days a month, there's an organization out there that needs exactly what you can offer. Let's find them together.</p>
                    <div className="cta-actions">
                        <Link to="/register" className="btn btn-white btn-lg">Get Started Now →</Link>
                        <Link to="/opportunities" className="btn btn-outline-white btn-lg">Browse Opportunities</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
