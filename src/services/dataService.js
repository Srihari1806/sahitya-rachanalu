// ==============================================================================
// SAHITYA RACHANALU — DUAL-MODE DATA SERVICE
// Seamlessly delegates to Supabase PostgreSQL when credentials exist,
// or executes on a persistent local relational engine when offline.
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabaseClient.js';

// Local storage keys
const LOCAL_STORAGE_KEY = 'sr_local_db_v2';

function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getLocalDB() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading local db:', e);
  }
  return seedInitialLocalDB();
}

function saveLocalDB(db) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db));
  } catch (e) {
    console.warn('LocalStorage quota or unavailable:', e);
  }
}

function seedInitialLocalDB() {
  const defaultProfile = {
    id: 'resident-user-001',
    username: 'srihari',
    display_name: 'Srihari',
    avatar_url: null,
    bio: 'Writer, listener, keeping memories between the pages of old Hyderabad.',
    preferred_language: 'en',
    is_public: true,
    role: 'resident',
    created_at: new Date().toISOString()
  };

  const seedMemoryId = generateUUID();
  const seedJournalId = generateUUID();
  const seedPhotoId = generateUUID();
  const seedMovieId = generateUUID();

  const db = {
    profiles: { [defaultProfile.id]: defaultProfile },
    currentUserId: defaultProfile.id,
    memories: [
      {
        id: seedMemoryId,
        user_id: defaultProfile.id,
        title: 'Monsoon Evening near Charminar',
        description: 'Hot chai under the bakery awning while the rain read the street out loud.',
        memory_date: '2026-07-14',
        location: 'Old Hyderabad',
        cover_media_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
        visibility: 'public',
        is_archived: false,
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
      }
    ],
    memory_links: [
      {
        id: generateUUID(),
        memory_id: seedMemoryId,
        entity_type: 'journal',
        entity_id: seedJournalId,
        relationship: 'written reflection',
        created_at: new Date().toISOString()
      },
      {
        id: generateUUID(),
        memory_id: seedMemoryId,
        entity_type: 'photo',
        entity_id: seedPhotoId,
        relationship: 'monsoon window',
        created_at: new Date().toISOString()
      },
      {
        id: generateUUID(),
        memory_id: seedMemoryId,
        entity_type: 'movie',
        entity_id: seedMovieId,
        relationship: 'comfort film watched that night',
        created_at: new Date().toISOString()
      }
    ],
    journal_entries: [
      {
        id: seedJournalId,
        user_id: defaultProfile.id,
        title: 'Rain on the Tin Roof',
        template: 'rainy_evening',
        mood: '🌧️ Nostalgic',
        body: 'The chai glass was too hot to hold with bare fingers, so we wrapped it in the paper napkin where I had written the opening line of chapter two. By the third sip, the rain had turned the cobblestones to glass.',
        photos: [],
        audio_url: null,
        location: 'Old City, Hyderabad',
        tags: ['monsoon', 'writing', 'tea'],
        visibility: 'public',
        is_archived: false,
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
      }
    ],
    letters: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        letter_type: 'friendship',
        recipient: 'To an old schoolmate',
        greeting: 'My dear friend —',
        body: 'We never did find that cassette we buried beneath the banyan tree behind the cricket nets. Perhaps it is still playing side B to the worms.',
        ps: 'Write back if you still remember the chorus.',
        seal_color: '#9c3d2e',
        unlock_date: null,
        unlock_condition: null,
        is_sealed: true,
        visibility: 'private',
        is_archived: false,
        created_at: new Date(Date.now() - 86400000 * 12).toISOString()
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        letter_type: 'open_when',
        recipient: 'Myself',
        greeting: 'Open when the ink dries —',
        body: 'If you are reading this, you probably thought you had run out of things to say. Look out the nearest window. The sky never finishes a thought.',
        ps: 'Go put the kettle on.',
        seal_color: '#3f6b52',
        unlock_date: '2026-12-31',
        unlock_condition: 'open when you feel uninspired',
        is_sealed: true,
        visibility: 'private',
        is_archived: false,
        created_at: new Date(Date.now() - 86400000 * 2).toISOString()
      }
    ],
    photos: [
      {
        id: seedPhotoId,
        user_id: defaultProfile.id,
        style: 'polaroid',
        image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
        thumbnail_url: null,
        caption: 'The monsoon window · Sandhya',
        date_stamp: '14·07·26',
        decorations_json: {},
        is_archived: false,
        created_at: new Date().toISOString()
      }
    ],
    scrapbooks: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        title: 'Ticket Stubs & Torn Corners',
        description: 'First page of train rides between Vijayawada and Hyderabad.',
        visibility: 'private',
        is_archived: false,
        pages: [
          {
            id: generateUUID(),
            page_number: 1,
            background_color: '#f6ecd6',
            elements: [
              {
                id: generateUUID(),
                element_type: 'ticket',
                x: 80,
                y: 60,
                width: 220,
                height: 110,
                rotation: -3,
                z_index: 1,
                content_json: {
                  from: 'VIJAYAWADA',
                  to: 'SECUNDERABAD',
                  seat: 'S4 42',
                  date: '12.04.1999'
                }
              },
              {
                id: generateUUID(),
                element_type: 'text',
                x: 120,
                y: 200,
                width: 240,
                height: 70,
                rotation: 1,
                z_index: 2,
                content_json: {
                  text: 'Window seat, as always. The Godavari was yellow with monsoon silt.'
                }
              }
            ]
          }
        ],
        created_at: new Date().toISOString()
      }
    ],
    time_capsules: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        title: 'Things I Hope Are Still True in One Year',
        content: 'I hope the tea stall still gives three biscuits for ten rupees, and that we still read poems before going to sleep.',
        media_urls: [],
        unlock_at: new Date(Date.now() + 86400000 * 365).toISOString(),
        is_sealed: true,
        is_archived: false,
        created_at: new Date().toISOString()
      }
    ],
    movies: [
      {
        id: seedMovieId,
        tmdb_id: 157336,
        title: 'Interstellar',
        original_title: 'Interstellar',
        release_date: '2014-11-05',
        poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
        backdrop_path: '/rAiYTnrLEHV97Yj05iWwPj2a8uh.jpg',
        overview: 'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.',
        director: 'Christopher Nolan',
        genres: ['Adventure', 'Drama', 'Science Fiction'],
        runtime: 169
      },
      {
        id: generateUUID(),
        tmdb_id: 289,
        title: 'Casablanca',
        original_title: 'Casablanca',
        release_date: '1942-11-26',
        poster_path: '/5K7cOHoay2mZusSLezBOY0Qxh8a.jpg',
        backdrop_path: '/e2WjI93c1m20e8bOa0u7cK605WJ.jpg',
        overview: 'A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.',
        director: 'Michael Curtiz',
        genres: ['Drama', 'Romance'],
        runtime: 102
      },
      {
        id: generateUUID(),
        tmdb_id: 18197,
        title: 'Mayabazar',
        original_title: 'మాయాబజార్',
        release_date: '1957-03-27',
        poster_path: '/3Yg2mN36b6B5iFk1fT01J9l3jWk.jpg',
        backdrop_path: null,
        overview: 'A timeless Telugu mythological classic portraying Balarama, Krishna, and Ghatotkacha during the Pandavas exile.',
        director: 'K. V. Reddy',
        genres: ['Fantasy', 'Comedy', 'Drama'],
        runtime: 184
      }
    ],
    cinema_entries: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        movie_id: seedMovieId,
        status: 'watched',
        rating: 5.0,
        watch_date: '2026-09-12',
        review: 'The interval scene in the cinema hall in Hyderabad when everyone held their breath during the docking sequence. You do not watch this film; you survive it alongside the soundtrack.',
        personal_tags: ['space', 'fatherhood', 'time', 'zimmer'],
        visibility: 'public',
        created_at: new Date(Date.now() - 86400000 * 4).toISOString()
      }
    ],
    cinema_collections: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        title: 'Monsoon Matinees',
        description: 'Films to watch when the balcony is wet and the lights are dimmed.',
        movie_ids: [seedMovieId],
        visibility: 'public',
        created_at: new Date().toISOString()
      }
    ],
    external_connections: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'spotify',
        provider_user_id: 'spotify_user_demo',
        provider_username: 'Srihari (Listening)',
        scopes: ['user-read-recently-played', 'user-library-read', 'playlist-read-private'],
        status: 'connected',
        last_synced_at: new Date(Date.now() - 600000).toISOString(),
        error_message: null
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'tmdb',
        provider_user_id: 'tmdb_resident',
        provider_username: 'Cinema Archive (Connected)',
        scopes: ['read-catalog', 'search'],
        status: 'connected',
        last_synced_at: new Date().toISOString(),
        error_message: null
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'pinterest',
        provider_user_id: null,
        provider_username: null,
        scopes: [],
        status: 'disconnected',
        last_synced_at: null,
        error_message: null
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'notion',
        provider_user_id: null,
        provider_username: null,
        scopes: [],
        status: 'disconnected',
        last_synced_at: null,
        error_message: null
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'x',
        provider_user_id: null,
        provider_username: null,
        scopes: [],
        status: 'disconnected',
        last_synced_at: null,
        error_message: null
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'instagram',
        provider_user_id: null,
        provider_username: null,
        scopes: [],
        status: 'disconnected',
        last_synced_at: null,
        error_message: null
      }
    ],
    external_items: [
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'spotify',
        external_id: 'spotify:track:4cOdK2wGLETKBW3PvgPWqT',
        external_type: 'track',
        title: 'Cornfield Chase',
        description: 'Hans Zimmer · Interstellar (Original Motion Picture Soundtrack)',
        url: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT',
        thumbnail_url: 'https://i.scdn.co/image/ab67616d0000b273b06e40d860d5b4d7efd035cb',
        metadata_json: { artist: 'Hans Zimmer', album: 'Interstellar OST', year: 2014 },
        imported_at: new Date().toISOString()
      },
      {
        id: generateUUID(),
        user_id: defaultProfile.id,
        provider: 'spotify',
        external_id: 'spotify:track:51pxrE4qV8iJ3HhQoJt21D',
        external_type: 'track',
        title: 'Mouna Raagam Theme',
        description: 'Ilaiyaraaja · Instrumental Classics',
        url: 'https://open.spotify.com/track/51pxrE4qV8iJ3HhQoJt21D',
        thumbnail_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80',
        metadata_json: { artist: 'Ilaiyaraaja', album: 'Mouna Raagam', year: 1986 },
        imported_at: new Date().toISOString()
      }
    ],
    conversations: [
      {
        id: 'conv-001',
        type: 'direct',
        title: 'Ananya',
        other_user: {
          id: 'user-002',
          name: 'Ananya',
          username: 'ananya',
          avatar: null,
          status: 'online'
        },
        last_message: {
          text: 'Have you listened to the new track from the listening room?',
          created_at: new Date(Date.now() - 3600000).toISOString()
        }
      }
    ],
    messages: [
      {
        id: generateUUID(),
        conversation_id: 'conv-001',
        sender_id: 'user-002',
        sender_name: 'Ananya',
        type: 'text',
        content: 'Did you finish writing that letter to yourself?',
        metadata: {},
        created_at: new Date(Date.now() - 7200000).toISOString()
      },
      {
        id: generateUUID(),
        conversation_id: 'conv-001',
        sender_id: defaultProfile.id,
        sender_name: defaultProfile.display_name,
        type: 'text',
        content: 'Sealed it with green wax. Opens in one year.',
        metadata: {},
        created_at: new Date(Date.now() - 7000000).toISOString()
      },
      {
        id: generateUUID(),
        conversation_id: 'conv-001',
        sender_id: 'user-002',
        sender_name: 'Ananya',
        type: 'text',
        content: 'Have you listened to the new track from the listening room?',
        metadata: {},
        created_at: new Date(Date.now() - 3600000).toISOString()
      }
    ]
  };

  saveLocalDB(db);
  return db;
}

// ------------------------------------------------------------------------------
// DATA SERVICE API
// ------------------------------------------------------------------------------
export const dataService = {
  // Current user / profile
  async getCurrentProfile() {
    if (isSupabaseConfigured() && supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      return data;
    }
    const db = getLocalDB();
    return db.profiles[db.currentUserId] || null;
  },

  async updateProfile(updates) {
    if (isSupabaseConfigured() && supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');
      const { data, error } = await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', user.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    }
    const db = getLocalDB();
    const current = db.profiles[db.currentUserId] || {};
    const updated = { ...current, ...updates, updated_at: new Date().toISOString() };
    db.profiles[db.currentUserId] = updated;
    saveLocalDB(db);
    return updated;
  },

  // ----------------------------------------------------------------------------
  // MEMORIES & MEMORY GRAPH
  // ----------------------------------------------------------------------------
  async getMemories(includeArchived = false) {
    if (isSupabaseConfigured() && supabase) {
      let query = supabase.from('memories').select('*').order('created_at', { ascending: false });
      if (!includeArchived) query = query.eq('is_archived', false);
      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    }
    const db = getLocalDB();
    return (db.memories || []).filter((m) => includeArchived || !m.is_archived);
  },

  async getMemoryWithLinks(memoryId) {
    if (isSupabaseConfigured() && supabase) {
      const { data: memory, error } = await supabase.from('memories').select('*').eq('id', memoryId).single();
      if (error) throw error;
      const { data: links } = await supabase.from('memory_links').select('*').eq('memory_id', memoryId);
      return { ...memory, links: links || [] };
    }
    const db = getLocalDB();
    const memory = (db.memories || []).find((m) => m.id === memoryId);
    if (!memory) return null;
    const links = (db.memory_links || []).filter((l) => l.memory_id === memoryId);

    // Hydrate connected items
    const hydratedLinks = links.map((link) => {
      let item = null;
      if (link.entity_type === 'journal') item = (db.journal_entries || []).find((j) => j.id === link.entity_id);
      else if (link.entity_type === 'photo') item = (db.photos || []).find((p) => p.id === link.entity_id);
      else if (link.entity_type === 'letter') item = (db.letters || []).find((l) => l.id === link.entity_id);
      else if (link.entity_type === 'movie') item = (db.movies || []).find((m) => m.id === link.entity_id);
      else if (link.entity_type === 'external_item') item = (db.external_items || []).find((e) => e.id === link.entity_id);
      return { ...link, item };
    });

    return { ...memory, links: hydratedLinks };
  },

  async createMemory(memoryData, linkedEntities = []) {
    const memoryId = generateUUID();
    const newMemory = {
      id: memoryId,
      user_id: 'resident-user-001',
      title: memoryData.title,
      description: memoryData.description || '',
      memory_date: memoryData.memory_date || new Date().toISOString().split('T')[0],
      location: memoryData.location || null,
      cover_media_url: memoryData.cover_media_url || null,
      visibility: memoryData.visibility || 'private',
      is_archived: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      newMemory.user_id = user?.id;
      const { data, error } = await supabase.from('memories').insert(newMemory).select().single();
      if (error) throw error;

      if (linkedEntities.length > 0) {
        const links = linkedEntities.map((link) => ({
          memory_id: memoryId,
          entity_type: link.entity_type,
          entity_id: link.entity_id,
          relationship: link.relationship || 'connected'
        }));
        await supabase.from('memory_links').insert(links);
      }
      return data;
    }

    const db = getLocalDB();
    newMemory.user_id = db.currentUserId;
    db.memories = [newMemory, ...(db.memories || [])];

    if (linkedEntities.length > 0) {
      const newLinks = linkedEntities.map((link) => ({
        id: generateUUID(),
        memory_id: memoryId,
        entity_type: link.entity_type,
        entity_id: link.entity_id,
        relationship: link.relationship || 'connected',
        created_at: new Date().toISOString()
      }));
      db.memory_links = [...(db.memory_links || []), ...newLinks];
    }

    saveLocalDB(db);
    return newMemory;
  },

  async linkEntityToMemory(memoryId, entityType, entityId, relationship = 'connected') {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('memory_links').insert({
        memory_id: memoryId,
        entity_type: entityType,
        entity_id: entityId,
        relationship
      }).select().single();
      if (error) throw error;
      return data;
    }
    const db = getLocalDB();
    const link = {
      id: generateUUID(),
      memory_id: memoryId,
      entity_type: entityType,
      entity_id: entityId,
      relationship,
      created_at: new Date().toISOString()
    };
    db.memory_links = [...(db.memory_links || []), link];
    saveLocalDB(db);
    return link;
  },

  // ----------------------------------------------------------------------------
  // JOURNALS
  // ----------------------------------------------------------------------------
  async getJournalEntries(includeArchived = false) {
    if (isSupabaseConfigured() && supabase) {
      let q = supabase.from('journal_entries').select('*').order('created_at', { ascending: false });
      if (!includeArchived) q = q.eq('is_archived', false);
      const { data, error } = await q;
      if (error) throw error;
      return data || [];
    }
    const db = getLocalDB();
    return (db.journal_entries || []).filter((j) => includeArchived || !j.is_archived);
  },

  async createJournalEntry(entry) {
    const newEntry = {
      id: generateUUID(),
      title: entry.title || 'Untitled Entry',
      template: entry.template || 'freeform',
      mood: entry.mood || 'Reflective',
      body: entry.body || '',
      photos: entry.photos || [],
      audio_url: entry.audio_url || null,
      location: entry.location || null,
      tags: entry.tags || [],
      visibility: entry.visibility || 'private',
      is_archived: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      newEntry.user_id = user?.id;
      const { data, error } = await supabase.from('journal_entries').insert(newEntry).select().single();
      if (error) throw error;
      return data;
    }

    const db = getLocalDB();
    newEntry.user_id = db.currentUserId;
    db.journal_entries = [newEntry, ...(db.journal_entries || [])];
    saveLocalDB(db);
    return newEntry;
  },

  // ----------------------------------------------------------------------------
  // LETTERS (Post Office & Open-When)
  // ----------------------------------------------------------------------------
  async getLetters(includeArchived = false) {
    if (isSupabaseConfigured() && supabase) {
      let q = supabase.from('letters').select('*').order('created_at', { ascending: false });
      if (!includeArchived) q = q.eq('is_archived', false);
      const { data, error } = await q;
      if (error) throw error;
      return data || [];
    }
    const db = getLocalDB();
    return (db.letters || []).filter((l) => includeArchived || !l.is_archived);
  },

  async createLetter(letterData) {
    const newLetter = {
      id: generateUUID(),
      letter_type: letterData.letter_type || 'love',
      recipient: letterData.recipient || '',
      greeting: letterData.greeting || '',
      body: letterData.body || '',
      ps: letterData.ps || null,
      seal_color: letterData.seal_color || '#9c3d2e',
      unlock_date: letterData.unlock_date || null,
      unlock_condition: letterData.unlock_condition || null,
      is_sealed: Boolean(letterData.is_sealed),
      visibility: letterData.visibility || 'private',
      is_archived: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      newLetter.user_id = user?.id;
      const { data, error } = await supabase.from('letters').insert(newLetter).select().single();
      if (error) throw error;
      return data;
    }

    const db = getLocalDB();
    newLetter.user_id = db.currentUserId;
    db.letters = [newLetter, ...(db.letters || [])];
    saveLocalDB(db);
    return newLetter;
  },

  // ----------------------------------------------------------------------------
  // CINEMA ROOM (TMDB Movies & Personal Diary)
  // ----------------------------------------------------------------------------
  async getCinemaEntries() {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase
        .from('cinema_entries')
        .select('*, movie:movies(*)')
        .order('watch_date', { ascending: false });
      if (error) throw error;
      return data || [];
    }
    const db = getLocalDB();
    return (db.cinema_entries || []).map((entry) => {
      const movie = (db.movies || []).find((m) => m.id === entry.movie_id);
      return { ...entry, movie };
    });
  },

  async addMovieToDiary(movie, diaryData) {
    const db = getLocalDB();

    // Ensure movie exists in catalog
    let existingMovie = (db.movies || []).find((m) => m.tmdb_id === movie.tmdb_id);
    if (!existingMovie) {
      existingMovie = {
        id: generateUUID(),
        tmdb_id: movie.tmdb_id,
        title: movie.title,
        original_title: movie.original_title || movie.title,
        release_date: movie.release_date || null,
        poster_path: movie.poster_path || null,
        backdrop_path: movie.backdrop_path || null,
        overview: movie.overview || '',
        director: movie.director || 'Unknown',
        genres: movie.genres || [],
        runtime: movie.runtime || 120,
        created_at: new Date().toISOString()
      };
      db.movies = [...(db.movies || []), existingMovie];
    }

    const entry = {
      id: generateUUID(),
      user_id: db.currentUserId,
      movie_id: existingMovie.id,
      status: diaryData.status || 'watched',
      rating: diaryData.rating || 5.0,
      watch_date: diaryData.watch_date || new Date().toISOString().split('T')[0],
      review: diaryData.review || '',
      personal_tags: diaryData.personal_tags || [],
      visibility: diaryData.visibility || 'private',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    db.cinema_entries = [entry, ...(db.cinema_entries || [])];
    saveLocalDB(db);
    return { ...entry, movie: existingMovie };
  },

  async searchMoviesTMDB(query) {
    const db = getLocalDB();
    const q = (query || '').toLowerCase().trim();
    if (!q) return db.movies || [];
    return (db.movies || []).filter((m) =>
      m.title.toLowerCase().includes(q) ||
      (m.original_title && m.original_title.toLowerCase().includes(q)) ||
      (m.director && m.director.toLowerCase().includes(q))
    );
  },

  // ----------------------------------------------------------------------------
  // EXTERNAL CONNECTIONS (Spotify, TMDB, Pinterest, Notion, X, Instagram)
  // ----------------------------------------------------------------------------
  async getExternalConnections() {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('external_connections').select('*');
      if (error) throw error;
      return data || [];
    }
    const db = getLocalDB();
    return db.external_connections || [];
  },

  async updateExternalConnection(provider, updates) {
    const db = getLocalDB();
    db.external_connections = (db.external_connections || []).map((conn) => {
      if (conn.provider === provider) {
        return { ...conn, ...updates, updated_at: new Date().toISOString() };
      }
      return conn;
    });
    saveLocalDB(db);
    return db.external_connections.find((c) => c.provider === provider);
  },

  async getExternalItems(provider = null) {
    const db = getLocalDB();
    let items = db.external_items || [];
    if (provider) items = items.filter((i) => i.provider === provider);
    return items;
  },

  // ----------------------------------------------------------------------------
  // NATIVE MESSAGING SYSTEM
  // ----------------------------------------------------------------------------
  async getConversations() {
    const db = getLocalDB();
    return db.conversations || [];
  },

  async getMessages(conversationId) {
    const db = getLocalDB();
    return (db.messages || []).filter((m) => m.conversation_id === conversationId);
  },

  async sendMessage(conversationId, messageData) {
    const db = getLocalDB();
    const profile = db.profiles[db.currentUserId] || { display_name: 'Resident' };
    const msg = {
      id: generateUUID(),
      conversation_id: conversationId,
      sender_id: db.currentUserId,
      sender_name: profile.display_name,
      type: messageData.type || 'text',
      content: messageData.content || '',
      metadata: messageData.metadata || {},
      reply_to_id: messageData.reply_to_id || null,
      created_at: new Date().toISOString()
    };
    db.messages = [...(db.messages || []), msg];

    // Update conversation last_message
    db.conversations = (db.conversations || []).map((conv) => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          last_message: { text: msg.content || `[${msg.type}]`, created_at: msg.created_at }
        };
      }
      return conv;
    });

    saveLocalDB(db);
    return msg;
  },

  // ----------------------------------------------------------------------------
  // THE ATTIC (Soft Delete & Restore)
  // ----------------------------------------------------------------------------
  async getAtticItems() {
    const db = getLocalDB();
    const items = [];
    (db.memories || []).filter((m) => m.is_archived).forEach((m) => items.push({ ...m, attic_type: 'memory' }));
    (db.journal_entries || []).filter((j) => j.is_archived).forEach((j) => items.push({ ...j, attic_type: 'journal' }));
    (db.letters || []).filter((l) => l.is_archived).forEach((l) => items.push({ ...l, attic_type: 'letter' }));
    (db.photos || []).filter((p) => p.is_archived).forEach((p) => items.push({ ...p, attic_type: 'photo' }));
    (db.time_capsules || []).filter((c) => c.is_archived).forEach((c) => items.push({ ...c, attic_type: 'capsule' }));
    return items;
  },

  async archiveItem(type, id) {
    const db = getLocalDB();
    if (type === 'memory') db.memories = db.memories.map((m) => m.id === id ? { ...m, is_archived: true } : m);
    if (type === 'journal') db.journal_entries = db.journal_entries.map((j) => j.id === id ? { ...j, is_archived: true } : j);
    if (type === 'letter') db.letters = db.letters.map((l) => l.id === id ? { ...l, is_archived: true } : l);
    if (type === 'photo') db.photos = db.photos.map((p) => p.id === id ? { ...p, is_archived: true } : p);
    if (type === 'capsule') db.time_capsules = db.time_capsules.map((c) => c.id === id ? { ...c, is_archived: true } : c);
    saveLocalDB(db);
  },

  async restoreItem(type, id) {
    const db = getLocalDB();
    if (type === 'memory') db.memories = db.memories.map((m) => m.id === id ? { ...m, is_archived: false } : m);
    if (type === 'journal') db.journal_entries = db.journal_entries.map((j) => j.id === id ? { ...j, is_archived: false } : j);
    if (type === 'letter') db.letters = db.letters.map((l) => l.id === id ? { ...l, is_archived: false } : l);
    if (type === 'photo') db.photos = db.photos.map((p) => p.id === id ? { ...p, is_archived: false } : p);
    if (type === 'capsule') db.time_capsules = db.time_capsules.map((c) => c.id === id ? { ...c, is_archived: false } : c);
    saveLocalDB(db);
  },

  // ----------------------------------------------------------------------------
  // THE LIBRARY (Public Archive Discovery)
  // ----------------------------------------------------------------------------
  async getPublicCreations(filter = {}) {
    const db = getLocalDB();
    const publicItems = [];

    (db.memories || []).filter((m) => m.visibility === 'public' && !m.is_archived).forEach((m) => {
      publicItems.push({
        id: m.id,
        type: 'memory',
        title: m.title,
        excerpt: m.description,
        author: db.profiles[m.user_id]?.display_name || 'Resident',
        username: db.profiles[m.user_id]?.username || 'resident',
        date: m.memory_date,
        location: m.location,
        cover: m.cover_media_url
      });
    });

    (db.journal_entries || []).filter((j) => j.visibility === 'public' && !j.is_archived).forEach((j) => {
      publicItems.push({
        id: j.id,
        type: 'journal',
        title: j.title,
        excerpt: j.body.slice(0, 160) + '…',
        author: db.profiles[j.user_id]?.display_name || 'Resident',
        username: db.profiles[j.user_id]?.username || 'resident',
        date: j.created_at.split('T')[0],
        location: j.location,
        tags: j.tags
      });
    });

    (db.cinema_entries || []).filter((c) => c.visibility === 'public').forEach((c) => {
      const movie = (db.movies || []).find((m) => m.id === c.movie_id);
      publicItems.push({
        id: c.id,
        type: 'cinema',
        title: movie ? movie.title : 'Cinema Reflection',
        excerpt: c.review,
        author: db.profiles[c.user_id]?.display_name || 'Resident',
        username: db.profiles[c.user_id]?.username || 'resident',
        date: c.watch_date,
        rating: c.rating,
        poster: movie ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : null
      });
    });

    return publicItems;
  }
};
