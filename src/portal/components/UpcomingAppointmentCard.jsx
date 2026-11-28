import React from 'react';
import { Calendar, Clock, MapPin, Video, CheckCircle2, XCircle, ArrowRight, UserCheck } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function UpcomingAppointmentCard({ onNavigateToDoctors }) {
  const { appointments, cancelAppointment } = useEcosystem();

  const nextAppointment = appointments.find(a => a.status === 'Upcoming');

  if (!nextAppointment) {
    return (
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.25rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
          margin: '1.25rem 0'
        }}
      >
        <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-slate-500 text-xs">
          কোনো আসন্ন ডাক্তারের সিরিয়াল নেই।
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); onNavigateToDoctors && onNavigateToDoctors(); }} 
            className="block mt-1 text-purple-600 font-semibold hover:underline"
            style={{ display: 'block', marginTop: '0.25rem', color: '#7928ca', fontWeight: '600' }}
          >
            + ডাক্তার খুঁজুন ও সিরিয়াল নিন
          </a>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="glass-card"
      style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #faf8ff 100%)',
        borderRadius: '24px',
        padding: '1.75rem 2rem',
        border: '1.5px solid rgba(168, 85, 247, 0.25)',
        boxShadow: '0 10px 25px -5px rgba(109, 40, 217, 0.1)',
        margin: '1.75rem 0'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} className="animate-radar" />
          <span style={{ fontSize: '0.78rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            UPCOMING APPOINTMENT (আসন্ন সিরিয়াল)
          </span>
        </div>

        <span 
          style={{
            fontSize: '0.72rem',
            fontWeight: '800',
            padding: '0.2rem 0.6rem',
            background: '#d1fae5',
            color: '#065f46',
            borderRadius: '999px'
          }}
        >
          CONFIRMED ({nextAppointment.queueNo || 'Q-04'})
        </span>
      </div>

      {/* Main Appointment Box */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '1.5rem',
          alignItems: 'center'
        }}
        className="appointment-card-grid"
      >
        <div>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
            {nextAppointment.doctorName}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#7928ca', fontWeight: '700', marginBottom: '0.75rem' }}>
            {nextAppointment.doctorSpecialty}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.82rem', color: '#475569' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={14} color="#7928ca" />
              <span>তারিখ: <strong>{nextAppointment.date}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={14} color="#ec4899" />
              <span>সময়: <strong>{nextAppointment.time}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={14} color="#06b6d4" />
              <span>স্থান: {nextAppointment.location}</span>
            </div>
          </div>
        </div>

        {/* Actions Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'flex-end' }}>
          {nextAppointment.isOnline && nextAppointment.consultationLink ? (
            <a
              href={nextAppointment.consultationLink}
              target="_blank"
              rel="noreferrer"
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '0.65rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}
            >
              <Video size={16} />
              <span>Join Consultation (ভিডিও রুম)</span>
            </a>
          ) : (
            <div style={{ fontSize: '0.78rem', background: '#f3e8ff', color: '#7928ca', padding: '0.4rem 0.8rem', borderRadius: '10px', fontWeight: '700' }}>
              {nextAppointment.type}
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => cancelAppointment(nextAppointment.id)}
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                borderRadius: '10px',
                padding: '0.4rem 0.8rem',
                fontSize: '0.78rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Cancel (বাতিল)
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .appointment-card-grid {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
}
