/* ===== Personalize here: names, date, letter, story, photos ===== */
const LOVE = {
  her: "",
  him: "",
  start: "2026-10-20T00:00:00",
  tagline: "",
  occasion: "Happy 1st Monthsarry",
  intro: "Our first meeting, medjo dungol cause I was a forceful person, ngayo kiss agad HAHA. We started in the most faster way, for me to know us better. I realized I had found someone who can match me. And I can’t wait to write the next chapter with you.",
  letter: [
    "Happy 1st monthsary, my honey!!. I wanted to write this down so you could read it slowly, in your own time, and feel every word the way I mean it.",
    "Before you, I didn’t know a person could feel like home. You showed me love that I always begged the universe, and in the quiet moments when we say nothing at all, I really do love it.",
    "Thank you my future wife, for choosing me on the easy days and the hard ones. You turned the void inside my head became a realization for me.",
    "I don’t have grand words but, only this: I love you, I’m proud of you, and I’m so grateful it’s you. Whatever comes next, I want to walk through it with your hand in mine, because all I ever want is to be with you, I LOVEEE YOUUUU!"
  ],
  // src: your photo as a data URI. Empty src shows a placeholder
  memories: [
    {d:"Favorite Picture", t:"The way we hug", p:"I love you my bossing, this is my fav. picture of us. I really do love the way you smile here. I LOVE YOU!", src:"1st.jpeg"},
    {d:"Our kiss Picture", t:"This pic <3", p:"I forgot what I was going to say the moment you looked at me. I love how you kiss me", src:"kiss-kiss.jpg"},
    {d:"November 16, 2025 (6:48 pm)", t:"The day I became yours", p:"The easiest, happiest yes of my life. wala ko pic around 6:48 pm amo na gin butang kulang ni kay cute", src:"this pic.jpg"},
    {d:"Today", t:"Still falling, a little more each day", p:"And I would choose you again, every single time. I love you boss, I really do love you. <3", src:"our vc time.jpg"}
  ],
  reasons: ["Your mind","Your kindness","How you hold my hand","the way you understand","The way you believe in me","Your warm hugs","Our crazy moments", "The way you showed me love","Simply, you"]
};
/* ============================================================ */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fmt = o => new Date(LOVE.start).toLocaleDateString('en-US', o);
document.title = LOVE.her + " & " + LOVE.him + ", with all my love";
$('#since').textContent = "Our first talk:" + fmt({month:'long',day:'numeric',year:'numeric'});
$('#hNames').innerHTML = LOVE.him;
$('#hTag').textContent = LOVE.tagline;
$('#intro').textContent = LOVE.intro;
$('#endName').textContent = "Forever yours, " + LOVE.him;
$('#endLine').textContent = LOVE.occasion + ", my love.";
$('#hDate').textContent = "First meet: " + fmt({month:'long',year:'numeric'});


const letter = $('#letter');
letter.innerHTML = '<p class="to">My dearest ' + LOVE.her + ',</p>' + LOVE.letter.map(t => '<p>'+t+'</p>').join('') + '<p>Always yours,</p><p class="sign">Froi</p>';
$('#reasons').innerHTML = LOVE.reasons.map(r => '<li>'+r+'</li>').join('');

function ph(i){
  const c = [['#ffd3dc','#e8a0b2'],['#ffe3d6','#e9aab0'],['#f6d0e0','#d493b0'],['#ffdada','#e39aa6']][i%4];
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><text x="200" y="245" font-size="90" text-anchor="middle" fill="#fff" opacity=".85">♥</text><text x="200" y="305" font-size="22" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-style="italic">Our photo ' + (i+1) + '</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
$('#rows').innerHTML = LOVE.memories.map((m,i) => '<div class="row"><div class="ph"><img src="'+(m.src||ph(i))+'" alt="'+m.t+'" loading="lazy"></div><div><time>'+m.d+'</time><h3>'+m.t+'</h3><p>'+m.p+'</p></div></div>').join('');

function tick(){
  const s = Math.max(0, Math.floor((Date.now() - new Date(LOVE.start)) / 1000));
  const v = [[Math.floor(s/86400),'Days'],[Math.floor(s%86400/3600),'Hours'],[Math.floor(s%3600/60),'Minutes'],[s%60,'Seconds']];
  $('#count').innerHTML = v.map(x => '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
}
tick(); setInterval(tick, 1000);

/* dock + progress */
$$('#dock button').forEach(b => b.onclick = () => document.getElementById(b.dataset.t).scrollIntoView({behavior:'smooth'}));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#dock button').forEach(b => b.classList.toggle('on', b.dataset.t === e.target.id)); }), {rootMargin:'-45% 0px -45% 0px'});
$$('#story section').forEach(s => io.observe(s));
addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; $('#bar').style.width = (h > 0 ? scrollY/h*100 : 0) + '%'; }, {passive:true});

/* hug */
$('#hug').onclick = e => {
  const r = e.currentTarget.getBoundingClientRect(), box = $('#hearts');
  for (let i=0;i<18;i++){
    const h = document.createElement('i'); h.textContent = '♥';
    h.style.cssText = 'left:'+(r.left+r.width/2)+'px;top:'+(r.top+r.height/2)+'px;font-size:'+(14+Math.random()*22)+'px;--x:'+(Math.random()*320-160)+'px;--y:'+(-80-Math.random()*260)+'px;--s:'+(.6+Math.random());
    box.appendChild(h); setTimeout(() => h.remove(), 1700);
  }
};

/* ===== Music: your song (music.mp3, same folder as index.html) ===== */
const SONG = { src: 'music.mp3', start: 0, volume: 0.85, fadeInMs: 3000 };
const song = new Audio(SONG.src);
song.loop = true;
song.preload = 'auto';
let fadeTimer, muted = false;

function fadeTo(target, ms, done){
  clearInterval(fadeTimer);
  const from = song.volume, t0 = performance.now();
  fadeTimer = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    song.volume = Math.max(0, Math.min(1, from + (target - from) * k));
    if (k === 1){ clearInterval(fadeTimer); if (done) done(); }
  }, 50);
}
function setPill(){
  $('#music').classList.toggle('off', muted);
  $('#mlabel').textContent = muted ? 'Music off' : 'Music on';
}
function startMusic(){
  song.volume = 0;
  if (SONG.start) song.currentTime = SONG.start;
  muted = false;
  song.play()
    .then(() => fadeTo(SONG.volume, SONG.fadeInMs))
    .catch(() => { muted = true; setPill(); });   // browser blocked it: she can tap the pill
  $('#music').classList.add('show');
  setPill();
}
$('#music').onclick = () => {
  if (song.paused){
    muted = false; song.volume = 0;
    song.play().then(() => fadeTo(SONG.volume, 800)).catch(() => {});
  } else {
    muted = true; fadeTo(0, 500, () => song.pause());
  }
  setPill();
};

/* ===== Open the letter ===== */
const lines = () => $$('#letter p');
let opened = false, timers = [];
function finish(){ $('#cont').style.display = 'inline-block'; $('#skip').style.display = 'none'; }
function reveal(from){
  timers.forEach(clearTimeout); timers = []; $('#cont').style.display = 'none'; $('#skip').style.display = '';
  lines().forEach(p => p.classList.remove('in'));
  lines().forEach((p,i) => timers.push(setTimeout(() => p.classList.add('in'), from + i*2300)));
  timers.push(setTimeout(finish, from + lines().length*2300));
}
function openLetter(){
  if (opened) return; opened = true;
  startMusic();                     // music starts the moment she opens the letter
  $('#env').classList.add('open');
  setTimeout(() => {
    $('#landing').classList.add('gone');
    setTimeout(() => {
      $('#landing').style.display = 'none';
      $('#story').classList.add('show'); $('#dock').classList.add('show');
      scrollTo(0,0); reveal(500);
    }, 800);
  }, 1200);
}
$('#openBtn').onclick = openLetter; $('#env').onclick = openLetter;
$('#skip').onclick = () => { timers.forEach(clearTimeout); lines().forEach(p => p.classList.add('in')); finish(); };
$('#cont').onclick = () => document.getElementById('s-story').scrollIntoView({behavior:'smooth'});
$('#again').onclick = () => { document.getElementById('s-letter').scrollIntoView({behavior:'smooth'}); reveal(700); };