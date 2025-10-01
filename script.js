// Fade-in on scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  faders.forEach(fader => {
    const boxTop = fader.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      fader.classList.add('visible');
    }
  });
});
