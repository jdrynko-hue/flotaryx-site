document.addEventListener('DOMContentLoaded',()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lang=document.documentElement.lang;
const locale=lang==='en'?'en-GB':lang;
const strings={
pl:["Kontrola zakończona", "Gotowość floty", "Obejrzyj film", "Zarządzaj flotą", "Paralaksa", "Dane przykładowe", "Centrum pomocy", "p.p."],
en:["Check complete", "Fleet readiness", "Watch film", "Manage your fleet", "Parallax", "Sample data", "Help centre", "pp"],
de:["Kontrolle beendet", "Flottenbereitschaft", "Film ansehen", "Flotte verwalten", "Parallaxe", "Beispieldaten", "Hilfezentrum", "PP"],
sk:["Kontrola dokončená", "Pripravenosť flotily", "Pozrieť film", "Spravovať flotilu", "Paralaxa", "Ukážkové údaje", "Centrum pomoci", "p. b."],
cs:["Kontrola dokončena", "Připravenost flotily", "Přehrát video", "Spravovat flotilu", "Paralaxa", "Ukázková data", "Centrum nápovědy", "p. b."],
hu:["Ellenőrzés kész", "Flottakészültség", "Film lejátszása", "Flotta kezelése", "Parallaxis", "Mintaadatok", "Súgóközpont", "szp."],
ro:["Verificare încheiată", "Disponibilitatea flotei", "Vezi filmul", "Gestionează flota", "Paralaxă", "Date demonstrative", "Centru de ajutor", "p.p."],
es:["Revisión completada", "Flota disponible", "Ver vídeo", "Gestionar flota", "Paralaje", "Datos de ejemplo", "Centro de ayuda", "p. p."],
fr:["Contrôle terminé", "Flotte disponible", "Voir le film", "Gérer votre flotte", "Parallaxe", "Données fictives", "Centre d’aide", "pts"],
it:["Controllo completato", "Flotta disponibile", "Guarda il video", "Gestisci la flotta", "Parallasse", "Dati di esempio", "Centro assistenza", "p.p."],
uk:["Огляд завершено", "Готовність автопарку", "Переглянути відео", "Керувати автопарком", "Паралакс", "Приклад даних", "Довідковий центр", "в. п."],
pt:["Verificação concluída", "Frota disponível", "Ver vídeo", "Gerir a frota", "Paralaxe", "Dados de exemplo", "Centro de ajuda", "p.p."]
};
const [done,ready,film,pick,motion,sample,help,growth]=strings[lang]||strings.en;
const mapping={done,ready,film,pick,motion,sample,growth:'+4 '+growth};
for(const el of $$('[data-extra]'))el.textContent=mapping[el.dataset.extra];
const cal=new Intl.DateTimeFormat(locale,{weekday:'short',timeZone:'UTC'});
$$('.days span').forEach((d,i)=>{const day=cal.format(new Date(Date.UTC(2025,0,6+i)));d.textContent=day.charAt(0).toLocaleUpperCase(locale)+day.slice(1,2)});
const split={pl:3,en:3,de:3,sk:3,cs:3,hu:3,ro:3,es:4,fr:4,it:4,pt:4,uk:3};
const heading=$('.hero h1'),words=heading.textContent.trim().split(/\s+/);
const front=words.slice(0,split[lang]).join(' '),end=words.slice(split[lang]).join(' ');
const a=document.createElement('span'), b=document.createElement('em');
a.textContent=front;b.textContent=end;heading.replaceChildren(a,' ',b);
heading.classList.toggle('long',heading.textContent.length>46);
const langBox=$('.language-switcher'),menu=$('.fx-menu'),drawer=$('#fx-drawer');
const summary=langBox.querySelector('summary');
menu.setAttribute('aria-label',$('#fx-nav').getAttribute('aria-label'));
const here=new URL(location.href);here.hash='';
$('base').href=here.href;
for(const l of $$('a[href^="#"]'))l.href=here.href+l.hash;
const add=(parent,href,label)=>{
 const l=document.createElement('a');l.href=href;l.textContent=label;parent.append(l);return l;
};
const helpURL=lang==='en'?'/help/':'/help/'+lang+'/';
const foot=$('.footer-inner nav');
add(foot,helpURL,help);
for(const link of $$('.header-nav a'))drawer.append(link.cloneNode(true));
add(drawer,'#savings',$('#savings .eyebrow').textContent);
add(drawer,'#faq',$('#faq h2').textContent);
add(drawer,helpURL,help);
const install=$('.header-actions .nav-install');
add(drawer,install.href,install.textContent);
add(drawer,$('.nav-wide-login').href,$('.nav-wide-login').textContent);
const expand=state=>{drawer.hidden=!state;menu.setAttribute('aria-expanded',String(state));if(state)langBox.open=false};
menu.addEventListener('click',()=>expand(drawer.hidden));
document.addEventListener('click',e=>{
 if(!langBox.contains(e.target))langBox.open=false;
 if(!menu.contains(e.target))expand(false);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!drawer.hidden){expand(false);menu.focus()}
 if(langBox.open){langBox.open=false;summary.focus()}
});
const head=$('.header-inner');
function fit(){
 head.classList.remove('fx-condensed');
 const nav=$('.header-nav');
 if(nav.offsetHeight>36||head.scrollWidth>head.clientWidth+2||$('.nav-install').offsetHeight>51)head.classList.add('fx-condensed');
}
document.fonts.ready.then(fit);
window.addEventListener('resize',fit);
for(const [i,question] of $$('.faq').entries()){
 const h=question.querySelector('h3'), answer=question.querySelector('p');
 const button=document.createElement('button');button.type='button';button.textContent=h.textContent;h.replaceChildren(button);
 answer.id='fx-answer-'+i;
 button.setAttribute('aria-controls',answer.id);
 button.setAttribute('aria-expanded',String(question.classList.contains('open')));
 button.addEventListener('click',()=>{button.setAttribute('aria-expanded',String(question.classList.toggle('open')))});
}
const icons=['van','clock','work','document'];
$$('.role h3').forEach((h,i)=>{
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class','fx-icon');svg.setAttribute('aria-hidden','true');
 const use=document.createElementNS(svg.namespaceURI,'use');
 use.setAttribute('href','#fx-'+icons[i]);svg.append(use);h.before(svg);
});
const zoom=document.createElement('dialog');zoom.className='fx-lightbox';
const close=document.createElement('button');close.textContent='×';close.type='button';close.setAttribute('aria-label',document.querySelector('#film-close').getAttribute('aria-label'));close.onclick=()=>zoom.close();
const pic=new Image();zoom.append(close,pic);document.body.append(zoom);
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
for(const img of $$('.showcase img, #report-image')){
 img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-haspopup','dialog');
 const open=()=>{pic.src=img.src;pic.alt=img.alt;zoom.setAttribute('aria-label',img.alt);zoom.showModal();zoom.scrollTop=0};
 img.addEventListener('click',open);
 img.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();open()}});
}
});
