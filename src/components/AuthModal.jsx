import React, { useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient.js';

export default function AuthModal({ isOpen, onClose }) {
  const { state, update, go } = useHouse();
  const [tab, setTab] = useState('signin'); // 'signin' | 'signup' | 'magic' | 'onboarding'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [penName, setPenName] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  async function handleGoogleSignIn() {
    setLoading(true);
    setStatusMsg('');
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: window.location.origin }
        });
        if (error) throw error;
      } catch (err) {
        setStatusMsg(err.message || 'Google sign-in error');
      } finally {
        setLoading(false);
      }
    } else {
      // Local fallback
      setTimeout(() => {
        const name = penName.trim() || 'Resident Writer';
        const profile = {
          id: 'resident-user-001',
          name,
          display_name: name,
          username: name.toLowerCase().replace(/\s+/g, '_')
        };
        update({ profile, accountOpen: false });
        setTab('onboarding');
        setLoading(false);
      }, 400);
    }
  }

  async function handleEmailAuth(isSignUp) {
    setLoading(true);
    setStatusMsg('');
    if (!email.includes('@')) {
      setStatusMsg('Please enter a valid email address');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setStatusMsg('Passphrase must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (isSupabaseConfigured() && supabase) {
      try {
        if (isSignUp) {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { display_name: penName.trim() || email.split('@')[0] }
            }
          });
          if (error) throw error;
          setStatusMsg('Welcome! Check your email or enter your room.');
          setTab('onboarding');
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) throw error;
          onClose();
          go('myroom');
        }
      } catch (err) {
        setStatusMsg(err.message || 'Authentication error');
      } finally {
        setLoading(false);
      }
    } else {
      // Local fallback
      setTimeout(() => {
        const name = penName.trim() || email.split('@')[0] || 'Resident Writer';
        const profile = {
          id: 'resident-user-001',
          name,
          display_name: name,
          username: name.toLowerCase().replace(/\s+/g, '_')
        };
        update({ profile });
        if (isSignUp) {
          setTab('onboarding');
        } else {
          onClose();
          go('myroom');
        }
        setLoading(false);
      }, 400);
    }
  }

  function finishOnboarding() {
    onClose();
    go('myroom');
  }

  return (
    <div className="modal-backdrop" onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'rgba(24, 20, 38, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px'
    }}>
      <div
        className="auth-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '440px',
          background: 'var(--paper-cream)',
          border: '1px solid var(--border-2)',
          boxShadow: '0 24px 60px rgba(47,42,36,0.35)',
          borderRadius: '4px',
          padding: '36px 32px',
          position: 'relative',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 28px, rgba(160,120,100,0.06) 28px 29px)'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '16px', right: '18px',
            background: 'none', border: 'none',
            fontSize: '18px', color: 'var(--muted)', cursor: 'pointer'
          }}
        >
          ✕
        </button>

        {tab === 'onboarding' ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--accent)' }}>
              A HOUSE FOR THE THINGS WORTH KEEPING
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', margin: '14px 0 6px', color: 'var(--ink)' }}>
              Welcome to Sahitya Rachanalu.
            </h3>
            <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '20px', color: 'var(--gold)', marginBottom: '14px' }}>
              ఇది నీ గది
            </div>
            <p style={{ fontStyle: 'italic', fontSize: '16px', color: 'var(--ink-soft)', lineHeight: '1.7', margin: '0 0 24px' }}>
              "Every house begins with an empty desk and an open window. What will you keep here?"
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                className="btn-solid"
                style={{ width: '100%', padding: '12px' }}
                onClick={finishOnboarding}
              >
                ENTER MY ROOM →
              </button>
              <button
                style={{
                  background: 'none', border: 'none',
                  fontFamily: 'var(--font-mono)', fontSize: '12px',
                  color: 'var(--muted)', cursor: 'pointer', padding: '6px'
                }}
                onClick={finishOnboarding}
              >
                skip for now, wander freely
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '22px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--muted-3)' }}>
                THE WRITING DESK
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', margin: '6px 0 2px', color: 'var(--ink)' }}>
                {tab === 'signin' ? 'Welcome Back' : 'Claim Your Room'}
              </h3>
              <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '16px', color: 'var(--gold)' }}>
                {tab === 'signin' ? 'మీ గది మీ కోసం వేచి ఉంది' : 'కొత్త నివాసి'}
              </div>
            </div>

            {/* Google OAuth */}
            <button
              className="google-btn"
              style={{ width: '100%', justifyContent: 'center', marginBottom: '18px' }}
              onClick={handleGoogleSignIn}
              disabled={loading}
            >
              <span className="google-g" style={{ fontWeight: 'bold', marginRight: '8px' }}>G</span>
              CONTINUE WITH GOOGLE
            </button>

            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px', margin: '16px 0',
              color: 'var(--muted-3)', fontSize: '11px', fontFamily: 'var(--font-mono)', letterSpacing: '1px'
            }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              OR WITH PEN &amp; INK
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            {tab === 'signup' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                  PEN NAME / DISPLAY NAME
                </label>
                <input
                  className="account-input"
                  style={{ width: '100%' }}
                  placeholder="e.g. Srihari, Ananya..."
                  value={penName}
                  onChange={(e) => setPenName(e.target.value)}
                />
              </div>
            )}

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                EMAIL ADDRESS
              </label>
              <input
                className="account-input"
                style={{ width: '100%' }}
                type="email"
                placeholder="writer@courtyard.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                PASSPHRASE
              </label>
              <input
                className="account-input"
                style={{ width: '100%' }}
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {statusMsg && (
              <div style={{
                fontSize: '13px', fontStyle: 'italic',
                color: statusMsg.includes('error') || statusMsg.includes('must') ? 'var(--red)' : 'var(--green)',
                marginBottom: '14px', textAlign: 'center'
              }}>
                {statusMsg}
              </div>
            )}

            <button
              className="btn-solid"
              style={{ width: '100%', padding: '12px', marginBottom: '16px' }}
              onClick={() => handleEmailAuth(tab === 'signup')}
              disabled={loading}
            >
              {loading ? 'OPENING THE DOOR…' : (tab === 'signin' ? 'ENTER MY ROOM' : 'CLAIM MY KEY')}
            </button>

            <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--muted-2)' }}>
              {tab === 'signin' ? (
                <span>
                  First time in this house?{' '}
                  <button
                    onClick={() => { setTab('signup'); setStatusMsg(''); }}
                    style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', font: 'inherit' }}
                  >
                    Claim a room
                  </button>
                </span>
              ) : (
                <span>
                  Already hold a key?{' '}
                  <button
                    onClick={() => { setTab('signin'); setStatusMsg(''); }}
                    style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', font: 'inherit' }}
                  >
                    Sign in here
                  </button>
                </span>
              )}
            </div>

            <p style={{
              margin: '20px 0 0', fontSize: '11px', color: 'var(--muted)',
              textAlign: 'center', fontStyle: 'italic', lineHeight: '1.5'
            }}>
              Your work is private by default. Nothing enters the public library without your wax seal.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
