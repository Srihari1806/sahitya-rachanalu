import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { loadHouse, saveHouse } from '../lib/storage.js';
import { typewriterLines } from '../data/content.js';
import { dataService } from '../services/dataService.js';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient.js';

const HouseCtx = createContext(null);

const TYPE_SPEED = 70;
const LINE_PAUSE = 2800;

function pageFromPath(path) {
  const p = path.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
  if (!p) return 'intro';
  if (p === 'my-room' || p === 'myroom') return 'myroom';
  if (p === 'settings/connections' || p === 'connections') return 'connections';
  if (p === 'library') return 'library';
  if (p === 'admin') return 'admin';
  if (p === 'home') return 'home';
  if (p.startsWith('u/')) return 'profile';
  return p;
}

function pathFromPage(page) {
  if (page === 'intro' || page === 'home') return '/';
  if (page === 'myroom') return '/my-room';
  if (page === 'connections') return '/settings/connections';
  if (page === 'admin') return '/admin';
  if (page === 'profile') return '/u/srihari';
  return `/${page}`;
}

const initialState = {
  page: 'intro',
  lang: 'en', // 'en' | 'te'
  authModalOpen: false,
  messagingOpen: false,
  roomsOpen: false,
  accountOpen: false,
  night: false,
  profile: null,
  signName: '',
  shelf: [],
  capsules: [],
  capWhen: 'in one year',
  capText: '',
  postType: 'a love letter',
  postText: '',
  postSealed: false,
  cafeText: '',
  cafeMsg: '',
  cafePosts: [],
  drawerOpen: false,
  vinyl: true,
  cassette: false,
  ink: true,
  vinylRoom: false,
  inkColor: '#2f2a24',
  openLetter: -1,
  scribble: { skin: 0, hair: 0, eyes: 0, mouth: 0, extra: 0 },
  openBook: null,
  secretLine: '',
  savedMsg: '',
  userText: '',
  typed: '',
  lineIdx: 3,
  doneLines: typewriterLines.slice(0, 3),
  dialogues: [],
  dialogueEmo: 'all',
  dlgText: '',
  dlgFrom: '',
  dlgEmo: '❤️',
  tickets: []
};

export function HouseProvider({ children }) {
  const [state, setState] = useState(() => {
    const initialPage = typeof window !== 'undefined' ? pageFromPath(window.location.pathname) : 'intro';
    return { ...initialState, page: initialPage };
  });

  const flashTimer = useRef(null);
  const typeTimer = useRef(null);

  const update = useCallback((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  // Hydrate persisted fields and current profile
  useEffect(() => {
    async function hydrate() {
      const saved = loadHouse();
      const currentProf = await dataService.getCurrentProfile();

      setState((s) => ({
        ...s,
        profile: currentProf ? { name: currentProf.display_name, ...currentProf } : (saved.profile || null),
        shelf: saved.shelf || [],
        capsules: saved.capsules || [],
        cafeText: saved.cafeDraft || '',
        night: !!saved.night,
        dialogues: saved.dialogues || [],
        tickets: saved.tickets || [],
        cafePosts: saved.cafePosts || []
      }));
    }
    hydrate();
  }, []);

  // Supabase Auth listener if configured
  useEffect(() => {
    if (isSupabaseConfigured() && supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
          const profile = await dataService.getCurrentProfile();
          setState((s) => ({
            ...s,
            profile: profile ? { name: profile.display_name, ...profile } : { name: session.user.email.split('@')[0] }
          }));
        } else {
          setState((s) => ({ ...s, profile: null }));
        }
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  // Sync browser back/forward buttons
  useEffect(() => {
    function onPopState() {
      const p = pageFromPath(window.location.pathname);
      setState((s) => ({ ...s, page: p }));
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Persist state subset
  useEffect(() => {
    saveHouse({
      profile: state.profile,
      shelf: state.shelf,
      capsules: state.capsules,
      cafeDraft: state.cafeText,
      night: state.night,
      dialogues: state.dialogues,
      tickets: state.tickets,
      cafePosts: state.cafePosts
    });
  }, [state.profile, state.shelf, state.capsules, state.cafeText, state.night, state.dialogues, state.tickets, state.cafePosts]);

  // Typewriter demo loop
  useEffect(() => {
    function tick() {
      setState((s) => {
        const line = typewriterLines[s.lineIdx % typewriterLines.length];
        if (s.typed.length < line.t.length) {
          typeTimer.current = setTimeout(tick, TYPE_SPEED);
          return { ...s, typed: line.t.slice(0, s.typed.length + 1) };
        }
        typeTimer.current = setTimeout(tick, LINE_PAUSE);
        return {
          ...s,
          doneLines: [...s.doneLines, line].slice(-5),
          typed: '',
          lineIdx: s.lineIdx + 1
        };
      });
    }
    typeTimer.current = setTimeout(tick, TYPE_SPEED);
    return () => clearTimeout(typeTimer.current);
  }, []);

  const go = useCallback((id, push = true) => {
    update({ page: id, roomsOpen: false, accountOpen: false });
    if (push && typeof window !== 'undefined') {
      const targetPath = pathFromPage(id);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    window.scrollTo(0, 0);
  }, [update]);

  const flashMsg = useCallback(() => {
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => update({ savedMsg: '' }), 2600);
  }, [update]);

  const addToShelf = useCallback((room, text) => {
    const t = (text || '').trim();
    if (!t) {
      update({ savedMsg: 'write something first ~' });
      flashMsg();
      return;
    }
    setState((s) => ({
      ...s,
      shelf: [{ room, text: t.slice(0, 500), date: new Date().toLocaleDateString('en-GB') }, ...s.shelf].slice(0, 30),
      savedMsg: 'kept safely on your shelf ✓'
    }));
    flashMsg();
  }, [flashMsg, update]);

  const toggleNight = useCallback(() => update((s) => ({ night: !s.night })), [update]);
  const toggleRooms = useCallback(() => update((s) => ({ roomsOpen: !s.roomsOpen, accountOpen: false })), [update]);
  const toggleAccount = useCallback(() => update((s) => ({ accountOpen: !s.accountOpen, roomsOpen: false })), [update]);
  const toggleLanguage = useCallback(() => update((s) => ({ lang: s.lang === 'en' ? 'te' : 'en' })), [update]);
  const toggleMessaging = useCallback(() => update((s) => ({ messagingOpen: !s.messagingOpen })), [update]);
  const openAuth = useCallback(() => update({ authModalOpen: true, accountOpen: false }), [update]);
  const closeAuth = useCallback(() => update({ authModalOpen: false }), [update]);

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured() && supabase) {
      await supabase.auth.signOut();
    }
    update({ profile: null });
  }, [update]);

  const removeShelfItem = useCallback((index) => {
    setState((s) => ({ ...s, shelf: s.shelf.filter((_, i) => i !== index) }));
  }, []);

  useEffect(() => () => clearTimeout(flashTimer.current), []);

  const value = {
    state,
    update,
    go,
    addToShelf,
    flashMsg,
    toggleNight,
    toggleRooms,
    toggleAccount,
    toggleLanguage,
    toggleMessaging,
    openAuth,
    closeAuth,
    signOut,
    removeShelfItem
  };

  return <HouseCtx.Provider value={value}>{children}</HouseCtx.Provider>;
}

export function useHouse() {
  const ctx = useContext(HouseCtx);
  if (!ctx) throw new Error('useHouse must be used within HouseProvider');
  return ctx;
}
