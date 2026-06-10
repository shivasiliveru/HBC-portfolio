(function() {
  'use strict';

  function createParticles() {
    const container = document.createElement('div');
    container.className = 'particles-container';
    container.id = 'particles';
    document.body.appendChild(container);

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = (Math.random() * 3 + 1) + 'px';
      particle.style.height = particle.style.width;
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 15) + 's';
      particle.style.opacity = (Math.random() * 0.3 + 0.1).toString();
      container.appendChild(particle);
    }
  }

  function initTypingEffect() {
    const el = document.querySelector('.typing-text');
    if (!el) return;
    const text = el.textContent;
    el.textContent = '';
    el.style.width = '0';
    el.textContent = text;
  }

  function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.getAttribute('data-width') || fill.style.width || '0%';
          fill.style.width = '0%';
          setTimeout(() => {
            fill.style.width = width;
          }, 200);
          observer.unobserve(fill);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-bar-fill').forEach(el => {
      const width = el.getAttribute('data-width');
      if (width) {
        el.style.width = '0%';
        observer.observe(el);
      }
    });
  }

  function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');

    if (!filterBtns.length || !projects.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projects.forEach(project => {
          const category = project.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            project.style.display = 'block';
            project.style.animation = 'fadeInUp 0.5s ease forwards';
          } else {
            project.style.display = 'none';
          }
        });
      });
    });
  }

  function initFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('formName');
      const email = document.getElementById('formEmail');
      const subject = document.getElementById('formSubject');
      const message = document.getElementById('formMessage');
      const messageEl = document.getElementById('formStatus');

      let isValid = true;
      let errorMsg = '';

      if (!name.value.trim()) {
        isValid = false;
        errorMsg = 'Please enter your name.';
      } else if (!email.value.trim() || !isValidEmail(email.value)) {
        isValid = false;
        errorMsg = 'Please enter a valid email address.';
      } else if (!subject.value.trim()) {
        isValid = false;
        errorMsg = 'Please enter a subject.';
      } else if (!message.value.trim()) {
        isValid = false;
        errorMsg = 'Please enter your message.';
      }

      if (!isValid) {
        messageEl.className = 'form-message error';
        messageEl.textContent = errorMsg;
        return;
      }

      messageEl.className = 'form-message success';
      messageEl.textContent = 'Thank you, ' + name.value.trim() + '! Your message has been sent successfully.';
      
      form.reset();

      setTimeout(() => {
        messageEl.className = 'form-message';
      }, 5000);
    });

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  }

  function initPageAnimations() {
    if (document.getElementById('particles')) return;
    
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(createParticles, 500);
    }
    
    initTypingEffect();
    initSkillBars();
    initProjectFilters();
    initFormValidation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPageAnimations);
  } else {
    initPageAnimations();
  }

  window.addEventListener('load', () => {
    setTimeout(initSkillBars, 500);
  });
})();
