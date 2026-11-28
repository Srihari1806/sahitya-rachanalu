import React from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { wings } from '../data/content.js';
import { getTranslation } from '../lib/i18n.js';

export default function Header() {
  const {
    state,
    update,
    go,
    toggleRooms,
    toggleAccount,
    toggleNight,
    toggleLanguage,
    toggleMessaging,
    openAuth,
    signOut,
    removeShelfItem
  } = useHouse();

  const { profile, roomsOpen, accountOpen, shelf, night, lang } = state;

  return (
    <header className="site-header">
      <button className="brand" onClick={() => go('home')}>
        <span className="brand-telugu">సాహిత్య రచనలు</span>
        <span className="brand-sub">SAHITYA RACHANALU</span>
      </button>

      <nav className="nav">
        <button className="nav-btn" onClick={() => go('home')}>
          {getTranslation('nav_home', lang)}
        </button>

        <button className="nav-btn" onClick={toggleRooms}>
          {getTranslation('nav_rooms', lang)} ▾
        </button>

        <button className="nav-btn" onClick={() => go('library')}>
          {getTranslation('nav_library', lang)}
        </button>

        {profile && (
          <button className="nav-btn" onClick={() => go('myroom')} style={{ color: 'var(--accent)', fontWeight: 600 }}>
            {getTranslation('nav_my_room', lang)}
          </button>
        )}

        <button
          className="nav-btn"
          onClick={toggleMessaging}
          title="Letters & Conversations"
          style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <span>✉️</span>
          <span style={{ fontSize: '11px' }}>SALON</span>
        </button>

        <button
          className="nav-btn nav-btn-pill"
          onClick={toggleLanguage}
          title="Switch Language (English / తెలుగు)"
          style={{ fontSize: '11px', padding: '5px 10px', minWidth: '42px' }}
        >
          {lang === 'en' ? 'తెలుగు' : 'EN'}
        </button>

        <button
          className="nav-btn nav-btn-pill"
          onClick={toggleNight}
          style={{ fontSize: '11px', padding: '5px 12px' }}
        >
          {night ? getTranslation('nav_day', lang) : getTranslation('nav_night', lang)}
        </button>

        <button
          className="nav-btn-account"
          onClick={profile ? toggleAccount : openAuth}
        >
          {profile ? (profile.display_name || profile.name || 'Writer').split(' ')[0].toUpperCase() : getTranslation('nav_signin', lang)}
        </button>

        {/* Rooms Dropdown Menu */}
        {roomsOpen && (
          <div className="dropdown-panel rooms-panel">
            {wings.map((wing) => (
              <div className="rooms-wing" key={wing.name}>
                <div className="rooms-wing-name">{wing.name}</div>
                {wing.rooms.map((room) => (
                  <button key={room.id} className="rooms-room-link" onClick={() => go(room.id)}>
                    {room.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Account & Writing Desk Dropdown */}
        {accountOpen && profile && (
          <div className="dropdown-panel account-panel">
            <div className="profile-row" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="profile-avatar" style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'var(--accent)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-serif)', fontSize: '18px'
              }}>
                {(profile.display_name || profile.name || 'W').charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="profile-name" style={{ fontWeight: 600 }}>{profile.display_name || profile.name}</div>
                <div className="profile-tag" style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
                  RESIDENT WRITER
                </div>
              </div>
            </div>

            {/* Desk Shortcuts */}
            <div style={{
              display: 'flex', flexDirection: 'column', gap: '6px',
              margin: '14px 0', padding: '10px 0',
              borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)'
            }}>
              <button
                className="btn-outline"
                style={{ width: '100%', fontSize: '11px', padding: '6px', textAlign: 'left' }}
                onClick={() => go('myroom')}
              >
                🏠 ENTER MY ROOM
              </button>
              <button
                className="btn-outline"
                style={{ width: '100%', fontSize: '11px', padding: '6px', textAlign: 'left' }}
                onClick={() => go('connections')}
              >
                📁 CONNECTIONS CABINET
              </button>
              <button
                className="btn-outline"
                style={{ width: '100%', fontSize: '11px', padding: '6px', textAlign: 'left' }}
                onClick={() => go('profile')}
              >
                📜 VIEW CREATOR CARD (/u/{profile.username || 'srihari'})
              </button>
            </div>

            <div className="shelf-title" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '1px', color: 'var(--muted-2)' }}>
              MY SHELF ({shelf.length})
            </div>
            {shelf.length === 0 && (
              <div className="shelf-empty" style={{ fontStyle: 'italic', fontSize: '13px', color: 'var(--muted)', margin: '8px 0' }}>
                nothing saved yet — look for “save to my shelf” in the rooms.
              </div>
            )}
            {shelf.map((sv, i) => (
              <div className="shelf-item" key={i}>
                <div className="shelf-item-head"><span>{sv.room}</span><span>{sv.date}</span></div>
                <div className="shelf-item-snippet">{sv.text.length > 84 ? sv.text.slice(0, 84) + '…' : sv.text}</div>
                <button className="shelf-item-remove" onClick={() => removeShelfItem(i)}>discard</button>
              </div>
            ))}

            <button className="leave-desk-btn" onClick={signOut} style={{ marginTop: '16px' }}>
              LEAVE THE DESK
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
