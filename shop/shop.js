document.addEventListener('DOMContentLoaded', () => {
  const marqueeInner = document.querySelector('.marquee-pop-up .marquee-inner');
  
  if (marqueeInner) {
    // Clone marquee parts for seamless loop
    const marqueePartsCopy = marqueeInner.innerHTML;
    marqueeInner.innerHTML += marqueePartsCopy;
    
    // Calculate animation duration based on content width
    const marqueeWidth = marqueeInner.scrollWidth / 2;
    const duration = marqueeWidth / 120; // Adjust speed (pixels per second)
    
    // Apply animation
    marqueeInner.style.animation = `slideLeft ${duration}s linear infinite`;
  }

  // Arrow follow mouse
  const arrows = document.querySelectorAll('.arrow');
  
  document.addEventListener('mousemove', (e) => {
    arrows.forEach(arrow => {
      const rect = arrow.getBoundingClientRect();
      const arrowCenterX = rect.left + rect.width / 2;
      const arrowCenterY = rect.top + rect.height / 2;
      
      const angle = Math.atan2(e.clientY - arrowCenterY, e.clientX - arrowCenterX);
      const rotation = (angle * 180) / Math.PI;
      
      arrow.style.transform = `rotate(${rotation}deg)`;
    });
  });
});

// Add keyframe animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideLeft {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
`;
document.head.appendChild(style);


