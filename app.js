/**
 * ════════════════════════════════════════════════════════════
 *  WAVVE — app.js
 *  Technology: JavaScript ES6+
 *    • DOMContentLoaded event  (safe init)
 *    • KeyboardEvent API       (keyboard shortcuts)
 *    • addEventListener
 *
 *  Responsibility:
 *    Application entry point. Runs after all other scripts
 *    have loaded (data.js → player.js → ui.js → app.js).
 *    Wires together:
 *      1. Initial render of all UI sections
 *      2. Volume slider event binding
 *      3. Global keyboard shortcuts
 * ════════════════════════════════════════════════════════════
 */

'use strict';

/* ══════════════════════════════════════════════════════════
   INIT  —  runs when the DOM is fully parsed
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  // — Render all dynamic UI sections from data.js —
  renderAlbums();    // → #albumsGrid       (ui.js)
  renderTrending();  // → #trendingTable    (ui.js)
  renderArtists();   // → #artistsRow       (ui.js)
  renderMoods();     // → #moodGrid         (ui.js)

  // — Attach volume slider event (player.js) —
  initVolumeSlider();

  // — Keyboard shortcuts —
  _bindKeyboardShortcuts();

  console.log('%c WAVVE loaded ✔', 'color:#00e5ff;font-weight:bold;font-size:14px;');
});


/* ══════════════════════════════════════════════════════════
   KEYBOARD SHORTCUTS
   Spacebar  → play / pause
   →  ArrowRight → next track
   ←  ArrowLeft  → previous track
══════════════════════════════════════════════════════════ */

function _bindKeyboardShortcuts() {
  document.addEventListener('keydown', e => {

    // Never intercept keypresses inside input fields
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    switch (e.code) {
      case 'Space':
        e.preventDefault();   // prevent page scroll
        togglePlay();         // player.js
        break;

      case 'ArrowRight':
        nextTrack();          // player.js
        break;

      case 'ArrowLeft':
        prevTrack();          // player.js
        break;

      default:
        break;
    }
  });
}
