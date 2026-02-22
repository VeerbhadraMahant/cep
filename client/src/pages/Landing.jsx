import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ShieldIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L3 7V12C3 16.55 6.84 20.74 12 22C17.16 20.74 21 16.55 21 12V7L12 2Z" fill="white" />
            <path d="M10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" fill="#1a9e78" />
        </svg>
    );
}

const features = [
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
        ),
        title: 'Smart Matching',
        desc: 'Find opportunities that align with your skills, interests, and availability through our intelligent matching algorithm.'
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22,4 12,14.01 9,11.01" />
            </svg>
        ),
        title: 'Verified Profiles',
        desc: 'All NGOs go through a verification process ensuring you connect with legitimate organizations.'
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
        ),
        title: 'Easy Scheduling',
        desc: 'Manage your volunteer schedule effortlessly with our built-in calendar and availability tracking.'
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        ),
        title: 'Direct Communication',
        desc: 'Connect directly with NGOs through our secure messaging system for seamless coordination.'
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
            </svg>
        ),
        title: 'Impact Tracking',
        desc: 'Track your volunteer hours and see the real impact you\'re making in your community.'
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a9e78" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Safe & Secure',
        desc: 'Your data is protected with enterprise-grade security. Volunteer with peace of mind.'
    },
];

const volunteerSteps = [
    { title: 'Create Your Profile', desc: 'Sign up and fill in your skills, interests, and availability.' },
    { title: 'Discover Opportunities', desc: 'Browse and filter opportunities that match your profile and preferences.' },
    { title: 'Apply & Connect', desc: 'Apply to opportunities and connect directly with NGOs.' },
    { title: 'Make an Impact', desc: 'Start volunteering and track the difference you\'re making.' },
];

const ngoSteps = [
    { title: 'Register Your NGO', desc: 'Create a verified profile showcasing your mission and work.' },
    { title: 'Post Opportunities', desc: 'List volunteer roles, events, and causes you need help with.' },
    { title: 'Review Applications', desc: 'Manage your volunteer applicants from your own dashboard.' },
    { title: 'Grow Your Impact', desc: 'Build a reliable volunteer community and expand your reach.' },
];

export default function Landing() {
    const { user } = useAuth();
    const dashLink = user ? (user.role === 'ngo' ? '/ngo/dashboard' : '/volunteer/dashboard') : null;

    return (
        <div className="landing">
            {/* ── Hero ── */}
            <section className="hero">
                <div className="hero-bg" />
                <div className="hero-overlay" />
                <div className="hero-content">
                    <div className="hero-eyebrow">✦ Empowering Communities Together</div>
                    <h1>
                        Connect, Volunteer,<br />
                        <span className="hero-highlight">Make Impact</span>
                    </h1>
                    <p className="hero-sub">
                        Join thousands of passionate volunteers and NGOs working together to create meaningful change. Find opportunities that match your skills and make a real difference.
                    </p>
                    <div className="hero-actions">
                        {user ? (
                            <Link to={dashLink} className="btn btn-primary btn-lg">
                                Go to Dashboard →
                            </Link>
                        ) : (
                            <>
                                <Link to="/register" className="btn btn-primary btn-lg">
                                    Join as Volunteer ↓
                                </Link>
                                <Link to="/register" className="btn btn-outline-white btn-lg">
                                    Register Your NGO
                                </Link>
                            </>
                        )}
                    </div>
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <div className="hero-stat-value">500+</div>
                            <div className="hero-stat-label">Active NGOs</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-value">10K+</div>
                            <div className="hero-stat-label">Volunteers</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-value">2K+</div>
                            <div className="hero-stat-label">Opportunities Made</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Features ── */}
            <section className="section" style={{ background: 'white' }}>
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-label">FEATURES</div>
                        <h2 className="section-title">Everything You Need to Make a<br />Difference</h2>
                        <p className="section-subtitle">Our platform provides all the tools for NGOs and volunteers to connect, collaborate, and create lasting impact.</p>
                    </div>
                    <div className="features-grid">
                        {features.map((f, i) => (
                            <div className="feature-card" key={i}>
                                <div className="feature-icon-wrap">{f.icon}</div>
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How It Works ── */}
            <section className="section steps-section">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-label">HOW IT WORKS</div>
                        <h2 className="section-title">Simple Steps to Get Started</h2>
                        <p className="section-subtitle">Whether you're a volunteer looking to help or an NGO seeking support, getting started is easy.</p>
                    </div>
                    <div className="steps-grid">
                        {/* Volunteers */}
                        <div className="steps-column">
                            <div className="steps-column-header">
                                <div className="steps-column-num volunteer">V</div>
                                <div className="steps-column-title">For Volunteers</div>
                            </div>
                            {volunteerSteps.map((s, i) => (
                                <div className="step-item" key={i}>
                                    <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
                                    <div className="step-content">
                                        <h4>{s.title}</h4>
                                        <p>{s.desc}</p>
                                    </div>
                                </div>
                            ))}
                            <div className="steps-cta">
                                <Link to="/register" className="btn btn-primary">Start Volunteering →</Link>
                            </div>
                        </div>

                        {/* NGOs */}
                        <div className="steps-column">
                            <div className="steps-column-header">
                                <div className="steps-column-num ngo">N</div>
                                <div className="steps-column-title">For NGOs</div>
                            </div>
                            {ngoSteps.map((s, i) => (
                                <div className="step-item" key={i}>
                                    <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
                                    <div className="step-content">
                                        <h4>{s.title}</h4>
                                        <p>{s.desc}</p>
                                    </div>
                                </div>
                            ))}
                            <div className="steps-cta">
                                <Link to="/register" className="btn btn-outline">Register Your NGO →</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="cta-section">
                <div className="cta-inner">
                    <div className="cta-label">✦ Ready to make a difference?</div>
                    <h2>Join Our Community of<br />Changemakers Today</h2>
                    <p>Be part of a growing movement connecting passionate volunteers with impactful organizations. Your journey to meaningful change starts here.</p>
                    <div className="cta-actions">
                        <Link to="/register" className="btn btn-white btn-lg">Get Started Now →</Link>
                        <Link to="/volunteer/opportunities" className="btn btn-outline-white btn-lg">Browse Opportunities</Link>
                    </div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="footer">
                <div className="footer-inner">
                    <div className="footer-grid">
                        {/* Brand */}
                        <div>
                            <div className="footer-brand">
                                <div className="navbar-brand-icon">
                                    <ShieldIcon />
                                </div>
                                <span className="footer-brand-name">ConnectForGood</span>
                            </div>
                            <p className="footer-brand-text">Bridging the gap between NGOs and volunteers to create meaningful social impact.</p>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <div className="footer-links">
                                <Link to="/volunteer/opportunities">Browse Opportunities</Link>
                                <Link to="/">Find NGOs</Link>
                                <Link to="/">About Us</Link>
                                <Link to="/register">Join as Volunteer</Link>
                            </div>
                        </div>

                        {/* For NGOs */}
                        <div className="footer-col">
                            <h4>For NGOs</h4>
                            <div className="footer-links">
                                <Link to="/register">Register Your NGO</Link>
                                <Link to="/ngo/opportunities/new">Post Opportunities</Link>
                                <Link to="/">Success Stories</Link>
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="footer-col">
                            <h4>Contact</h4>
                            <div className="footer-contact-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                hello@connectforgood.org
                            </div>
                            <div className="footer-contact-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                +1 (555) 123-4567
                            </div>
                            <div className="footer-contact-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                123 Impact Street, Social City, SC 12345
                            </div>
                        </div>
                    </div>

                    <hr className="footer-divider" />
                    <div className="footer-bottom">
                        <span>© 2026 ConnectForGood. All rights reserved. Making the world better, one connection at a time.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
