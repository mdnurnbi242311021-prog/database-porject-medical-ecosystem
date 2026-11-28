import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Search, ChevronDown, Check, AlertCircle } from 'lucide-react';
import { 
  BANGLADESH_DIVISIONS, 
  getDistrictsByDivision, 
  ALL_64_DISTRICTS 
} from '../../data/bangladeshLocations';

export default function BangladeshLocationSelector({
  division = '',
  district = '',
  upazila = '',
  address = '',
  onChange,
  required = true,
  themeColor = '#7928ca'
}) {
  const [selectedDivision, setSelectedDivision] = useState(division || '');
  const [selectedDistrict, setSelectedDistrict] = useState(district || '');
  const [inputUpazila, setInputUpazila] = useState(upazila || '');
  const [inputAddress, setInputAddress] = useState(address || '');

  const [districtSearch, setDistrictSearch] = useState('');
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const districtDropdownRef = useRef(null);

  // Synchronize internal state when props change
  useEffect(() => {
    if (division !== selectedDivision) setSelectedDivision(division || '');
    if (district !== selectedDistrict) setSelectedDistrict(district || '');
    if (upazila !== inputUpazila) setInputUpazila(upazila || '');
    if (address !== inputAddress) setInputAddress(address || '');
  }, [division, district, upazila, address]);

  // Handle Division Change -> Reset District
  const handleDivisionChange = (e) => {
    const newDiv = e.target.value;
    setSelectedDivision(newDiv);
    setSelectedDistrict('');
    setDistrictSearch('');
    if (onChange) {
      onChange({
        division: newDiv,
        district: '',
        upazila: inputUpazila,
        address: inputAddress
      });
    }
  };

  // Filter districts based on division and search term
  const availableDistricts = selectedDivision 
    ? getDistrictsByDivision(selectedDivision) 
    : ALL_64_DISTRICTS;

  const filteredDistricts = availableDistricts.filter(d => {
    if (!districtSearch.trim()) return true;
    const q = districtSearch.toLowerCase().trim();
    return d.nameEn.toLowerCase().includes(q) || d.nameBn.includes(q) || d.id.includes(q);
  });

  const handleDistrictSelect = (d) => {
    const distName = `${d.nameBn} (${d.nameEn})`;
    setSelectedDistrict(distName);
    setIsDistrictDropdownOpen(false);
    setDistrictSearch('');
    if (onChange) {
      onChange({
        division: selectedDivision,
        district: distName,
        upazila: inputUpazila,
        address: inputAddress
      });
    }
  };

  const handleUpazilaChange = (e) => {
    const val = e.target.value;
    setInputUpazila(val);
    if (onChange) {
      onChange({
        division: selectedDivision,
        district: selectedDistrict,
        upazila: val,
        address: inputAddress
      });
    }
  };

  const handleAddressChange = (e) => {
    const val = e.target.value;
    setInputAddress(val);
    if (onChange) {
      onChange({
        division: selectedDivision,
        district: selectedDistrict,
        upazila: inputUpazila,
        address: val
      });
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (districtDropdownRef.current && !districtDropdownRef.current.contains(event.target)) {
        setIsDistrictDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      
      {/* 1. Division & District Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
        
        {/* Division Selector */}
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
            বিভাগ (Division) {required && <span style={{ color: '#ef4444' }}>*</span>}
          </label>
          <div style={{ position: 'relative' }}>
            <select
              value={selectedDivision}
              onChange={handleDivisionChange}
              required={required}
              style={{
                width: '100%',
                padding: '0.7rem 0.9rem',
                borderRadius: '12px',
                border: '1.5px solid #cbd5e1',
                background: '#ffffff',
                fontSize: '0.88rem',
                fontWeight: '600',
                color: selectedDivision ? '#1e1b4b' : '#64748b',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="">-- বিভাগ নির্বাচন করুন --</option>
              {BANGLADESH_DIVISIONS.map((div) => (
                <option key={div.id} value={div.id}>
                  {div.nameBn} ({div.nameEn})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Searchable District Dropdown */}
        <div style={{ position: 'relative' }} ref={districtDropdownRef}>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
            জেলা (District - 64 Districts) {required && <span style={{ color: '#ef4444' }}>*</span>}
          </label>
          
          <button
            type="button"
            onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '12px',
              border: selectedDistrict ? `1.5px solid ${themeColor}` : '1.5px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: '600',
              color: selectedDistrict ? '#1e1b4b' : '#64748b',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <MapPin size={15} color={themeColor} />
              <span>{selectedDistrict || '-- জেলা নির্বাচন / সার্চ করুন --'}</span>
            </div>
            <ChevronDown size={16} color="#64748b" style={{ transform: isDistrictDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>

          {/* District Dropdown Panel */}
          {isDistrictDropdownOpen && (
            <div 
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                marginTop: '0.35rem',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
                zIndex: 100,
                maxHeight: '260px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
              }}
            >
              {/* Search input inside dropdown */}
              <div style={{ padding: '0.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Search size={14} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="জেলা খুঁজুন (যেমন: Rajshahi, Gazipur...)"
                  value={districtSearch}
                  onChange={(e) => setDistrictSearch(e.target.value)}
                  autoFocus
                  style={{
                    width: '100%',
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.82rem',
                    fontWeight: '600',
                    color: '#1e1b4b'
                  }}
                />
              </div>

              {/* District List */}
              <div style={{ overflowY: 'auto', flex: 1, padding: '0.25rem' }}>
                {filteredDistricts.length === 0 ? (
                  <div style={{ padding: '0.75rem', fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>
                    কোনো জেলা পাওয়া যায়নি
                  </div>
                ) : (
                  filteredDistricts.map((d) => {
                    const isSelected = selectedDistrict.includes(d.nameBn) || selectedDistrict.includes(d.nameEn);
                    return (
                      <div
                        key={d.id}
                        onClick={() => handleDistrictSelect(d)}
                        style={{
                          padding: '0.55rem 0.75rem',
                          borderRadius: '8px',
                          background: isSelected ? 'rgba(121, 40, 202, 0.08)' : 'transparent',
                          color: isSelected ? themeColor : '#334155',
                          fontSize: '0.85rem',
                          fontWeight: isSelected ? '800' : '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          transition: 'background 0.15s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(121, 40, 202, 0.06)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = isSelected ? 'rgba(121, 40, 202, 0.08)' : 'transparent'}
                      >
                        <span>{d.nameBn} ({d.nameEn})</span>
                        {isSelected && <Check size={14} color={themeColor} />}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* 2. Upazila / Area & Detailed Address Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
            উপজেলা / থানা / এলাকা (Upazila / Area)
          </label>
          <input
            type="text"
            placeholder="যেমন: ধানমন্ডি, বোয়ালিয়া, মিরপুর..."
            value={inputUpazila}
            onChange={handleUpazilaChange}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '12px',
              border: '1.5px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: '600',
              color: '#1e1b4b',
              outline: 'none'
            }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
            বাসা ও সড়ক ঠিকানা (Street Address)
          </label>
          <input
            type="text"
            placeholder="বাড়ি নম্বর, রোড নম্বর, ফ্ল্যাট..."
            value={inputAddress}
            onChange={handleAddressChange}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '12px',
              border: '1.5px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: '600',
              color: '#1e1b4b',
              outline: 'none'
            }}
          />
        </div>
      </div>

    </div>
  );
}
