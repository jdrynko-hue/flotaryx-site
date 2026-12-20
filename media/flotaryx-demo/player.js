const mediaBase = new URL('.', document.currentScript.src);
const dialog = document.getElementById('film-dialog');
const video = document.getElementById('film-player');
const voice = document.getElementById('film-voice');
const captions = document.getElementById('film-captions');
const tracks = Array.from(video.querySelectorAll('track'));
const chapters = {
  pl: [0, 42.96, 60.59, 73.76, 80],
  en: [0, 41.1, 56.4, 67, 73],
};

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

function matchTime(time, previousVoice, nextVoice) {
  const previous = chapters[previousVoice];
  const next = chapters[nextVoice];
  const chapter = previous.findIndex((start, index) => (
    index < previous.length - 1 && time < previous[index + 1]
  ));
  if (chapter < 0) return next.at(-1);
  const progress = (time - previous[chapter]) / (previous[chapter + 1] - previous[chapter]);
  return next[chapter] + progress * (next[chapter + 1] - next[chapter]);
}

function loadVoice() {
  mediaVoice = voice.value;
  for (const track of tracks) {
    track.src = new URL(`ad-${mediaVoice}-${track.srclang}.vtt`, mediaBase).href;
  }
  syncCaptions();
  video.preload = 'metadata';
  video.onloadedmetadata = () => {
    if (!dialog.open) return;
    if (requestedTime > 0) video.currentTime = Math.min(requestedTime, video.duration - 0.05);
    if (shouldPlay) video.play().catch(() => {});
  };
  const useWebM = mediaVoice === 'en' && video.canPlayType('video/webm; codecs="vp9, opus"');
  const extension = useWebM ? 'webm' : 'mp4';
  video.src = new URL(`flotaryx-ad-${mediaVoice}.${extension}`, mediaBase).href;
}

for (const button of document.querySelectorAll('[data-open-film]')) {
  button.addEventListener('click', () => {
    const language = document.documentElement.lang;
    voice.value = language === 'pl' ? 'pl' : 'en';
    if (pageLanguage !== language) {
      const localizedTrack = tracks.find(track => track.srclang === language);
      captions.value = localizedTrack ? language : voice.value;
      pageLanguage = language;
    }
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
  requestedTime = matchTime(requestedTime, mediaVoice, voice.value);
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
