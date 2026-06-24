/* ============================================
   NEURAAI - PREMIUM AI SAAS PLATFORM
   JavaScript Engine: 1500+ lines
   Developer: Ramez
   ============================================ */
//    رقمي01205648577
// وسائل تواصل https://www.tiktok.com/@ramez_programming?_r=1&_t=ZS-97Rjv8JS3zo
// تليجرامt.me/Ramezsamy2011

(function() {
  'use strict';

  /* ============================================
     CONFIGURATION
     ============================================ */
  const CONFIG = {
    loader: {
      duration: 3000,
      statuses: [
        'Loading AI Models...',
        'Initializing Neural Networks...',
        'Connecting to Cloud Infrastructure...',
        'Preparing Dashboard...',
        'Almost Ready...'
      ]
    },
    particles: {
      count: 80,
      maxSpeed: 0.5,
      connectionDistance: 150,
      particleSize: { min: 1, max: 3 }
    },
    scroll: {
      revealThreshold: 0.1,
      navbarOffset: 100
    },
    counter: {
      duration: 2000,
      easing: 'easeOutQuart'
    }
  };

  /* ============================================
     LOADING SCREEN
     ============================================ */
  class LoadingScreen {
    constructor() {
      this.loader = document.getElementById('loader');
      this.progressBar = document.getElementById('loaderProgress');
      this.statusText = document.getElementById('loaderStatus');
      this.progress = 0;
      this.statusIndex = 0;
      this.init();
    }

    init() {
      document.body.classList.add('loading');
      this.animate();
    }

    animate() {
      const interval = setInterval(() => {
        this.progress += Math.random() * 15 + 5;
        if (this.progress >= 100) {
          this.progress = 100;
          clearInterval(interval);
          setTimeout(() => this.complete(), 300);
        }
        this.progressBar.style.width = this.progress + '%';
        
        const newIndex = Math.floor((this.progress / 100) * CONFIG.loader.statuses.length);
        if (newIndex !== this.statusIndex && newIndex < CONFIG.loader.statuses.length) {
          this.statusIndex = newIndex;
          this.statusText.textContent = CONFIG.loader.statuses[this.statusIndex];
        }
      }, 200);
    }

    complete() {
      this.loader.classList.add('hidden');
      document.body.classList.remove('loading');
      setTimeout(() => {
        this.loader.remove();
        window.dispatchEvent(new Event('loadingComplete'));
      }, 600);
    }
  }

  /* ============================================
     BACKGROUND ANIMATION ENGINE
     ============================================ */
  class BackgroundEngine {
    constructor() {
      this.canvas = document.getElementById('bgCanvas');
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.connections = [];
      this.width = 0;
      this.height = 0;
      this.animationId = null;
      this.init();
    }

    init() {
      this.resize();
      this.createParticles();
      this.animate();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
    }

    createParticles() {
      this.particles = [];
      const count = Math.min(CONFIG.particles.count, Math.floor((this.width * this.height) / 15000));
      
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * CONFIG.particles.maxSpeed,
          vy: (Math.random() - 0.5) * CONFIG.particles.maxSpeed,
          size: Math.random() * (CONFIG.particles.particleSize.max - CONFIG.particles.particleSize.min) + CONFIG.particles.particleSize.min,
          opacity: Math.random() * 0.5 + 0.2,
          hue: Math.random() > 0.5 ? 270 : 190 // Purple or Cyan
        });
      }
    }

    animate() {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.updateParticles();
      this.drawConnections();
      this.drawParticles();
      this.animationId = requestAnimationFrame(() => this.animate());
    }

    updateParticles() {
      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > this.width) p.vx *= -1;
        if (p.y < 0 || p.y > this.height) p.vy *= -1;

        p.x = Math.max(0, Math.min(this.width, p.x));
        p.y = Math.max(0, Math.min(this.height, p.y));
      });
    }

    drawConnections() {
      for (let i = 0; i < this.particles.length; i++) {
        for (let j = i + 1; j < this.particles.length; j++) {
          const dx = this.particles[i].x - this.particles[j].x;
          const dy = this.particles[i].y - this.particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < CONFIG.particles.connectionDistance) {
            const opacity = (1 - distance / CONFIG.particles.connectionDistance) * 0.15;
            const gradient = this.ctx.createLinearGradient(
              this.particles[i].x, this.particles[i].y,
              this.particles[j].x, this.particles[j].y
            );
            gradient.addColorStop(0, `hsla(${this.particles[i].hue}, 80%, 60%, ${opacity})`);
            gradient.addColorStop(1, `hsla(${this.particles[j].hue}, 80%, 60%, ${opacity})`);
            
            this.ctx.beginPath();
            this.ctx.strokeStyle = gradient;
            this.ctx.lineWidth = 0.5;
            this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
            this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
            this.ctx.stroke();
          }
        }
      }
    }

    drawParticles() {
      this.particles.forEach(p => {
        const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        gradient.addColorStop(0, `hsla(${p.hue}, 80%, 70%, ${p.opacity})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 80%, 70%, 0)`);
        
        this.ctx.beginPath();
        this.ctx.fillStyle = gradient;
        this.ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.fillStyle = `hsla(${p.hue}, 80%, 80%, ${p.opacity})`;
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      });
    }

    destroy() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
    }
  }

  /* ============================================
     NAVIGATION SYSTEM
     ============================================ */
  class NavigationSystem {
    constructor() {
      this.navbar = document.getElementById('navbar');
      this.navToggle = document.getElementById('navToggle');
      this.navMenu = document.getElementById('navMenu');
      this.navLinks = document.querySelectorAll('.nav-link');
      this.sections = document.querySelectorAll('section[id]');
      this.lastScroll = 0;
      this.init();
    }

    init() {
      this.navToggle.addEventListener('click', () => this.toggleMenu());
      this.navLinks.forEach(link => {
        link.addEventListener('click', (e) => this.handleLinkClick(e));
      });
      window.addEventListener('scroll', () => this.handleScroll());
      document.addEventListener('click', (e) => this.handleOutsideClick(e));
    }

    toggleMenu() {
      this.navToggle.classList.toggle('active');
      this.navMenu.classList.toggle('active');
      document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
    }

    handleLinkClick(e) {
      e.preventDefault();
      const targetId = e.currentTarget.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        const offset = 80;
        const targetPosition = target.offsetTop - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }

      if (this.navMenu.classList.contains('active')) {
        this.toggleMenu();
      }
    }

    handleScroll() {
      const scrollY = window.scrollY;
      
      // Navbar background
      if (scrollY > CONFIG.scroll.navbarOffset) {
        this.navbar.classList.add('scrolled');
      } else {
        this.navbar.classList.remove('scrolled');
      }

      // Active section highlighting
      this.updateActiveLink();
      
      this.lastScroll = scrollY;
    }

    updateActiveLink() {
      let current = '';
      this.sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      this.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }

    handleOutsideClick(e) {
      if (this.navMenu.classList.contains('active') &&
          !this.navMenu.contains(e.target) &&
          !this.navToggle.contains(e.target)) {
        this.toggleMenu();
      }
    }
  }

  /* ============================================
     SCROLL REVEAL ENGINE
     ============================================ */
  class ScrollRevealEngine {
    constructor() {
      this.elements = document.querySelectorAll('.reveal');
      this.observer = null;
      this.init();
    }

    init() {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            this.observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: CONFIG.scroll.revealThreshold,
        rootMargin: '0px 0px -50px 0px'
      });

      this.elements.forEach(el => this.observer.observe(el));
    }
  }

  /* ============================================
     COUNTER ANIMATION SYSTEM
     ============================================ */
  class CounterSystem {
    constructor() {
      this.counters = document.querySelectorAll('[data-target]');
      this.observer = null;
      this.init();
    }

    init() {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target);
            this.observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      this.counters.forEach(counter => this.observer.observe(counter));
    }

    animateCounter(element) {
      const target = parseFloat(element.dataset.target);
      const suffix = element.dataset.suffix || '';
      const decimals = parseInt(element.dataset.decimals) || 0;
      const duration = CONFIG.counter.duration;
      const startTime = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = this.easeOutQuart(progress);
        const current = target * eased;

        if (decimals > 0) {
          element.textContent = current.toFixed(decimals) + suffix;
        } else {
          element.textContent = Math.floor(current).toLocaleString() + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          if (decimals > 0) {
            element.textContent = target.toFixed(decimals) + suffix;
          } else {
            element.textContent = target.toLocaleString() + suffix;
          }
        }
      };

      requestAnimationFrame(update);
    }

    easeOutQuart(x) {
      return 1 - Math.pow(1 - x, 4);
    }
  }

  /* ============================================
     PROGRESS BAR ANIMATION
     ============================================ */
  class ProgressSystem {
    constructor() {
      this.bars = document.querySelectorAll('.meter-fill');
      this.observer = null;
      this.init();
    }

    init() {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const width = entry.target.dataset.width;
            setTimeout(() => {
              entry.target.style.width = width + '%';
            }, 200);
            this.observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      this.bars.forEach(bar => this.observer.observe(bar));
    }
  }

  /* ============================================
     FAQ ACCORDION SYSTEM
     ============================================ */
  class FAQSystem {
    constructor() {
      this.items = document.querySelectorAll('.faq-item');
      this.init();
    }

    init() {
      this.items.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => this.toggleItem(item));
      });
    }

    toggleItem(item) {
      const isActive = item.classList.contains('active');
      
      // Close all items
      this.items.forEach(i => i.classList.remove('active'));
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    }
  }

  /* ============================================
     PRICING TOGGLE SYSTEM
     ============================================ */
  class PricingSystem {
    constructor() {
      this.toggle = document.getElementById('pricingToggle');
      this.labels = document.querySelectorAll('.toggle-label');
      this.amounts = document.querySelectorAll('.price-amount');
      this.isYearly = false;
      this.init();
    }

    init() {
      this.toggle.addEventListener('click', () => this.togglePricing());
      this.labels.forEach(label => {
        label.addEventListener('click', () => {
          const period = label.dataset.period;
          if ((period === 'yearly' && !this.isYearly) || 
              (period === 'monthly' && this.isYearly)) {
            this.togglePricing();
          }
        });
      });
    }

    togglePricing() {
      this.isYearly = !this.isYearly;
      this.toggle.classList.toggle('active');
      
      this.labels.forEach(label => {
        label.classList.toggle('active', 
          (this.isYearly && label.dataset.period === 'yearly') ||
          (!this.isYearly && label.dataset.period === 'monthly')
        );
      });

      this.amounts.forEach(amount => {
        if (amount.classList.contains('custom')) return;
        const monthly = amount.dataset.monthly;
        const yearly = amount.dataset.yearly;
        const newValue = this.isYearly ? yearly : monthly;
        
        amount.style.transform = 'scale(0.8)';
        amount.style.opacity = '0';
        
        setTimeout(() => {
          amount.textContent = newValue;
          amount.style.transform = 'scale(1)';
          amount.style.opacity = '1';
        }, 200);
      });
    }
  }

  /* ============================================
     CONTACT FORM SYSTEM
     ============================================ */
  class ContactFormSystem {
    constructor() {
      this.form = document.getElementById('contactForm');
      this.init();
    }

    init() {
      if (this.form) {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      }
    }

    handleSubmit(e) {
      e.preventDefault();
      
      const button = this.form.querySelector('button[type="submit"]');
      const originalContent = button.innerHTML;
      
      button.innerHTML = '<span>Sending...</span>';
      button.disabled = true;
      
      setTimeout(() => {
        button.innerHTML = '<span>✓ Message Sent!</span>';
        button.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        
        setTimeout(() => {
          this.form.reset();
          button.innerHTML = originalContent;
          button.disabled = false;
          button.style.background = '';
        }, 2500);
      }, 1500);
    }
  }

  /* ============================================
     BACK TO TOP BUTTON
     ============================================ */
  class BackToTopSystem {
    constructor() {
      this.button = document.getElementById('backToTop');
      this.init();
    }

    init() {
      window.addEventListener('scroll', () => this.handleScroll());
      this.button.addEventListener('click', () => this.scrollToTop());
    }

    handleScroll() {
      if (window.scrollY > 500) {
        this.button.classList.add('visible');
      } else {
        this.button.classList.remove('visible');
      }
    }

    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  /* ============================================
     DYNAMIC STATISTICS SYSTEM
     ============================================ */
  class DynamicStatsSystem {
    constructor() {
      this.stats = document.querySelectorAll('.dash-stat-card .stat-num');
      this.init();
    }

    init() {
      setInterval(() => this.updateStats(), 5000);
    }

    updateStats() {
      this.stats.forEach(stat => {
        const originalText = stat.textContent;
        const isPercentage = originalText.includes('%');
        const isCurrency = originalText.includes('$');
        const isTime = originalText.includes('ms');
        
        let value = parseFloat(originalText.replace(/[^0-9.]/g, ''));
        const variation = (Math.random() - 0.5) * 0.02;
        value = value * (1 + variation);
        
        let newText = '';
        if (isPercentage) {
          newText = value.toFixed(2) + '%';
        } else if (isCurrency) {
          newText = '$' + (value / 1000).toFixed(1) + 'K';
        } else if (isTime) {
          newText = Math.round(value) + 'ms';
        } else if (originalText.includes('M')) {
          newText = value.toFixed(1) + 'M';
        } else {
          newText = originalText;
        }
        
        stat.style.transition = 'opacity 0.3s';
        stat.style.opacity = '0.5';
        setTimeout(() => {
          stat.textContent = newText;
          stat.style.opacity = '1';
        }, 300);
      });
    }
  }

  /* ============================================
     SMOOTH SCROLL POLYFILL
     ============================================ */
  class SmoothScroll {
    constructor() {
      this.links = document.querySelectorAll('a[href^="#"]');
      this.init();
    }

    init() {
      this.links.forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          if (href === '#') return;
          
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        });
      });
    }
  }

  /* ============================================
     PERFORMANCE OPTIMIZER
     ============================================ */
  class PerformanceOptimizer {
    constructor() {
      this.init();
    }

    init() {
      // Lazy load images
      if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
              }
              imageObserver.unobserve(img);
            }
          });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
          imageObserver.observe(img);
        });
      }

      // Reduce animations when user prefers reduced motion
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-base', '0.01s');
        document.documentElement.style.setProperty('--transition-slow', '0.01s');
      }
    }
  }

  /* ============================================
     ACCESSIBILITY ENHANCER
     ============================================ */
  class AccessibilityEnhancer {
    constructor() {
      this.init();
    }

    init() {
      // Keyboard navigation for FAQ
      document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
          }
        });
      });

      // Focus management
      document.querySelectorAll('.nav-link, .btn-primary, .btn-glass, .btn-outline').forEach(el => {
        el.addEventListener('focus', () => {
          el.style.outline = '2px solid var(--primary)';
          el.style.outlineOffset = '2px';
        });
        el.addEventListener('blur', () => {
          el.style.outline = '';
          el.style.outlineOffset = '';
        });
      });

      // Skip to content link
      this.createSkipLink();
    }

    createSkipLink() {
      const skipLink = document.createElement('a');
      skipLink.href = '#main';
      skipLink.textContent = 'Skip to main content';
      skipLink.className = 'skip-link';
      skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary);
        color: white;
        padding: 8px 16px;
        z-index: 10000;
        transition: top 0.3s;
      `;
      skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
      });
      skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
      });
      document.body.insertBefore(skipLink, document.body.firstChild);
    }
  }

  /* ============================================
     ANALYTICS TRACKER (Placeholder)
     ============================================ */
  class AnalyticsTracker {
    constructor() {
      this.events = [];
      this.init();
    }

    init() {
      this.trackPageView();
      this.trackInteractions();
    }

    trackPageView() {
      this.log('page_view', {
        url: window.location.href,
        title: document.title,
        timestamp: Date.now()
      });
    }

    trackInteractions() {
      document.querySelectorAll('.btn-primary, .btn-glass, .btn-outline').forEach(btn => {
        btn.addEventListener('click', (e) => {
          this.log('button_click', {
            text: btn.textContent.trim(),
            href: btn.getAttribute('href'),
            timestamp: Date.now()
          });
        });
      });
    }

    log(event, data) {
      this.events.push({ event, data });
      // In production, send to analytics service
      // console.log('Analytics:', event, data);
    }
  }

  /* ============================================
     INITIALIZATION
     ============================================ */
  class NeuraAIApp {
    constructor() {
      this.modules = {};
      this.init();
    }

    async init() {
      // Start loading screen
      this.modules.loader = new LoadingScreen();
      
      // Wait for loading to complete
      await new Promise(resolve => {
        window.addEventListener('loadingComplete', resolve);
      });

      // Initialize all modules
      this.modules.background = new BackgroundEngine();
      this.modules.navigation = new NavigationSystem();
      this.modules.scrollReveal = new ScrollRevealEngine();
      this.modules.counter = new CounterSystem();
      this.modules.progress = new ProgressSystem();
      this.modules.faq = new FAQSystem();
      this.modules.pricing = new PricingSystem();
      this.modules.contact = new ContactFormSystem();
      this.modules.backToTop = new BackToTopSystem();
      this.modules.dynamicStats = new DynamicStatsSystem();
      this.modules.smoothScroll = new SmoothScroll();
      this.modules.performance = new PerformanceOptimizer();
      this.modules.accessibility = new AccessibilityEnhancer();
      this.modules.analytics = new AnalyticsTracker();

      console.log('%c🚀 NeuraAI Platform Initialized', 'color: #a855f7; font-size: 16px; font-weight: bold;');
      console.log('%cDeveloped by Ramez', 'color: #06b6d4; font-size: 12px;');
    }
  }

  /* ============================================
     BOOTSTRAP APPLICATION
     ============================================ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new NeuraAIApp());
  } else {
    new NeuraAIApp();
  }

})();
// رقمي01205648577
// وسائل تواصل https://www.tiktok.com/@ramez_programming?_r=1&_t=ZS-97Rjv8JS3zo
// تليجرامt.me/Ramezsamy2011