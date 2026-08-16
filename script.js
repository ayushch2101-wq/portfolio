/* ============================================================
   EDIT EVERYTHING HERE — this is the only place you need to touch.
   ============================================================ */
const CONFIG = {
  name: "Ayush",
  role: "Minecraft & Roblox Video Editor",
  available: true,
  heroSub: "I edit high-retention Minecraft and Roblox content — montages, story edits, and thumbnails built to get clicked and watched to the end.",
  aboutLead: "I'm a video editor specializing in Minecraft and Roblox content — from fast-cut montages to fully scripted story edits.",
  aboutBody: "Every edit is built around retention: pacing, sound design, and thumbnails that work together so viewers stay to the end and come back for the next upload.",
  email: "Ayushch2101@gmail.com",
  discordHandle: "DarkUnion67",
  discordInvite: "https://discord.gg/yourinvite",

  // Background video that plays behind the hero section (muted, looped, ~40% opacity).
  // Paste just the YouTube video ID (the part after "v=" in the URL).
  // Set to "" to disable and use the plain background instead.
  heroVideoId: "yCNUP2NAt-A",

  stats: [
    { num: "17+", label: "Videos Edited" },
    { num: "1+",   label: "Years Editing" },
    { num: "1L+", label: "Views Generated" },
    { num: "5+",  label: "Creators Served" }
  ],

  // Client / creator names shown in the scrolling strip.
  clients: [
    { name: "CraftyPlays", subs: "800 Subs" },
    { name: "BlockBusterTV", subs: "820 Subs" },
    { name: "RobloxRiley", subs: "640K Subs" },
    { name: "OreRunner", subs: "1.4M Subs" },
    { name: "PixelPatch", subs: "310K Subs" },
    { name: "NoobToProGaming", subs: "990K Subs" },
    { name: "StackedUp", subs: "205K Subs" },
    { name: "LootLegend", subs: "455K Subs" }
  ],

  // Your video showcase. Paste the YouTube video ID (the part
  // after "v=" in a YouTube URL). thumbnail is optional — leave
  // "" to use a styled placeholder instead of an image.
  projects: [
    { title: "Lozo Sample Edit", category: "Minecraft", youtubeId: "", thumbnail: "https://img.youtube.com/vi/fxRml0RfHys/maxresdefault.jpg" },
    { title: "Roblox Story Edit — The Heist", category: "Roblox",   youtubeId: "dQw4w9WgXcQ", thumbnail: "" },
    { title: "Speedrun Highlight Reel",       category: "Minecraft", youtubeId: "dQw4w9WgXcQ", thumbnail: "" },
    { title: "Roblox Brainrot Compilation",   category: "Roblox",   youtubeId: "dQw4w9WgXcQ", thumbnail: "" },
    { title: "PvP Montage — Sweat Arc",       category: "Minecraft", youtubeId: "dQw4w9WgXcQ", thumbnail: "" },
    { title: "Roblox Vlog Edit",              category: "Roblox",   youtubeId: "dQw4w9WgXcQ", thumbnail: "" }
  ],

  // Thumbnail gallery. image is optional — leave "" for a placeholder tile.
  thumbnails: [
    { title: "Revenge", tag: "Minecraft", image: "https://img.youtube.com/vi/f0N9YYrPQSg/maxresdefault.jpg" },
    { title: "SMP type",         tag: "Minecraft",    image: "https://img.youtube.com/vi/l0eexq4MTgU/maxresdefault.jpg" },
    { title: "Tutorial",       tag: "Minecraft", image: "https://i.pinimg.com/736x/a9/60/bd/a960bda972ac96aa38df48db027f47f7.jpg" },
    { title: "Adventure",     tag: "Minecraft",    image: "https://i.pinimg.com/736x/49/e2/ce/49e2ced285efa741eecbd073665e8403.jpg" },
    { title: "PVP guide",         tag: "Minecraft", image: "https://i.pinimg.com/1200x/3d/d7/8d/3dd78def93ab05307144916c063f190e.jpg" },
    { title: "Live Stream",          tag: "Roblox",    image: "https://i.pinimg.com/1200x/3c/85/40/3c85405e8150019d7a89f57ac909f742.jpg" },
    { title: "Noob to Pro",         tag: "Roblox", image: "https://i.pinimg.com/1200x/6d/7e/55/6d7e5522f31594a3ee47452799f8a74a.jpg" },
    { title: "Poor and Rich",      tag: "Roblox",    image: "https://i.pinimg.com/1200x/b7/20/b8/b720b8d736d72d162e7c7f49805eefdb.jpg" }
  ],

  testimonials: [
    { name: "CraftyPlays", channel: "800 Subs", rating: 5, quote: "Retention jumped almost 20% on the first video he edited. Now he's the only editor I trust with my main channel." },
    { name: "RobloxRiley", channel: "640 Subs", rating: 5, quote: "Fast turnaround, great pacing, and the thumbnails alone doubled my CTR." },
    { name: "OreRunner", channel: "140 Subs", rating: 5, quote: "Understands Minecraft content instantly — no back and forth needed, just great edits." },
    { name: "PixelPatch", channel: "310 Subs", rating: 4, quote: "Solid communication and always hits deadlines, even with tight turnarounds." },
    { name: "NoobToProGaming", channel: "990 Subs", rating: 5, quote: "My best-performing uploads this year were all edited by him." },
    { name: "LootLegend", channel: "1.5k Subs", rating: 5, quote: "Went from editing solo to fully outsourcing — best decision for my channel's growth." }
  ],

  socials: [
    { label: "Discord", url: "https://discord.gg/YxPaC7GuT" }, // filled from discordInvite below
    { label: "YouTube", url: "https://youtube.com/@clever_og?si=U3XV2Em0m_Cdm6cj" },
    { label: "Twitter / X", url: "https://x.com" }
  ]
};

/* ============================================================
   Rendering — no need to edit below this line
   ============================================================ */
document.getElementById('navName').textContent = CONFIG.name;
document.getElementById('heroAvail').textContent = CONFIG.available ? 'Available for new edits' : 'Currently booked';
document.getElementById('heroSub').textContent = CONFIG.heroSub;
document.getElementById('aboutLead').textContent = CONFIG.aboutLead;
document.getElementById('aboutBody').textContent = CONFIG.aboutBody;
document.getElementById('footerCopy').textContent = `© ${new Date().getFullYear()} ${CONFIG.name} — All rights reserved.`;

// Hero background video (muted, autoplay, looped, no controls)
const heroVideoBg = document.getElementById('heroVideoBg');
if(CONFIG.heroVideoId){
  const v = CONFIG.heroVideoId;
  const src = `https://www.youtube.com/embed/${v}?autoplay=1&mute=1&loop=1&playlist=${v}&controls=0&showinfo=0&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1`;
  const iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = 'Background video';
  iframe.setAttribute('allow', 'autoplay; encrypted-media');
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('aria-hidden', 'true');
  heroVideoBg.appendChild(iframe);
}

// Ember particles
const hero = document.querySelector('.hero');
for(let i=0;i<22;i++){
  const e = document.createElement('div');
  e.className='ember';
  const size = 2 + Math.random()*4;
  e.style.width = size+'px';
  e.style.height = size+'px';
  e.style.left = Math.random()*100+'%';
  e.style.setProperty('--drift', (Math.random()*60-30)+'px');
  e.style.animationDuration = (6+Math.random()*8)+'s';
  e.style.animationDelay = (Math.random()*10)+'s';
  e.style.background = Math.random()>0.5 ? 'var(--orange)' : 'var(--yellow)';
  hero.appendChild(e);
}

// Timeline divider timecodes (purely aesthetic, auto-generated)
document.querySelectorAll('.timeline-divider').forEach((el,i)=>{
  el.querySelector('.code').textContent = `00:0${i}:00`;
});

// Client marquee
const marquee = document.getElementById('marquee');
const clientsHtml = CONFIG.clients.map(c => `<div class="client"><span class="name">${c.name}</span><span class="subs mono">${c.subs}</span></div>`).join('');
marquee.innerHTML = clientsHtml + clientsHtml; // duplicated for seamless loop

// Stats
document.getElementById('statGrid').innerHTML = CONFIG.stats.map(s =>
  `<div class="stat"><div class="num">${s.num}</div><div class="lbl">${s.label}</div></div>`
).join('');

// Play icon svg
const playSvg = `<svg viewBox="0 0 24 24" fill="var(--text)"><path d="M8 5v14l11-7z"/></svg>`;

// Video grid
const videoGrid = document.getElementById('videoGrid');
videoGrid.innerHTML = CONFIG.projects.map((p) => `
  <div class="video-card" data-yt="${p.youtubeId}" data-cursor-hover>
    <div class="thumb">
      ${p.thumbnail ? `<img src="${p.thumbnail}" alt="${p.title}">` : ''}
      <div class="play">${playSvg}</div>
    </div>
    <div class="video-meta">
      <div class="tag mono">${p.category}</div>
      <div class="title">${p.title}</div>
    </div>
  </div>
`).join('');

// Lightbox behavior
const lightbox = document.getElementById('lightbox');
const lightboxFrame = document.getElementById('lightboxFrame');
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    const yt = card.getAttribute('data-yt');
    lightboxFrame.src = `https://www.youtube.com/embed/${yt}?autoplay=1`;
    lightbox.classList.add('open');
  });
});
function closeLightbox(){
  lightbox.classList.remove('open');
  lightboxFrame.src = '';
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });

// Thumbnail gallery
const thumbGrid = document.getElementById('thumbGrid');
thumbGrid.innerHTML = CONFIG.thumbnails.map(t => `
  <div class="thumb-tile" data-cursor-hover>
    ${t.image
      ? `<img src="${t.image}" alt="${t.title}">`
      : `<div class="ph" style="background:var(--fire-soft); width:100%; height:100%;"></div>`}
    <div class="cap">${t.title} · <span style="color:var(--orange)">${t.tag}</span></div>
  </div>
`).join('');

// Star svg
function stars(n){
  let out = '';
  for(let i=0;i<5;i++){
    out += `<svg viewBox="0 0 24 24" style="fill:${i<n?'var(--yellow)':'rgba(255,255,255,0.15)'}"><path d="M12 2l2.9 6.6L22 9.3l-5 4.7 1.4 7L12 17.8 5.6 21l1.4-7-5-4.7 7.1-.7z"/></svg>`;
  }
  return out;
}

// Testimonials
const testGrid = document.getElementById('testGrid');
testGrid.innerHTML = CONFIG.testimonials.map(t => `
  <div class="test-card">
    <div class="stars">${stars(t.rating)}</div>
    <p class="quote">"${t.quote}"</p>
    <div class="test-who">
      <div class="avatar">${t.name.charAt(0)}</div>
      <div>
        <div class="n">${t.name}</div>
        <div class="c">${t.channel}</div>
      </div>
    </div>
  </div>
`).join('');

// Contact links + socials
CONFIG.socials[0].url = CONFIG.discordInvite;
const mailIc = `<svg viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="1.8"><path d="M4 4h16v16H4z"/><path d="M4 6l8 7 8-7"/></svg>`;
const discordIc = `<svg viewBox="0 0 24 24" fill="var(--orange)"><path d="M20 6.5C18.6 5.7 17 5.2 15.4 5c-.2.3-.4.7-.6 1.1-1.7-.3-3.5-.3-5.2 0-.1-.4-.3-.8-.6-1.1-1.6.2-3.1.7-4.6 1.5C1.8 10 1 13.4 1.4 16.8c1.8 1.3 3.6 2.1 5.3 2.6.4-.6.8-1.2 1.1-1.9-.6-.2-1.2-.5-1.7-.9.1-.1.3-.2.4-.3 3.3 1.5 6.9 1.5 10.2 0 .1.1.3.2.4.3-.5.4-1.1.7-1.7.9.3.7.7 1.3 1.1 1.9 1.7-.5 3.5-1.3 5.3-2.6.5-4-.5-7.3-2.4-10.3zM9 14.5c-.9 0-1.6-.9-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9zm6 0c-.9 0-1.6-.9-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9z"/></svg>`;
document.getElementById('contactLinks').innerHTML = `
  <a class="contact-link" href="mailto:${CONFIG.email}" data-cursor-hover>
    <div class="ic">${mailIc}</div>
    <div><div class="k">Email</div><div class="v">${CONFIG.email}</div></div>
  </a>
  <a class="contact-link" href="${CONFIG.discordInvite}" target="_blank" rel="noopener" data-cursor-hover>
    <div class="ic">${discordIc}</div>
    <div><div class="k">Discord</div><div class="v">${CONFIG.discordHandle}</div></div>
  </a>
`;
document.getElementById('footerSocials').innerHTML = CONFIG.socials.map(s =>
  `<a href="${s.url}" target="_blank" rel="noopener" data-cursor-hover>${s.label}</a>`
).join('');

// Contact form -> opens mail client prefilled
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('fname').value;
  const email = document.getElementById('femail').value;
  const subject = document.getElementById('fsubject').value || 'New project inquiry';
  const msg = document.getElementById('fmsg').value;
  const body = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
  window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Mobile menu
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
burgerBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
closeMenu.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .timeline-divider').forEach(el => observer.observe(el));

/* ============================================================
   Custom animated cursor
   A small dot tracks the mouse instantly; a larger ring trails
   behind it with smooth easing (lerp), and grows/glows whenever
   it passes over anything clickable (data-cursor-hover, links,
   buttons, inputs). Automatically disabled on touch devices.
   ============================================================ */
(function initCustomCursor(){
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if(!isFinePointer) return; // skip entirely on touch/mobile

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if(!dot || !ring) return;

  let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
  let ringX = mouseX, ringY = mouseY;
  let shown = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
    if(!shown){
      shown = true;
      dot.classList.add('visible');
      ring.classList.add('visible');
    }
  }, { passive:true });

  window.addEventListener('mouseleave', () => {
    dot.classList.remove('visible');
    ring.classList.remove('visible');
    shown = false;
  });
  window.addEventListener('mouseenter', () => {
    dot.classList.add('visible');
    ring.classList.add('visible');
    shown = true;
  });

  // Smoothly ease the ring toward the pointer every frame.
  function animateRing(){
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  // Grow + glow on interactive elements.
  const hoverTargets = 'a, button, input, textarea, [data-cursor-hover]';
  document.addEventListener('mouseover', (e) => {
    if(e.target.closest(hoverTargets)) ring.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if(e.target.closest(hoverTargets)) ring.classList.remove('hover');
  });

  // Little squeeze on click for tactile feedback.
  window.addEventListener('mousedown', () => ring.classList.add('click'));
  window.addEventListener('mouseup', () => ring.classList.remove('click'));
})();