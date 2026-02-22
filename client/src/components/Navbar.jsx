import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ShieldIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L3 7V12C3 16.55 6.84 20.74 12 22C17.16 20.74 21 16.55 21 12V7L12 2Z" fill="white" />
            <path d="M10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" fill="#1a9e78" />
        </svg>
    );
}

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <div className="navbar-brand-icon">
                    <ShieldIcon />
                </div>
                <span className="navbar-brand-text">ConnectForGood</span>
            </Link>

            <div className="navbar-links">
                {!user && (
                    <>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/">Home</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/opportunities">Opportunities</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/ngos">NGOs</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/about">About</NavLink>
                    </>
                )}
                {user?.role === 'ngo' && (
                    <>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/ngo/dashboard">Dashboard</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/ngo/find-volunteers">Find Volunteers</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/ngo/profile">Profile</NavLink>
                    </>
                )}
                {user?.role === 'volunteer' && (
                    <>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/volunteer/dashboard">Dashboard</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/volunteer/opportunities">Browse</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/volunteer/applications">My Applications</NavLink>
                        <NavLink className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} to="/volunteer/profile">Profile</NavLink>
                    </>
                )}
            </div>

            <div className="navbar-actions">
                {user ? (
                    <>
                        <span className={`role-pill ${user.role}`}>{user.role}</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{user.email}</span>
                        <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem', padding: '0.45rem 0.75rem' }}>Sign In</Link>
                        <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
