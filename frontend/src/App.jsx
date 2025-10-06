import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ProviderList from './pages/ProviderList';
import ProviderDetail from './pages/ProviderDetail';
import BookingFlow from './pages/BookingFlow';
import UserDashboard from './pages/Dashboard/UserDashboard';

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="p-4 border-b bg-white sticky top-0 z-10 flex justify-between">
        <Link to="/" className="font-bold">Appointment Booking</Link>
        <nav className="space-x-4">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/providers">Providers</Link>
        </nav>
      </header>
      <main className="p-4">
        <Routes>
          <Route path='/' element={<Landing/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/providers' element={<ProviderList/>} />
          <Route path='/provider/:id' element={<ProviderDetail/>} />
          <Route path='/book/:serviceId' element={<BookingFlow/>} />
          <Route path='/dashboard/*' element={<UserDashboard/>} />
        </Routes>
      </main>
    </div>
  );
}
