// Pop-up Surpriză & Efect de Artificii/Confeti
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseModal = document.getElementById('surpriseModal');
const closeSurprise = document.querySelector('.close-surprise');

surpriseBtn.addEventListener('click', function() {
  // Deschide fereastra
  surpriseModal.style.display = 'block';

  // Animație de artificii și confeti
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 3000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    
    // Lansare din stânga și din dreapta (efect de artificii)
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
  }, 250);
});

// Închiderea pop-up-ului când apasă pe X sau în afara lui
closeSurprise.addEventListener('click', function() {
  surpriseModal.style.display = 'none';
});

surpriseModal.addEventListener('click', function(e) {
  if (e.target === surpriseModal) {
    surpriseModal.style.display = 'none';
  }
});

// Funcționalitate Lightbox (Mărire poze la click)
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('fullImage');
const closeModal = document.getElementsByClassName('close-modal')[0];

// Selectează toate pozele din timeline și din griduri
document.addEventListener('click', function(e) {
  if (e.target.tagName === 'IMG' && !e.target.classList.contains('modal-content')) {
    modal.style.display = 'block';
    modalImg.src = e.target.src;
  }
});

// Închide pop-up-ul când se dă click pe X
closeModal.addEventListener('click', function() {
  modal.style.display = 'none';
});

// Închide pop-up-ul când se dă click oriunde pe fundalul negru
modal.addEventListener('click', function(e) {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});