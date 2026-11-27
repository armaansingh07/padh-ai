(() => {
  'use strict';

  const STORAGE = {
    visited: 'padhai-visited-v1',
    gpa: 'padhai-gpa-v1',
    vault: 'padhai-vault-unlocked-v1'
  };


  // JNTUH R25 Mechanical Engineering course structure (AY 2025-26).
  // The course codes, titles, L-T-P values and credits below are taken from
  // the official JNTUH I & II Year syllabus PDF linked in index.html.
  const R25_SYLLABUS = {
    1: {
      label: 'FIRST YEAR',
      semesters: {
        1: {
          credits: 20,
          subjects: [
            { code: 'MA101BS', title: 'Matrices and Calculus', l: 3, t: 1, p: 0, credits: 4 },
            { code: 'PH102BS', title: 'Advanced Engineering Physics', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME103ES', title: 'C Programming and Data Structures', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME104ES', title: 'Engineering Mechanics', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'EN105HS', title: 'English for Skill Enhancement', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'PH106BS', title: 'Advanced Engineering Physics Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'CS107ES', title: 'C Programming and Data Structures Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME108ES', title: 'Engineering Workshop', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'EN109HS', title: 'English Language and Communication Skills Lab', l: 0, t: 0, p: 2, credits: 1 }
          ]
        },
        2: {
          credits: 21,
          subjects: [
            { code: 'MA201BS', title: 'Ordinary Differential Equations and Vector Calculus', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'CH202BS', title: 'Applied Chemistry', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'CS203ES', title: 'Python Programming', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'EE204ES', title: 'Elements of Electrical and Electronics Engineering', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME205ES', title: 'Thermodynamics', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME206ES', title: 'Engineering Drawing and Computer Aided Drafting', l: 2, t: 0, p: 2, credits: 3 },
            { code: 'CH207BS', title: 'Chemistry Lab for Engineers', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'CS208ES', title: 'Python Programming Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'EE209ES', title: 'Elements of Electrical and Electronics Engineering Lab', l: 0, t: 0, p: 2, credits: 1 }
          ]
        }
      }
    },
    2: {
      label: 'SECOND YEAR',
      semesters: {
        1: {
          credits: 20,
          subjects: [
            { code: 'MA301BS', title: 'Probability, Statistics and Complex Variables', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME302PC', title: 'Mechanics of Solids', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME303PC', title: 'Material Science and Metallurgy', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME304PC', title: 'Production Technology', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME305PC', title: 'Fluid Mechanics and Hydraulic Machines', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'MA306PC', title: 'Computational Mathematics Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME307PC', title: 'Production Technology Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME308PC', title: 'Material Science and Mechanics of Solids Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME309PC', title: 'Fluid Mechanics and Hydraulic Machines Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME310SD', title: 'Design Thinking and Ideation', l: 0, t: 0, p: 2, credits: 1 }
          ]
        },
        2: {
          credits: 21,
          subjects: [
            { code: 'ME401PC', title: 'Kinematics of Machinery', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME402PC', title: 'Thermal Engineering - I', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME403PC', title: 'Design of Machine Elements', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME404PC', title: 'Instrumentation and Control Systems', l: 3, t: 0, p: 0, credits: 3 },
            { code: 'ME405PC', title: 'Operations Research', l: 2, t: 0, p: 0, credits: 2 },
            { code: 'MS406HS', title: 'Innovation and Entrepreneurship', l: 2, t: 0, p: 0, credits: 2 },
            { code: 'ME407PC', title: 'Conventional and Computer Aided Machine Drawing', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME408PC', title: 'Instrumentation and Control Systems Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME409PC', title: 'Thermal Engineering-I Lab', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'ME410SD', title: 'Data Analytics and Python for Engineers', l: 0, t: 0, p: 2, credits: 1 },
            { code: 'VA400HS', title: 'Indian Knowledge System', l: 1, t: 0, p: 0, credits: 1 }
          ]
        }
      }
    }
  };

  // Add Google Drive folder URLs here as you create them. Leave a value empty
  // until its folder is ready. Example: MA101BS: 'https://drive.google.com/drive/folders/....'
  const SYLLABUS_DRIVE_LINKS = {
    MA101BS: '', PH102BS: '', ME103ES: '', ME104ES: '', EN105HS: '', PH106BS: '', CS107ES: '', ME108ES: '', EN109HS: '',
    MA201BS: '', CH202BS: '', CS203ES: '', EE204ES: '', ME205ES: '', ME206ES: '', CH207BS: '', CS208ES: '', EE209ES: '',
    MA301BS: '', ME302PC: '', ME303PC: '', ME304PC: '', ME305PC: '', MA306PC: '', ME307PC: '', ME308PC: '', ME309PC: '', ME310SD: '',
    ME401PC: '', ME402PC: '', ME403PC: '', ME404PC: '', ME405PC: '', MS406HS: '', ME407PC: '', ME408PC: '', ME409PC: '', ME410SD: '', VA400HS: ''
  };

  const safeRead = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Padh.ai could not read ${key} from localStorage.`, error);
      return fallback;
    }
  };

  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Padh.ai could not save ${key} to localStorage.`, error);
      showToast('Could not save locally — check browser storage.', 'warning');
    }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(message, type = 'success') {
    const region = document.getElementById('toastRegion');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = document.createElement('i');
    icon.className = type === 'warning' ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-circle-check';
    const text = document.createElement('span');
    text.textContent = message;
    toast.append(icon, text);
    region.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 320);
    }, 2400);
  }

  async function copyText(value, message = 'Copied to clipboard 📋') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand('copy');
        helper.remove();
        if (!copied) throw new Error('Clipboard copy was not available.');
      }
      showToast(message);
    } catch (error) {
      console.warn('Clipboard operation failed.', error);
      showToast('Could not copy — please copy it manually.', 'warning');
    }
  }


  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function attachGlassCardTilt(card) {
    if (!card || card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * 7;
      const rotateY = (x - 0.5) * 8;
      card.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
      card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.transform = '';
    });
  }

  function initSyllabusExplorer() {
    const grid = document.getElementById('syllabusGrid');
    if (!grid) return;

    const yearButtons = [...document.querySelectorAll('[data-syllabus-year]')];
    const semesterButtons = [...document.querySelectorAll('[data-syllabus-semester]')];
    const yearLabel = document.getElementById('syllabusYearLabel');
    const courseCount = document.getElementById('syllabusCourseCount');
    const creditsTotal = document.getElementById('syllabusCreditsTotal');
    const sem1Count = document.getElementById('syllabusSem1Count');
    const sem2Count = document.getElementById('syllabusSem2Count');
    let selectedYear = 1;
    let selectedSemester = 1;

    const iconFor = (subject) => {
      const title = subject.title.toLowerCase();
      if (/matri|calculus|differential|probability|statistics|mathematics/.test(title)) return ['fa-solid fa-square-root-variable', 'icon-blue'];
      if (/physics/.test(title)) return ['fa-solid fa-atom', 'icon-cyan'];
      if (/chemistry/.test(title)) return ['fa-solid fa-flask', 'icon-violet'];
      if (/programming|data structures|python|data analytics/.test(title)) return ['fa-solid fa-laptop-code', 'icon-green'];
      if (/electrical|electronic|instrumentation|control/.test(title)) return ['fa-solid fa-microchip', 'icon-pink'];
      if (/mechanics|solids|machinery|machine elements/.test(title)) return ['fa-solid fa-gears', 'icon-orange'];
      if (/drawing|drafting/.test(title)) return ['fa-solid fa-compass-drafting', 'icon-cyan'];
      if (/thermo|thermal|fluid|hydraulic/.test(title)) return ['fa-solid fa-gauge-high', 'icon-rose'];
      if (/english/.test(title)) return ['fa-solid fa-comments', 'icon-violet'];
      if (/workshop|production/.test(title)) return ['fa-solid fa-screwdriver-wrench', 'icon-orange'];
      if (/design thinking|innovation|entrepreneurship/.test(title)) return ['fa-solid fa-lightbulb', 'icon-amber'];
      if (/lab/.test(title)) return ['fa-solid fa-flask-vial', 'icon-cyan'];
      return ['fa-solid fa-book-open', 'icon-blue'];
    };

    const render = () => {
      const year = R25_SYLLABUS[selectedYear];
      const semester = year.semesters[selectedSemester];
      const subjects = semester.subjects;
      const savedVisits = safeRead(STORAGE.visited, []);
      const visitedSet = new Set(Array.isArray(savedVisits) ? savedVisits : []);

      yearButtons.forEach((button) => {
        const active = Number(button.dataset.syllabusYear) === selectedYear;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      semesterButtons.forEach((button) => {
        const active = Number(button.dataset.syllabusSemester) === selectedSemester;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });

      if (yearLabel) yearLabel.textContent = `${year.label} / R25`;
      if (courseCount) courseCount.textContent = `${subjects.length} subjects`;
      if (creditsTotal) creditsTotal.textContent = `${semester.credits} total credits`;
      if (sem1Count) sem1Count.textContent = String(year.semesters[1].subjects.length).padStart(2, '0');
      if (sem2Count) sem2Count.textContent = String(year.semesters[2].subjects.length).padStart(2, '0');

      grid.innerHTML = subjects.map((subject, index) => {
        const [iconClass, iconColor] = iconFor(subject);
        const code = escapeHTML(subject.code);
        const title = escapeHTML(subject.title);
        const folderUrl = String(SYLLABUS_DRIVE_LINKS[subject.code] || '').trim();
        const hasFolder = /^https:\/\/drive\.google\.com\//i.test(folderUrl);
        const visitId = `syllabus-${subject.code}`;
        const visited = visitedSet.has(visitId);
        const kind = subject.l > 0 && subject.p > 0 ? 'THEORY + PRACTICAL' : subject.p > 0 ? 'PRACTICAL / ACTIVITY' : 'THEORY';
        const action = hasFolder
          ? `<a class="resource-open" href="${escapeHTML(folderUrl)}" target="_blank" rel="noopener" data-syllabus-visit="${code}">Open Drive <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`
          : '<span class="syllabus-pending"><i class="fa-solid fa-link"></i> Drive link not added yet</span>';
        return `
          <article class="glass-card syllabus-card" data-course-code="${code}">
            <div class="card-topline"><span class="card-tag tag-blue">${code}</span><span class="card-index">${String(index + 1).padStart(2, '0')} / ${String(subjects.length).padStart(2, '0')}</span></div>
            <div class="resource-icon ${iconColor}"><i class="${iconClass}"></i></div>
            <h3>${title}</h3>
            <p class="resource-subtitle">${kind}</p>
            <div class="syllabus-card-meta">
              <div class="syllabus-ltp"><span>L <b>${subject.l}</b></span><span>T <b>${subject.t}</b></span><span>P <b>${subject.p}</b></span></div>
              <strong class="syllabus-credit">${subject.credits} ${subject.credits === 1 ? 'CREDIT' : 'CREDITS'}</strong>
            </div>
            <div class="syllabus-card-actions">${action}<span class="visited-label" ${visited ? '' : 'hidden'}>Visited ✓</span></div>
          </article>`;
      }).join('');

      grid.querySelectorAll('.glass-card').forEach(attachGlassCardTilt);
      grid.querySelectorAll('[data-syllabus-visit]').forEach((link) => {
        link.addEventListener('click', () => {
          const id = `syllabus-${link.dataset.syllabusVisit}`;
          const values = safeRead(STORAGE.visited, []);
          const set = new Set(Array.isArray(values) ? values : []);
          set.add(id);
          safeWrite(STORAGE.visited, [...set]);
          const label = link.closest('.syllabus-card')?.querySelector('.visited-label');
          if (label) label.hidden = false;
        });
      });
    };

    yearButtons.forEach((button) => button.addEventListener('click', () => {
      selectedYear = Number(button.dataset.syllabusYear) || 1;
      selectedSemester = 1;
      render();
    }));
    semesterButtons.forEach((button) => button.addEventListener('click', () => {
      selectedSemester = Number(button.dataset.syllabusSemester) || 1;
      render();
    }));

    render();
  }

  function initCommonUI() {
    document.querySelectorAll('[data-year]').forEach((element) => {
      element.textContent = new Date().getFullYear();
    });

    initSyllabusExplorer();

    // Scroll progress and ambient parallax are driven by one animation frame.
    const progress = document.querySelector('#scrollProgress span');
    const orbs = [
      { element: document.getElementById('orb-1'), speed: -0.11, x: 8 },
      { element: document.getElementById('orb-2'), speed: 0.075, x: -5 },
      { element: document.getElementById('orb-3'), speed: -0.045, x: 3 }
    ].filter((orb) => orb.element);
    let scrollQueued = false;
    const updateScrollScene = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
      if (!prefersReducedMotion) {
        orbs.forEach(({ element, speed, x }) => {
          element.style.transform = `translate3d(${x * (scrollTop / 100)}px, ${scrollTop * speed}px, 0)`;
        });
      }
      scrollQueued = false;
    };
    window.addEventListener('scroll', () => {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(updateScrollScene);
      }
    }, { passive: true });
    updateScrollScene();

    // Pointer spotlight and gentle 3D tilt for every glass surface.
    document.querySelectorAll('.glass-card').forEach(attachGlassCardTilt);

    // Resource visits and copy-link controls.
    const visited = safeRead(STORAGE.visited, []);
    const visitedSet = new Set(Array.isArray(visited) ? visited : []);
    const markVisited = (id, card) => {
      if (!id) return;
      visitedSet.add(id);
      safeWrite(STORAGE.visited, [...visitedSet]);
      const label = card?.querySelector('.visited-label');
      if (label) label.hidden = false;
    };
    document.querySelectorAll('[data-visit]').forEach((link) => {
      const card = link.closest('.resource-card');
      const id = link.dataset.visit;
      if (visitedSet.has(id)) {
        const label = card?.querySelector('.visited-label');
        if (label) label.hidden = false;
      }
      link.addEventListener('click', () => markVisited(id, card));
    });
    document.querySelectorAll('[data-copy]').forEach((button) => {
      button.addEventListener('click', () => {
        const text = button.dataset.copy || '';
        const message = button.classList.contains('copy-link') ? 'Drive link copied 📋' : 'Copied to clipboard 📋';
        copyText(text, message);
      });
    });

    // Mobile navigation.
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        navLinks.classList.toggle('is-open', !expanded);
        menuToggle.innerHTML = expanded ? '<i class="fa-solid fa-bars"></i>' : '<i class="fa-solid fa-xmark"></i>';
      });
      navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }));
    }

    // A quick fade between local HTML pages.
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (!/\.html$/.test(url.pathname) && !/index\.html$/.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      if (url.pathname === window.location.pathname && !url.hash) return;
      event.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(() => { window.location.href = url.href; }, prefersReducedMotion ? 0 : 190);
    });
    window.addEventListener('pageshow', () => document.body.classList.remove('page-leaving'));

    // Keyboard shortcuts: / and Cmd/Ctrl + K focus the resource search.
    const searchInput = document.getElementById('resourceSearch');
    const focusSearch = () => {
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      } else {
        window.location.href = 'index.html#library';
      }
    };
    document.querySelectorAll('[data-focus-search]').forEach((button) => button.addEventListener('click', focusSearch));
    document.addEventListener('keydown', (event) => {
      const active = document.activeElement;
      const typing = active && (active.matches('input, textarea, select, [contenteditable="true"]'));
      if (event.key === 'Escape') {
        if (window.padhaiCloseGpa) window.padhaiCloseGpa();
        if (navLinks?.classList.contains('is-open')) {
          navLinks.classList.remove('is-open');
          menuToggle?.setAttribute('aria-expanded', 'false');
        }
        return;
      }
      if ((event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault();
        focusSearch();
      }
    });

    initResourceFilters();
    initVault();
    initGpaCalculator();
  }

  function initResourceFilters() {
    const grid = document.getElementById('resourceGrid');
    if (!grid) return;
    const cards = [...grid.querySelectorAll('.resource-card')];
    const search = document.getElementById('resourceSearch');
    const filterButtons = [...document.querySelectorAll('[data-filter]')];
    const count = document.getElementById('visibleCount');
    const empty = document.getElementById('emptyState');
    let category = 'all';

    const apply = () => {
      const query = (search?.value || '').trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const matchesCategory = category === 'all' || card.dataset.category === category;
        const haystack = `${card.dataset.search || ''} ${card.textContent || ''}`.toLowerCase();
        const matchesSearch = !query || haystack.includes(query);
        const show = matchesCategory && matchesSearch;
        const currentlyHidden = card.hidden;
        if (show) {
          if (card._hideTimer) {
            window.clearTimeout(card._hideTimer);
            card._hideTimer = null;
          }
          card.hidden = false;
          card.classList.remove('is-hiding');
          if (currentlyHidden) {
            card.classList.remove('is-entering');
            void card.offsetWidth;
            card.classList.add('is-entering');
          }
          visible += 1;
        } else if (!currentlyHidden) {
          card.classList.add('is-hiding');
          card._hideTimer = window.setTimeout(() => {
            card.hidden = true;
            card.classList.remove('is-hiding');
            card._hideTimer = null;
          }, 150);
        }
      });
      if (count) count.textContent = String(visible);
      if (empty) empty.hidden = visible !== 0;
    };

    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === 'all'));
      button.addEventListener('click', () => {
        category = button.dataset.filter || 'all';
        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        apply();
      });
    });
    search?.addEventListener('input', apply);
    document.getElementById('clearFilters')?.addEventListener('click', () => {
      category = 'all';
      if (search) search.value = '';
      filterButtons.forEach((button) => {
        const active = button.dataset.filter === 'all';
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      apply();
    });
    apply();
  }

  function initVault() {
    const form = document.getElementById('vaultForm');
    if (!form) return;
    const input = document.getElementById('vaultPassphrase');
    const feedback = document.getElementById('vaultFeedback');
    const secret = document.getElementById('vaultSecret');
    const unlock = () => {
      document.body.classList.add('vault-unlocked');
      if (secret) secret.hidden = false;
      if (feedback) {
        feedback.textContent = 'ACCESS GRANTED // DECLASSIFIED';
        feedback.style.color = '#e8a1c1';
      }
    };
    try {
      if (localStorage.getItem(STORAGE.vault) === 'true') unlock();
    } catch (error) {
      // The vault still works for the current page if storage is unavailable.
    }
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const passphrase = (input?.value || '').trim().toLowerCase();
      if (passphrase === 'sans') {
        try { localStorage.setItem(STORAGE.vault, 'true'); } catch (error) { /* no-op */ }
        unlock();
        if (input) input.value = '';
      } else if (feedback) {
        feedback.textContent = 'ACCESS DENIED // NICE TRY, AGENT';
        feedback.style.color = '#f09ab3';
        feedback.animate?.([{ opacity: .5, transform: 'translateX(-4px)' }, { opacity: 1, transform: 'translateX(4px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
      }
    });
  }

  const gradePoints = { O: 10, 'A+': 9, A: 8, 'B+': 7, B: 6, C: 5, 'F/Ab': 0 };
  const sem1Preset = [
    { name: 'Maths (M1)', credits: 4 },
    { name: 'Eng Physics', credits: 3 },
    { name: 'Applied Chem', credits: 3 },
    { name: 'EDC', credits: 3 },
    { name: 'Class. Mech', credits: 3 },
    { name: 'EEE 1', credits: 3 },
    { name: 'CPDS', credits: 3 },
    { name: 'English', credits: 2 }
  ];
  const sem2Preset = [
    { name: 'Maths (ODVEC)', credits: 4 },
    { name: 'Eng Physics', credits: 3 },
    { name: 'Applied Chem', credits: 3 },
    { name: 'EDC', credits: 3 },
    { name: 'Class. Mech', credits: 3 },
    { name: 'Python', credits: 3 },
    { name: 'Eng Drawing', credits: 2 }
  ];

  function initGpaCalculator() {
    const openerExists = document.querySelector('[data-open-gpa]');
    if (!openerExists) return;

    const saved = safeRead(STORAGE.gpa, null);
    const state = {
      subjects: Array.isArray(saved?.subjects) ? saved.subjects : sem1Preset.map((item) => ({ ...item, grade: '', gp: '' })),
      semesters: Array.isArray(saved?.semesters) ? saved.semesters : [{ semester: '1', credits: '', sgpa: '' }],
      activeTab: saved?.activeTab === 'cgpa' ? 'cgpa' : 'sgpa'
    };

    const overlay = document.createElement('div');
    overlay.className = 'gpa-overlay';
    overlay.id = 'gpaOverlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <section class="gpa-dialog" role="dialog" aria-modal="true" aria-labelledby="gpaTitle" tabindex="-1">
        <header class="gpa-modal-head">
          <div><div class="gpa-modal-kicker"><i class="fa-solid fa-sparkles"></i> JNTUH R25 · GPA TOOLKIT</div><h2 id="gpaTitle">Your grades, <span class="gradient-text">decoded.</span></h2></div>
          <button class="modal-close" type="button" data-close-gpa aria-label="Close GPA calculator"><i class="fa-solid fa-xmark"></i></button>
        </header>
        <div class="gpa-tabs" role="tablist" aria-label="GPA calculator mode">
          <button class="gpa-tab" type="button" role="tab" data-gpa-tab="sgpa" aria-selected="false">SGPA Calculator</button>
          <button class="gpa-tab" type="button" role="tab" data-gpa-tab="cgpa" aria-selected="false">CGPA Calculator</button>
        </div>
        <div class="gpa-modal-body">
          <section class="gpa-panel" data-gpa-panel="sgpa" role="tabpanel">
            <div class="gpa-toolbar"><div class="gpa-toolbar-copy"><strong>Semester subjects</strong> · choose a grade and edit credits as needed.</div><div class="preset-actions"><button class="small-action" type="button" data-load-preset="sem1"><i class="fa-solid fa-bolt"></i> Load Sem 1</button><button class="small-action" type="button" data-load-preset="sem2"><i class="fa-solid fa-bolt"></i> Load Sem 2</button></div></div>
            <div class="subject-table-wrap"><table class="subject-table"><thead><tr><th>SUBJECT</th><th>CREDITS</th><th>GRADE</th><th>GRADE POINT</th><th></th></tr></thead><tbody id="subjectRows"></tbody></table></div>
            <div class="gpa-controls"><button class="add-row" type="button" id="addSubject"><i class="fa-solid fa-plus"></i> Add Subject</button><span class="gpa-toolbar-copy" id="gradedSummary">0 subjects graded</span></div>
            <div class="gpa-result-panel"><div><div class="gpa-result-label">YOUR SEMESTER GPA</div><div class="gpa-result-number" id="sgpaValue" data-value="0">0.00</div><div class="gpa-result-meta" id="sgpaMeta">Enter grades to calculate your SGPA.</div></div><div class="gpa-status" id="sgpaStatus">Pick your grades ✨</div></div>
            <p class="gpa-formula-note">SGPA = Σ (Credit × Grade Point) ÷ Σ Credits for graded subjects. F/Ab carries 0 grade points.</p>
          </section>
          <section class="gpa-panel" data-gpa-panel="cgpa" role="tabpanel">
            <div class="gpa-toolbar"><div class="gpa-toolbar-copy"><strong>Semester history</strong> · add each completed semester with its total credits and SGPA.</div><button class="small-action muted" type="button" id="addSemester"><i class="fa-solid fa-plus"></i> Add Semester</button></div>
            <div class="semester-table-wrap"><table class="semester-table"><thead><tr><th>SEMESTER</th><th>TOTAL CREDITS</th><th>SGPA</th><th></th></tr></thead><tbody id="semesterRows"></tbody></table></div>
            <div class="gpa-result-panel"><div><div class="gpa-result-label">YOUR CUMULATIVE GPA</div><div class="gpa-result-number" id="cgpaValue" data-value="0">0.00</div><div class="gpa-result-meta" id="cgpaMeta">Add semester results to calculate your CGPA.</div></div><div class="gpa-status" id="cgpaStatus">One semester at a time 🌱</div></div>
            <p class="gpa-formula-note">CGPA = Σ (Semester Credits × Semester SGPA) ÷ Σ Semester Credits. Incomplete rows are ignored.</p>
          </section>
          <div class="gpa-footer-note"><i class="fa-solid fa-circle-info"></i><span>Grade scale: O = 10 · A+ = 9 · A = 8 · B+ = 7 · B = 6 · C = 5 · F/Ab = 0. Grade points are editable. Preset credits are starter estimates, so verify them against your official R25 curriculum.</span></div>
        </div>
      </section>`;
    document.body.appendChild(overlay);

    const $ = (selector) => overlay.querySelector(selector);
    const subjectRows = $('#subjectRows');
    const semesterRows = $('#semesterRows');
    const sgpaValue = $('#sgpaValue');
    const cgpaValue = $('#cgpaValue');
    let previouslyFocused = null;
    let numberFrames = new WeakMap();

    const persist = () => safeWrite(STORAGE.gpa, state);
    const createGradeSelect = (value) => {
      const select = document.createElement('select');
      select.className = 'grade-input';
      select.setAttribute('aria-label', 'Letter grade');
      const options = [
        ['', '— Select —'], ['O', 'O'], ['A+', 'A+'], ['A', 'A'], ['B+', 'B+'], ['B', 'B'], ['C', 'C'], ['F/Ab', 'F / Ab'], ['Custom', 'Custom']
      ];
      options.forEach(([optionValue, label]) => {
        const option = document.createElement('option');
        option.value = optionValue;
        option.textContent = label;
        select.appendChild(option);
      });
      select.value = value || '';
      return select;
    };

    const makeInput = (className, type, value, label, attrs = {}) => {
      const input = document.createElement('input');
      input.className = className;
      input.type = type;
      input.value = value ?? '';
      input.setAttribute('aria-label', label);
      Object.entries(attrs).forEach(([key, val]) => input.setAttribute(key, String(val)));
      return input;
    };

    function renderSubjects() {
      subjectRows.replaceChildren();
      state.subjects.forEach((subject, index) => {
        const row = document.createElement('tr');
        row.dataset.index = String(index);
        const nameCell = document.createElement('td');
        nameCell.appendChild(makeInput('subject-name-input', 'text', subject.name, `Subject ${index + 1} name`, { maxlength: 65 }));
        const creditCell = document.createElement('td');
        creditCell.appendChild(makeInput('credit-input', 'number', subject.credits, `Credits for ${subject.name}`, { min: 0, max: 30, step: '0.5' }));
        const gradeCell = document.createElement('td');
        gradeCell.appendChild(createGradeSelect(subject.grade));
        const pointCell = document.createElement('td');
        pointCell.appendChild(makeInput('grade-point-input', 'number', subject.gp, `Grade point for ${subject.name}`, { min: 0, max: 10, step: '0.01', placeholder: '0–10' }));
        const deleteCell = document.createElement('td');
        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'row-delete';
        deleteButton.dataset.deleteSubject = 'true';
        deleteButton.setAttribute('aria-label', `Remove ${subject.name || 'subject'}`);
        deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
        deleteCell.appendChild(deleteButton);
        row.append(nameCell, creditCell, gradeCell, pointCell, deleteCell);
        subjectRows.appendChild(row);
      });
      updateSgpa();
    }

    function renderSemesters() {
      semesterRows.replaceChildren();
      state.semesters.forEach((semester, index) => {
        const row = document.createElement('tr');
        row.dataset.index = String(index);
        const semCell = document.createElement('td');
        const select = document.createElement('select');
        select.setAttribute('aria-label', `Semester ${index + 1}`);
        for (let number = 1; number <= 8; number += 1) {
          const option = document.createElement('option');
          option.value = String(number);
          option.textContent = `Semester ${number}`;
          select.appendChild(option);
        }
        select.value = String(semester.semester || '1');
        semCell.appendChild(select);
        const creditCell = document.createElement('td');
        creditCell.appendChild(makeInput('credit-input', 'number', semester.credits, `Total credits in semester ${semester.semester}`, { min: 0, max: 100, step: '0.5', placeholder: 'e.g. 24' }));
        const sgpaCell = document.createElement('td');
        sgpaCell.appendChild(makeInput('grade-point-input', 'number', semester.sgpa, `SGPA for semester ${semester.semester}`, { min: 0, max: 10, step: '0.01', placeholder: '0–10' }));
        const deleteCell = document.createElement('td');
        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'row-delete';
        deleteButton.dataset.deleteSemester = 'true';
        deleteButton.setAttribute('aria-label', `Remove semester ${semester.semester}`);
        deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
        deleteCell.appendChild(deleteButton);
        row.append(semCell, creditCell, sgpaCell, deleteCell);
        semesterRows.appendChild(row);
      });
      updateCgpa();
    }

    function animateNumber(element, value) {
      if (!element) return;
      const previous = numberFrames.get(element);
      if (previous) cancelAnimationFrame(previous);
      const start = Number(element.dataset.value || 0);
      const target = Number.isFinite(value) ? value : 0;
      if (prefersReducedMotion) {
        element.textContent = target.toFixed(2);
        element.dataset.value = String(target);
        return;
      }
      const startTime = performance.now();
      const duration = 620;
      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = start + (target - start) * eased;
        element.textContent = current.toFixed(2);
        if (progress < 1) {
          numberFrames.set(element, requestAnimationFrame(step));
        } else {
          element.dataset.value = String(target);
          numberFrames.delete(element);
        }
      };
      numberFrames.set(element, requestAnimationFrame(step));
    }

    function statusFor(value, graded, kind) {
      if (!graded) return kind === 'sgpa' ? ['Pick your grades ✨', ''] : ['One semester at a time 🌱', ''];
      if (value >= 9.5) return ['Academic weapon 🏆', 'status-great'];
      if (value >= 8.5) return ['You are cooking 🔥', 'status-great'];
      if (value >= 7) return ['Solid survival arc 💪', ''];
      if (value >= 5) return ['Still in the game 🌱', ''];
      return ['Recovery arc starts now 🫡', 'status-low'];
    }

    function updateSgpa() {
      let weighted = 0;
      let totalCredits = 0;
      let graded = 0;
      state.subjects.forEach((subject) => {
        const credits = Number(subject.credits);
        const point = subject.gp === '' || subject.gp === null ? NaN : Number(subject.gp);
        if (Number.isFinite(credits) && credits > 0 && Number.isFinite(point) && point >= 0 && point <= 10) {
          weighted += credits * point;
          totalCredits += credits;
          graded += 1;
        }
      });
      const sgpa = totalCredits > 0 ? weighted / totalCredits : 0;
      animateNumber(sgpaValue, sgpa);
      const meta = $('#sgpaMeta');
      const summary = $('#gradedSummary');
      if (meta) meta.textContent = totalCredits ? `${graded} graded subject${graded === 1 ? '' : 's'} · ${totalCredits.toFixed(1).replace(/\.0$/, '')} credits counted` : 'Enter grades to calculate your SGPA.';
      if (summary) summary.textContent = `${graded} subject${graded === 1 ? '' : 's'} graded`;
      const [label, className] = statusFor(sgpa, totalCredits > 0, 'sgpa');
      const status = $('#sgpaStatus');
      if (status) { status.textContent = label; status.className = `gpa-status ${className}`.trim(); }
    }

    function updateCgpa() {
      let weighted = 0;
      let totalCredits = 0;
      let completed = 0;
      state.semesters.forEach((semester) => {
        const credits = Number(semester.credits);
        const sgpa = semester.sgpa === '' || semester.sgpa === null ? NaN : Number(semester.sgpa);
        if (Number.isFinite(credits) && credits > 0 && Number.isFinite(sgpa) && sgpa >= 0 && sgpa <= 10) {
          weighted += credits * sgpa;
          totalCredits += credits;
          completed += 1;
        }
      });
      const cgpa = totalCredits > 0 ? weighted / totalCredits : 0;
      animateNumber(cgpaValue, cgpa);
      const meta = $('#cgpaMeta');
      if (meta) meta.textContent = totalCredits ? `${completed} semester${completed === 1 ? '' : 's'} · ${totalCredits.toFixed(1).replace(/\.0$/, '')} total credits counted` : 'Add semester results to calculate your CGPA.';
      const [label, className] = statusFor(cgpa, totalCredits > 0, 'cgpa');
      const status = $('#cgpaStatus');
      if (status) { status.textContent = label; status.className = `gpa-status ${className}`.trim(); }
    }

    function activateTab(tab) {
      state.activeTab = tab === 'cgpa' ? 'cgpa' : 'sgpa';
      overlay.querySelectorAll('[data-gpa-tab]').forEach((button) => {
        const active = button.dataset.gpaTab === state.activeTab;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', String(active));
        button.tabIndex = active ? 0 : -1;
      });
      overlay.querySelectorAll('[data-gpa-panel]').forEach((panel) => panel.classList.toggle('active', panel.dataset.gpaPanel === state.activeTab));
      persist();
    }

    function loadPreset(which) {
      const preset = which === 'sem2' ? sem2Preset : sem1Preset;
      state.subjects = preset.map((item) => ({ ...item, grade: '', gp: '' }));
      activateTab('sgpa');
      renderSubjects();
      persist();
      showToast(`${which === 'sem2' ? 'Sem 2' : 'Sem 1'} subjects loaded ✨`);
    }

    const openModal = () => {
      previouslyFocused = document.activeElement;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      activateTab(state.activeTab);
      window.setTimeout(() => $('[data-close-gpa]')?.focus(), 80);
    };
    const closeModal = () => {
      if (!overlay.classList.contains('is-open')) return;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      persist();
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') previouslyFocused.focus();
    };
    window.padhaiCloseGpa = closeModal;
    document.querySelectorAll('[data-open-gpa]').forEach((button) => button.addEventListener('click', openModal));
    overlay.querySelectorAll('[data-close-gpa]').forEach((button) => button.addEventListener('click', closeModal));
    overlay.addEventListener('click', (event) => { if (event.target === overlay) closeModal(); });
    overlay.querySelectorAll('[data-gpa-tab]').forEach((button) => button.addEventListener('click', () => activateTab(button.dataset.gpaTab)));
    overlay.querySelectorAll('[data-load-preset]').forEach((button) => button.addEventListener('click', () => loadPreset(button.dataset.loadPreset)));

    subjectRows.addEventListener('input', (event) => {
      const row = event.target.closest('tr[data-index]');
      if (!row) return;
      const index = Number(row.dataset.index);
      const subject = state.subjects[index];
      if (!subject) return;
      if (event.target.classList.contains('subject-name-input')) subject.name = event.target.value;
      if (event.target.classList.contains('credit-input')) subject.credits = event.target.value;
      if (event.target.classList.contains('grade-point-input')) {
        subject.gp = event.target.value;
        const gradeSelect = row.querySelector('.grade-input');
        if (event.target.value !== '') {
          subject.grade = 'Custom';
          if (gradeSelect) gradeSelect.value = 'Custom';
        } else {
          subject.grade = '';
        }
      }
      updateSgpa();
      persist();
    });
    subjectRows.addEventListener('change', (event) => {
      const row = event.target.closest('tr[data-index]');
      if (!row) return;
      const subject = state.subjects[Number(row.dataset.index)];
      if (!subject) return;
      if (event.target.classList.contains('grade-input')) {
        subject.grade = event.target.value;
        subject.gp = Object.prototype.hasOwnProperty.call(gradePoints, subject.grade) ? String(gradePoints[subject.grade]) : '';
        const pointsInput = row.querySelector('.grade-point-input');
        if (pointsInput) pointsInput.value = subject.gp;
      }
      updateSgpa();
      persist();
    });
    subjectRows.addEventListener('click', (event) => {
      const button = event.target.closest('[data-delete-subject]');
      if (!button) return;
      const row = button.closest('tr[data-index]');
      if (!row) return;
      state.subjects.splice(Number(row.dataset.index), 1);
      renderSubjects();
      persist();
    });
    $('#addSubject').addEventListener('click', () => {
      state.subjects.push({ name: 'New subject', credits: 3, grade: '', gp: '' });
      renderSubjects();
      persist();
      const lastInput = subjectRows.querySelector('tr:last-child .subject-name-input');
      lastInput?.focus();
      lastInput?.select();
    });

    semesterRows.addEventListener('input', (event) => {
      const row = event.target.closest('tr[data-index]');
      if (!row) return;
      const semester = state.semesters[Number(row.dataset.index)];
      if (!semester) return;
      if (event.target.classList.contains('credit-input')) semester.credits = event.target.value;
      if (event.target.classList.contains('grade-point-input')) semester.sgpa = event.target.value;
      updateCgpa();
      persist();
    });
    semesterRows.addEventListener('change', (event) => {
      const row = event.target.closest('tr[data-index]');
      if (!row) return;
      const semester = state.semesters[Number(row.dataset.index)];
      if (!semester) return;
      if (event.target.tagName === 'SELECT') {
        semester.semester = event.target.value;
        const creditsInput = row.querySelector('.credit-input');
        const sgpaInput = row.querySelector('.grade-point-input');
        creditsInput?.setAttribute('aria-label', `Total credits in semester ${semester.semester}`);
        sgpaInput?.setAttribute('aria-label', `SGPA for semester ${semester.semester}`);
      }
      persist();
    });
    semesterRows.addEventListener('click', (event) => {
      const button = event.target.closest('[data-delete-semester]');
      if (!button) return;
      const row = button.closest('tr[data-index]');
      if (!row) return;
      state.semesters.splice(Number(row.dataset.index), 1);
      renderSemesters();
      persist();
    });
    $('#addSemester').addEventListener('click', () => {
      const used = new Set(state.semesters.map((item) => String(item.semester)));
      let next = '1';
      for (let number = 1; number <= 8; number += 1) {
        if (!used.has(String(number))) { next = String(number); break; }
      }
      state.semesters.push({ semester: next, credits: '', sgpa: '' });
      renderSemesters();
      persist();
    });

    // Keep keyboard focus inside the modal while it is open.
    overlay.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab' || !overlay.classList.contains('is-open')) return;
      const focusable = [...overlay.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]')].filter((item) => item.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });

    renderSubjects();
    renderSemesters();
    activateTab(state.activeTab);
  }

  document.addEventListener('DOMContentLoaded', initCommonUI, { once: true });
})();
