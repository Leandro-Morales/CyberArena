// =============================================
// CyberArena — LOADER / INITIALIZER
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar datos globales
  window.generateParkingSpots();
  window.generateSeats();
  
  // Restaurar sesión si existe
  const saved = localStorage.getItem('cyberarena_session');
  if (saved) {
    window.currentUser = JSON.parse(saved);
  }

  // Inicializar UI y Componentes
  if (window.Components && window.Components.renderSidebar) {
    window.Components.renderSidebar();
  }
  window.updateAuthUI();

  // Configurar event listeners globales
  setupGlobalListeners();
  
  // Navegar a la sección inicial
  window.navigate('home');
});

function setupGlobalListeners() {
  // Cerrar modales al hacer clic en el overlay
  document.getElementById('modal-overlay').addEventListener('click', () => {
    document.querySelectorAll('.modal.show').forEach(m => window.closeModal(m.id));
  });

  // Atajos de teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.show').forEach(m => window.closeModal(m.id));
      window.closeSidebar();
    }
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault();
      document.getElementById('global-search').focus();
    }
  });

  // Listeners de búsqueda
  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('search-results');
    if (dropdown && !e.target.closest('.topbar-search')) {
      dropdown.classList.add('hidden');
    }
  });
}
