/* ════════════════════════════════
   HEALTH PODCAST — main.js
════════════════════════════════ */

// ── Custom Cursor ──────────────────────────
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .ep-card, .topic-card, .platform-btn').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ── Nav scroll behavior ────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ── Reveal on scroll ──────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-up, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Trigger hero elements on load
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
    el.classList.add('revealed');
  });
});

// ── Animated counters ─────────────────────
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current >= 1000
      ? (current / 1000).toFixed(current % 1000 === 0 ? 0 : 1) + 'K'
      : current + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target >= 1000
      ? (target / 1000) + 'K+'
      : target + '+';
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.dataset.count));
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ── Fetch & render episodes ───────────────
fetch('/api/episodes')
  .then(r => r.json())
  .then(episodes => renderEpisodes(episodes))
  .catch(() => console.log('Episodes API not available'));

function renderEpisodes(episodes) {
  const grid = document.getElementById('episodesGrid');
  if (!grid) return;

  grid.innerHTML = episodes.map((ep, i) => `
    <div class="ep-card reveal-up" style="--delay:${i * 0.07}s">
      <div class="ep-header" style="background: linear-gradient(135deg, ${ep.color}dd, ${ep.color}99)">
        <span class="ep-number">${ep.episode}</span>
        <h3 class="ep-title">${ep.title}</h3>
        <p class="ep-subtitle">${ep.subtitle}</p>
        <div class="ep-play">▶</div>
      </div>
      <div class="ep-body">
        <p class="ep-desc">${ep.description}</p>
        <div class="ep-tags">
          ${ep.tags.map(t => `<span class="ep-tag">${t}</span>`).join('')}
        </div>
        <div class="ep-meta">
          <span>${ep.date}</span>
          <span class="ep-duration">⏱ ${ep.duration}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Observe newly added cards
  grid.querySelectorAll('.ep-card').forEach(card => revealObserver.observe(card));
}

// ── Play button toggle ────────────────────
let playing = false;
const playBtn = document.getElementById('playBtn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? '⏸' : '▶';
    document.querySelectorAll('.cover-equalizer span').forEach(span => {
      span.style.animationPlayState = playing ? 'running' : 'paused';
    });
  });
}

// ── Progress bar animation ────────────────
let progressFill = document.querySelector('.progress-fill');
let progressThumb = document.querySelector('.progress-thumb');
if (progressFill) {
  let pct = 26;
  setInterval(() => {
    if (playing) {
      pct = Math.min(pct + 0.02, 100);
      progressFill.style.width = pct + '%';
      progressThumb.style.left = pct + '%';
    }
  }, 200);
}

// ── 3D card tilt on mousemove ─────────────
const card3d = document.querySelector('.pc3d-inner');
const cardWrap = document.querySelector('.podcast-card-3d');
if (cardWrap && card3d) {
  cardWrap.addEventListener('mousemove', (e) => {
    const rect = cardWrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card3d.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 8}deg)`;
  });
  cardWrap.addEventListener('mouseleave', () => {
    card3d.style.transform = 'rotateY(-8deg) rotateX(4deg)';
  });
}

// ── Subscribe form ────────────────────────
const subForm = document.getElementById('subForm');
if (subForm) {
  subForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = subForm.querySelector('input');
    showToast(`🌿 感谢订阅！${input.value} 已添加到收听列表`);
    input.value = '';
  });
}

// ── Mobile nav ────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.flexDirection = open ? '' : 'column';
    navLinks.style.position = open ? '' : 'absolute';
    navLinks.style.top = open ? '' : '100%';
    navLinks.style.left = open ? '' : '0';
    navLinks.style.right = open ? '' : '0';
    navLinks.style.background = open ? '' : 'rgba(248,243,236,0.97)';
    navLinks.style.padding = open ? '' : '16px 32px 24px';
    navLinks.style.backdropFilter = open ? '' : 'blur(20px)';
  });
}

// ── Toast notification ────────────────────
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// ── Smooth scroll for anchor links ────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
