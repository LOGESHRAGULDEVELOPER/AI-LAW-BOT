import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function ProviderDetail(){
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [services, setServices] = useState([]);
  useEffect(()=>{ api.get(`/providers/${id}`).then(r=>setProvider(r.data)); },[id]);
  useEffect(()=>{ api.get(`/services?providerRef=${id}`).then(r=>setServices(r.data)); },[id]);
  if(!provider) return <p>Loading...</p>;
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h2 className="text-2xl font-bold">{provider.businessName}</h2>
      <p className="text-gray-600">{provider.category}</p>
      <div className="space-y-2">
        {services.map(s=> (
          <div key={s._id} className="border p-3 rounded flex items-center justify-between">
            <div>
              <p className="font-semibold">{s.name}</p>
              <p className="text-sm text-gray-600">{s.duration} mins</p>
            </div>
            <Link to={`/book/${s._id}`} className="px-3 py-1 bg-black text-white rounded">Book</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
