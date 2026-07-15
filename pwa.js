/* ==========================================================================
   MEDIYA — PWA: Instalación + Service Worker
   ========================================================================== */

let deferredInstallPrompt = null;

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true // iOS Safari
  );
}

function isIos() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

function wasBannerDismissed() {
  return localStorage.getItem('medi_install_dismissed') === 'true';
}

function showInstallBanner() {
  if (isStandaloneMode() || wasBannerDismissed()) return;
  const banner = document.getElementById('install-banner');
  if (banner) banner.classList.add('visible');
}

function dismissInstallBanner() {
  const banner = document.getElementById('install-banner');
  if (banner) banner.classList.remove('visible');
  localStorage.setItem('medi_install_dismissed', 'true');
}

function handleInstallClick() {
  if (deferredInstallPrompt) {
    // Android / Chrome / Edge: prompt nativo
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => {
      deferredInstallPrompt = null;
      dismissInstallBanner();
    });
  } else if (isIos()) {
    // iOS Safari: no existe prompt nativo, mostramos instrucciones
    openIosInstallModal();
  } else {
    // Fallback genérico (navegador de escritorio sin soporte, etc.)
    openIosInstallModal();
  }
}

function openIosInstallModal() {
  const modal = document.getElementById('modal-ios-install');
  if (modal) {
    modal.classList.add('active');
    if (window.lucide) window.lucide.createIcons();
  }
}

function closeIosInstallModal() {
  const modal = document.getElementById('modal-ios-install');
  if (modal) modal.classList.remove('active');
}

// Captura el evento nativo de instalación (Android/Chrome/Edge/desktop)
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  showInstallBanner();
});

// Si ya se instaló, ocultamos el banner definitivamente
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  dismissInstallBanner();
});

// En iOS no existe beforeinstallprompt, así que mostramos el banner
// igual (a menos que ya esté instalada o el usuario lo haya cerrado antes)
document.addEventListener('DOMContentLoaded', () => {
  if (isIos() && !isStandaloneMode() && !wasBannerDismissed()) {
    showInstallBanner();
  }
});

// Registro del Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('service-worker.js')
      .catch((err) => console.warn('SW registration failed:', err));
  });
}
