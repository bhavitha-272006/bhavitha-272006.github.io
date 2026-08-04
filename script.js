/* ==========================================================================
   CHINNI BHAVITHA — AI ENGINEER PORTFOLIO
   Vanilla JS: loader, particle network, scroll reveal, counters, typing
   effect, nav highlighting, ripple buttons, contact form, back-to-top.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------- LOADER ---------------------------- */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 900);
  });

  /* ---------------------------- SCROLL PROGRESS + NAVBAR STATE ---------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';

    navbar.classList.toggle('scrolled', scrollTop > 40);
    backToTop.classList.toggle('visible', scrollTop > 500);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------------------------- MOBILE NAV TOGGLE ---------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------- ACTIVE SECTION HIGHLIGHTING ---------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------------------------- SCROLL REVEAL ---------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------- COUNTERS ---------------------------- */
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    if (prefersReducedMotion) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(tick);
  }

  /* ---------------------------- LIVE SPAM CLASSIFIER DEMO ---------------------------- */
  // Compact TF-IDF + Logistic Regression model (trained on a small demo corpus of
  // spam/ham SMS examples using the same scikit-learn pipeline as the actual project).
  const SPAM_MODEL = {"vocab":["10000","50000","500000","80086","90","account","act","activate","actually","alert","amazing","application","apply","appreciate","approved","area","asked","assignment","attached","available","avoid","badminton","bahamas","bank","big","billing","birthday","bit","bonus","book","buy","card","cash","check","claim","click","college","congratulations","credit","did","discount","exclusive","expires","family","fee","form","free","function","immediately","instantly","internship","investment","just","late","let","limited","link","ll","loan","lottery","meeting","new","number","offer","parcel","pay","premium","professor","project","quick","really","receive","reply","reschedule","review","reward","selected","send","session","share","study","subscription","team","tell","text","thanks","tickets","time","timeline","today","tomorrow","tonight","traffic","trial","trip","triple","twice","unclaimed","understand","unknown","unless","unsubscribe","update","uploaded","urgent","vacation","valued","ve","verify","view","voicemail","voucher","waiting","walmart","want","week","weekend","win","winner","won"],"idf":[4.012261575505201,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,3.7245795030534206,4.012261575505201,4.417726683613366,4.417726683613366,4.012261575505201,4.417726683613366,4.012261575505201,4.417726683613366,4.417726683613366,4.012261575505201,4.417726683613366,4.417726683613366,4.012261575505201,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.012261575505201,3.7245795030534206,4.012261575505201,4.012261575505201,3.164963715117998,2.913649286837092,4.012261575505201,3.501435951739211,4.012261575505201,4.012261575505201,3.7245795030534206,3.7245795030534206,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,2.8082887711792655,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,3.501435951739211,4.012261575505201,3.501435951739211,3.7245795030534206,3.7245795030534206,4.012261575505201,4.012261575505201,4.012261575505201,3.7245795030534206,4.012261575505201,4.012261575505201,3.501435951739211,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,3.501435951739211,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201,3.7245795030534206,4.012261575505201,4.012261575505201,4.417726683613366,4.417726683613366,4.012261575505201,4.417726683613366,4.417726683613366,3.7245795030534206,4.417726683613366,3.164963715117998,3.7245795030534206,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.012261575505201,4.417726683613366,3.7245795030534206,4.417726683613366,4.417726683613366,4.417726683613366,4.012261575505201,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.417726683613366,4.012261575505201,3.7245795030534206,4.012261575505201,4.012261575505201,4.012261575505201,4.012261575505201],"coef":[0.5407907890941461,0.3297381816171629,0.24111838167764957,0.2194082917053575,0.29108620935140284,0.7148641718670575,0.5100516483185221,0.15218711698877485,-0.4191093251398284,0.49275834127546936,-0.35036099158046996,-0.5463529421804995,0.3297381816171629,-0.3368555282082574,0.5083444822481151,0.3279722424547902,-0.25790752532588684,-0.7324847560895273,0.19192674020293365,0.29108620935140284,0.25802824466102003,-0.6273237561636346,0.19218822201392857,0.33478708021763437,0.2874691414244161,0.39600216498686913,-0.35036099158046996,-0.2080487244270756,0.19192674020293365,0.32467517016698955,0.3814472290480707,0.5498682976380047,0.4013096746666697,-0.8207300384834418,0.9740591717304724,1.289923067807066,-0.5567193326630745,-0.11632756995591431,0.3703641511120847,-0.7702186501784726,0.7036152044618369,0.7397669871187644,0.40285410286259654,-0.552440785217781,0.600887136832487,-0.5988095573942729,1.403295674638719,-0.6223950677718101,0.5940025877055397,0.38318156687304294,-0.47905210872598286,0.5643988380320316,0.20715054154297793,-0.4327759355022025,-0.8871940174879288,0.559271395939228,-0.03257997526940256,-0.462425665476855,0.5083444822481151,0.5531496442969072,-0.6735071506461283,0.44537851443690574,0.6501863141737043,0.6053042958598095,0.600887136832487,0.600887136832487,0.47996896832736513,-0.7038086083940547,-0.5493219479791555,0.5617001166260933,-0.6865813461868763,0.7353990650126783,0.4413769978532747,-0.09025393677338857,-0.5185427966149194,0.4013096746666697,0.45530342154663034,-0.8545190691368862,-0.4999467679045159,-1.0274921003383402,-0.6329062425361058,0.4978757061484064,-0.43296777704174766,-0.26846203199166147,0.3735821297652017,-0.3368555282082574,0.2194082917053575,-0.027539549076621685,-0.24128019905577688,0.17881753548161813,-0.9931624835536818,0.19218822201392857,-0.2080487244270756,0.15218711698877485,-0.40493071495043115,0.2399171385143798,0.2556047386096858,0.29606730695701494,-0.4273846090232213,0.2373867425695332,0.33478708021763437,0.25600319769894786,-0.10032986089143923,-0.397480055000641,0.6481056447606416,0.32467517016698955,0.24993788522192165,0.32467517016698955,0.5384059086778542,0.3279722424547902,0.2373867425695332,0.15152319712119705,0.3279722424547902,0.2444073655369807,-0.5670409185561126,0.25653172171586475,-0.5853445005507251,0.6283208439307179,0.561159681521929,0.4409635178866136],"intercept":-0.1599140657118368};

  const spamWordIndex = {};
  SPAM_MODEL.vocab.forEach((w, i) => { spamWordIndex[w] = i; });

  function classifySpamText(text) {
    const tokens = text.toLowerCase().match(/[a-z0-9]+/g) || [];
    const counts = {};
    tokens.forEach(t => {
      if (spamWordIndex.hasOwnProperty(t)) {
        counts[t] = (counts[t] || 0) + 1;
      }
    });
    const matched = Object.keys(counts);
    if (matched.length === 0) return null;

    const vecValues = matched.map(w => counts[w] * SPAM_MODEL.idf[spamWordIndex[w]]);
    const norm = Math.sqrt(vecValues.reduce((s, v) => s + v * v, 0)) || 1;

    let logit = SPAM_MODEL.intercept;
    matched.forEach((w, i) => {
      const tfidf = vecValues[i] / norm;
      logit += tfidf * SPAM_MODEL.coef[spamWordIndex[w]];
    });
    const prob = 1 / (1 + Math.exp(-logit));
    return prob;
  }

  const spamBtn = document.getElementById('spamDemoBtn');
  const spamInput = document.getElementById('spamDemoInput');
  const spamResult = document.getElementById('spamDemoResult');

  if (spamBtn) {
    spamBtn.addEventListener('click', () => {
      const text = spamInput.value.trim();
      if (!text) {
        spamResult.innerHTML = '<span style="color:var(--text-faint)">Type a message first.</span>';
        return;
      }
      const prob = classifySpamText(text);
      if (prob === null) {
        spamResult.innerHTML = '<span style="color:var(--text-faint)">Not enough recognizable words — try a longer message.</span>';
        return;
      }
      const pct = Math.round(prob * 100);
      if (prob >= 0.5) {
        spamResult.innerHTML = `<span class="tag-spam">SPAM</span> — ${pct}% spam probability`;
      } else {
        spamResult.innerHTML = `<span class="tag-ham">HAM (not spam)</span> — ${100 - pct}% ham probability`;
      }
    });
  }

  /* ---------------------------- TYPING ANIMATION ---------------------------- */
  const roles = [
    'AI Engineer',
    'AI/ML Engineer'
  ];
  const typedEl = document.getElementById('typedRole');
  let roleIndex = 0, charIndex = roles[0].length, deleting = false;

  function typeLoop() {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
      return;
    }
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      if (charIndex > current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
      }
    }
    typedEl.textContent = roles[roleIndex].substring(0, charIndex);
    setTimeout(typeLoop, deleting ? 45 : 85);
  }
  // Initialize: start by deleting isn't needed; begin fresh
  roleIndex = 0; charIndex = 0; deleting = false;
  setTimeout(typeLoop, 600);

  /* ---------------------------- RIPPLE BUTTONS ---------------------------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple-effect';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------------------- PROJECT DETAILS TOGGLE ---------------------------- */
  document.querySelectorAll('.project-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      const label = btn.querySelector('span');
      if (label) label.textContent = expanded ? 'Hide Details' : 'Project Details';
    });
  });

  /* ---------------------------- CURSOR GLOW + PARTICLE MOUSE INTERACTION ---------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorGlow.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
  }, { passive: true });

  /* ---------------------------- PARTICLE NETWORK CANVAS (Hero) ---------------------------- */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  const hero = document.querySelector('.hero');
  let particles = [];
  let heroMouse = { x: null, y: null };
  let rafId = null;

  function resizeCanvas() {
    const rect = hero.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    initParticles(rect.width, rect.height);
  }

  function initParticles(w, h) {
    const count = Math.min(70, Math.floor((w * h) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8
    }));
  }

  function drawParticles() {
    const w = canvas.width / window.devicePixelRatio;
    const h = canvas.height / window.devicePixelRatio;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      if (heroMouse.x !== null) {
        const dx = p.x - heroMouse.x, dy = p.y - heroMouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const force = (140 - dist) / 140;
          p.x += (dx / dist) * force * 1.2;
          p.y += (dy / dist) * force * 1.2;
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(0, 229, 255, ${0.14 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(124, 77, 255, 0.55)';
      ctx.fill();
    }

    rafId = requestAnimationFrame(drawParticles);
  }

  if (!prefersReducedMotion) {
    resizeCanvas();
    drawParticles();
    window.addEventListener('resize', resizeCanvas);
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      heroMouse.x = e.clientX - rect.left;
      heroMouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => { heroMouse.x = null; heroMouse.y = null; });
  } else {
    canvas.style.display = 'none';
  }

  /* ---------------------------- CONTACT FORM ---------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in every field before sending.';
      formStatus.classList.add('error');
      return;
    }
    if (!emailPattern.test(email)) {
      formStatus.textContent = 'That email address looks incomplete — please check it.';
      formStatus.classList.add('error');
      return;
    }

    formStatus.classList.remove('error');
    formStatus.textContent = 'Message ready — opening your email client…';

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:chinnibhavitha2006@gmail.com?subject=${subject}&body=${body}`;
    contactForm.reset();
  });

})();