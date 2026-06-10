const SITE_CONFIG = {
  name: 'Bhashayam Harika Choudary',
  shortName: 'Harika',
  title: 'Python Developer | College Topper | Future Software Engineer',
  email: 'harika.choudary@email.com',
  phone: '+91 XXXXX XXXXX',
  linkedin: 'https://linkedin.com/in/harika-choudary',
  github: 'https://github.com/harika-choudary',
  currentYear: new Date().getFullYear()
};

const NAV_ITEMS = [
  { label: 'Home', href: 'index.html', file: 'index.html', isRoot: true },
  { label: 'About', href: 'pages/about.html', file: 'about.html' },
  { label: 'Skills', href: 'pages/skills.html', file: 'skills.html' },
  { label: 'Projects', href: 'pages/projects.html', file: 'projects.html' },
  { label: 'Achievements', href: 'pages/achievements.html', file: 'achievements.html' },
  { label: 'Certifications', href: 'pages/certifications.html', file: 'certifications.html' },
  { label: 'Resume', href: 'pages/resume.html', file: 'resume.html' },
  { label: 'Contact', href: 'pages/contact.html', file: 'contact.html' }
];

function getHeaderHTML() {
  const currentPath = window.location.pathname.replace(/\\/g, '/');
  const currentFile = currentPath.split('/').pop() || 'index.html';
  const inPages = currentPath.includes('/pages/');

  const links = NAV_ITEMS.map(item => {
    let linkHref;
    if (inPages) {
      linkHref = item.isRoot ? '../index.html' : item.file;
    } else {
      linkHref = item.isRoot ? '.' : item.href;
    }
    const isActive = currentFile === item.file;
    const activeClass = isActive ? 'active' : '';
    return `<a href="${linkHref}" class="${activeClass}">${item.label}</a>`;
  }).join('');

  const logoHref = inPages ? '../index.html' : '.';

  return `
    <nav class="navbar" id="navbar">
      <div class="container">
        <a href="${logoHref}" class="nav-logo">BHC<span>.</span></a>
        <div class="nav-links" id="navLinks">
          ${links}
        </div>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `;
}

function getFooterHTML() {
  const currentPath = window.location.pathname.replace(/\\/g, '/');
  const inPages = currentPath.includes('/pages/');

  const linkItems = NAV_ITEMS.map(item => {
    const fLink = item.isRoot ? (inPages ? '../index.html' : '.') : (inPages ? item.file : item.href);
    return `<a href="${fLink}">${item.label}</a>`;
  }).join('');

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3>BHC<span>.</span></h3>
            <p>Python Developer | College Topper | Future Software Engineer. Building elegant solutions with code.</p>
            <div class="footer-social" style="margin-top:20px">
              <a href="${SITE_CONFIG.github}" target="_blank" class="social-link" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
              </a>
              <a href="${SITE_CONFIG.linkedin}" target="_blank" class="social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="mailto:${SITE_CONFIG.email}" class="social-link" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <div class="footer-links">
              ${linkItems}
            </div>
          </div>
          <div>
            <h4>Top Skills</h4>
            <div class="footer-links">
              <a href="${inPages ? 'skills.html' : 'pages/skills.html'}">Python</a>
              <a href="${inPages ? 'skills.html' : 'pages/skills.html'}">C Programming</a>
              <a href="${inPages ? 'skills.html' : 'pages/skills.html'}">JavaScript</a>
              <a href="${inPages ? 'skills.html' : 'pages/skills.html'}">MySQL</a>
              <a href="${inPages ? 'skills.html' : 'pages/skills.html'}">Web Development</a>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <div class="footer-links">
              <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
              <a href="tel:${SITE_CONFIG.phone}">${SITE_CONFIG.phone}</a>
              <a href="${inPages ? 'contact.html' : 'pages/contact.html'}">Send Message</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${SITE_CONFIG.currentYear} ${SITE_CONFIG.name}. All rights reserved.</p>
          <p>Built with precision &bull; Designed for excellence</p>
        </div>
      </div>
    </footer>
  `;
}

function initNavigation() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
      document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (navbar) {
      if (currentScroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    lastScroll = currentScroll;
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger').forEach(el => {
    observer.observe(el);
  });
}

function initAnimatedCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const value = parseInt(target.getAttribute('data-count'));
        if (!value) return;
        
        const duration = 2000;
        const steps = 60;
        const stepValue = value / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
          step++;
          current += stepValue;
          if (step >= steps) {
            target.textContent = value;
            clearInterval(timer);
          } else {
            target.textContent = Math.round(current);
          }
        }, duration / steps);

        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter-animate').forEach(el => {
    observer.observe(el);
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initializePage() {
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = getHeaderHTML();
  }
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = getFooterHTML();
  }

  initNavigation();
  initBackToTop();
  
  setTimeout(() => {
    initScrollReveal();
    initAnimatedCounters();
    initSmoothScroll();
  }, 100);
}

document.addEventListener('DOMContentLoaded', initializePage);
