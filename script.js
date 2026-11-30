/**
 * =======================================================================
 * S&AI PROJECT PORTFOLIO JAVASCRIPT ENGINE
 * Evaluated strictly against the S&AI Official Grading Criteria
 * 
 * Features:
 * - Dynamic Data Hydration for the 6 Mandated Rubric Sections
 * - Light Mode / Dark Mode with Expanding Radial Ripple Transition
 * - Scroll Progress Bar & Active Section Navigation Spy
 * - Ambient Celestial Constellation Canvas
 * =======================================================================
 */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};

  const state = {
    isLightMode: localStorage.getItem('portfolio_theme') === 'light',
    mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false }
  };

  /* =======================================================================
     1. AMBIENT CELESTIAL CONSTELLATION CANVAS
     ======================================================================= */
  function initCelestialCanvas() {
    const canvas = document.getElementById('celestial-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let stars = [];
    const starCount = Math.min(65, Math.floor(window.innerWidth / 22));

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
    }

    function createStars() {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: Math.random() * 1.6 + 0.8,
          baseAlpha: Math.random() * 0.45 + 0.25,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', (e) => {
      state.mouse.x = e.clientX;
      state.mouse.y = e.clientY;
      state.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      state.mouse.active = false;
    });

    function render(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isLight = state.isLightMode;
      const starColor = isLight ? 'rgba(150, 107, 30, ' : 'rgba(232, 196, 122, ';
      const lineColor = isLight ? 'rgba(150, 107, 30, ' : 'rgba(197, 160, 89, ';

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;

        // Subtle attraction to mouse
        if (state.mouse.active) {
          const dx = state.mouse.x - s.x;
          const dy = state.mouse.y - s.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160 && dist > 20) {
            const force = (160 - dist) / 160;
            s.x += (dx / dist) * force * 0.5;
            s.y += (dy / dist) * force * 0.5;
          }
        }

        const twinkle = Math.sin(time * 0.0018 + s.phase) * 0.18;
        const currentAlpha = Math.max(0.12, Math.min(1, s.baseAlpha + twinkle));

        ctx.save();
        ctx.fillStyle = starColor + currentAlpha + ')';
        ctx.shadowColor = isLight ? 'rgba(150, 107, 30, 0.3)' : 'rgba(232, 196, 122, 0.5)';
        ctx.shadowBlur = s.radius * 2.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Constellation link lines
        for (let j = i + 1; j < stars.length; j++) {
          const s2 = stars[j];
          const dist = Math.hypot(s.x - s2.x, s.y - s2.y);
          if (dist < 95) {
            const lineAlpha = (1 - dist / 95) * (isLight ? 0.15 : 0.2);
            ctx.save();
            ctx.strokeStyle = lineColor + lineAlpha + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Link to mouse cursor
        if (state.mouse.active) {
          const mDist = Math.hypot(s.x - state.mouse.x, s.y - state.mouse.y);
          if (mDist < 125) {
            const mLineAlpha = (1 - mDist / 125) * (isLight ? 0.22 : 0.35);
            ctx.save();
            ctx.strokeStyle = lineColor + mLineAlpha + ')';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(state.mouse.x, state.mouse.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  /* =======================================================================
     2. LIGHT MODE / DARK MODE WITH DYNAMIC RIPPLE TRANSITION
     ======================================================================= */
  function initThemeToggle() {
    const themeBtn = document.getElementById('theme-mode-btn');
    const themeIcon = document.getElementById('theme-icon');
    const ripple = document.getElementById('theme-transition-ripple');

    function applyTheme(isLight, triggerElement = null) {
      state.isLightMode = isLight;
      document.body.classList.toggle('light-mode', isLight);

      if (themeIcon) {
        if (isLight) {
          themeIcon.className = 'fa-solid fa-sun';
          themeIcon.style.color = 'var(--accent-gold-bright)';
        } else {
          themeIcon.className = 'fa-solid fa-moon';
          themeIcon.style.color = '';
        }
      }

      localStorage.setItem('portfolio_theme', isLight ? 'light' : 'dark');

      if (triggerElement && ripple) {
        const rect = triggerElement.getBoundingClientRect();
        ripple.style.left = `${rect.left + rect.width / 2}px`;
        ripple.style.top = `${rect.top + rect.height / 2}px`;
        ripple.classList.remove('animate-ripple');
        void ripple.offsetWidth;
        ripple.classList.add('animate-ripple');
        setTimeout(() => {
          ripple.classList.remove('animate-ripple');
        }, 650);
      }
    }

    themeBtn?.addEventListener('click', () => {
      applyTheme(!state.isLightMode, themeBtn);
    });

    applyTheme(state.isLightMode);
  }

  /* =======================================================================
     3. SCROLL PROGRESS BAR & ACTIVE NAV SPY
     ======================================================================= */
  function initScrollSystem() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const mobileBtn = document.getElementById('mobile-toggle-btn');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }

      let current = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        if (scrollTop >= top) {
          current = sec.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }, { passive: true });

    mobileBtn?.addEventListener('click', () => {
      navMenu?.classList.toggle('mobile-open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu?.classList.remove('mobile-open');
      });
    });
  }

  /* =======================================================================
     4. DATA HYDRATION (STRICTLY MAPPED TO 6 EVALUATION RUBRIC SECTIONS)
     ======================================================================= */
  function hydratePortfolioData() {
    // -------------------------------------------------------------------
    // SECTION 1: ABOUT ME & PROFILE CARD
    // -------------------------------------------------------------------
    const about = DATA.aboutMe;
    if (about) {
      const navName = document.getElementById('nav-student-name');
      if (navName && about.fullName) navName.textContent = about.fullName;

      const fullName = document.getElementById('about-full-name');
      if (fullName && about.fullName) fullName.textContent = about.fullName;

      const cardName = document.getElementById('profile-card-name');
      if (cardName && about.fullName) cardName.textContent = about.fullName;

      const degreeTag = document.getElementById('about-degree-tag');
      if (degreeTag && about.academicTitle) degreeTag.textContent = about.academicTitle;

      const targetRole = document.getElementById('about-target-role');
      if (targetRole && about.targetRole) targetRole.textContent = about.targetRole;

      const cardRole = document.getElementById('profile-card-role');
      if (cardRole && about.targetRole) cardRole.textContent = about.targetRole;

      const cardLoc = document.getElementById('profile-card-location');
      if (cardLoc && about.location) cardLoc.textContent = about.location;

      const bioPara = document.getElementById('about-bio-paragraph');
      if (bioPara && about.bioParagraph) bioPara.textContent = about.bioParagraph;

      // Avatar / Headshot Image or Fallback Monogram
      const avatarFrame = document.getElementById('profile-avatar-frame');
      if (avatarFrame) {
        if (about.avatarUrl && about.avatarUrl.trim() !== '') {
          avatarFrame.innerHTML = `
            <img class="profile-avatar-img" src="${about.avatarUrl}" alt="${about.fullName || 'Profile Headshot'}" 
                 onerror="this.style.display='none'; document.getElementById('profile-avatar-fallback').style.display='flex';">
            <div class="profile-avatar-fallback" id="profile-avatar-fallback" style="display: none;">
              <i class="fa-solid fa-user-astronaut"></i>
            </div>
          `;
        } else {
          avatarFrame.innerHTML = `
            <div class="profile-avatar-fallback" id="profile-avatar-fallback">
              <i class="fa-solid fa-user-astronaut"></i>
            </div>
          `;
        }
      }

      const highlightsGrid = document.getElementById('about-highlights-grid');
      if (highlightsGrid && about.quickHighlights) {
        highlightsGrid.innerHTML = about.quickHighlights.map(h => `
          <div class="highlight-item">
            <div class="highlight-icon">
              <i class="fa-solid ${h.icon}"></i>
            </div>
            <div class="highlight-info">
              <div class="h-label">${h.label}</div>
              <div class="h-val">${h.value}</div>
            </div>
          </div>
        `).join('');
      }
    }

    // -------------------------------------------------------------------
    // SECTION 2: SKILLS (1.5 Marks)
    // -------------------------------------------------------------------
    const skillsGrid = document.getElementById('skills-container-grid');
    if (skillsGrid && DATA.skillsCategories) {
      skillsGrid.innerHTML = DATA.skillsCategories.map(cat => `
        <div class="skills-category-box">
          <div class="skills-cat-header">
            <i class="fa-solid ${cat.icon}"></i>
            <h3>${cat.categoryName}</h3>
          </div>
          <div class="skill-items-list">
            ${cat.skills.map(s => `
              <div class="skill-entry-card">
                <div class="skill-entry-top">
                  <span class="skill-entry-name">${s.name}</span>
                  <span class="skill-entry-badge">${s.proficiency}</span>
                </div>
                ${s.whereUsed ? `<p class="skill-usage-note">${s.whereUsed}</p>` : ''}
                <a href="${s.appliedInUrl}" target="_blank" rel="noopener noreferrer" class="skill-applied-link" title="Verify applied code in repository">
                  <i class="fa-solid fa-link"></i> Applied in: ${s.appliedInTitle}
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    // -------------------------------------------------------------------
    // SECTION 3: GITHUB & OPEN-SOURCE CONTRIBUTIONS
    // -------------------------------------------------------------------
    const sai = DATA.githubContributions || DATA.saiContributions;
    if (sai) {
      const repoName = document.getElementById('sai-repo-name');
      if (repoName && sai.repositoryName) repoName.textContent = sai.repositoryName;

      const repoBtn = document.getElementById('sai-repo-btn');
      if (repoBtn && sai.repositoryUrl) repoBtn.href = sai.repositoryUrl;

      const repoNote = document.getElementById('sai-repo-note');
      if (repoNote && sai.summaryNote) repoNote.textContent = sai.summaryNote;

      const prStack = document.getElementById('sai-pr-stack');
      if (prStack && sai.pullRequests) {
        prStack.innerHTML = sai.pullRequests.map(pr => `
          <div class="pr-card">
            <div class="pr-card-header">
              <div>
                <span class="pr-task-badge">${pr.taskId}</span>
                <h4 class="pr-title">${pr.prTitle}</h4>
              </div>
              <div class="pr-meta-right">
                <span class="status-badge"><i class="fa-solid fa-code-pull-request"></i> ${pr.status}</span>
                <span class="pr-date-text">${pr.date}</span>
              </div>
            </div>

            <div class="pr-body-grid">
              <div class="pr-detail-pane">
                <h5><i class="fa-solid fa-code-commit"></i> Code Modifications</h5>
                <p>${pr.codeModifications}</p>
              </div>
              <div class="pr-detail-pane">
                <h5><i class="fa-solid fa-brain"></i> Technical Rationale</h5>
                <p>${pr.technicalRationale}</p>
              </div>
            </div>

            <div class="pr-card-footer">
              <a href="${pr.prUrl}" target="_blank" rel="noopener noreferrer" class="btn-github-pr">
                <i class="fa-brands fa-github"></i> View Pull Request on GitHub <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
              </a>
            </div>
          </div>
        `).join('');
      }
    }

    // -------------------------------------------------------------------
    // SECTION 4: PROJECTS (2.5 Marks)
    // -------------------------------------------------------------------
    const projStack = document.getElementById('projects-stack');
    if (projStack && DATA.projects) {
      projStack.innerHTML = DATA.projects.map(p => `
        <div class="project-overview-card">
          <div class="project-card-header">
            <div>
              <h3 class="project-title">${p.title}</h3>
              <div class="project-tagline">${p.tagline}</div>
              <div class="project-tech-pills">
                ${p.techStack.map(t => `<span class="tech-pill">${t}</span>`).join('')}
              </div>
            </div>
          </div>

          <div class="project-details-grid">
            <div class="proj-section-block">
              <h5><i class="fa-solid fa-triangle-exclamation"></i> Problem Statement</h5>
              <p>${p.problemStatement}</p>
            </div>
            <div class="proj-section-block">
              <h5><i class="fa-solid fa-sitemap"></i> Solution Architecture</h5>
              <p>${p.solutionArchitecture}</p>
            </div>
          </div>

          <div class="individual-contribution-box">
            <h5><i class="fa-solid fa-user-check"></i> Individual Contribution</h5>
            <p>${p.individualContribution}</p>
          </div>

          <div class="project-links-row">
            <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-github-pr">
              <i class="fa-brands fa-github"></i> View Repository & Documentation <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
            </a>
            ${p.liveUrl ? `
              <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-github-pr">
                <i class="fa-solid fa-globe"></i> Live System
              </a>
            ` : ''}
          </div>
        </div>
      `).join('');
    }

    // -------------------------------------------------------------------
    // SECTION 5: EDUCATION AND ACHIEVEMENTS (1 Mark)
    // -------------------------------------------------------------------
    const eduAchievements = DATA.educationAndAchievements;
    if (eduAchievements) {
      const eduList = document.getElementById('education-list');
      if (eduList && eduAchievements.education) {
        eduList.innerHTML = eduAchievements.education.map(e => `
          <div class="edu-card">
            <h4 class="card-title-main">${e.degree}</h4>
            <div class="card-subtitle-org">${e.institution}</div>
            <div class="card-date-meta"><i class="fa-solid fa-calendar-days"></i> Expected Graduation: ${e.expectedGraduationDate}</div>
            <p class="card-desc-body">${e.academicStanding}</p>
          </div>
        `).join('');
      }

      const achList = document.getElementById('achievements-list');
      if (achList && eduAchievements.achievements) {
        achList.innerHTML = eduAchievements.achievements.map(a => `
          <div class="achievement-card">
            <h4 class="card-title-main">${a.title}</h4>
            <div class="card-subtitle-org">${a.organization}</div>
            <div class="card-date-meta"><i class="fa-solid fa-calendar-check"></i> Date: ${a.date}</div>
            <p class="card-desc-body">${a.description}</p>
            <a href="${a.verificationUrl}" target="_blank" rel="noopener noreferrer" class="verification-link">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Verification Proof / Credential
            </a>
          </div>
        `).join('');
      }
    }

    // -------------------------------------------------------------------
    // SECTION 6: CONTACT (1 Mark)
    // -------------------------------------------------------------------
    const contact = DATA.contact;
    if (contact) {
      const emailVal = document.getElementById('contact-email-val');
      if (emailVal && contact.email) emailVal.textContent = contact.email;

      const emailBtn = document.getElementById('contact-email-btn');
      if (emailBtn && contact.email) emailBtn.href = `mailto:${contact.email}`;

      const ghHandle = document.getElementById('contact-github-handle');
      if (ghHandle && contact.githubHandle) ghHandle.textContent = `@${contact.githubHandle.replace('@', '')}`;

      const ghBtn = document.getElementById('contact-github-btn');
      if (ghBtn && contact.githubUrl) ghBtn.href = contact.githubUrl;

      const liBtn = document.getElementById('contact-linkedin-btn');
      if (liBtn && contact.linkedinUrl) liBtn.href = contact.linkedinUrl;
    }
  }

  /* =======================================================================
     DOM READY
     ======================================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    hydratePortfolioData();
    initThemeToggle();
    initCelestialCanvas();
    initScrollSystem();
  });

})();
