import React, { useState } from 'react';
import { X, Plus, Pill, ShieldCheck } from 'lucide-react';

export default function AddMedicineModal({ isOpen, onClose = () => {}, onAddMedicine = () => {} }) {
  const [name, setName] = useState('');
  const [generic, setGeneric] = useState('');
  const [brand, setBrand] = useState('');
  const [manufacturer, setManufacturer] = useState('Square Pharmaceuticals PLC');
  const [category, setCategory] = useState('Gastrointestinal / PPI');
  const [strength, setStrength] = useState('20mg');
  const [dosageForm, setDosageForm] = useState('Capsule');
  const [batchNo, setBatchNo] = useState(`BAT-${Math.floor(1000 + Math.random() * 9000)}`);
  const [quantity, setQuantity] = useState(100);
  const [minStock, setMinStock] = useState(30);
  const [unitPrice, setUnitPrice] = useState(7.00);
  const [expiryDate, setExpiryDate] = useState('2027-06-30');
  const [supplier, setSupplier] = useState('Square Distribution');
  const [shelfLocation, setShelfLocation] = useState('Shelf B-03');
  const [rxRequired, setRxRequired] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onAddMedicine === 'function') {
      onAddMedicine({
        name,
        generic,
        brand: brand || name,
        manufacturer,
        category,
        strength,
        dosageForm,
        batchNo,
        quantity: parseInt(quantity) || 0,
        minStock: parseInt(minStock) || 20,
        unitPrice: parseFloat(unitPrice) || 0,
        expiryDate,
        supplier,
        shelfLocation,
        rxRequired
      });
    }
    if (typeof onClose === 'function') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Pill size={20} color="#059669" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              ইনভেন্টরিতে নতুন ওষুধ যুক্ত করুন
            </h3>
          </div>
          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>ওষুধের নাম (Brand Name)</label>
              <input type="text" placeholder="যেমন: Cap. Losectil 20mg" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>জেনেরিক নাম (Generic)</label>
              <input type="text" placeholder="যেমন: Omeprazole" value={generic} onChange={(e) => setGeneric(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>প্রস্তুতকারক কোম্পানি</label>
              <input type="text" value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>থেরাপিউটিক ক্যাটাগরি</label>
              <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>ডোজ ফর্ম</label>
              <select value={dosageForm} onChange={(e) => setDosageForm(e.target.value)} style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}>
                <option value="Tablet">Tablet</option>
                <option value="Capsule">Capsule</option>
                <option value="Syrup">Syrup</option>
                <option value="Injection">Injection</option>
                <option value="Eye Drop">Eye Drop</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>ব্যাচ নম্বর</label>
              <input type="text" value={batchNo} onChange={(e) => setBatchNo(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>একক মূল্য (৳)</label>
              <input type="number" step="0.5" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>স্টক পরিমাণ (Qty)</label>
              <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} required min="1" style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>মিনিমাম স্টক লেভেল</label>
              <input type="number" value={minStock} onChange={(e) => setMinStock(e.target.value)} required min="1" style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>মেয়াদ উত্তীর্ণ তারিখ</label>
              <input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>শেলফ / সংরক্ষণ স্থান</label>
              <input type="text" value={shelfLocation} onChange={(e) => setShelfLocation(e.target.value)} placeholder="Shelf A-01 অথবা Cold Storage" required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>ডিস্ট্রিবিউটর / সরবরাহকারী</label>
              <input type="text" value={supplier} onChange={(e) => setSupplier(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.3rem' }}>
            <input type="checkbox" id="rxReq" checked={rxRequired} onChange={(e) => setRxRequired(e.target.checked)} />
            <label htmlFor="rxReq" style={{ fontSize: '0.78rem', fontWeight: '700', color: '#334155', cursor: 'pointer' }}>
              প্রেসক্রিপশন আবশ্যক (Prescription Required for Dispensing)
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '1rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem' }}>
            <button type="button" onClick={onClose} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
              বাতিল
            </button>
            <button type="submit" className="btn-primary-gradient" style={{ padding: '0.6rem 1.4rem', borderRadius: '8px', fontWeight: '800' }}>
              ইনভেন্টরিতে সংরক্ষণ করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
