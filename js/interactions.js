/**
 * interactions.js — Card tilt, counters, typed text
 */
export function initInteractions() {
  initCardTilt();
  initCounters();
  initTypedText();
}

/* ---- Card Mouse Tilt + Glow ---- */
function initCardTilt() {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');

      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -4;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4;
      card.style.transform = `translateY(-6px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });

  document.querySelectorAll('.skill-category[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -3;
      const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 3;
      card.style.transform = `translateY(-4px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) perspective(800px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

/* ---- Counter Animation ---- */
function initCounters() {
  const stats = document.querySelectorAll('.stat-number');
  let done = false;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !done) {
          done = true;
          stats.forEach((el) => {
            const target = parseInt(el.dataset.target);
            const start = performance.now();
            const dur = 2000;
            (function tick(now) {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 4);
              el.innerHTML = Math.floor(eased * target) + '<span class="stat-plus">+</span>';
              if (p < 1) requestAnimationFrame(tick);
              else el.innerHTML = target + '<span class="stat-plus">+</span>';
            })(start);
          });
        }
      });
    },
    { threshold: 0.5 }
  );
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) obs.observe(heroStats);
}

/* ---- Typed Text ---- */
function initTypedText() {
  const roles = [
    'Mobile Developer',
    'Flutter Developer',
    'React Native Developer',
    'Full-Stack Engineer',
  ];
  let roleIdx = 0, charIdx = 0, deleting = false;
  const el = document.querySelector('.hero-role');

  function type() {
    if (!el) return;
    const role = roles[roleIdx];

    if (!deleting) {
      charIdx++;
      if (charIdx > role.length) {
        setTimeout(() => { deleting = true; type(); }, 2000);
        return;
      }
    } else {
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }

    el.innerHTML = role.substring(0, charIdx) + '<span class="type-cursor">|</span>';
    setTimeout(type, deleting ? 40 : 80);
  }

  setTimeout(type, 2500);
}
