/**
 * Smooth Scroll Polyfill for browsers that don't support scroll-behavior: smooth
 * Particularly for Safari on iOS < 15.4
 */

export const initSmoothScroll = () => {
  // Check if browser supports smooth scrolling natively
  const supportsNativeSmoothScroll = 'scrollBehavior' in document.documentElement.style;
  
  if (supportsNativeSmoothScroll) {
    // Browser supports it natively, no polyfill needed
    return;
  }

  // Polyfill for browsers that don't support smooth scrolling
  const smoothScrollTo = (targetPosition, duration = 800) => {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Easing function (ease-in-out)
      const ease = progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress;
      
      window.scrollTo(0, startPosition + distance * ease);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  // Override click behavior for anchor links
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    
    if (!anchor) return;
    
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      e.preventDefault();
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      smoothScrollTo(targetPosition);
      
      // Update URL hash without jumping
      if (window.history.pushState) {
        window.history.pushState(null, null, targetId);
      }
    }
  });

  // Override window.scroll and element.scrollIntoView for programmatic scrolling
  const originalScrollTo = window.scrollTo;
  window.scrollTo = function(x, y) {
    if (typeof x === 'object' && x.behavior === 'smooth') {
      smoothScrollTo(x.top || y || 0);
    } else {
      originalScrollTo.apply(window, arguments);
    }
  };
};

export default initSmoothScroll;
