// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href') || '';
        // Ignore bare '#' links to avoid querySelector('#') errors
        if (href === '#' || href.length <= 1) {
            e.preventDefault();
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileMenu) mobileMenu.classList.remove('active');
            }
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileMenu) mobileMenu.classList.remove('active');
            }
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }

    // Auto-apply scroll animations to key sections
    // Services: staggered reveal for each card
    const serviceCards = document.querySelectorAll('.services .service-card, #services .service-card, .service-card');
    serviceCards.forEach((card, idx) => {
        card.classList.add('reveal');
        card.style.transitionDelay = `${Math.min(idx * 100, 600)}ms`;
    });

    // About stats: zoom-in with staggered children
    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        aboutStats.classList.add('reveal', 'zoom-in', 'stagger');
        Array.from(aboutStats.children).forEach((child, i) => {
            child.style.transitionDelay = `${Math.min(i * 90, 540)}ms`;
        });
    }

    // About feature cards grid: subtle stagger
    const featuresGrid = document.querySelector('.features-grid');
    if (featuresGrid) {
        featuresGrid.classList.add('reveal', 'stagger');
        Array.from(featuresGrid.children).forEach((child, i) => {
            child.style.transitionDelay = `${Math.min(i * 90, 540)}ms`;
        });
    }

    // Ensure any newly tagged .reveal elements are observed
    if (window.applyReveal) {
        window.applyReveal([ ...serviceCards, featuresGrid, aboutStats ].filter(Boolean));
    }
});

// Contact Form Handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! We\'ll get back to you soon.');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .service-card, .contact-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Learn More Modal wiring
    const modal = document.getElementById('service-modal');
    const modalTitle = modal ? modal.querySelector('.modal-title') : null;
    const modalBody = modal ? modal.querySelector('.modal-body') : null;
    const modalHeroImg = modal ? modal.querySelector('.modal-hero-img') : null;
    const modalHeroIcon = modal ? modal.querySelector('.modal-hero-icon i') : null;
    const modalCloseButtons = modal ? modal.querySelectorAll('[data-modal-close]') : [];

    // Fallback image helper
    function applyImageFallback(imgEl, fallbackSeed = 'fallback') {
        if (!imgEl) return;
        try { imgEl.loading = 'lazy'; } catch (_) {}
        try { imgEl.referrerPolicy = 'no-referrer'; } catch (_) {}
        const fallbackUrl = `https://picsum.photos/seed/${encodeURIComponent(fallbackSeed)}/1200/800`;
        const setFallback = () => {
            if (!imgEl.dataset.fallbackApplied) {
                imgEl.dataset.fallbackApplied = '1';
                imgEl.src = fallbackUrl;
            }
        };
        imgEl.addEventListener('error', setFallback, { once: true });
        // In case the image is cached as broken or width is 0
        if (imgEl.complete && imgEl.naturalWidth === 0) setFallback();
    }

    // Attach fallback to all service card images
    document.querySelectorAll('.service-image img').forEach((img, idx) => {
        applyImageFallback(img, `service-${idx + 1}`);
    });

    function openModal(title, detailsHTML, imageUrl, iconClass) {
        if (!modal || !modalTitle || !modalBody) return;
        modalTitle.textContent = title;
        // Allow simple HTML (icons/list) for modal body
        modalBody.innerHTML = detailsHTML || '';
        if (modalHeroImg && imageUrl) {
            modalHeroImg.src = imageUrl;
            applyImageFallback(modalHeroImg, title.replace(/\s+/g, '-').toLowerCase());
        }
        if (modalHeroIcon) {
            modalHeroIcon.className = iconClass || '';
        }
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Attach click handlers to Learn More buttons
    document.querySelectorAll('.btn-learn-more').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title') || 'Details';
            const detailsHTML = btn.getAttribute('data-details') || '';
            const imageUrl = btn.getAttribute('data-image') || '';
            const iconClass = btn.getAttribute('data-icon') || '';
            openModal(title, detailsHTML, imageUrl, iconClass);
        });
    });

    // Close modal: close buttons and backdrop
    if (modal) {
        modalCloseButtons.forEach(el => el.addEventListener('click', closeModal));
        modal.addEventListener('click', (e) => {
            if (e.target && e.target.hasAttribute('data-modal-close')) {
                closeModal();
            }
        });
        // ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
        });
    }
});

// Button Click Effects
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Scroll Reveal Animations using IntersectionObserver
(function() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal, .reveal > *').forEach(el => {
      el.classList.add('is-visible');
      el.style.transition = 'none';
      el.style.transform = 'none';
      el.style.opacity = '1';
    });
    return;
  }

  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  // Apply variants via data attributes (e.g., data-reveal="fade-right" or "zoom-in")
  revealEls.forEach(el => {
    const variant = el.getAttribute('data-reveal');
    if (variant) el.classList.add(variant);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('is-visible');
        // Stagger children if requested
        if (el.classList.contains('stagger')) {
          Array.from(el.children).forEach((child, idx) => {
            child.style.transitionDelay = `${Math.min(idx * 80, 600)}ms`;
          });
        }
        io.unobserve(el);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

  function observeReveals(els) {
    (els || []).forEach(el => {
      if (!el.classList.contains('is-visible')) {
        io.observe(el);
      }
    });
  }

  // Observe initial reveals
  observeReveals(revealEls);

  // Make items already in viewport visible immediately
  function revealIfInView(el) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.9) {
      el.classList.add('is-visible');
      if (el.classList.contains('stagger')) {
        Array.from(el.children).forEach((child, idx) => {
          child.style.transitionDelay = `${Math.min(idx * 80, 600)}ms`;
        });
      }
      io.unobserve(el);
    }
  }

  revealEls.forEach(revealIfInView);
  window.addEventListener('load', () => revealEls.forEach(revealIfInView), { once: true });

  // Expose a helper to (re)observe newly tagged elements later
  window.applyReveal = function(nodes) {
    let els = nodes;
    if (!els) els = document.querySelectorAll('.reveal');
    observeReveals(Array.from(els));
  };
})();

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});
