import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ComplaintDetail from './pages/ComplaintDetail.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/student"
            element={
              <PrivateRoute roles={["student"]}>
                <StudentDashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <PrivateRoute roles={["admin", "authority"]}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/complaints/:id"
            element={
              <PrivateRoute roles={["student", "admin", "authority"]}>
                <ComplaintDetail />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}
