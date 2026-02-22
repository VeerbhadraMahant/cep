import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Opportunities from './pages/Opportunities';
import NGOsPage from './pages/NGOs';
import About from './pages/About';
import NGOPublicProfile from './pages/NGOPublicProfile';
import VolunteerPublicProfile from './pages/VolunteerPublicProfile';
import NGODashboard from './pages/ngo/Dashboard';
import NGOProfile from './pages/ngo/Profile';
import FindVolunteers from './pages/ngo/FindVolunteers';
import NewOpportunity from './pages/ngo/NewOpportunity';
import ManageOpportunities from './pages/ngo/ManageOpportunities';
import Applicants from './pages/ngo/Applicants';
import VolunteerDashboard from './pages/volunteer/Dashboard';
import VolunteerProfile from './pages/volunteer/Profile';
import BrowseOpportunities from './pages/volunteer/BrowseOpportunities';
import MyApplications from './pages/volunteer/MyApplications';

const ProtectedRoute = ({ children, role }) => {
    const { user, loading } = useAuth();
    if (loading) return <div className="loader-page"><div className="spinner" /></div>;
    if (!user) return <Navigate to="/login" replace />;
    if (role && user.role !== role) return <Navigate to={user.role === 'ngo' ? '/ngo/dashboard' : '/volunteer/dashboard'} replace />;
    return children;
};

function App() {
    const { user } = useAuth();
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={user ? <Navigate to={user.role === 'ngo' ? '/ngo/dashboard' : '/volunteer/dashboard'} replace /> : <Login />} />
                <Route path="/register" element={user ? <Navigate to={user.role === 'ngo' ? '/ngo/dashboard' : '/volunteer/dashboard'} replace /> : <Register />} />

                {/* Public pages */}
                <Route path="/opportunities" element={<Opportunities />} />
                <Route path="/ngos" element={<NGOsPage />} />
                <Route path="/ngos/:id" element={<NGOPublicProfile />} />
                <Route path="/about" element={<About />} />

                {/* NGO Routes */}
                <Route path="/ngo/dashboard" element={<ProtectedRoute role="ngo"><NGODashboard /></ProtectedRoute>} />
                <Route path="/ngo/profile" element={<ProtectedRoute role="ngo"><NGOProfile /></ProtectedRoute>} />
                <Route path="/ngo/find-volunteers" element={<ProtectedRoute role="ngo"><FindVolunteers /></ProtectedRoute>} />
                <Route path="/ngo/opportunities/new" element={<ProtectedRoute role="ngo"><NewOpportunity /></ProtectedRoute>} />
                <Route path="/ngo/opportunities" element={<ProtectedRoute role="ngo"><ManageOpportunities /></ProtectedRoute>} />
                <Route path="/ngo/opportunities/:id/applicants" element={<ProtectedRoute role="ngo"><Applicants /></ProtectedRoute>} />

                {/* Volunteer Routes */}
                <Route path="/volunteer/dashboard" element={<ProtectedRoute role="volunteer"><VolunteerDashboard /></ProtectedRoute>} />
                <Route path="/volunteer/profile" element={<ProtectedRoute role="volunteer"><VolunteerProfile /></ProtectedRoute>} />
                <Route path="/volunteer/opportunities" element={<ProtectedRoute role="volunteer"><BrowseOpportunities /></ProtectedRoute>} />
                <Route path="/volunteer/applications" element={<ProtectedRoute role="volunteer"><MyApplications /></ProtectedRoute>} />

                {/* NGO views a single volunteer's public profile */}
                <Route path="/volunteer/:id" element={<ProtectedRoute role="ngo"><VolunteerPublicProfile /></ProtectedRoute>} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
}

export default App;
