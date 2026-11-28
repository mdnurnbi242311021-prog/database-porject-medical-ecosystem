import React from 'react';
import { Clock, Pill, CheckCircle2, Circle } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function MedicineReminderWidget() {
  const { medicines = [], prescriptions = [], toggleMedicineTaken } = useEcosystem();

  // Dynamically derive active medicines strictly from prescriptions or medicines store
  const activeMedicines = React.useMemo(() => {
    const cleanList = (list) => {
      if (!Array.isArray(list)) return [];
      return list.filter(m => {
        const name = (typeof m === 'object' ? (m.name || '') : String(m)).toLowerCase();
        return !name.includes('indever') && !name.includes('coral-d');
      });
    };

    const validMeds = cleanList(medicines);
    if (validMeds && validMeds.length > 0) return validMeds;
    
    // Fallback: extract directly from active prescriptions
    const derived = (prescriptions || []).flatMap((rx) => 
      cleanList(rx.medicines || []).map((m, idx) => ({
        id: m.id || `${rx.id || 'rx'}-${idx}`,
        name: typeof m === 'object' ? (m.name || m.medicineName || 'ওষুধ') : m,
        dose: m.dose || m.dosage || '১+০+১',
        instruction: m.when || m.instruction || m.duration || 'খাওয়ার পর',
        time: m.time || 'সকাল / রাত',
        taken: !!m.taken
      }))
    );
    return derived;
  }, [medicines, prescriptions]);

  const takenCount = activeMedicines.filter(m => m?.taken).length;
  const totalCount = activeMedicines.length;

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '1.5rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        marginBottom: '1.5rem'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Clock size={18} color="#7928ca" />
          <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            Today's Medicines (আজকের ওষুধ)
          </h4>
        </div>

        {totalCount > 0 && (
          <span style={{ fontSize: '0.75rem', fontWeight: '800', background: '#f3e8ff', color: '#7928ca', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>
            {takenCount}/{totalCount} সম্পন্ন
          </span>
        )}
      </div>

      {/* Checklist items or Clean Empty State */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {activeMedicines.length === 0 ? (
          <div className="py-6 text-center text-slate-400 text-xs" style={{ padding: '1.5rem 1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.75rem', lineHeight: 1.5, background: '#f8fafc', borderRadius: '14px', border: '1px dashed #e2e8f0' }}>
            আজকের কোনো ওষুধের শিডিউল নেই। ডাক্তার প্রেসক্রিপশন দিলে সময়সূচি এখানে দেখাবে।
          </div>
        ) : (
          activeMedicines.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleMedicineTaken && toggleMedicineTaken(item.id)}
              style={{
                background: item.taken ? '#f8fafc' : '#fcfaff',
                border: item.taken ? '1px solid #e2e8f0' : '1.5px solid rgba(168, 85, 247, 0.25)',
                borderRadius: '14px',
                padding: '0.75rem 0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.2s'
              }}
              className="medicine-item-row"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ color: item.taken ? '#10b981' : '#cbd5e1' }}>
                  {item.taken ? <CheckCircle2 size={20} color="#10b981" /> : <Circle size={20} color="#94a3b8" />}
                </div>

                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: '800', color: item.taken ? '#64748b' : '#1e1b4b', textDecoration: item.taken ? 'line-through' : 'none' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    {item.dose} • {item.instruction}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: item.taken ? '#94a3b8' : '#7928ca' }}>
                  {item.time}
                </span>
                <div style={{ fontSize: '0.65rem', color: item.taken ? '#10b981' : '#f59e0b', fontWeight: '700' }}>
                  {item.taken ? '✓ Taken' : 'Pending'}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        .medicine-item-row:hover {
          background: #ffffff !important;
          border-color: #a855f7 !important;
          transform: translateX(2px);
        }
      `}</style>
    </div>
  );
}
