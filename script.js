
const $=id=>document.getElementById(id);document.documentElement.style.setProperty('--lace','url("assets/images/images-1.png")');const cover=$('cover'),main=$('main'),video=$('heroVideo');let opened=false;const music=$('weddingMusic'),musicToggle=$('musicToggle');function syncMusic(){const playing=!music.paused&&!music.ended;musicToggle.setAttribute('aria-pressed',String(playing));const label=playing?'Выключить музыку':'Включить музыку';musicToggle.setAttribute('aria-label',label);musicToggle.title=label;musicToggle.querySelector('.music-label').textContent=label}function startMusic(){try{const attempt=music.play();if(attempt&&attempt.catch)attempt.catch(syncMusic)}catch(e){syncMusic()}}music.addEventListener('play',syncMusic);music.addEventListener('pause',syncMusic);music.addEventListener('ended',syncMusic);music.addEventListener('error',syncMusic);musicToggle.addEventListener('click',()=>{if(music.paused)startMusic();else music.pause()});video.muted=true;video.defaultMuted=true;video.playsInline=true;video.addEventListener('playing',()=>video.classList.add('ready'));const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function openInvitation(){
 if(opened)return;opened=true;
 $('open').setAttribute('aria-disabled','true');
 window.scrollTo({top:0,left:0,behavior:'instant'});
 cover.classList.add('opening');document.body.classList.add('opened');
 // Start both media elements inside the user's tap (required by iOS).
 startMusic();
 video.play().catch(()=>{});
 function finish(){cover.hidden=true;cover.classList.remove('opening');cover.classList.add('gone');cover.setAttribute('aria-hidden','true');main.inert=false;document.body.classList.remove('locked');$('welcome').querySelector('.reveal')?.classList.add('visible');}
 setTimeout(finish,reduced?0:1750);
}
$('open').addEventListener('click',e=>{e.preventDefault();openInvitation()});
$('open').addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();openInvitation()}});
document.documentElement.classList.add('enhanced');document.body.classList.add('locked');main.inert=true;window.addEventListener('keydown',e=>{if(!opened&&e.key==='Escape')openInvitation()});if('IntersectionObserver'in window){document.documentElement.classList.add('js');const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');ob.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>ob.observe(e))}
const target=new Date(WEDDING_CONFIG.date).getTime();function tick(){let s=Math.max(0,Math.floor((target-Date.now())/1000));const vals=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(vals[i]).padStart(2,'0'))}tick();setInterval(tick,1000);
function saveFile(content,type,name){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}$('calendar').addEventListener('click',()=>saveFile(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Demo//RU','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:wedding-20270710@example.invalid','DTSTAMP:20261215T000000Z','DTSTART;VALUE=DATE:20270710','DTEND;VALUE=DATE:20270711','SUMMARY:Свадьба Сергея и Алины','LOCATION:База отдыха «Подснежники»\\, Смоленск\\, СНТ «Славутич»','URL:https://yandex.ru/maps/-/CXXEeCKi','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar;charset=utf-8','wedding.ics'));
document.querySelectorAll('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.faq details[open]').forEach(other=>{if(other!==d)other.open=false})}));

(function(){
  document.querySelectorAll('img[data-stock-fallback]').forEach(function(img){
    const alternatives=img.dataset.stockFallback.split('|').filter(Boolean);
    const parent=img.parentElement;
    function retry(){
      img.style.visibility='hidden';
      if(alternatives.length){img.src=alternatives.shift();}
      else{img.dataset.stockLoaded='false';parent.classList.add('stock-unavailable');}
    }
    function loaded(){img.style.visibility='visible';img.dataset.stockLoaded='true';parent.classList.remove('stock-unavailable');}
    img.addEventListener('error',retry);
    img.addEventListener('load',loaded);
    if(img.complete){if(img.naturalWidth)loaded();else retry();}
  });
})();
