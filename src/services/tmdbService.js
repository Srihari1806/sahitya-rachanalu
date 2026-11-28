// ==============================================================================
// SAHITYA RACHANALU — TMDB CINEMA SERVICE
// Independent movie catalog & metadata engine.
// Completely decouples Sahitya from Letterboxd while respecting TMDB attribution.
// ==============================================================================

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Curated cinematic seed catalog for instant offline discovery
const CURATED_CINEMA_CATALOG = [
  {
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
    tmdb_id: 18197,
    title: 'Mayabazar',
    original_title: 'మాయాబజార్',
    release_date: '1957-03-27',
    poster_path: '/3Yg2mN36b6B5iFk1fT01J9l3jWk.jpg',
    backdrop_path: null,
    overview: 'A timeless Telugu mythological classic following Balarama, Krishna, and Ghatotkacha during the Pandavas exile.',
    director: 'K. V. Reddy',
    genres: ['Fantasy', 'Comedy', 'Drama'],
    runtime: 184
  },
  {
    tmdb_id: 289,
    title: 'Casablanca',
    original_title: 'Casablanca',
    release_date: '1942-11-26',
    poster_path: '/5K7cOHoay2mZusSLezBOY0Qxh8a.jpg',
    backdrop_path: '/e2WjI93c1m20e8bOa0u7cK605WJ.jpg',
    overview: 'A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape in Morocco.',
    director: 'Michael Curtiz',
    genres: ['Drama', 'Romance'],
    runtime: 102
  },
  {
    tmdb_id: 335984,
    title: 'Blade Runner 2049',
    original_title: 'Blade Runner 2049',
    release_date: '2017-10-04',
    poster_path: '/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    backdrop_path: '/sAtoMqDVhNDQBc3QJL3RF6hlxGq.jpg',
    overview: 'Thirty years after the events of the first film, a new blade runner unearths a long-buried secret that has the potential to plunge what is left of society into chaos.',
    director: 'Denis Villeneuve',
    genres: ['Science Fiction', 'Drama', 'Mystery'],
    runtime: 164
  },
  {
    tmdb_id: 129,
    title: 'Spirited Away',
    original_title: '千と千尋の神隠し',
    release_date: '2001-07-20',
    poster_path: '/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    backdrop_path: '/bXNvzjYE9rvVIBr6sG3h89vvAzQ.jpg',
    overview: 'A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had.',
    director: 'Hayao Miyazaki',
    genres: ['Animation', 'Family', 'Fantasy'],
    runtime: 125
  },
  {
    tmdb_id: 238,
    title: 'The Godfather',
    original_title: 'The Godfather',
    release_date: '1972-03-14',
    poster_path: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    backdrop_path: '/tmU7GeKVybMWFButWEGl2M4GeiP.jpg',
    overview: 'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family.',
    director: 'Francis Ford Coppola',
    genres: ['Drama', 'Crime'],
    runtime: 175
  },
  {
    tmdb_id: 84674,
    title: 'C/o Kancharapalem',
    original_title: 'కేరాఫ్ కంచరపాలెం',
    release_date: '2018-09-07',
    poster_path: '/v0yGqA8X5Gk2MhI5Hq2z6J1H1aA.jpg',
    backdrop_path: null,
    overview: 'Four love stories set across four distinct age groups in the quaint neighborhood of Kancharapalem near Visakhapatnam.',
    director: 'Venkatesh Maha',
    genres: ['Drama', 'Romance'],
    runtime: 152
  }
];

export const tmdbService = {
  getImageUrl(path, size = 'w500') {
    if (!path) return 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80';
    if (path.startsWith('http')) return path;
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },

  async searchMovies(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return CURATED_CINEMA_CATALOG;

    if (TMDB_API_KEY) {
      try {
        const res = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(q)}&language=en-US`);
        if (res.ok) {
          const data = await res.json();
          return (data.results || []).map((m) => ({
            tmdb_id: m.id,
            title: m.title,
            original_title: m.original_title,
            release_date: m.release_date,
            poster_path: m.poster_path,
            backdrop_path: m.backdrop_path,
            overview: m.overview,
            director: 'Cinema Reel',
            genres: [],
            runtime: 120
          }));
        }
      } catch (err) {
        console.warn('TMDB search fallback:', err);
      }
    }

    // Local fallback matching
    return CURATED_CINEMA_CATALOG.filter((m) =>
      m.title.toLowerCase().includes(q) ||
      (m.original_title && m.original_title.toLowerCase().includes(q)) ||
      (m.director && m.director.toLowerCase().includes(q)) ||
      m.genres.some((g) => g.toLowerCase().includes(q))
    );
  },

  async getMovieDetails(tmdbId) {
    const found = CURATED_CINEMA_CATALOG.find((m) => m.tmdb_id === Number(tmdbId));
    if (found) return found;

    if (TMDB_API_KEY) {
      try {
        const res = await fetch(`${TMDB_BASE_URL}/movie/${tmdbId}?api_key=${TMDB_API_KEY}&language=en-US&append_to_response=credits`);
        if (res.ok) {
          const m = await res.json();
          const director = m.credits?.crew?.find((c) => c.job === 'Director')?.name || 'Unknown';
          return {
            tmdb_id: m.id,
            title: m.title,
            original_title: m.original_title,
            release_date: m.release_date,
            poster_path: m.poster_path,
            backdrop_path: m.backdrop_path,
            overview: m.overview,
            director,
            genres: (m.genres || []).map((g) => g.name),
            runtime: m.runtime
          };
        }
      } catch (err) {
        console.warn('TMDB details fallback:', err);
      }
    }

    return null;
  }
};
