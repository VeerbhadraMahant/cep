export default function OpportunityCard({ opp, matchedSkills = [], onApply, applying, hasApplied }) {
    const isMatched = matchedSkills.length > 0;
    const daysLeft = Math.ceil((new Date(opp.deadline) - new Date()) / (1000 * 60 * 60 * 24));

    // Determine location type badge
    const locLower = (opp.location || '').toLowerCase();
    let locType = 'onsite';
    let locLabel = 'Onsite';
    if (locLower === 'remote') { locType = 'remote'; locLabel = 'Remote'; }
    else if (locLower === 'hybrid') { locType = 'hybrid'; locLabel = 'Hybrid'; }

    // Category from skills or a default
    const category = opp.category || (opp.skills?.[0]) || 'Volunteering';

    const spotsLeft = opp.spotsLeft ?? opp.spots ?? null;

    return (
        <div className={`card opp-card ${isMatched ? 'matched' : ''}`}>
            {/* Top row: badges + spots */}
            <div className="opp-card-top">
                <div className="opp-card-badges">
                    <span className={`badge badge-${locType}`}>{locLabel}</span>
                    <span className="badge badge-category">{category}</span>
                </div>
                {spotsLeft != null && (
                    <div className="opp-spots">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        {spotsLeft} spots left
                    </div>
                )}
            </div>

            {/* Title + NGO */}
            <div className="opp-card-header">
                <h3>{opp.title}</h3>
                <div className="opp-ngo-name">{opp.ngoName || 'NGO'}</div>
            </div>

            {/* Description */}
            <p className="opp-desc">{opp.description}</p>

            {/* Meta */}
            <div className="opp-meta">
                <div className="opp-meta-item">
                    <svg className="opp-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                    {opp.location}
                </div>
                <div className="opp-meta-item">
                    <svg className="opp-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
                    </svg>
                    {opp.duration}
                </div>
                <div className="opp-meta-item">
                    <svg className="opp-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {daysLeft > 0 ? `Apply by ${new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : 'Deadline passed'}
                </div>
            </div>

            {/* Skills */}
            {opp.skills?.length > 0 && (
                <div className="opp-skills">
                    {opp.skills.slice(0, 3).map(skill => (
                        <span key={skill} className={`badge badge-skill ${matchedSkills.includes(skill.toLowerCase()) ? 'matched' : ''}`}>
                            {skill}
                        </span>
                    ))}
                    {opp.skills.length > 3 && (
                        <span className="badge badge-skill">+{opp.skills.length - 3} more</span>
                    )}
                </div>
            )}

            {/* Footer CTA */}
            <div className="opp-footer">
                {onApply ? (
                    hasApplied ? (
                        <div className="opp-applied-badge">✓ Applied</div>
                    ) : (
                        <button className="opp-view-btn" onClick={() => onApply(opp)} disabled={applying || daysLeft <= 0}>
                            {applying ? 'Applying...' : daysLeft <= 0 ? 'Deadline Passed' : 'Apply Now'}
                        </button>
                    )
                ) : (
                    <button className="opp-view-btn">View Details</button>
                )}
            </div>
        </div>
    );
}
