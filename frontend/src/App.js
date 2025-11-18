import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import EmployeeList from './pages/EmployeeList';

// A wrapper for routes that require authentication and role-based access control.
// It checks for a token and a user role in localStorage.
// If the user is not authenticated or does not have an allowed role, it redirects to the login page.
const PrivateRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    // Redirect to login if no token is found
    if (!token) {
        return <Navigate to="/login" />;
    }

    // Redirect to login if the user's role is not in the list of allowed roles
    if (allowedRoles && !allowedRoles.includes(userRole)) {
        return <Navigate to="/login" />;
    }

    // Render the child component if authenticated and authorized
    return children;
};

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/employees"
                        element={
                            <PrivateRoute allowedRoles={['admin']}>
                                <EmployeeList />
                            </PrivateRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;