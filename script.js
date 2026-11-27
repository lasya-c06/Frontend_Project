
// ================================================
// STELLAR GUIDE — MAIN SCRIPT
// ================================================

// ─── CURSOR ───
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursorDot) {
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  }
  if (cursorRing) {
    cursorRing.style.left = mouseX + 'px';
    cursorRing.style.top = mouseY + 'px';
  }
});

document.addEventListener('mousedown', () => { if(cursorRing) { cursorRing.style.transform = 'translate(-50%,-50%) scale(0.7)'; } });
document.addEventListener('mouseup', () => { if(cursorRing) { cursorRing.style.transform = 'translate(-50%,-50%) scale(1)'; } });

// ─── LOADER ───
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => { loader.classList.add('hidden'); }, 2200);
  }
});

// ─── STAR CANVAS ───
function initStarCanvas() {
  const canvas = document.getElementById('star-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let mouseX = W/2, mouseY = H/2;
  const LAYERS = [
    { count: 120, size: 0.8, speed: 0.006, color: 'rgba(240,244,255,' },
    { count: 60, size: 1.5, speed: 0.003, color: 'rgba(200,220,255,' },
    { count: 30, size: 2.5, speed: 0.001, color: 'rgba(100,180,255,' }
  ];
  const stars = [];
  const shootingStars = [];

  LAYERS.forEach(layer => {
    for (let i = 0; i < layer.count; i++) {
      stars.push({
        x: Math.random() * W, y: Math.random() * H,
        baseX: Math.random() * W, baseY: Math.random() * H,
        size: Math.random() * layer.size + 0.3,
        speed: layer.speed, color: layer.color,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.02 + Math.random() * 0.03,
        opacity: 0.4 + Math.random() * 0.6
      });
    }
  });

  function spawnShootingStar() {
    if (Math.random() > 0.3) return;
    const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;
    shootingStars.push({
      x: Math.random() * W * 0.7, y: Math.random() * H * 0.3,
      vx: Math.cos(angle) * (4 + Math.random() * 4),
      vy: Math.sin(angle) * (4 + Math.random() * 4),
      length: 80 + Math.random() * 120,
      opacity: 1, life: 1
    });
  }

  let shootTimer = 0;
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
    ctx.clearRect(0, 0, W, H);
    // Nebula
    const grad = ctx.createRadialGradient(W*0.3, H*0.2, 0, W*0.3, H*0.2, W*0.4);
    grad.addColorStop(0, 'rgba(30,10,80,0.25)'); grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);
    const grad2 = ctx.createRadialGradient(W*0.7, H*0.6, 0, W*0.7, H*0.6, W*0.35);
    grad2.addColorStop(0, 'rgba(10,30,60,0.2)'); grad2.addColorStop(1, 'transparent');
    ctx.fillStyle = grad2; ctx.fillRect(0,0,W,H);

    // Parallax offset
    const ox = (mouseX / W - 0.5) * 30;
    const oy = (mouseY / H - 0.5) * 20;

    stars.forEach(s => {
      s.twinkle += s.twinkleSpeed;
      const alpha = s.opacity * (0.6 + 0.4 * Math.sin(s.twinkle));
      const px = s.baseX + ox * s.speed * 100;
      const py = s.baseY + oy * s.speed * 100;
      ctx.beginPath();
      ctx.arc(px, py, s.size, 0, Math.PI * 2);
      ctx.fillStyle = s.color + alpha + ')';
      ctx.fill();
      if (s.size > 1.5) {
        ctx.beginPath();
        ctx.arc(px, py, s.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = s.color + (alpha * 0.15) + ')';
        ctx.fill();
      }
    });

    // Shooting stars
    shootTimer++;
    if (shootTimer % 180 === 0) spawnShootingStar();
    shootingStars.forEach((s, i) => {
      s.x += s.vx; s.y += s.vy; s.life -= 0.015;
      if (s.life <= 0) { shootingStars.splice(i, 1); return; }
      const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * (s.length/6), s.y - s.vy * (s.length/6));
      g.addColorStop(0, `rgba(255,255,255,${s.life})`);
      g.addColorStop(1, 'transparent');
      ctx.beginPath(); ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * (s.length/6), s.y - s.vy * (s.length/6));
      ctx.strokeStyle = g; ctx.lineWidth = 1.5; ctx.stroke();
    });

    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });
}

// ─── NAVBAR ───
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  }
  // Highlight active link
  const links = document.querySelectorAll('.nav-links a, .mobile-nav a');
  links.forEach(a => {
    if (a.href === window.location.href) a.classList.add('active');
  });
  // Update user state display
  updateNavUserState();
}

// ─── USER STATE ───
function getUser() {
  const user = localStorage.getItem('sg_user');
  return user ? JSON.parse(user) : null;
}
function isGuest() { return localStorage.getItem('sg_guest') === 'true'; }
function isLoggedIn() { return !!getUser(); }

function updateNavUserState() {
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;
  const user = getUser();
  if (user) {
    navActions.replaceChildren();
    const label = document.createElement('span');
    label.style.cssText = "font-family:'Jost';font-size:0.8rem;color:var(--text-secondary)";
    label.textContent = `👤 ${typeof user.username === 'string' ? user.username : ''}`;
    const signOut = document.createElement('button');
    signOut.type = 'button';
    signOut.className = 'nav-btn login';
    signOut.textContent = 'Sign Out';
    signOut.addEventListener('click', logout);
    navActions.append(label, signOut);
  } else if (isGuest()) {
    navActions.replaceChildren();
    const guestBadge = document.createElement('span');
    guestBadge.className = 'nav-btn guest-badge';
    guestBadge.textContent = '🌙 Guest Mode';
    const signIn = document.createElement('a');
    signIn.href = getBasePath() + 'login.html';
    signIn.className = 'nav-btn login';
    signIn.style.display = 'inline-flex';
    signIn.textContent = 'Sign In';
    navActions.append(guestBadge, signIn);
  }
}

function logout() {
  localStorage.removeItem('sg_user');
  localStorage.removeItem('sg_guest');
  window.location.href = getBasePath() + 'login.html';
}

function getBasePath() {
  return '';
}

// ─── SCROLL REVEAL ───
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ─── TOAST ───
function showToast(msg, duration = 3000) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ─── MODAL ───
function openModal(content) {
  let overlay = document.getElementById('main-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'main-modal';
    overlay.innerHTML = `<div class="modal"><button class="modal-close" id="modal-close-btn">✕</button><div id="modal-body"></div></div>`;
    document.body.appendChild(overlay);
    document.getElementById('modal-close-btn').onclick = closeModal;
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  }
  document.getElementById('modal-body').innerHTML = content;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const overlay = document.getElementById('main-modal');
  if (overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── ABOUT CARDS ───
const aboutData = [
  { icon: '⭐', title: 'What are Stars?', preview: 'Giant luminous spheres of plasma held by gravity, fusing hydrogen into helium and radiating light across the cosmos.', full: `<h3>What are Stars?</h3><p>Stars are enormous, luminous spheres of hot plasma held together by their own gravitational force. At their cores, nuclear fusion converts hydrogen into helium, releasing tremendous amounts of energy as light and heat.<br><br>Stars vary enormously — from red dwarfs smaller than Jupiter to supergiants hundreds of times larger than our Sun. Their life cycles span millions to billions of years, beginning in stellar nurseries called nebulae and ending as white dwarfs, neutron stars, or black holes depending on their mass.<br><br>Our Sun is a medium-sized yellow dwarf star, about 4.6 billion years old, located 27,000 light-years from the galactic center. It will continue burning for another 5 billion years before expanding into a red giant and then collapsing into a white dwarf.</p>` },
  { icon: '🌌', title: 'What are Constellations?', preview: 'Patterns of stars in the sky that humans named and used for navigation, storytelling, and tracking seasons for millennia.', full: `<h3>What are Constellations?</h3><p>Constellations are patterns of stars as seen from Earth that humans have grouped together and named. The International Astronomical Union (IAU) officially recognizes 88 modern constellations that together cover the entire sky.<br><br>It's important to note that stars in a constellation are rarely physically related — they simply appear close together from our vantage point. In reality, they may be separated by enormous distances. Constellations are essentially 2D projections of a 3D universe onto our sky.<br><br>Humans have used constellations for thousands of years to navigate seas, mark seasons, tell stories, track agricultural cycles, and connect with the divine. Different cultures developed their own constellation traditions — the IAU's 88 are primarily based on ancient Greek, though they incorporate traditions from Babylonia, Egypt, and Arab astronomers.</p>` },
  { icon: '🏛️', title: 'Ancient Constellations', preview: '48 constellations catalogued by Ptolemy in 150 CE, rooted in Babylonian, Greek, and Egyptian astronomical traditions.', full: `<h3>Ancient Constellations</h3><p>The 48 ancient constellations were catalogued by the Greek astronomer Claudius Ptolemy in his 2nd-century work "Almagest." These constellations have roots going back thousands of years to Babylonian, Sumerian, Egyptian, and Greek astronomical traditions.<br><br>The Babylonians were among the first to systematically map the sky around 1200 BCE, identifying the zodiac constellations and many others. Their system passed through Persian and Arab scholars before reaching ancient Greece, where it was refined and expanded.<br><br>Famous ancient constellations include Orion (the Hunter), Ursa Major (the Great Bear), Perseus, Andromeda, and the 12 zodiac signs. These constellations carry rich mythological stories that were used to teach moral lessons, explain natural phenomena, and preserve cultural memory across generations.</p>` },
  { icon: '🔭', title: 'Modern Constellations', preview: 'The 40 additional constellations added by Renaissance and Baroque-era astronomers to map the previously unknown southern sky.', full: `<h3>Modern Constellations</h3><p>When European explorers sailed south of the equator in the 15th and 16th centuries, they encountered star fields unknown to ancient astronomers. In response, cartographers and astronomers created new constellations to fill these gaps.<br><br>Petrus Plancius (1592), Johann Bayer (1603), and Nicolas-Louis de Lacaille (1756) were among the most prolific creators of new constellations, adding 40 to Ptolemy's original 48. Many of these new constellations were named after scientific instruments of the era — Telescopium (the Telescope), Microscopium (the Microscope), Horologium (the Clock) — reflecting the spirit of the Scientific Revolution.<br><br>In 1922, the IAU standardized the list at 88 official constellations, and in 1930, astronomer Eugène Delporte defined precise boundaries for each, dividing the entire celestial sphere with no gaps or overlaps.</p>` },
  { icon: '♈', title: 'Zodiac Signs', preview: 'Twelve constellations along the ecliptic that the Sun passes through during the year, forming the basis of both astronomy and astrology.', full: `<h3>Zodiac Signs</h3><p>The zodiac is a band of sky extending about 8° on either side of the ecliptic — the Sun's apparent annual path against the background stars. This band contains 13 constellations (the 12 traditional zodiac plus Ophiuchus), though traditional astrology uses only 12.<br><br>The 12 zodiac constellations are: Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpius, Sagittarius, Capricornus, Aquarius, and Pisces. As Earth orbits the Sun, the Sun appears to move through each constellation in turn over the course of a year.<br><br>Due to Earth's axial precession (a 26,000-year wobble), the Sun's position in the zodiac has shifted significantly since the zodiac system was created ~2,500 years ago. Astronomically, the Sun is in Aries from April 18–May 13, but astrological Aries spans March 21–April 19. This "precession of the equinoxes" is why astronomical and astrological signs no longer align.</p>` },
  { icon: '🌞', title: 'Astronomy vs Astrology', preview: 'Astronomy is the scientific study of celestial objects; astrology attempts to predict human affairs from celestial positions.', full: `<h3>Astronomy vs Astrology</h3><p><strong>Astronomy</strong> is a natural science that studies celestial objects, space, and the physical universe as a whole using observation, mathematics, and the scientific method. Astronomers use telescopes, spacecraft, and complex instruments to understand the physics, chemistry, and evolution of stars, galaxies, black holes, and the cosmos.<br><br><strong>Astrology</strong> is a belief system asserting that the positions of celestial bodies at the time of birth influence human personality and predict future events. While it has deep cultural and historical roots going back thousands of years, astrology is not considered a science — controlled studies have not found statistically significant evidence for its claims.<br><br>Despite their differences, the two were historically intertwined — many early astronomers like Kepler and Galileo also practiced astrology as a source of income. The Scientific Revolution eventually separated them, establishing astronomy as a rigorous empirical discipline while astrology evolved into a cultural and psychological practice.</p>` },
  { icon: '🧭', title: 'Northern vs Southern Sky', preview: 'Earth\'s two celestial hemispheres contain different stars and constellations, each with unique navigation guides and cultural traditions.', full: `<h3>Northern vs Southern Sky</h3><p>Earth's equator divides the sky into two celestial hemispheres, each offering a different view of the cosmos.<br><br>The <strong>Northern Sky</strong> circles around Polaris (the North Star), which sits nearly directly above Earth's north pole. It contains iconic constellations like Ursa Major, Cassiopeia, Orion, and Perseus, as well as the Andromeda Galaxy. Polaris has been invaluable for navigation in the northern hemisphere for millennia.<br><br>The <strong>Southern Sky</strong> rotates around the south celestial pole, which has no bright "south star" — the Southern Cross (Crux) points roughly toward it. The southern sky contains some of the most spectacular deep-sky objects: the Milky Way's dense core in Sagittarius, the nearest star system (Alpha Centauri), the Magellanic Clouds (our nearest galaxy neighbors), and the brilliant star Canopus. Many southern constellations were named by European explorers and include scientific instruments reflecting their era.</p>` },
  { icon: '🧠', title: 'Why Humans See Patterns', preview: 'Pareidolia, storytelling, and navigation needs drove our ancestors to connect random stars into meaningful shapes and epic tales.', full: `<h3>Why Humans See Patterns in Stars</h3><p>The human tendency to see meaningful patterns in random stimuli is called <strong>apophenia</strong>, and our specific ability to recognize faces and shapes where none exist is <strong>pareidolia</strong>. These cognitive tendencies helped our ancestors identify predators in foliage, recognize allies in crowds — and see hunters, bears, and scorpions in random arrangements of stars.<br><br>Beyond psychology, there were powerful practical reasons. Constellations served as a <strong>celestial calendar</strong> — the appearance of certain constellations heralded planting seasons, migrations, monsoons, and festivals. Sailors used star patterns for navigation across featureless oceans. Priests used them to time religious ceremonies.<br><br>Constellations also served as a <strong>cultural memory system</strong> — myths embedded in star patterns were easier to remember and transmit across generations than abstract astronomical data. The night sky was humanity's first library, encyclopedia, and GPS all in one.</p>` },
  { icon: '✨', title: 'What is an Asterism?', preview: 'A prominent pattern of stars that is not one of the 88 official constellations, often easier to spot and used for navigation.', full: `<h3>What is an Asterism?</h3><p>An asterism is a prominent pattern or group of stars that is not one of the 88 officially recognized constellations. Unlike constellations, which have official boundaries and are recognized by the International Astronomical Union (IAU), asterisms are informal star groupings that people commonly recognize and use for navigation or storytelling.<br><br>Some famous asterisms include:<br>• The Big Dipper (part of Ursa Major)<br>• The Little Dipper (part of Ursa Minor)<br>• The Summer Triangle (formed by Vega, Altair, and Deneb)<br>• Orion's Belt (part of the constellation Orion)<br><br><strong>Key Differences from Constellations:</strong><br><br><strong>Official Recognition:</strong> Constellations are officially defined with precise boundaries covering the entire sky. Asterisms have no official status and can overlap multiple constellations.<br><br><strong>Size and Scope:</strong> Constellations are large areas of sky containing many stars. Asterisms are smaller, more recognizable patterns within or across constellations.<br><br><strong>Purpose:</strong> Constellations divide the sky for astronomical mapping. Asterisms are primarily used for practical purposes like navigation (e.g., finding Polaris using the Big Dipper) and casual stargazing.<br><br><strong>Cultural Significance:</strong> While constellations often carry ancient myths, asterisms are more modern and practical, though some have cultural importance in navigation and folklore.</p>` }
];

function renderAboutCards() {
  const grid = document.getElementById('about-grid');
  if (!grid) return;
  grid.innerHTML = aboutData.map((item, i) => `
    <div class="about-card reveal" style="transition-delay:${i*0.1}s" onclick="openAboutModal(${i})">
      <div class="card-shimmer"></div>
      <span class="card-icon">${item.icon}</span>
      <div class="card-title">${item.title}</div>
      <div class="card-preview">${item.preview}</div>
      <div class="card-more">Read More <span>→</span></div>
    </div>
  `).join('');
  
  // Set up scroll reveal for newly created cards
  const cards = grid.querySelectorAll('.about-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(card => obs.observe(card));
}
function openAboutModal(i) {
  openModal(`<div class="modal-text">${aboutData[i].full}</div>`);
}

// ─── CONSTELLATION CARDS ───
let activeFilter = 'all';
let searchQuery = '';
let activeFilters = new Set(['all']);

function getFilteredConstellations() {
  return constellations.filter(c => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) ||
      c.type.toLowerCase().includes(q) || c.hemisphere.toLowerCase().includes(q) ||
      (c.brightestStar && c.brightestStar.toLowerCase().includes(q));
    let matchFilter = activeFilters.has('all') || activeFilters.size === 0;
    if (!matchFilter) {
      if (activeFilters.has('ancient') && c.type === 'Ancient') matchFilter = true;
      if (activeFilters.has('modern') && c.type === 'Modern') matchFilter = true;
      if (activeFilters.has('zodiac') && c.zodiac) matchFilter = true;
      if (activeFilters.has('northern') && (c.hemisphere === 'Northern' || c.hemisphere === 'Both')) matchFilter = true;
      if (activeFilters.has('southern') && (c.hemisphere === 'Southern' || c.hemisphere === 'Both')) matchFilter = true;
    }
    return matchSearch && matchFilter;
  });
}

function getTypeClass(c) {
  const tags = [];
  tags.push(`<span class="const-tag tag-${c.type.toLowerCase()}">${c.type}</span>`);
  if (c.zodiac) tags.push(`<span class="const-tag tag-zodiac">Zodiac</span>`);
  if (c.hemisphere === 'Northern') tags.push(`<span class="const-tag tag-northern">Northern</span>`);
  else if (c.hemisphere === 'Southern') tags.push(`<span class="const-tag tag-southern">Southern</span>`);
  else tags.push(`<span class="const-tag tag-northern">Both</span>`);
  return tags.join('');
}

function getFavs() { return JSON.parse(localStorage.getItem('sg_favs') || '[]'); }
function setFavs(favs) { localStorage.setItem('sg_favs', JSON.stringify(favs)); }
function isFav(name) { return getFavs().includes(name); }
function toggleFav(name, btn) {
  if (!isLoggedIn()) { showToast('🔒 Please login to save favourites'); return; }
  let favs = getFavs();
  if (favs.includes(name)) { favs = favs.filter(f => f !== name); btn.classList.remove('active'); btn.textContent = '♡'; showToast(`💫 Removed from favourites`); }
  else { favs.push(name); btn.classList.add('active'); btn.textContent = '♥'; showToast(`❤️ Added to favourites`); }
  setFavs(favs);
}

function renderConstellations() {
  const grid = document.getElementById('const-grid');
  if (!grid) return;
  const filtered = getFilteredConstellations();
  if (!filtered.length) { grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);font-family:'Jost';padding:3rem">No constellations found matching your search.</div>`; return; }
  grid.innerHTML = filtered.slice(0, 8).map((c, i) => `
    <div class="const-card reveal" style="transition-delay:${(i%8)*0.08}s">
      <div class="const-img">
        <img src="${c.image}" alt="${c.name}" onerror="this.parentElement.innerHTML='<span style=\\'font-size:3rem\\'>⭐</span>'">
      </div>
      <div class="const-body">
        <div class="const-name">${c.name} <span style="font-family:'Jost';font-size:0.75rem;color:var(--text-muted)">(${c.abbreviation})</span></div>
        <div class="const-meta">${getTypeClass(c)}</div>
        <div class="const-desc">${c.mythology ? c.mythology.substring(0,140)+'...' : ''}</div>
        <div class="const-actions">
          <button class="btn-explore" onclick="openConstellationModal('${c.name}')">✦ Explore</button>
          <button class="btn-fav ${isFav(c.name)?'active':''}" onclick="toggleFav('${c.name}', this)" title="Favourite">${isFav(c.name)?'♥':'♡'}</button>
        </div>
      </div>
    </div>
  `).join('');
  initScrollReveal();
}

function openConstellationModal(name) {
  const c = constellations.find(x => x.name === name);
  if (!c) return;
  // Track history
  trackHistory(c);
  const indiaTxt = c.visibleInIndia
    ? `<span class="india-badge visible">✅ Visible in India — Size Rank: ${c.sizeRank}</span>`
    : `<span class="india-badge hidden-star">❌ Not visible in India</span>`;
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
    ${c.zodiac ? `<div class="modal-section-title">✦ Zodiac Element</div><p class="modal-text">Element: ${c.element}</p>` : ''}
    <div style="margin-top:1.5rem;display:flex;gap:0.8rem;flex-wrap:wrap">
      <button class="btn-primary" onclick="toggleFav('${c.name}', this);this.textContent=isFav('${c.name}')?'❤️ Saved':'♡ Save to Favourites'" style="font-size:0.82rem;padding:0.6rem 1.2rem">
        ${isFav(c.name)?'❤️ Saved':'♡ Save to Favourites'}
      </button>
    </div>
  `);
}

// ─── HISTORY ───
function trackHistory(constellation) {
  if (!isLoggedIn()) return;
  let history = JSON.parse(localStorage.getItem('sg_history') || '[]');
  // Remove duplicates
  history = history.filter(h => h.name !== constellation.name);
  history.unshift({ name: constellation.name, time: new Date().toLocaleString(), abbreviation: constellation.abbreviation });
  if (history.length > 50) history.pop();
  localStorage.setItem('sg_history', JSON.stringify(history));
}

// ─── FILTERS ───
function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      if (f === 'all') {
        activeFilters.clear(); activeFilters.add('all');
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      } else {
        activeFilters.delete('all');
        document.querySelector('.filter-btn[data-filter="all"]')?.classList.remove('active');
        if (activeFilters.has(f)) { activeFilters.delete(f); btn.classList.remove('active'); }
        else { activeFilters.add(f); btn.classList.add('active'); }
        if (activeFilters.size === 0) { activeFilters.add('all'); document.querySelector('.filter-btn[data-filter="all"]')?.classList.add('active'); }
      }
      renderConstellations();
    });
  });
}

// ─── SEARCH ───
function initSearch() {
  const input = document.getElementById('const-search');
  if (!input) return;
  input.addEventListener('input', () => { searchQuery = input.value; renderConstellations(); });
}

// ─── RANDOM CONSTELLATION ───
function initRandom() {
  const btn = document.getElementById('random-btn');
  if (!btn) return;
  btn.addEventListener('click', showRandom);
}
function showRandom() {
  const c = constellations[Math.floor(Math.random() * constellations.length)];
  const result = document.getElementById('random-result');
  if (!result) return;
  result.innerHTML = `
    <div class="random-const-card">
      <div style="font-family:'Orbitron';font-size:0.65rem;color:var(--text-muted);letter-spacing:0.3em;margin-bottom:0.5rem">✦ RANDOM CONSTELLATION</div>
      <div class="random-const-name">${c.name}</div>
      <div class="random-const-star">⭐ ${c.brightestStar} · ${c.hemisphere} Hemisphere</div>
      <div class="random-const-myth">${c.mythology}</div>
      <div style="margin-top:1.5rem;display:flex;gap:0.8rem;flex-wrap:wrap">
        <button class="btn-primary" onclick="openConstellationModal('${c.name}')" style="font-size:0.82rem;padding:0.7rem 1.5rem">✦ Full Details</button>
        <button class="btn-outline" onclick="showRandom()" style="font-size:0.82rem;padding:0.7rem 1.5rem">🎲 Another</button>
      </div>
    </div>
  `;
}

// ─── INTERACTIVE STARS ───
function initInteractiveStars() {
  const container = document.querySelector('.random-stars-bg');
  if (!container) return;
  const facts = starFacts;
  for (let i = 0; i < 25; i++) {
    const star = document.createElement('div');
    star.className = 'interactive-star';
    const size = 2 + Math.random() * 4;
    star.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;top:${Math.random()*100}%;
      animation-delay:${Math.random()*3}s;
      animation-duration:${2+Math.random()*3}s;
    `;
    star.addEventListener('click', (e) => {
      // Remove old popup
      document.querySelectorAll('.fact-popup').forEach(p => p.remove());
      const popup = document.createElement('div');
      popup.className = 'fact-popup';
      popup.textContent = facts[Math.floor(Math.random() * facts.length)];
      popup.style.left = Math.min(e.clientX, window.innerWidth - 300) + 'px';
      popup.style.top = (e.clientY - 80) + 'px';
      document.body.appendChild(popup);
      setTimeout(() => popup.remove(), 4000);
    });
    container.appendChild(star);
  }
}

// ─── OBSERVATION LOG ───
function initObsLog() {
  const addBtn = document.getElementById('obs-add-btn');
  const input = document.getElementById('obs-input');
  if (!addBtn || !input) return;
  addBtn.addEventListener('click', addObsNote);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') addObsNote(); });
  renderObsNotes();
}
function addObsNote() {
  if (!isLoggedIn() && !isGuest()) { showToast('🔒 Please login to save notes'); return; }
  if (!isLoggedIn()) { showToast('🔒 Please login to save observation notes'); return; }
  const input = document.getElementById('obs-input');
  const text = input.value.trim();
  if (!text) return;
  const notes = JSON.parse(localStorage.getItem('sg_obs') || '[]');
  notes.unshift({ id: Date.now(), text, date: new Date().toLocaleDateString() });
  localStorage.setItem('sg_obs', JSON.stringify(notes));
  input.value = '';
  renderObsNotes();
  showToast('🌙 Observation saved!');
}
function deleteObsNote(id) {
  let notes = JSON.parse(localStorage.getItem('sg_obs') || '[]');
  notes = notes.filter(n => n.id !== id);
  localStorage.setItem('sg_obs', JSON.stringify(notes));
  renderObsNotes();
}
function renderObsNotes() {
  const list = document.getElementById('obs-list');
  if (!list) return;
  const notes = JSON.parse(localStorage.getItem('sg_obs') || '[]');
  if (!notes.length) { list.innerHTML = `<div class="obs-empty">🌌 No observations yet. Start recording your night sky journey!</div>`; return; }
  list.replaceChildren();
  notes.forEach(note => {
    const item = document.createElement('div');
    item.className = 'obs-item';

    const icon = document.createElement('span');
    icon.style.fontSize = '1.2rem';
    icon.textContent = '🔭';

    const details = document.createElement('div');
    details.style.flex = '1';
    const noteText = document.createElement('div');
    noteText.className = 'obs-text';
    noteText.textContent = typeof note.text === 'string' ? note.text : '';
    const noteDate = document.createElement('div');
    noteDate.className = 'obs-date';
    noteDate.textContent = typeof note.date === 'string' ? note.date : '';
    details.append(noteText, noteDate);

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'obs-btn-del';
    deleteButton.title = 'Delete';
    deleteButton.textContent = '🗑';
    deleteButton.addEventListener('click', () => deleteObsNote(note.id));

    item.append(icon, details, deleteButton);
    list.appendChild(item);
  });
}

// ─── INIT ALL ───
document.addEventListener('DOMContentLoaded', () => {
  initStarCanvas();
  initNavbar();
  initScrollReveal();
  renderAboutCards();
  renderConstellations();
  initFilters();
  initSearch();
  initRandom();
  initInteractiveStars();
  initObsLog();
  checkAccess();
});

function checkAccess() {
  const user = getUser(); const guest = isGuest();
  if (!user && !guest) {
    const path = window.location.pathname;
    if (!path.includes('login.html')) {
      window.location.href = getBasePath() + 'login.html';
    }
  }
}
