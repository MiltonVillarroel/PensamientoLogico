(function() {
  // Control de Ventana Emergente QR
  const qrModal = document.getElementById('qr-modal');
  const btnQrOpen = document.getElementById('btn-qr-modal');
  const btnQrClose = document.getElementById('qr-modal-close');

  function openQrModal() {
    qrModal.classList.add('is-open');
    qrModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    btnQrClose.focus();
  }

  function closeQrModal() {
    btnQrOpen.focus();
    qrModal.classList.remove('is-open');
    qrModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  btnQrOpen.addEventListener('click', openQrModal);
  btnQrClose.addEventListener('click', closeQrModal);

  // Cerrar al hacer clic en el fondo oscuro
  qrModal.addEventListener('click', (e) => {
    if (e.target === qrModal) closeQrModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!qrModal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeQrModal();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      btnQrClose.focus();
    }
  });
})();
