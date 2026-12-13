const mediaBase = new URL('.', document.currentScript.src);
const dialog=document.getElementById('film-dialog');
const video=document.getElementById('film-player');
const voice=document.getElementById('film-voice');
const captions=document.getElementById('film-captions');
const triggerButtons=document.querySelectorAll('[data-open-film]');
let launcher;
let requestedTime=0;
let shouldPlay=false;
let mediaVoice;

function syncCaptions(){
 for(const track of video.textTracks){
   track.mode=track.language===captions.value?'showing':'disabled';
 }
}
function loadVoice(){
 mediaVoice=voice.value;
 video.preload="metadata";
 video.src=new URL('fleet-'+mediaVoice+'-wide.mp4?v=stable-20261213', mediaBase).href;
 video.onloadedmetadata=()=>{
   if(!dialog.open)return;
   if(requestedTime>0)video.currentTime=Math.min(requestedTime,video.duration-.05);
   if(shouldPlay)video.play().catch(()=>{});
 };
}
triggerButtons.forEach(button=>button.addEventListener('click',()=>{
 if (!mediaVoice) voice.value=document.documentElement.lang==='pl'?'pl':'en';
 launcher=button;
 requestedTime=0;
 shouldPlay=true;
 dialog.showModal();
 syncCaptions();
 loadVoice();
 video.play().catch(()=>{});
}));
voice.addEventListener('change',()=>{
 if(!dialog.open||mediaVoice===voice.value)return;
 requestedTime=video.readyState>0?video.currentTime:requestedTime;
 shouldPlay=video.readyState>0?!video.paused:shouldPlay;
 loadVoice();
});
captions.addEventListener('change',syncCaptions);
video.textTracks.addEventListener('change',()=>{
 const active=Array.from(video.textTracks).find(track=>track.mode==='showing');
 const selected=active?.language||'';
 if(captions.value!==selected)captions.value=selected;
});
document.getElementById('film-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
 video.onloadedmetadata=null;
 video.pause();
 video.removeAttribute('src');
 video.load();
 launcher?.focus();
});
