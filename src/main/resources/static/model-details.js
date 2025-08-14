document.addEventListener('DOMContentLoaded', function() {
  // Image Gallery Functionality
  const mainImage = document.querySelector('.main-image');
  const thumbnails = document.querySelectorAll('.thumbnail');
  
  if (thumbnails.length > 0) {
    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', function() {
        const newSrc = this.getAttribute('src');
        mainImage.setAttribute('src', newSrc);
        
        // Update active thumbnail
        thumbnails.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  // Color Selector
  const colorOptions = document.querySelectorAll('.color-option');
  const selectedColorName = document.getElementById('selected-color');
  
  colorOptions.forEach(option => {
    option.addEventListener('click', function() {
      const colorName = this.getAttribute('data-color-name');
      
      // Update active color
      colorOptions.forEach(opt => opt.classList.remove('active'));
      this.classList.add('active');
      
      // Update color name display
      if (selectedColorName) {
        selectedColorName.textContent = colorName;
      }
      
      // Update main image if color variants exist
      const colorImageMap = {
        'Midnight Black': '../img4-black.png',
        'Slate Gray': '../img4-gray.png',
        'Ruby Red': '../img4-red.png'
      };
      
      if (colorImageMap[colorName]) {
        mainImage.setAttribute('src', colorImageMap[colorName]);
      }
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });

  // Update prebook link with selected color
  const prebookLinks = document.querySelectorAll('.prebook-link-btn');
  const productTitle = document.querySelector('.product-title')?.textContent;
  const productPrice = document.querySelector('.product-price')?.textContent.replace('₹', '');
  
  if (prebookLinks.length > 0 && productTitle) {
    prebookLinks.forEach(link => {
      const url = new URL(link.href, window.location.origin);
      url.searchParams.set('model', productTitle);
      url.searchParams.set('price', productPrice || '17999');
      link.href = url.toString();
    });
  }

  // Animation on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.spec-card, .model-card');
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      
      if (elementPosition < screenPosition) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };

  // Initialize elements for animation
  document.querySelectorAll('.spec-card, .model-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  window.addEventListener('scroll', animateOnScroll);
  window.addEventListener('load', animateOnScroll);
});