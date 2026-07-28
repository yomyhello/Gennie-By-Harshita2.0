import React, { useState, useEffect } from 'react';
import { TIMEZONES, getTimeInZone, convertTimeBetweenZones } from '../../../services/timezoneService';
import { Globe, ArrowRight, Clock, RefreshCw } from 'lucide-react';

export const TimeZoneConverterView = () => {
  const [worldClocks, setWorldClocks] = useState([]);
  
  // Converter Tool State
  const [sourceDate, setSourceDate] = useState('2026-07-28');
  const [sourceTime, setSourceTime] = useState('16:00');
  const [fromZone, setFromZone] = useState('Asia/Kolkata');
  const [toZone, setToZone] = useState('America/New_York');

  const [convertedResult, setConvertedResult] = useState(null);

  // Update world clocks live every 5 seconds
  useEffect(() => {
    const updateClocks = () => {
      const clocks = TIMEZONES.map(tz => {
        const { timeStr, dateStr } = getTimeInZone(tz.zone);
        return { ...tz, timeStr, dateStr };
      });
      setWorldClocks(clocks);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleConvert = (e) => {
    e.preventDefault();
    const res = convertTimeBetweenZones(sourceTime, sourceDate, fromZone, toZone);
    setConvertedResult(res);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Globe size={28} color="var(--accent-primary)" />
          <span>Global Time Zone Converter & World Clocks</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Real-time world clock dashboard covering 15+ global zones with automatic Daylight Saving Time (DST) handling.
        </p>
      </div>

      {/* CONVERTER TOOL CARD */}
      <div className="card-glass" style={{ padding: '20px' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', color: 'var(--text-primary)' }}>
          Interactive Time Zone Converter
        </h2>

        <form onSubmit={handleConvert} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Date</label>
            <input type="date" className="input-field" value={sourceDate} onChange={e => setSourceDate(e.target.value)} />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Time (24-Hour)</label>
            <input type="time" className="input-field" value={sourceTime} onChange={e => setSourceTime(e.target.value)} />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Source Timezone</label>
            <select className="select-field" value={fromZone} onChange={e => setFromZone(e.target.value)}>
              {TIMEZONES.map(tz => (
                <option key={tz.code} value={tz.zone}>{tz.code} - {tz.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Target Timezone</label>
            <select className="select-field" value={toZone} onChange={e => setToZone(e.target.value)}>
              {TIMEZONES.map(tz => (
                <option key={tz.code} value={tz.zone}>{tz.code} - {tz.name}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>
            <span>Convert Time</span> <ArrowRight size={16} />
          </button>
        </form>

        {convertedResult && (
          <div style={{
            marginTop: '18px',
            padding: '16px 20px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(20, 184, 166, 0.1))',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-glass)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase' }}>CONVERTED TARGET RESULT</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
                {convertedResult.time}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {convertedResult.date}
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              DST Automatically Applied
            </div>
          </div>
        )}
      </div>

      {/* WORLD CLOCK DASHBOARD GRID */}
      <div>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={18} color="var(--accent-primary)" />
          <span>Popular Global Support Timezones (Live Clocks)</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
          {worldClocks.map(tz => (
            <div key={tz.code} className="card-glass" style={{ padding: '16px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{tz.code}</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {tz.name}
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                {tz.timeStr}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                {tz.dateStr}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
