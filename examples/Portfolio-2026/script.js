// Animate numbers on scroll
const animateNumbers = () => {
  const counters = document.querySelectorAll('[data-count]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const count = parseInt(target.dataset.count);
        const duration = 2000;
        const step = count / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
          current += step;
          if (current < count) {
            target.textContent = Math.floor(current);
            requestAnimationFrame(updateCount);
          } else {
            target.textContent = count;
          }
        };
        
        updateCount();
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
};

// Smooth reveal animations
const revealOnScroll = () => {
  const elements = document.querySelectorAll('.case, .result, .about__card, .testimonial');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
};

// Nav background on scroll - stays transparent
const navScrollEffect = () => {
  // Nav remains transparent
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  animateNumbers();
  revealOnScroll();
  navScrollEffect();
});
