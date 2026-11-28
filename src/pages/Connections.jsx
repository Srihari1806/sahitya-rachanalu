import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

const PROVIDER_METADATA = {
  spotify: {
    name: 'Spotify',
    telugu: 'సంగీతం',
    icon: '🎵',
    color: '#1DB954',
    bg: '#f0f9f3',
    desc: 'Brings soundtracks, recently played songs and playlists into your Listening Room without duplicating audio files.',
    availableScopes: ['Recently Played', 'Saved Tracks', 'Playlists', 'Current Playback'],
    policyNote: 'Only authorized references and playback links are retained. Audio is streamed directly via Spotify.'
  },
  tmdb: {
    name: 'Cinema Catalog (TMDB)',
    telugu: 'చలనచిత్ర సూచిక',
    icon: '🎬',
    color: '#01b4e4',
    bg: '#f1f8fc',
    desc: 'Powers film searches, posters, directors, and genres for your personal Cinema Diary. Completely independent of Letterboxd.',
    availableScopes: ['Movie Search', 'TV Catalog', 'Cast & Credits', 'Posters & Backdrops'],
    policyNote: 'Metadata is cached locally to respect TMDB attribution guidelines.'
  },
  pinterest: {
    name: 'Pinterest Inspirations',
    telugu: 'చిత్ర సూచిక',
    icon: '📌',
    color: '#E60023',
    bg: '#fdf3f4',
    desc: 'Import dream journeys, visual themes and pins to attach directly to your Scrapbooks and Memories.',
    availableScopes: ['User Profile', 'Boards', 'Selected Pins'],
    policyNote: 'Pins remain external visual references with source attribution.'
  },
  notion: {
    name: 'Notion Desks',
    telugu: 'రాత పుటలు',
    icon: '📝',
    color: '#2f2a24',
    bg: '#f7f6f4',
    desc: 'Selectively import drafts, wanderer logs and reading lists into Sahitya Journals and Memories.',
    availableScopes: ['Selected Pages', 'Databases'],
    policyNote: 'No full workspace scraping. You choose exactly which pages to invite into the house.'
  },
  x: {
    name: 'X (Formerly Twitter)',
    telugu: 'వాక్యాలు',
    icon: '𝕏',
    color: '#14171A',
    bg: '#f5f5f7',
    desc: 'Save meaningful lines, book discussions and threads into your personal writing shelf.',
    availableScopes: ['Public Profile', 'Saved Posts', 'Media References'],
    policyNote: 'Operates only within officially authorized read capabilities.'
  },
  instagram: {
    name: 'Instagram Media',
    telugu: 'చిత్రాలు',
    icon: '📷',
    color: '#E1306C',
    bg: '#fcf2f6',
    desc: 'Connect supported creator or professional media to enrich your Photo Booth and Memory Graph.',
    availableScopes: ['Profile', 'Media References'],
    policyNote: 'Requires supported official Meta account types. No private scraping.'
  }
};

export default function Connections() {
  const { go } = useHouse();
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncingProvider, setSyncingProvider] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'connected' | 'sources'
  const [disconnectModal, setDisconnectModal] = useState(null);

  useEffect(() => {
    async function loadData() {
      const conns = await dataService.getExternalConnections();
      setConnections(conns);
      setLoading(false);
    }
    loadData();
  }, []);

  async function handleSyncNow(provider) {
    setSyncingProvider(provider);
    setTimeout(async () => {
      await dataService.updateExternalConnection(provider, {
        last_synced_at: new Date().toISOString(),
        status: 'connected'
      });
      const updated = await dataService.getExternalConnections();
      setConnections(updated);
      setSyncingProvider(null);
    }, 1200);
  }

  async function handleConnect(provider) {
    setSyncingProvider(provider);
    setTimeout(async () => {
      await dataService.updateExternalConnection(provider, {
        status: 'connected',
        provider_username: 'Authorized Resident',
        last_synced_at: new Date().toISOString()
      });
      const updated = await dataService.getExternalConnections();
      setConnections(updated);
      setSyncingProvider(null);
    }, 800);
  }

  async function confirmDisconnect() {
    if (!disconnectModal) return;
    const provider = disconnectModal;
    await dataService.updateExternalConnection(provider, {
      status: 'disconnected',
      provider_username: null,
      last_synced_at: null
    });
    const updated = await dataService.getExternalConnections();
    setConnections(updated);
    setDisconnectModal(null);
  }

  return (
    <div className="room-page connections-page" data-screen-label="Connections Cabinet">
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>

        {/* Vintage Archive Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '28px',
          flexWrap: 'wrap', gap: '16px'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--accent)' }}>
              CORRESPONDENCE &amp; ARCHIVE CABINET · అనుసంధానాలు
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 38px)', margin: '4px 0', color: 'var(--ink)' }}>
              The Connections Cabinet
            </h2>
            <p style={{ fontStyle: 'italic', fontSize: '16px', color: 'var(--ink-soft)', margin: '4px 0 0' }}>
              External services are only material. Sahitya Rachanalu is the home where you give them meaning.
            </p>
          </div>

          <button className="btn-outline" onClick={() => go('myroom')} style={{ fontSize: '12px', padding: '8px 16px' }}>
            ← RETURN TO MY ROOM
          </button>
        </div>

        {/* Cabinet Drawers (Provider Cards) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {Object.entries(PROVIDER_METADATA).map(([providerKey, meta]) => {
            const conn = connections.find((c) => c.provider === providerKey) || { status: 'disconnected' };
            const isConnected = conn.status === 'connected';
            const isSyncing = syncingProvider === providerKey;

            return (
              <div
                key={providerKey}
                style={{
                  background: 'var(--paper-cream)',
                  border: '1px solid var(--border-2)',
                  borderRadius: '4px',
                  padding: '24px',
                  boxShadow: '0 8px 24px rgba(47,42,36,0.08)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  position: 'relative'
                }}
              >
                <div>
                  {/* Card Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '24px' }}>{meta.icon}</span>
                      <div>
                        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 600, color: 'var(--ink)' }}>
                          {meta.name}
                        </div>
                        <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '14px', color: 'var(--gold)' }}>
                          {meta.telugu}
                        </div>
                      </div>
                    </div>

                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '1px',
                      padding: '3px 8px', borderRadius: '3px',
                      background: isConnected ? '#e2f0e7' : '#f0ece3',
                      color: isConnected ? 'var(--green)' : 'var(--muted)',
                      border: `1px solid ${isConnected ? '#b8dec5' : 'var(--border)'}`
                    }}>
                      {isConnected ? 'CONNECTED ●' : 'NOT CONNECTED'}
                    </span>
                  </div>

                  <p style={{
                    fontSize: '14px', lineHeight: '1.6', color: 'var(--ink-soft)',
                    margin: '0 0 16px'
                  }}>
                    {meta.desc}
                  </p>

                  {/* Account / Sync State */}
                  {isConnected && (
                    <div style={{
                      background: '#faf6eb', border: '1px dashed var(--border)',
                      padding: '10px 14px', borderRadius: '3px', marginBottom: '16px',
                      fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted-2)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span>ACCOUNT:</span>
                        <strong style={{ color: 'var(--ink)' }}>{conn.provider_username || 'Active Resident'}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>LAST SYNC:</span>
                        <span>{conn.last_synced_at ? new Date(conn.last_synced_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}</span>
                      </div>
                    </div>
                  )}

                  {/* Scopes hint */}
                  <div style={{ marginBottom: '18px' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px', marginBottom: '6px' }}>
                      PERMITTED CAPABILITIES:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {meta.availableScopes.map((scope) => (
                        <span
                          key={scope}
                          style={{
                            fontSize: '11px', fontFamily: 'var(--font-mono)',
                            padding: '2px 6px', background: '#ede3cd', borderRadius: '2px', color: 'var(--ink)'
                          }}
                        >
                          ✓ {scope}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {isConnected ? (
                    <>
                      <button
                        className="btn-solid-sm"
                        style={{ fontSize: '11px', padding: '6px 12px' }}
                        onClick={() => handleSyncNow(providerKey)}
                        disabled={isSyncing}
                      >
                        {isSyncing ? 'SYNCING…' : 'SYNC NOW ⟳'}
                      </button>
                      <button
                        style={{
                          background: 'none', border: 'none', color: 'var(--red)',
                          fontSize: '11px', fontFamily: 'var(--font-mono)', cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                        onClick={() => setDisconnectModal(providerKey)}
                      >
                        disconnect
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn-outline"
                      style={{ width: '100%', fontSize: '11px', padding: '8px' }}
                      onClick={() => handleConnect(providerKey)}
                      disabled={isSyncing}
                    >
                      {isSyncing ? 'AUTHORIZING…' : `AUTHORIZE ${meta.name.toUpperCase()} →`}
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* Privacy & Legal Box */}
        <div style={{
          marginTop: '36px', padding: '20px 24px',
          background: '#f8f0de', border: '1px solid var(--border-2)',
          borderRadius: '4px', fontStyle: 'italic', fontSize: '13px',
          lineHeight: '1.7', color: 'var(--muted-2)'
        }}>
          <strong style={{ fontFamily: 'var(--font-serif)', fontStyle: 'normal', color: 'var(--ink)' }}>
            Strict Privacy &amp; Legal Stance:
          </strong>{' '}
          Sahitya Rachanalu never stores plaintext passwords, scrapes personal accounts, or accesses data without explicit OAuth authorization. When you disconnect a provider, all synchronization halts immediately.
        </div>

      </div>

      {/* Disconnect Confirmation Modal */}
      {disconnectModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(24, 20, 38, 0.75)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border)',
            padding: '30px', maxWidth: '420px', width: '100%', borderRadius: '4px'
          }}>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 10px', color: 'var(--ink)' }}>
              Disconnect {PROVIDER_METADATA[disconnectModal]?.name}?
            </h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--ink-soft)', margin: '0 0 20px' }}>
              Stored credentials will be purged and synchronization will halt immediately. Any items you have already attached to your Memories will remain safe in your archive.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setDisconnectModal(null)}>CANCEL</button>
              <button className="btn-solid-sm" style={{ background: 'var(--red)' }} onClick={confirmDisconnect}>
                YES, DISCONNECT
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
