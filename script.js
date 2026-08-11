// ===== Welcome overlay: type "Welcome" then fade out, site show ho jaye =====
const welcomeText = document.getElementById('welcome-text');
const welcomeScreen = document.getElementById('welcome-screen');
const site = document.getElementById('site');

welcomeText.textContent = "Welcome";

setTimeout(() => {
  site.classList.remove('hidden');
}, 300);

welcomeScreen.addEventListener('animationend', (e) => {
  if (e.animationName === 'fadeOutWelcome') {
    welcomeScreen.remove();
  }
});

// ===== Mystery buttons -> popup modal with image =====
const modalOverlay = document.getElementById('modal-overlay');
const modalBox = document.getElementById('modal-box');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.mystery-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const imgSrc = btn.getAttribute('data-img');
    const caption = btn.getAttribute('data-caption');

    modalImg.src = imgSrc;
    modalCaption.textContent = caption;

    modalOverlay.classList.remove('hidden');

    // restart animations har baar
    modalOverlay.style.animation = 'none';
    modalBox.style.animation = 'none';
    void modalOverlay.offsetWidth; // reflow force karne ke liye
    modalOverlay.style.animation = '';
    modalBox.style.animation = '';
  });
});

function closeModal() {
  modalOverlay.classList.add('hidden');
  modalImg.src = '';
}

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
