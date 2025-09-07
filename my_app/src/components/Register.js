// frontend/src/components/Register.js
import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';


export default function Register({ onLogin }) {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState(null);
const navigate = useNavigate();


const submit = async (e) => {
e.preventDefault();
setError(null);
try {
const res = await api.post('/auth/register', { email, password });
onLogin(res.data);
navigate('/dashboard');
} catch (err) {
setError(err.response?.data?.error || 'Registration failed');
}
};


return (
<div style={{ padding: 20 }}>
<h2>Register</h2>
<form onSubmit={submit}>
<div>
<label>Email</label><br />
<input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
</div>
<div>
<label>Password</label><br />
<input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
</div>
<button type="submit">Register</button>
</form>
{error && <p style={{ color: 'red' }}>{error}</p>}
</div>
);
}