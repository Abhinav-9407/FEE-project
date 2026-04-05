/**
 * ════════════════════════════════════════════════════════════
 *  WAVVE — ui.js
 *  Technology: JavaScript ES6+  (DOM / Template Literals)
 *    • innerHTML with template literal HTML generation
 *    • Array.prototype.map / filter / forEach
 *    • classList API
 *    • setTimeout / clearTimeout  (toast timer)
 *    • Dynamic inline CSS via style attribute
 *
 *  Responsibility:
 *    All functions that write HTML into the DOM live here.
 *    This keeps rendering logic separate from playback logic
 *    (player.js) and application wiring (app.js).
 * ════════════════════════════════════════════════════════════
 */

'use strict';

/* ══════════════════════════════════════════════════════════
   RENDER — ALBUMS GRID
   Accepts an optional filtered subset of ALBUMS.
══════════════════════════════════════════════════════════ */

/**
 * Render album cards into #albumsGrid.
 * @param {Array} list - subset of the ALBUMS array
 */
function renderAlbums(list = ALBUMS) {
  const grid = document.getElementById('albumsGrid');

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted);font-size:13px;grid-column:1/-1;">
      No albums found for that genre or search term.
    </p>`;
    return;
  }

  grid.innerHTML = list.map((album, i) => `
    <div class="music-card" onclick="playTrack(${i})">
      <div class="card-cover">
        <div class="card-cover-gradient"
             style="--c1:${album.c1};--c2:${album.c2}">
          ${album.emoji}
        </div>
        <div class="card-play-btn">▶</div>
      </div>
      <div class="card-title">${album.title}</div>
      <div class="card-sub">${album.artist}</div>
    </div>
  `).join('');
}


/* ══════════════════════════════════════════════════════════
   RENDER — TRENDING TRACKS TABLE
══════════════════════════════════════════════════════════ */

/**
 * Render the trending track rows into #trendingTable.
 * Re-called after playTrack() so the active row is highlighted.
 */
function renderTrending() {
  const table = document.getElementById('trendingTable');

  table.innerHTML = TRACKS.map((track, i) => `
    <div class="track-row ${currentTrackIdx === i ? 'playing' : ''}"
         id="row-${i}"
         onclick="playTrack(${i})">

      <!-- Track number (hidden on hover, replaced by play icon) -->
      <span class="track-num">${track.num}</span>
      <span class="track-play">▶</span>

      <!-- Cover thumb + name + artist -->
      <div class="track-info">
        <div class="track-thumb"
             style="background:linear-gradient(135deg,${track.c1},${track.c2})">
          ${track.emoji}
        </div>
        <div>
          <div class="track-name">${track.name}</div>
          <div class="track-artist">${track.artist}</div>
        </div>
      </div>

      <!-- Album name -->
      <div class="track-album">${track.album}</div>

      <!-- Duration -->
      <span class="track-duration">${track.dur}</span>
    </div>
  `).join('');
}


/* ══════════════════════════════════════════════════════════
   RENDER — ARTISTS ROW
══════════════════════════════════════════════════════════ */

/** Render artist bubble circles into #artistsRow. */
function renderArtists() {
  document.getElementById('artistsRow').innerHTML = ARTISTS.map(artist => `
    <div class="artist-bubble"
         onclick="showToast('🎤 Viewing ${artist.name}')">
      <div class="artist-avatar"
           style="background:linear-gradient(135deg,#1a237e,#4a148c)">
        ${artist.emoji}
      </div>
      <div class="artist-name">${artist.name}</div>
      <div class="artist-genre">${artist.genre}</div>
    </div>
  `).join('');
}


/* ══════════════════════════════════════════════════════════
   RENDER — MOOD GRID
══════════════════════════════════════════════════════════ */

/** Render mood playlist cards into #moodGrid. */
function renderMoods() {
  document.getElementById('moodGrid').innerHTML = MOODS.map(mood => `
    <div class="mood-card"
         style="background:${mood.bg}"
         onclick="showToast('${mood.emoji} Playing ${mood.name} mix…')">
      <div class="mood-emoji">${mood.emoji}</div>
      <div class="mood-name">${mood.name}</div>
      <div class="mood-count">${mood.count}</div>
    </div>
  `).join('');
}


/* ══════════════════════════════════════════════════════════
   GENRE FILTER
══════════════════════════════════════════════════════════ */

/**
 * Activate the clicked genre chip and re-render albums.
 * @param {HTMLElement} el    - the clicked .chip element
 * @param {string}      genre - genre label or 'All'
 */
function filterGenre(el, genre) {
  // Deactivate all chips
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');

  const filtered = genre === 'All'
    ? ALBUMS
    : ALBUMS.filter(a => a.genre === genre);

  renderAlbums(filtered);
}


/* ══════════════════════════════════════════════════════════
   LIVE SEARCH
══════════════════════════════════════════════════════════ */

/**
 * Filter albums by the current search input value.
 * Searches both title and artist name (case-insensitive).
 */
function handleSearch() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();

  if (!query) {
    renderAlbums(ALBUMS);
    return;
  }

  const filtered = ALBUMS.filter(a =>
    a.title.toLowerCase().includes(query) ||
    a.artist.toLowerCase().includes(query)
  );

  renderAlbums(filtered);
}


/* ══════════════════════════════════════════════════════════
   SIDEBAR NAVIGATION
══════════════════════════════════════════════════════════ */

/**
 * Highlight the clicked nav item and show a toast.
 * @param {HTMLElement} el - the clicked .nav-item
 */
function navigate(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  showToast('📍 Navigating to ' + el.textContent.trim());
}

/** Start playing the first track and toast the playlist name. */
function playPlaylist(name) {
  showToast('▶ Playing playlist: ' + name);
  playTrack(0);
}


/* ══════════════════════════════════════════════════════════
   NOTIFICATION TOAST
══════════════════════════════════════════════════════════ */

let _toastTimer = null;

/**
 * Show a slide-in toast notification for 3 seconds.
 * @param {string} message - text to display
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}


/* ══════════════════════════════════════════════════════════
   AUTH MODAL
══════════════════════════════════════════════════════════ */

/**
 * Open the auth modal.
 * @param {'login'|'signup'} type
 */
function openModal(type) {
  document.getElementById('modalOverlay').classList.add('open');
  _showForm(type === 'login' ? 'loginForm' : 'signupForm');
}

/**
 * Close modal when clicking the backdrop overlay.
 * @param {MouseEvent} e
 */
function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    closeModalDirect();
  }
}

/** Close the modal unconditionally. */
function closeModalDirect() {
  document.getElementById('modalOverlay').classList.remove('open');
}

/** Switch the visible form inside the modal. */
function switchToSignup() { _showForm('signupForm'); }
function switchToLogin()  { _showForm('loginForm');  }

/**
 * Simulate a successful authentication.
 * In production this would call the JWT / Firebase auth endpoint.
 */
function handleAuth() {
  closeModalDirect();
  showToast('✅ Signed in successfully! Welcome back.');
}

/** Helper: show one form, hide the other. */
function _showForm(visibleId) {
  const ids = ['loginForm', 'signupForm'];
  ids.forEach(id => {
    document.getElementById(id).style.display = id === visibleId ? '' : 'none';
  });
}
