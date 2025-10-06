import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function ProviderList(){
  const [providers, setProviders] = useState([]);
  useEffect(()=>{ api.get('/providers').then(r=>setProviders(r.data)); },[]);
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {providers.map(p=> (
        <Link key={p._id} to={`/provider/${p._id}`} className="border p-4 rounded hover:shadow">
          <h3 className="font-semibold">{p.businessName}</h3>
          <p className="text-sm text-gray-600">{p.category}</p>
        </Link>
      ))}
    </div>
  );
}
