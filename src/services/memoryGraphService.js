// ==============================================================================
// SAHITYA RACHANALU — MEMORY GRAPH SERVICE
// The core relational system connecting disparate creations & external references
// into a unified personal experience:
// EXTERNAL LIFE → MEMORY GRAPH → SAHITYA ROOM → PERSONAL ARCHIVE
// ==============================================================================

import { dataService } from './dataService.js';

export const memoryGraphService = {
  /**
   * Create a composite memory linking multiple creative items and external references.
   */
  async createCompositeMemory({
    title,
    description = '',
    memory_date = new Date().toISOString().split('T')[0],
    location = null,
    cover_media_url = null,
    visibility = 'private',
    links = [] // Array of { entity_type, entity_id, relationship }
  }) {
    return dataService.createMemory(
      { title, description, memory_date, location, cover_media_url, visibility },
      links
    );
  },

  /**
   * Retrieve a full memory with all hydrated linked entities.
   */
  async getMemoryNarrative(memoryId) {
    return dataService.getMemoryWithLinks(memoryId);
  },

  /**
   * Attach a new item (e.g. photo, journal, Spotify song, TMDB movie, ticket) to an existing memory.
   */
  async attachToMemory(memoryId, entityType, entityId, relationship = 'connected') {
    return dataService.linkEntityToMemory(memoryId, entityType, entityId, relationship);
  },

  /**
   * Discover memories that share a specific geographical location.
   */
  async getMemoriesByLocation(locationQuery) {
    const all = await dataService.getMemories();
    const lq = (locationQuery || '').toLowerCase().trim();
    if (!lq) return all;
    return all.filter((m) => m.location && m.location.toLowerCase().includes(lq));
  },

  /**
   * Generate gentle, optional memory prompts when fragments coincide
   * (e.g. same day journal + music + cinema). Never auto-publishes.
   */
  async generateGentleMemorySuggestions() {
    const journals = await dataService.getJournalEntries();
    const cinema = await dataService.getCinemaEntries();
    const songs = await dataService.getExternalItems('spotify');

    const suggestions = [];

    // Group items by date
    const dateMap = {};

    journals.forEach((j) => {
      const d = (j.created_at || '').split('T')[0];
      if (!dateMap[d]) dateMap[d] = { journals: [], cinema: [], songs: [] };
      dateMap[d].journals.push(j);
    });

    cinema.forEach((c) => {
      const d = c.watch_date;
      if (!dateMap[d]) dateMap[d] = { journals: [], cinema: [], songs: [] };
      dateMap[d].cinema.push(c);
    });

    Object.entries(dateMap).forEach(([date, items]) => {
      if (items.journals.length > 0 && items.cinema.length > 0) {
        suggestions.push({
          date,
          prompt: `On ${date}, you wrote in your journal and watched "${items.cinema[0].movie?.title}". Would you like to keep this evening as one Memory?`,
          items: [
            { type: 'journal', id: items.journals[0].id, title: items.journals[0].title },
            { type: 'movie', id: items.cinema[0].movie_id, title: items.cinema[0].movie?.title }
          ]
        });
      }
    });

    return suggestions;
  }
};
