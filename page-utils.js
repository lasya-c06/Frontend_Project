
// ================================================
// STELLAR GUIDE — PAGE UTILITIES (for sub-pages)
// ================================================

// ─── CURSOR ───
(function initCursor() {
  const cd = document.getElementById('cursor-dot');
  const cr = document.getElementById('cursor-ring');
  if (!cd || !cr) return;
  document.addEventListener('mousemove', (e) => {
    cd.style.left = e.clientX + 'px'; cd.style.top = e.clientY + 'px';
    cr.style.left = e.clientX + 'px'; cr.style.top = e.clientY + 'px';
  });
  document.addEventListener('mousedown', () => cr.style.transform = 'translate(-50%,-50%) scale(0.7)');
  document.addEventListener('mouseup', () => cr.style.transform = 'translate(-50%,-50%) scale(1)');
})();

// ─── LOADER ───
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 1800);
});

// ─── STAR CANVAS ───
(function initCanvas() {
  const canvas = document.getElementById('star-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let mX = W/2, mY = H/2;
  const stars = Array.from({length: 180}, () => ({
    bx: Math.random()*W, by: Math.random()*H,
    s: Math.random()*1.8+0.3,
    sp: 0.001+Math.random()*0.005,
    t: Math.random()*Math.PI*2, ts: 0.02+Math.random()*0.025,
    op: 0.3+Math.random()*0.7,
    col: Math.random() > 0.85 ? 'rgba(179,157,219,' : Math.random() > 0.7 ? 'rgba(100,180,255,' : 'rgba(220,230,255,'
  }));
  const shooters = [];
  let sTimer = 0;
  function spawnShooter() {
    if (Math.random() > 0.4) return;
    const a = Math.PI/4 + (Math.random()-0.5)*0.4;
    shooters.push({ x: Math.random()*W*0.6, y: Math.random()*H*0.3, vx: Math.cos(a)*(4+Math.random()*5), vy: Math.sin(a)*(4+Math.random()*5), life: 1 });
  }
  let lastFrame = 0;
  function draw(now = 0) {
    if (document.hidden) {
      requestAnimationFrame(draw);
      return;
    }
    if (now - lastFrame < 33) {
      requestAnimationFrame(draw);
      return;
    }
    lastFrame = now;
    ctx.clearRect(0,0,W,H);
    // Nebula glows
    [[W*.25,H*.2,'rgba(25,8,70,0.3)',W*.45],[W*.75,H*.65,'rgba(5,20,55,0.25)',W*.4],[W*.5,H*.45,'rgba(15,5,40,0.15)',W*.3]].forEach(([x,y,c,r]) => {
      const g = ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,c); g.addColorStop(1,'transparent'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    });
    const ox = (mX/W-0.5)*25, oy = (mY/H-0.5)*18;
    stars.forEach(s => {
      s.t += s.ts;
      const a = s.op * (0.5 + 0.5*Math.sin(s.t));
      const px = s.bx + ox*s.sp*200, py = s.by + oy*s.sp*200;
      ctx.beginPath(); ctx.arc(px,py,s.s,0,Math.PI*2);
      ctx.fillStyle = s.col+a+')'; ctx.fill();
      if (s.s > 1.2) { ctx.beginPath(); ctx.arc(px,py,s.s*3,0,Math.PI*2); ctx.fillStyle=s.col+(a*.12)+')'; ctx.fill(); }
    });
    sTimer++;
    if (sTimer % 200 === 0) spawnShooter();
    shooters.forEach((s,i) => {
      s.x+=s.vx; s.y+=s.vy; s.life-=0.016;
      if(s.life<=0){shooters.splice(i,1);return;}
      const g=ctx.createLinearGradient(s.x,s.y,s.x-s.vx*15,s.y-s.vy*15);
      g.addColorStop(0,`rgba(255,255,255,${s.life})`); g.addColorStop(1,'transparent');
      ctx.beginPath(); ctx.moveTo(s.x,s.y); ctx.lineTo(s.x-s.vx*15,s.y-s.vy*15);
      ctx.strokeStyle=g; ctx.lineWidth=1.5; ctx.stroke();
    });
    requestAnimationFrame(draw);
  }
  draw();
  document.addEventListener('mousemove', e => { mX=e.clientX; mY=e.clientY; });
  window.addEventListener('resize', () => { W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; });
})();

// ─── HAMBURGER ───
document.addEventListener('DOMContentLoaded', () => {
  const hb = document.getElementById('hamburger');
  const mn = document.getElementById('mobile-nav');
  if(hb&&mn) hb.addEventListener('click', () => mn.classList.toggle('open'));
  // Active link
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if(a.href === window.location.href) a.classList.add('active');
  });
});

// ─── SCROLL REVEAL ───
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => { if(e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i*60); });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}
document.addEventListener('DOMContentLoaded', initScrollReveal);

// ─── TOAST ───
function showToast(msg, dur=3000) {
  let t = document.getElementById('toast');
  if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t);}
  t.textContent=msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), dur);
}

// Render account controls with DOM APIs so locally stored usernames are never
// interpreted as HTML.
function renderAuthNav(container, user) {
  if (!container) return;
  container.replaceChildren();
  if (user && typeof user.username === 'string') {
    const label = document.createElement('span');
    label.style.cssText = "font-family:'Jost';font-size:0.8rem;color:var(--text-secondary)";
    label.textContent = `👤 ${user.username}`;

    const signOut = document.createElement('button');
    signOut.type = 'button';
    signOut.className = 'nav-btn login';
    signOut.textContent = 'Sign Out';
    signOut.addEventListener('click', () => {
      localStorage.removeItem('sg_user');
      localStorage.removeItem('sg_guest');
      window.location.href = 'login.html';
    });
    container.append(label, signOut);
    return;
  }

  const signIn = document.createElement('a');
  signIn.href = 'login.html';
  signIn.className = 'nav-btn login';
  signIn.textContent = 'Sign In';
  container.append(signIn);
}

// ─── MODAL (shared) ───
function openModal(content) {
  let ov = document.getElementById('main-modal');
  if(!ov){
    ov=document.createElement('div');
    ov.className='modal-overlay';ov.id='main-modal';
    ov.innerHTML=`<div class="modal"><button class="modal-close" id="modal-close-btn">✕</button><div id="modal-body"></div></div>`;
    document.body.appendChild(ov);
    document.getElementById('modal-close-btn').onclick=closeModal;
    ov.addEventListener('click', e=>{if(e.target===ov)closeModal();});
  }
  document.getElementById('modal-body').innerHTML=content;
  ov.classList.add('open'); document.body.style.overflow='hidden';
}
function closeModal() {
  const ov=document.getElementById('main-modal');
  if(ov){ov.classList.remove('open');document.body.style.overflow='';}
}
document.addEventListener('keydown', e=>{if(e.key==='Escape')closeModal();});

// ─── OPEN CONSTELLATION MODAL (works on any page) ───
function openConstellationModal(name) {
  const c = constellations.find(x => x.name === name);
  if (!c) return;
  trackHistory(c);
  const indiaTxt = c.visibleInIndia
    ? `<span class="india-badge visible">✅ Visible in India — Size Rank: ${c.sizeRank}</span>`
    : `<span class="india-badge hidden-star">❌ Not visible from India</span>`;
  openModal(`
    <div class="modal-image"><img src="${c.image}" alt="${c.name} constellation" onerror="this.style.display='none'"></div>
    <div class="modal-title">${c.name}</div>
    <div class="modal-abbr">✦ ${c.abbreviation} · ${c.type} · ${c.hemisphere} Hemisphere</div>
    <div class="modal-grid">
      <div class="modal-field"><label>BRIGHTEST STAR</label><p>${c.brightestStar}</p></div>
      <div class="modal-field"><label>SIZE RANK</label><p>${c.sizeRank}</p></div>
      <div class="modal-field"><label>REGION</label><p>${c.region}</p></div>
      <div class="modal-field"><label>TYPE</label><p>${c.type}${c.zodiac?' · Zodiac':''}</p></div>
    </div>
    ${indiaTxt}
    <div class="modal-section-title">✦ Mythology</div>
    <p class="modal-text">${c.mythology}</p>
    <div class="modal-section-title">✦ Major Stars</div>
    <p class="modal-text">${c.majorStars}</p>
    <div class="modal-section-title">✦ Deep Sky Objects</div>
    <p class="modal-text">${c.deepSkyObjects}</p>
    <div class="modal-section-title">✦ Fascinating Facts</div>
    <p class="modal-text">${c.facts}</p>
    ${c.zodiac?`<div class="modal-section-title">✦ Element</div><p class="modal-text">Element: ${c.element}</p>`:''}
    <div style="margin-top:1.5rem;display:flex;gap:0.8rem;flex-wrap:wrap">
      <button class="btn-primary" id="fav-modal-btn" onclick="toggleFavModal('${c.name}',this)" style="font-size:0.82rem;padding:0.6rem 1.2rem">
        ${isFav(c.name)?'❤️ Saved to Favourites':'♡ Save to Favourites'}
      </button>
    </div>
  `);
}
function isFav(n){return JSON.parse(localStorage.getItem('sg_favs')||'[]').includes(n);}
function toggleFavModal(name,btn){
  if(!localStorage.getItem('sg_user')){showToast('🔒 Please login to save favourites');return;}
  let f=JSON.parse(localStorage.getItem('sg_favs')||'[]');
  if(f.includes(name)){f=f.filter(x=>x!==name);btn.textContent='♡ Save to Favourites';showToast('Removed from favourites');}
  else{f.push(name);btn.textContent='❤️ Saved to Favourites';showToast('❤️ Added to favourites');}
  localStorage.setItem('sg_favs',JSON.stringify(f));
}
function trackHistory(c) {
  if(!localStorage.getItem('sg_user'))return;
  let h=JSON.parse(localStorage.getItem('sg_history')||'[]');
  h=h.filter(x=>x.name!==c.name);
  h.unshift({name:c.name,time:new Date().toLocaleString(),abbreviation:c.abbreviation});
  if(h.length>50)h.pop();
  localStorage.setItem('sg_history',JSON.stringify(h));
}
