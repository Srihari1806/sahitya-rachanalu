// ==============================================================================
// SAHITYA RACHANALU — BILINGUAL LOCALIZATION (English & Telugu)
// "అక్షరమే ఆత్మకు అద్దం · The written letter is a mirror to the soul"
// ==============================================================================

export const translations = {
  en: {
    brand_title: 'SAHITYA RACHANALU',
    brand_sub: 'A house for the things worth keeping',
    nav_home: 'HOME',
    nav_rooms: 'ROOMS',
    nav_my_room: 'MY ROOM',
    nav_connections: 'CONNECTIONS',
    nav_library: 'LIBRARY',
    nav_day: 'DAY',
    nav_night: 'NIGHT',
    nav_signin: 'SIGN IN',
    nav_desk: 'MY DESK',

    // Seven Rooms
    room_1: "Writers' Room",
    room_1_sub: 'The Communal Typewriter, Midnight Café & Post Office',
    room_2: 'Journal Room',
    room_2_sub: 'Pressed-flower diaries, nocturnal marginalia & open-when letters',
    room_3: 'Memory Room',
    room_3_sub: 'Central Memory Graph, Photo Booth, Scrapbook, Drawer & Time Capsule',
    room_4: 'Listening Room',
    room_4_sub: 'Gramophone, cassette, inking lyrics & Spotify soundtracks',
    room_5: 'Cinema Room',
    room_5_sub: 'TMDB movie diary, personal reviews & scene notebooks',
    room_6: 'Creative Studio',
    room_6_sub: 'Scribble portraits & Ink workshop digital canvas',
    room_7: 'The Library',
    room_7_sub: 'Democratic collective archive of community creations',

    // Actions & Privacy
    action_save_memory: 'Keep this memory',
    action_seal_letter: 'Seal in wax',
    action_write_entry: 'Write a page',
    action_enter_study: 'ENTER THE HOUSE',
    action_return_room: 'RETURN TO MY ROOM',
    privacy_private: 'Private 🔒',
    privacy_unlisted: 'Unlisted 🔗',
    privacy_public: 'Public 🌐',
    status_saved: 'Saved just now.',
    status_saving: 'Inking page...'
  },
  te: {
    brand_title: 'సాహిత్య రచనలు',
    brand_sub: 'దాచుకోదగిన జ్ఞాపకాల నిలయం',
    nav_home: 'హోమ్',
    nav_rooms: 'గదులు',
    nav_my_room: 'నా గది',
    nav_connections: 'అనుసంధానాలు',
    nav_library: 'గ్రంథాలయం',
    nav_day: 'పగలు',
    nav_night: 'రాత్రి',
    nav_signin: 'ప్రవేశించండి',
    nav_desk: 'నా బల్ల',

    // Seven Rooms
    room_1: 'రచయితల గది',
    room_1_sub: 'సామూహిక టైప్‌రైటర్, అర్ధరాత్రి కేఫ్ మరియు తపాలా కార్యాలయం',
    room_2: 'డైరీ గది',
    room_2_sub: 'పాత డైరీ పుటలు, రాత్రి రాతలు మరియు తెరవని ఉత్తరాలు',
    room_3: 'జ్ఞాపకాల గది',
    room_3_sub: 'జ్ఞాపకాల పెట్టె, కత్తిరింపుల పుస్తకం, సొరుగు మరియు కాలపేటిక',
    room_4: 'సంగీత గది',
    room_4_sub: 'గ్రామఫోన్, క్యాసెట్ మరియు స్పాటిఫై పాటలు',
    room_5: 'సినిమా గది',
    room_5_sub: 'చలనచిత్ర భాండాగారం, సినిమా డైరీ మరియు సంభాషణలు',
    room_6: 'సృజన శాల',
    room_6_sub: 'గీతల బొమ్మలు మరియు సిరా వర్క్‌షాప్',
    room_7: 'గ్రంథాలయం',
    room_7_sub: 'అందరి రచనల బహిరంగ భాండాగారం',

    // Actions & Privacy
    action_save_memory: 'ఈ జ్ఞాపకాన్ని దాచుకోండి',
    action_seal_letter: 'ముద్ర వేయండి',
    action_write_entry: 'పుట రాయండి',
    action_enter_study: 'గదిలోకి రండి',
    action_return_room: 'నా గదికి వెళ్లండి',
    privacy_private: 'వ్యక్తిగతం 🔒',
    privacy_unlisted: 'లింక్ ఉన్నవారికి 🔗',
    privacy_public: 'బహిరంగం 🌐',
    status_saved: 'భద్రంగా దాచబడింది.',
    status_saving: 'సిరా ఆరుతోంది...'
  }
};

export function getTranslation(key, lang = 'en') {
  const dictionary = translations[lang] || translations.en;
  return dictionary[key] || translations.en[key] || key;
}
