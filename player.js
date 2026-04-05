/**
 * ════════════════════════════════════════════════════════════
 *  WAVVE — player.js
 *  Technology: JavaScript ES6+
 *    • setInterval / clearInterval  (progress ticker)
 *    • DOM manipulation via getElementById
 *    • classList API  (toggle active states)
 *    • Template literals
 *    • Arrow functions
 *
 *  In a real production app this module would wrap the
 *  HTML5 Audio API  (<audio> element / Web Audio API)
 *  and stream from signed S3 / Cloudinary URLs.
 *  Here playback is simulated with a 1-second interval.
 * ════════════════════════════════════════════════════════════
 */

'use strict';

/* ──────────────────────────────────────────────────────────
   PLAYER STATE
   All mutable playback state lives here so other modules
   can read it via the exported helpers below.
────────────────────────────────────────────────────────── */
let currentTrackIdx = -1;   // index into TRACKS array (-1 = nothing loaded)
let isPlaying       = false;
let isShuffle       = false;
let isRepeat        = false;
let progressInterval = null; // handle from setInterval
let currentProgress  = 0;   // elapsed seconds (simulated)
let trackDuration    = 200; // total seconds for current track


/* ══════════════════════════════════════════════════════════
   CORE PLAYBACK
══════════════════════════════════════════════════════════ */

/**
 * Load and begin playing the track at `idx`.
 * Updates the player bar UI and restarts the progress ticker.
 */
function playTrack(idx) {
  if (idx < 0 || idx >= TRACKS.length) return;

  currentTrackIdx = idx;
  const t = TRACKS[idx];

  // — Update player bar display —
  document.getElementById('playerName').textContent   = t.name;
  document.getElementById('playerArtist').textContent = t.artist;
  document.getElementById('playerThumb').textContent  = t.emoji;
  document.getElementById('playerThumb').style.background =
    `linear-gradient(135deg,${t.c1},${t.c2})`;
  document.getElementById('playerLike').textContent = t.liked ? '♥' : '♡';
  document.getElementById('playerLike').classList.toggle('liked', t.liked);

  // — Parse "m:ss" → total seconds —
  const [m, s] = t.dur.split(':').map(Number);
  trackDuration   = m * 60 + s;
  currentProgress = 0;
  document.getElementById('totalTime').textContent = t.dur;
  _updateProgressUI();

  // — Start playback —
  isPlaying = true;
  _startTick();
  _syncPlayBtn();
  _syncWaveform();

  // — Refresh trending list so the active row highlights —
  renderTrending();

  showToast(`▶ Now playing — ${t.name}`);
}

/**
 * Toggle play / pause.
 * If nothing is loaded yet, auto-starts the first track.
 */
function togglePlay() {
  if (currentTrackIdx < 0) { playTrack(0); return; }
  isPlaying = !isPlaying;
  isPlaying ? _startTick() : _stopTick();
  _syncPlayBtn();
  _syncWaveform();
}

/** Skip forward one track (respects shuffle). */
function nextTrack() {
  const next = isShuffle
    ? Math.floor(Math.random() * TRACKS.length)
    : (currentTrackIdx + 1) % TRACKS.length;
  playTrack(next);
}

/**
 * Skip back.
 * If more than 5 s have elapsed → restart current track.
 * Otherwise → previous track.
 */
function prevTrack() {
  if (currentProgress > 5) {
    currentProgress = 0;
    _updateProgressUI();
    return;
  }
  const prev = (currentTrackIdx - 1 + TRACKS.length) % TRACKS.length;
  playTrack(prev);
}

/**
 * Seek to a position by clicking on the progress bar.
 * @param {MouseEvent} e - click event on .progress-track
 */
function seekTo(e) {
  const bar   = e.currentTarget;
  const ratio = e.offsetX / bar.offsetWidth;
  currentProgress = Math.floor(ratio * trackDuration);
  _updateProgressUI();
}


/* ══════════════════════════════════════════════════════════
   SHUFFLE & REPEAT
══════════════════════════════════════════════════════════ */

function toggleShuffle() {
  isShuffle = !isShuffle;
  document.getElementById('shuffleBtn').classList.toggle('active', isShuffle);
  showToast(isShuffle ? '🔀 Shuffle ON' : '🔀 Shuffle OFF');
}

function toggleRepeat() {
  isRepeat = !isRepeat;
  document.getElementById('repeatBtn').classList.toggle('active', isRepeat);
  showToast(isRepeat ? '🔁 Repeat ON' : '🔁 Repeat OFF');
}


/* ══════════════════════════════════════════════════════════
   LIKE / HEART
══════════════════════════════════════════════════════════ */

/** Toggle the liked state of the currently playing track. */
function toggleLikePlayer() {
  if (currentTrackIdx < 0) return;

  TRACKS[currentTrackIdx].liked = !TRACKS[currentTrackIdx].liked;
  const liked = TRACKS[currentTrackIdx].liked;

  const el = document.getElementById('playerLike');
  el.textContent = liked ? '♥' : '♡';
  el.classList.toggle('liked', liked);

  showToast(liked ? '❤️ Added to Liked Songs' : '💔 Removed from Liked Songs');
}


/* ══════════════════════════════════════════════════════════
   VOLUME  (click-to-set on the volume slider)
══════════════════════════════════════════════════════════ */

/**
 * Attach the volume slider click handler.
 * Called once by app.js after the DOM is ready.
 */
function initVolumeSlider() {
  document.querySelector('.vol-slider').addEventListener('click', function (e) {
    const ratio = e.offsetX / this.offsetWidth;
    document.getElementById('volFill').style.width = (ratio * 100) + '%';
  });
}


/* ══════════════════════════════════════════════════════════
   PRIVATE HELPERS  (prefixed with _)
══════════════════════════════════════════════════════════ */

/** Start the 1-second progress ticker. */
function _startTick() {
  _stopTick();
  progressInterval = setInterval(() => {
    currentProgress++;
    if (currentProgress >= trackDuration) {
      if (isRepeat) {
        currentProgress = 0;
      } else {
        nextTrack();
        return;
      }
    }
    _updateProgressUI();
  }, 1000);
}

/** Clear the progress ticker. */
function _stopTick() {
  clearInterval(progressInterval);
  progressInterval = null;
}

/** Sync the progress bar fill width and elapsed time label. */
function _updateProgressUI() {
  const pct = trackDuration > 0
    ? (currentProgress / trackDuration) * 100
    : 0;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('currentTime').textContent  = _formatTime(currentProgress);
}

/**
 * Convert seconds to "m:ss" string.
 * @param {number} totalSeconds
 * @returns {string}
 */
function _formatTime(totalSeconds) {
  const m   = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

/** Update the play/pause button icon. */
function _syncPlayBtn() {
  document.getElementById('mainPlayBtn').textContent = isPlaying ? '⏸' : '▶';
}

/** Pause/resume the CSS waveform animation. */
function _syncWaveform() {
  document.getElementById('waveform').classList.toggle('paused', !isPlaying);
}
