import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

export default function AdminPanel() {
  const { go } = useHouse();
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' | 'moderation' | 'monitoring' | 'settings'
  const [stats, setStats] = useState({
    totalResidents: 142,
    activeRooms: 7,
    memoriesPreserved: 384,
    publicCreations: 92,
    pendingReports: 2
  });

  const [reports, setReports] = useState([
    {
      id: 'rep-01',
      target: 'Communal Line: "test line..."',
      reason: 'Suspected spam / off-topic testing',
      reporter: 'Resident Kavya',
      status: 'pending',
      date: '16·09·2026'
    },
    {
      id: 'rep-02',
      target: 'Public Story: "Untitled"',
      reason: 'Broken character encoding in Telugu script',
      reporter: 'Resident Rahul',
      status: 'pending',
      date: '15·09·2026'
    }
  ]);

  function handleDismiss(id) {
    setReports((prev) => prev.filter((r) => r.id !== id));
  }

  function handleRemoveContent(id) {
    setReports((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="room-page admin-page" data-screen-label="Admin Moderation">
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '28px',
          flexWrap: 'wrap', gap: '14px'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--accent)' }}>
              INTERNAL PLATFORM OPERATION &amp; MODERATION
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', margin: '4px 0', color: 'var(--ink)' }}>
              House Operations &amp; Moderation
            </h2>
            <p style={{ fontStyle: 'italic', fontSize: '14px', color: 'var(--ink-soft)', margin: 0 }}>
              Operates solely for abuse prevention, moderation, and system health. Admin accounts receive zero public privilege or founder badges.
            </p>
          </div>
          <button className="btn-outline" onClick={() => go('myroom')} style={{ fontSize: '12px' }}>
            ← RETURN TO MY ROOM
          </button>
        </div>

        {/* Metrics Bar */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '14px', marginBottom: '32px'
        }}>
          <div style={{ background: 'var(--paper-cream)', border: '1px solid var(--border)', padding: '16px', borderRadius: '4px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 600, fontFamily: 'var(--font-serif)', color: 'var(--accent)' }}>
              {stats.totalResidents}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
              RESIDENT ACCOUNTS
            </div>
          </div>

          <div style={{ background: 'var(--paper-cream)', border: '1px solid var(--border)', padding: '16px', borderRadius: '4px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 600, fontFamily: 'var(--font-serif)', color: 'var(--gold)' }}>
              {stats.activeRooms}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
              SEVEN ROOMS ACTIVE
            </div>
          </div>

          <div style={{ background: 'var(--paper-cream)', border: '1px solid var(--border)', padding: '16px', borderRadius: '4px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 600, fontFamily: 'var(--font-serif)', color: 'var(--green)' }}>
              {stats.memoriesPreserved}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
              MEMORIES IN DRAWERS
            </div>
          </div>

          <div style={{ background: 'var(--paper-cream)', border: '1px solid var(--border)', padding: '16px', borderRadius: '4px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 600, fontFamily: 'var(--font-serif)', color: 'var(--red)' }}>
              {reports.length}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
              PENDING REPORTS
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <button
            className={`pill-outline-gold ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
            style={{ fontSize: '12px' }}
          >
            📋 FLAGGED CONTENT &amp; REPORTS ({reports.length})
          </button>
          <button
            className={`pill-outline-gold ${activeTab === 'monitoring' ? 'active' : ''}`}
            onClick={() => setActiveTab('monitoring')}
            style={{ fontSize: '12px' }}
          >
            🛡️ INTEGRATION HEALTH &amp; RLS AUDIT
          </button>
        </div>

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border-2)',
            borderRadius: '4px', padding: '24px'
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '14px' }}>
              COMMUNITY REPORTS QUEUE
            </div>

            {reports.length === 0 ? (
              <div style={{ fontStyle: 'italic', color: 'var(--muted)', padding: '24px 0', textAlign: 'center' }}>
                All reports reviewed. The house is calm.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {reports.map((r) => (
                  <div
                    key={r.id}
                    style={{
                      background: '#fffaf0', border: '1px solid var(--border)',
                      borderRadius: '3px', padding: '16px', display: 'flex',
                      justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px'
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--ink)' }}>
                        {r.target}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--red)', marginTop: '2px' }}>
                        Reason: {r.reason}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>
                        Reported by {r.reporter} · {r.date}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="btn-outline"
                        style={{ fontSize: '11px', padding: '6px 12px' }}
                        onClick={() => handleDismiss(r.id)}
                      >
                        Dismiss Report
                      </button>
                      <button
                        className="btn-solid-sm"
                        style={{ background: 'var(--red)', fontSize: '11px', padding: '6px 12px' }}
                        onClick={() => handleRemoveContent(r.id)}
                      >
                        Flag &amp; Hide Content
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Integration Monitoring */}
        {activeTab === 'monitoring' && (
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border-2)',
            borderRadius: '4px', padding: '24px'
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '14px' }}>
              SYSTEM ARCHITECTURE STATUS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f5ecd6', borderRadius: '3px' }}>
                <span>POSTGRESQL ROW LEVEL SECURITY (RLS)</span>
                <span style={{ color: 'var(--green)' }}>ACTIVE &amp; ENFORCED ✓</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f5ecd6', borderRadius: '3px' }}>
                <span>TMDB CINEMA METADATA CATALOG</span>
                <span style={{ color: 'var(--green)' }}>ONLINE (LETTERBOXD DECOUPLED) ✓</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f5ecd6', borderRadius: '3px' }}>
                <span>SPOTIFY OAUTH REFERENCE ENGINE</span>
                <span style={{ color: 'var(--green)' }}>ACTIVE ✓</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f5ecd6', borderRadius: '3px' }}>
                <span>STORAGE BUCKETS ENCRYPTION</span>
                <span style={{ color: 'var(--green)' }}>PRIVATE BY DEFAULT ✓</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
