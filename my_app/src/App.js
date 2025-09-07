import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import api from './api';


function App() {
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);


useEffect(() => {
// check authentication status
api.get('/auth/me').then((res) => {
setUser(res.data.user);
}).catch(() => setUser(null)).finally(() => setLoading(false));
}, []);


const handleLogout = async () => {
await api.post('/auth/logout');
setUser(null);
};


if (loading) return <div style={{padding:20}}>Loading...</div>;


return (
<Router>
<nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
<Link to="/">Home</Link> {' | '}
{user ? (<>
<Link to="/dashboard">Dashboard</Link>{' | '}
<button onClick={handleLogout}>Logout</button>
<span style={{ marginLeft: 10 }}>{user.email}</span>
</>) : (
<>
<Link to="/login">Login</Link>{' | '}
<Link to="/register">Register</Link>
</>
)}
</nav>


<Routes>
<Route path="/" element={<div style={{padding:20}}>Welcome — {user ? user.email : 'Guest'}</div>} />
<Route path="/register" element={<Register onLogin={setUser} />} />
<Route path="/login" element={<Login onLogin={setUser} />} />
<Route path="/dashboard" element={
<ProtectedRoute user={user}>
<Dashboard user={user} />
</ProtectedRoute>
} />
</Routes>
</Router>
);
}


export default App;