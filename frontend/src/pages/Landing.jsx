import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing(){
  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-3">Launch your booking SaaS</h1>
      <p className="text-gray-600 mb-6">Providers, services, availability and payments — all set.</p>
      <Link to="/providers" className="px-4 py-2 bg-black text-white rounded">Browse Providers</Link>
    </div>
  );
}
