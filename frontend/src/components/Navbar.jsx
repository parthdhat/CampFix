import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">CampFix</Link>
        <div className="space-x-3">
          {user ? (
            <>
              {user.role === 'student' && <Link to="/student">Dashboard</Link>}
              {(user.role === 'admin' || user.role === 'authority') && <Link to="/admin">Admin</Link>}
              <button onClick={handleLogout} className="px-3 py-1 bg-gray-800 text-white rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="px-3 py-1 bg-gray-800 text-white rounded">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
