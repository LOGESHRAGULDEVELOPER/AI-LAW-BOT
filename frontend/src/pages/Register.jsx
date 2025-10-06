import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (e) {
      setError(e.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto space-y-3">
      <h2 className="text-2xl font-semibold">Create account</h2>
      {error && <p className="text-red-600">{error}</p>}
      <input className="w-full border p-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="w-full border p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="w-full border p-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <select className="w-full border p-2" value={role} onChange={e=>setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="provider">Provider</option>
      </select>
      <button className="w-full bg-black text-white py-2 rounded">Sign up</button>
    </form>
  );
}
