/**
 * ════════════════════════════════════════════════════════════
 *  WAVVE — data.js
 *  Technology: JavaScript ES6 (const arrays / object literals)
 *
 *  Purpose:
 *    Centralised static data store. In a real production app
 *    these arrays would be fetched from a REST API endpoint
 *    (Node.js + Express) backed by MongoDB or PostgreSQL.
 *    For this front-end demo the data lives here.
 * ════════════════════════════════════════════════════════════
 */

'use strict';

/* ──────────────────────────────────────────────────────────
   ALBUMS
   Each object represents an album card rendered in the grid.
   `genre`  → used by the genre-chip filter
   `c1/c2`  → CSS gradient stops injected inline
────────────────────────────────────────────────────────── */
const ALBUMS = [
  { title: 'Neon Nights',     artist: 'The Midnight', emoji: '🌆', c1: '#0d47a1', c2: '#1a237e', genre: 'Electronic' },
  { title: 'Solar Flare',     artist: 'Dua Lipa',     emoji: '☀️', c1: '#e65100', c2: '#bf360c', genre: 'Pop'        },
  { title: 'Midnight Drive',  artist: 'Weeknd',       emoji: '🚗', c1: '#311b92', c2: '#1a237e', genre: 'R&B'        },
  { title: 'Jungle Bass',     artist: 'Disclosure',   emoji: '🌿', c1: '#1b5e20', c2: '#004d40', genre: 'Electronic' },
  { title: 'Glass Heart',     artist: 'Billie Eilish',emoji: '💙', c1: '#006064', c2: '#004d40', genre: 'Pop'        },
  { title: 'Gold Rush',       artist: 'Taylor Swift', emoji: '✨', c1: '#f57f17', c2: '#e65100', genre: 'Pop'        },
  { title: 'Chrome Wave',     artist: 'Aphex Twin',   emoji: '⚡', c1: '#212121', c2: '#37474f', genre: 'Electronic' },
  { title: 'Soul Oven',       artist: "D'Angelo",     emoji: '🔥', c1: '#b71c1c', c2: '#880e4f', genre: 'R&B'        },
];

/* ──────────────────────────────────────────────────────────
   TRACKS
   Used by both the trending table and the playback engine.
   `dur`    → display string  "m:ss"
   `liked`  → mutable boolean (toggled by like button)
────────────────────────────────────────────────────────── */
const TRACKS = [
  { num: 1, name: 'Breathe Again',     artist: 'The Midnight',  album: 'Neon Nights',    dur: '3:42', emoji: '🌆', c1: '#0d47a1', c2: '#1a237e', liked: false },
  { num: 2, name: 'Levitating',        artist: 'Dua Lipa',      album: 'Solar Flare',    dur: '3:23', emoji: '☀️', c1: '#e65100', c2: '#bf360c', liked: true  },
  { num: 3, name: 'Blinding Lights',   artist: 'The Weeknd',    album: 'Midnight Drive', dur: '3:20', emoji: '🚗', c1: '#311b92', c2: '#1a237e', liked: false },
  { num: 4, name: 'Physical',          artist: 'Dua Lipa',      album: 'Solar Flare',    dur: '3:13', emoji: '🌿', c1: '#1b5e20', c2: '#004d40', liked: false },
  { num: 5, name: 'Happier Than Ever', artist: 'Billie Eilish', album: 'Glass Heart',    dur: '4:58', emoji: '💙', c1: '#006064', c2: '#004d40', liked: true  },
  { num: 6, name: 'Anti-Hero',         artist: 'Taylor Swift',  album: 'Gold Rush',      dur: '3:20', emoji: '✨', c1: '#f57f17', c2: '#e65100', liked: false },
  { num: 7, name: 'Cold (Remix)',      artist: 'Disclosure',    album: 'Jungle Bass',    dur: '4:02', emoji: '⚡', c1: '#212121', c2: '#37474f', liked: false },
  { num: 8, name: 'Untitled 07',       artist: 'Kendrick',      album: 'Section.80',     dur: '5:11', emoji: '🔥', c1: '#b71c1c', c2: '#880e4f', liked: true  },
];

/* ──────────────────────────────────────────────────────────
   ARTISTS
   Shown in the horizontal scrollable bubbles row.
────────────────────────────────────────────────────────── */
const ARTISTS = [
  { name: 'The Midnight',  genre: 'Synthwave',  emoji: '🌆' },
  { name: 'Dua Lipa',      genre: 'Pop',        emoji: '💃' },
  { name: 'The Weeknd',    genre: 'R&B',        emoji: '🎤' },
  { name: 'Billie Eilish', genre: 'Alt-Pop',    emoji: '💙' },
  { name: 'Disclosure',    genre: 'Electronic', emoji: '🎛️' },
  { name: 'Kendrick',      genre: 'Hip-Hop',    emoji: '🎧' },
  { name: 'Taylor Swift',  genre: 'Pop',        emoji: '✨' },
  { name: 'Aphex Twin',    genre: 'IDM',        emoji: '⚡' },
];

/* ──────────────────────────────────────────────────────────
   MOODS
   Mood-based playlist grid. `bg` is a CSS gradient string
   applied inline to each card.
────────────────────────────────────────────────────────── */
const MOODS = [
  { name: 'Energetic', emoji: '⚡', count: '128 songs', bg: 'linear-gradient(135deg,#ff3c6e,#ff6b35)'  },
  { name: 'Chill',     emoji: '🌊', count: '96 songs',  bg: 'linear-gradient(135deg,#0077b6,#00b4d8)'  },
  { name: 'Happy',     emoji: '☀️', count: '84 songs',  bg: 'linear-gradient(135deg,#f9c74f,#f8961e)'  },
  { name: 'Sad',       emoji: '🌧️', count: '62 songs',  bg: 'linear-gradient(135deg,#4361ee,#7209b7)'  },
  { name: 'Focus',     emoji: '🧠', count: '110 songs', bg: 'linear-gradient(135deg,#004d40,#00695c)'  },
  { name: 'Party',     emoji: '🎉', count: '147 songs', bg: 'linear-gradient(135deg,#ff006e,#8338ec)'  },
  { name: 'Romance',   emoji: '💕', count: '73 songs',  bg: 'linear-gradient(135deg,#c9184a,#ff4d6d)'  },
  { name: 'Throwback', emoji: '📼', count: '91 songs',  bg: 'linear-gradient(135deg,#7b2d8b,#4a1680)'  },
];
