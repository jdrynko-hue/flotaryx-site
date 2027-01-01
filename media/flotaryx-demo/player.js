const mediaBase = new URL('.', document.currentScript.src);
const dialog = document.getElementById('film-dialog');
const video = document.getElementById('film-player');
const voice = document.getElementById('film-voice');
const captions = document.getElementById('film-captions');
const tracks = Array.from(video.querySelectorAll('track'));
const filmTitle = document.getElementById('film-dialog-title');
const defaultTitle = filmTitle.textContent;
let film = 'ad';
let launcher;
let mediaVoice;
let pageLanguage;
let requestedTime = 0;
let shouldPlay = false;

function syncCaptions() {
  for (const track of tracks) {
    track.track.mode = track.srclang === captions.value ? 'showing' : 'disabled';
  }
}

function loadVoice() {
  mediaVoice = voice.value;
  for (const track of tracks) {
    // Episodes use the same cue windows for both narrators.
    const stem = film === 'ad' ? 'ad-' + mediaVoice : film;
    const url = new URL(stem + '-' + track.srclang + '.vtt?v=31-2', mediaBase).href;
    if (track.src === url) continue;
    // Reopening with a different voice can append a second copy of loaded cues.
    if (track.readyState === HTMLTrackElement.LOADED && track.track.mode === 'disabled') {
      track.track.mode = 'hidden';
    }
    for (const cue of Array.from(track.track.cues || [])) track.track.removeCue(cue);
    track.src = url;
  }
  syncCaptions();
  video.preload = 'metadata';
  video.onloadedmetadata = () => {
    if (!dialog.open) return;
    if (requestedTime > 0) video.currentTime = Math.min(requestedTime, video.duration - 0.05);
    if (shouldPlay) video.play().catch(() => {});
  };
  const useWebM = film === 'ad' && mediaVoice === 'en' && video.canPlayType('video/webm; codecs="vp9, opus"');
  const extension = useWebM ? 'webm' : 'mp4';
  video.src = new URL(`flotaryx-${film}-${mediaVoice}.${extension}?v=31-2`, mediaBase).href;
}

for (const button of document.querySelectorAll('[data-open-film]')) {
  button.addEventListener('click', () => {
    const language = document.documentElement.lang;
    voice.value = language === 'pl' ? 'pl' : 'en';
    if (pageLanguage !== language || captions.value === mediaVoice) {
      const localizedTrack = tracks.find(track => track.srclang === language);
      captions.value = localizedTrack ? language : voice.value;
      pageLanguage = language;
    }
    const requested = button.dataset.openFilm;
    film = requested === 'driver' || requested === 'garage' ? requested : 'ad';
    filmTitle.textContent = button.querySelector('.flx-scene-title')?.textContent || defaultTitle;
    launcher = button;
    requestedTime = 0;
    shouldPlay = true;
    dialog.showModal();
    loadVoice();
    video.play().catch(() => {});
  });
}

voice.addEventListener('change', () => {
  if (!dialog.open || mediaVoice === voice.value) return;
  if (video.readyState > 0) {
    requestedTime = video.currentTime;
    shouldPlay = !video.paused;
  }
  // Each film keeps its picture timing when the narration changes.
  if (captions.value === mediaVoice) captions.value = voice.value;
  loadVoice();
});

captions.addEventListener('change', syncCaptions);
video.textTracks.addEventListener('change', () => {
  if (!dialog.open) return;
  const active = tracks.find(track => track.track.mode === 'showing');
  captions.value = active?.srclang ?? '';
});

document.getElementById('film-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  video.onloadedmetadata = null;
  video.pause();
  video.removeAttribute('src');
  video.load();
  launcher?.focus();
});
