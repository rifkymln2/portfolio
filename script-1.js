// Shrink Navbar on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.top-nav');
  if (window.scrollY > 100) {
    nav.classList.add('shrink');
  } else {
    nav.classList.remove('shrink');
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('.top-nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
      
      // Add active class to clicked link
      document.querySelectorAll('.top-nav a').forEach(link => {
        link.classList.remove('active');
      });
      this.classList.add('active');
    }
  });
});

// Add active class to current section in view
window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY;
  
  document.querySelectorAll('section').forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      document.querySelectorAll('.top-nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Parallax effect for header
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  const scrollPosition = window.scrollY;
  
  if (header) {
    header.style.backgroundPositionY = -scrollPosition * 0.5 + 'px';
  }
});

// Random floating animation for elements
document.querySelectorAll('.floating-element').forEach(element => {
  const duration = Math.random() * 3 + 2;
  element.style.animation = `float ${duration}s ease-in-out infinite`;
});

// Initialize tooltips
document.querySelectorAll('[data-tooltip]').forEach(element => {
  element.addEventListener('mouseenter', () => {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = element.getAttribute('data-tooltip');
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
    
    element.addEventListener('mouseleave', () => {
      tooltip.remove();
    }, { once: true });
  });
});