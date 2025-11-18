import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees } from '../services/api';
import Header from '../components/Header';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // This effect runs once on component mount to fetch the list of employees.
    useEffect(() => {
        const fetchEmployees = async () => {
            // Preliminary client-side check for admin role
            const role = localStorage.getItem('role');
            if (role !== 'admin') {
                navigate('/login');
                return;
            }

            try {
                const data = await getEmployees();
                setEmployees(data);
            } catch (err) {
                setError('Failed to fetch employees. Please ensure you are logged in as an admin.');
                console.error('Error fetching employees:', err);
                // If the error is an authentication error, redirect to login
                if (err.response && err.response.status === 401) {
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchEmployees();
    }, [navigate]);

    if (loading) {
        return <p>Loading employees...</p>;
    }

    if (error) {
        return <p style={{ color: 'red' }}>{error}</p>;
    }

    return (
        <div>
            <Header />
            <h2 style={headingStyle}>Employee List</h2>
            <table style={tableStyle}>
                <thead>
                    <tr>
                        <th style={thStyle}>First Name</th>
                        <th style={thStyle}>Last Name</th>
                        <th style={thStyle}>Email</th>
                        <th style={thStyle}>Phone</th>
                        <th style={thStyle}>Department</th>
                        <th style={thStyle}>Position</th>
                        <th style={thStyle}>Hire Date</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td style={tdStyle}>{employee.first_name}</td>
                            <td style={tdStyle}>{employee.last_name}</td>
                            <td style={tdStyle}>{employee.email}</td>
                            <td style={tdStyle}>{employee.phone}</td>
                            <td style={tdStyle}>{employee.department}</td>
                            <td style={tdStyle}>{employee.position}</td>
                            <td style={tdStyle}>{new Date(employee.hire_date).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const headingStyle = {
    textAlign: 'center',
    margin: '20px 0',
    color: '#333',
};

const tableStyle = {
    width: '90%',
    margin: '20px auto',
    borderCollapse: 'collapse',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
};

const thStyle = {
    background: '#007bff',
    color: '#fff',
    padding: '12px 15px',
    textAlign: 'left',
    borderBottom: '1px solid #ddd',
};

const tdStyle = {
    padding: '10px 15px',
    borderBottom: '1px solid #eee',
    color: '#333',
};

export default EmployeeList;
