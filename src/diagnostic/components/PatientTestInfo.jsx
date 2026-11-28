// PatientTestInfo component
import React, { useState } from 'react';

export default function PatientTestInfo({ data, onApprove }) {
  const { patientName, doctor, tests } = data;
  const [selected, setSelected] = useState([]);

  const toggleTest = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleApprove = () => {
    if (selected.length === 0) return;
    onApprove(selected);
  };

  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginTop: '1rem' }}>
      <h4>Patient: {patientName}</h4>
      <p>Prescribed by: {doctor?.name || 'N/A'}</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tests.map((t) => (
          <li key={t.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
            <input
              type="checkbox"
              checked={selected.includes(t.id)}
              onChange={() => toggleTest(t.id)}
            />
            <span style={{ marginLeft: '0.5rem' }}>{t.name} (৳{t.cost})</span>
          </li>
        ))}
      </ul>
      <button
        onClick={handleApprove}
        style={{ padding: '0.5rem 1rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '8px' }}
      >
        Approve Selected
      </button>
    </div>
  );
}
