// Copy text, room metadata and static content, transcribed verbatim from the
// original design source (Sahitya Rachanalu.dc.html).

export const roomDefs = {
  type: ['01', 'The Communal Typewriter', 'ఒక్క వాక్యం చాలు', 'One shared sheet of paper — and a machine you can really type on, English or Telugu.'],
  booth: ['02', 'The Photo Booth', 'జ్ఞాపకాల పెట్టె', 'Drop photographs into strips and polaroids; the booth keeps them dated and safe.'],
  journal: ['03', 'Journal Templates', 'పాత డైరీ పుటలు', 'Pressed-flower diaries, midnight marginalia, and a wanderer’s log — pick a page.'],
  audio: ['04', 'The Listening Room', 'పాటలు', 'Gramophone, cassette, or self-inking lyrics — three ways to hear the songs.'],
  letters: ['05', 'Open-When Letters', 'తెరవని ఉత్తరాలు', 'Sealed letters for future days: open when it rains, open when you miss home.'],
  scrap: ['06', 'The Scrapbook', 'కత్తిరింపుల పుస్తకం', 'Tape, stickers, torn tickets — a collage board that keeps whatever you pin.'],
  scribble: ['07', 'Scribble Portraits', 'గీతల బొమ్మలు', 'Build a doodled self-portrait from mix-and-match parts, Picrew-style.'],
  drawer: ['08', 'The Memory Drawer', 'జ్ఞాపకాల సొరుగు', 'An old wooden drawer of tickets, pressed flowers and voices — slide it open.'],
  cafe: ['09', 'The Midnight Café', 'అర్ధరాత్రి కేఫ్', 'A rainy 2 a.m. café where unfinished stories sit with their chai.'],
  capsule: ['10', 'The Time Capsule', 'కాలపేటిక', 'Write something today; seal it for a future you to open.'],
  post: ['11', 'The Post Office', 'తపాలా కార్యాలయం', 'Love, gratitude, farewell — write it properly, then seal it in wax.'],
  atlas: ['12', 'The Story Atlas', 'కథల పటం', 'Stories shelved by geography — every tale lives on the map where it happened.'],
  film: ['13', 'The Film Archive', 'చలనచిత్ర భాండాగారం', 'A projector room for cinepedia, fictionary and screenplay notes.'],
  vinyl: ['14', 'The Vinyl Room', 'గ్రామఫోన్ గది', 'Drop the needle and let the lyrics surface, line by line.'],
  library: ['15', 'The Library of Souls', 'ఆత్మల గ్రంథాలయం', 'Every essay is a book on a shelf — cinema, music, cricket, anime.'],
  dream: ['16', 'The Dream Board', 'కలల పలక', 'A cork board of polaroids, quotes and lyrics, tied with red thread.'],
  ink: ['17', 'The Ink Workshop', 'సిరా వర్క్‌షాప్', 'An artist’s desk with real ink — doodle, stamp, scribble.'],
  dialogue: ['18', 'The Dialogue Room', 'డైలాగ్ గది', 'Fictionary — keep the lines that refused to leave, searchable by emotion.'],
  platform: ['19', 'The Platform', 'ప్లాట్‌ఫారం', 'Every train is a new journey — a travel journal kept in ticket stubs.'],
  attic: ['20', 'The Attic', 'అటక', 'Your private archive — everything you saved in this house, behind one key.']
};

export const roomEmoji = {
  type: '✍️', booth: '📸', journal: '📔', audio: '🎧', letters: '💌', scrap: '📚', scribble: '🎨',
  drawer: '🕯️', cafe: '☕', capsule: '⏳', post: '📮', atlas: '🗺️', film: '🎞️', vinyl: '🎼',
  library: '📖', dream: '🌙', ink: '🖋️', dialogue: '🎭', platform: '🚂', attic: '🔑'
};

const wingsDef = [
  ["✍️ WRITERS' ROOM", 'రచయితల గది', ['type', 'cafe', 'post']],
  ['📔 JOURNAL ROOM', 'డైరీ గది', ['journal', 'letters']],
  ['📸 MEMORY ROOM', 'జ్ఞాపకాల గది', ['booth', 'scrap', 'drawer', 'capsule', 'dream', 'platform', 'attic']],
  ['🎧 LISTENING ROOM', 'సంగీత గది', ['audio', 'vinyl']],
  ['🎬 CINEMA ROOM', 'సినిమా గది', ['film', 'dialogue']],
  ['🎨 CREATIVE STUDIO', 'సృజన శాల', ['scribble', 'ink']],
  ['📚 LIBRARY', 'గ్రంథాలయం', ['library', 'atlas']]
];

export const wings = wingsDef.map(([name, telugu, ids], wi) => ({
  name,
  telugu,
  rooms: ids.map((id, ti) => ({
    id,
    num: 'ROOM ' + (wi + 1) + ' · TOOL ' + (ti + 1),
    title: roomEmoji[id] + ' ' + roomDefs[id][1],
    telugu: roomDefs[id][2],
    desc: roomDefs[id][3]
  }))
}));

export const typewriterLines = [
  { t: "the rain here still smells like my grandmother's courtyard.", by: '— మేఘన, Vijayawada' },
  { t: 'i wrote your name in the margin of every book i never finished.', by: '— anonymous, Hyderabad' },
  { t: 'అమ్మ చేతిరాతలో నా పేరు ఇంకా భద్రంగా ఉంది.', by: '— Ravi, Guntur' },
  { t: 'some letters are not meant to be sent, only to be written.', by: '— పద్మ, Chennai' },
  { t: 'the last local train carries more poems than passengers.', by: '— anonymous, Secunderabad' },
  { t: 'i keep a chair by the window for the person i used to be.', by: '— Kavya, Warangal' },
  { t: 'వాన వెలిసినా, కాగితం మీద చినుకులు ఆగలేదు.', by: '— Suresh, Rajahmundry' }
];

export const lyrics = [
  'under the tamarind sky,',
  'your voice folded into dusk —',
  'నీ పాట నా గుండెలో,',
  'still humming after the rain.'
];

export const openWhenLetters = [
  { label: 'open when it rains', seal: '#3f6b52', body: 'Go stand where you can hear it properly. Not the news of the rain — the rain itself. Somewhere a first line is getting written because of this weather, and it might as well be yours.', ps: 'take chai with you. — ఆకాశం' },
  { label: 'open when you miss home', seal: '#9c3d2e', body: 'Home is not the house. It is the particular way the evening light fell on the kitchen wall while someone called your name for dinner. You carry that light. It travels well.', ps: 'అమ్మ కూడా నిన్ను తలుచుకుంటోంది.' },
  { label: "open when you can't sleep", seal: '#7d5a9c', body: 'Three a.m. is not an emergency; it is a reading room. The whole world has left you alone with the good sentences. Write one down and the night will consider its job done.', ps: 'the moon is also awake. keep company.' },
  { label: 'open on your birthday', seal: '#c9a15a', body: 'Another ring in the tree. May this year give you one letter worth keeping, one song worth repeating, and one afternoon so slow it feels borrowed.', ps: 'పుట్టినరోజు శుభాకాంక్షలు!' },
  { label: 'open when the song ends', seal: '#3f6b52', body: 'That silence right after the last note — that is where the lyric actually lives. Sit in it for a moment before you press anything else.', ps: 'now play it again.' },
  { label: 'open when you finish the book', seal: '#9c3d2e', body: 'Do not start the next one tonight. Let the characters walk around your room a little longer. They came a long way to meet you.', ps: 'shelve it gently.' }
];

export const scribbleOptions = {
  skin: { label: 'SKIN', names: ['fair', 'wheat', 'tan', 'deep'], colors: ['#f2d3b3', '#e3b58a', '#c68a5b', '#9c6a42'] },
  hair: { label: 'HAIR', names: ['bob', 'bun', 'curls', 'none'] },
  eyes: { label: 'EYES', names: ['round', 'sleepy', 'awake'] },
  mouth: { label: 'MOUTH', names: ['smile', 'hmm', 'oh'] },
  extra: { label: 'EXTRA', names: ['bindi', 'blush', 'none'] }
};

export const filmReels = [
  { title: 'CINEPEDIA', desc: 'an encyclopedia of the films that raised us.' },
  { title: 'FICTIONARY', desc: 'invented words for feelings only cinema has.' },
  { title: 'SCREENPLAY NOTES', desc: 'scene-by-scene readings of the great scripts.' },
  { title: 'DIRECTORS', desc: 'portraits of the people behind the camera.' }
];

const shelvesDef = [
  ['CINEMA SHELF', [
    ['Cinepedia Notes', '#9c3d2e', 150, 'The interval is not a pause; it is the film taking a breath before it tells you the truth.'],
    ['Song Picturisations', '#3f6b52', 132, 'Some songs were shot so tenderly that the trees in them still remember the choreography.'],
    ['The Interval Point', '#6b4a2f', 142, 'Every good screenplay hides its heart at the exact minute you go out for samosas.']
  ]],
  ['MUSIC SHELF', [
    ['Lyrics I Loved', '#7d5a9c', 146, 'A great lyric is a letter that learned to hum. This shelf keeps the ones that hummed back.'],
    ['Raaga Diary', '#9c3d2e', 128, 'Morning raagas for courtyards, evening raagas for bus windows — a listener’s field notes.']
  ]],
  ['CRICKET SHELF', [
    ['Eden Evenings', '#3f6b52', 138, 'Ninety overs of patience, one ball of magic — essays on the slowest kind of drama.']
  ]],
  ['PERSONAL ESSAYS', [
    ['Letters Home', '#6b4a2f', 150, 'Everything I could not say on the phone, folded into envelopes that never needed stamps.'],
    ['Monsoon Pieces', '#9c3d2e', 134, 'Rain is the oldest editor: it makes everyone sit still and finish their sentences.']
  ]],
  ['ANIME SHELF', [
    ['Frames & Feelings', '#7d5a9c', 144, 'Hand-drawn worlds where even the wind gets a character arc — notes from a devoted viewer.']
  ]]
];

export const shelves = shelvesDef.map(([name, books]) => ({
  name,
  books: books.map(([t, color, height, excerpt]) => ({ t, color, height, excerpt }))
}));

export const postTypes = ['a love letter', 'a gratitude letter', 'a farewell letter', 'to my younger self'];
export const postGreetings = {
  'a love letter': 'my dearest —',
  'a gratitude letter': 'thank you, truly —',
  'a farewell letter': 'before I go —',
  'to my younger self': 'little one —'
};

export const capsuleWhens = ['in one month', 'in one year', 'in five years', 'on my birthday'];

export const inkColors = ['#2f2a24', '#9c3d2e', '#3f6b52', '#7d5a9c'];

export const dialogueSeeds = [
  { q: 'కొన్ని కథలు మనం రాయం… అవి మనల్ని రాస్తాయి.', m: 'from an unwritten film', e: '🔥' },
  { q: 'You kept the ticket, so the journey never ended.', m: 'Platform No.5', e: '❤️' },
  { q: 'Rain is just the sky reading your diary aloud.', m: 'Monsoon Reel', e: '🌧️' },
  { q: 'He laughed in the interval so the film would not hear him cry.', m: 'Matinee', e: '😢' },
  { q: 'హీరో ఎవరో కాదు… రోజూ లేచి రాసేవాడు.', m: "Writer's Cut", e: '😂' }
];

export const dialogueEmoFilters = ['all', '❤️', '😢', '🔥', '😂', '🌧️'];
export const dialogueEmoPicks = ['❤️', '😢', '🔥', '😂', '🌧️'];

export const filmCaptions = [
  'SC.01 · ABOVE CHARMINAR', 'SC.02 · THE NAWAB STREET', 'SC.03 · THE BOOK OPENS',
  'SC.04 · THE RAIN DANCE', 'SC.05 · INK REMEMBERS', 'SC.06 · THE 7:40 STEAM',
  'SC.07 · FIREFLY GARDEN', 'SC.08 · THE WRITING DESK', 'SC.09 · SEALED, AT LAST'
];
