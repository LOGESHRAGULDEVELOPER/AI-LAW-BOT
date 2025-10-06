import React, {useState, useEffect} from 'react';
import {useParams} from 'react-router-dom';
import api from '../services/api';
import { motion } from 'framer-motion';

export default function BookingFlow(){
  const { serviceId } = useParams();
  const [service, setService] = useState(null);
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [slots, setSlots] = useState([]);
  const [status, setStatus] = useState('idle');

  useEffect(()=>{ api.get(`/services/${serviceId}`).then(r=>setService(r.data)); },[serviceId]);
  useEffect(()=>{ if(serviceId && date) api.get(`/services/${serviceId}/availability?date=${date}`).then(r=>setSlots(r.data.slots)); },[serviceId,date]);

  const book = async (slot) => {
    setStatus('processing');
    const resp = await api.post('/bookings', { serviceId, startTime: slot.start, paymentMethod: 'cod' });
    if(resp.data?.booking){ setStatus('confirmed'); }
  };

  return (
    <div className='p-4 max-w-xl mx-auto'>
      <h2 className='text-xl font-semibold mb-2'>Book {service?.name}</h2>
      <input type='date' value={date} onChange={(e)=>setDate(e.target.value)} className='border p-2 rounded' />
      <div className='grid grid-cols-2 gap-2 mt-4'>
        {slots.length? slots.map(s=> <button key={s.start} onClick={()=>book(s)} className='p-3 border rounded hover:bg-gray-50'>{s.label}</button>) : <p>No slots</p>}
      </div>
      {status==='processing' && <p className='mt-4'>Processing...</p>}
      {status==='confirmed' && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: [0,1.05,1] }} className='mt-6 p-4 bg-green-50 border border-green-200 rounded'>
          <p className='text-green-700 font-semibold'>Booking confirmed!</p>
        </motion.div>
      )}
    </div>
  );
}
