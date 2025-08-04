document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.fullscreen-card');
  let currentActive = 0;
  
  // Set initial active card
  cards[currentActive].classList.add('active');
  
  // Handle scroll events
  let isScrolling = false;
  let scrollTimeout;
  
  window.addEventListener('wheel', function(e) {
    if (isScrolling) return;
    
    clearTimeout(scrollTimeout);
    isScrolling = true;
    
    if (e.deltaY > 0) {
      // Scroll down
      navigateTo(currentActive + 1);
    } else {
      // Scroll up
      navigateTo(currentActive - 1);
    }
    
    scrollTimeout = setTimeout(() => {
      isScrolling = false;
    }, 1000);
  });
  
  // Handle touch events for mobile
  let touchStartY = 0;
  
  window.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
  });
  
  window.addEventListener('touchend', function(e) {
    if (isScrolling) return;
    
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) < 50) return;
    
    isScrolling = true;
    
    if (diff > 0) {
      // Swipe up
      navigateTo(currentActive + 1);
    } else {
      // Swipe down
      navigateTo(currentActive - 1);
    }
    
    setTimeout(() => {
      isScrolling = false;
    }, 1000);
  });
  
  // Navigation function
  function navigateTo(index) {
    if (index < 0 || index >= cards.length) return;
    
    cards[currentActive].classList.remove('active');
    currentActive = index;
    cards[currentActive].classList.add('active');
    
    // Move cards
    cards.forEach((card, i) => {
      const offset = (i - currentActive) * 100;
      card.style.transform = `translateY(${offset}vh)`;
    });
  }
  
  // Add parallax effect on mousemove
  document.addEventListener('mousemove', function(e) {
    if (!cards[currentActive]) return;
    
    const cardBg = cards[currentActive].querySelector('.card-bg');
    const cardContent = cards[currentActive].querySelector('.card-content');
    
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    
    cardBg.style.transform = `scale(1.1) translate(${xAxis}px, ${yAxis}px)`;
    cardContent.style.transform = `translateY(-20px) translate(${xAxis / 4}px, ${yAxis / 4}px)`;
  });
});