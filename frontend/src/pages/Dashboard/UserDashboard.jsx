import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function UserDashboard(){
  const [bookings, setBookings] = useState([]);
  useEffect(()=>{ api.get('/bookings').then(r=>setBookings(r.data)); },[]);
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      <div className="space-y-3">
        {bookings.map(b => (
          <div key={b._id} className="border p-3 rounded">
            <p><span className="font-semibold">Status:</span> {b.status}</p>
            <p><span className="font-semibold">Start:</span> {new Date(b.startTime).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
