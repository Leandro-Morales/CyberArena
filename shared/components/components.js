// =============================================
// CyberArena — SHARED COMPONENTS
// =============================================

window.Components = {
  renderSidebar: function() {
    const sidebarNav = document.querySelector('.sidebar-nav');
    if (!sidebarNav) return;

    const isAdmin = window.currentUser && window.currentUser.role === 'admin';
    
    // Links base para todos los usuarios
    let navLinks = `
      <a href="#" class="nav-item ${window.currentSection === 'home' ? 'active' : ''}" data-section="home" onclick="navigate('home')">
        <i class="fas fa-home"></i><span>Inicio</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'tournaments' ? 'active' : ''}" data-section="tournaments" onclick="navigate('tournaments')">
        <i class="fas fa-trophy"></i><span>Torneos</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'calendar' ? 'active' : ''}" data-section="calendar" onclick="navigate('calendar')">
        <i class="fas fa-calendar-alt"></i><span>Calendario</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'matches' ? 'active' : ''}" data-section="matches" onclick="navigate('matches')">
        <i class="fas fa-gamepad"></i><span>Partidas</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'rankings' ? 'active' : ''}" data-section="rankings" onclick="navigate('rankings')">
        <i class="fas fa-chart-bar"></i><span>Rankings</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'teams' ? 'active' : ''}" data-section="teams" onclick="navigate('teams')">
        <i class="fas fa-users"></i><span>Equipos</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'rewards' ? 'active' : ''}" data-section="rewards" onclick="navigate('rewards')">
        <i class="fas fa-gift"></i><span>Recompensas</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'parking' ? 'active' : ''}" data-section="parking" onclick="navigate('parking')">
        <i class="fas fa-car"></i><span>Estacionamiento</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'seats' ? 'active' : ''}" data-section="seats" onclick="navigate('seats')">
        <i class="fas fa-desktop"></i><span>Puestos Gamer</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'chat' ? 'active' : ''}" data-section="chat" onclick="navigate('chat')">
        <i class="fas fa-comments"></i><span>Chat</span>
        <span class="nav-badge">3</span>
      </a>
      <a href="#" class="nav-item ${window.currentSection === 'profile' ? 'active' : ''}" data-section="profile" onclick="navigate('profile')">
        <i class="fas fa-user-circle"></i><span>Perfil</span>
      </a>
    `;

    // Inyección dinámica de Panel Admin si el rol es admin
    if (isAdmin) {
      navLinks += `
        <a href="#" class="nav-item admin-only ${window.currentSection === 'admin' ? 'active' : ''}" data-section="admin" onclick="navigate('admin')">
          <i class="fas fa-crown"></i><span>Panel Admin</span>
        </a>
      `;
    }

    sidebarNav.innerHTML = navLinks;
  }
};

/**
 * Patrón de renderizado condicional para módulos
 * @param {string} requiredRole - El rol necesario ('admin' o 'user')
 * @returns {boolean} - Si el usuario tiene el permiso
 */
window.hasPermission = function(requiredRole) {
  if (!window.currentUser) return false;
  if (requiredRole === 'admin') return window.currentUser.role === 'admin';
  return true; // Si solo requiere ser 'user', cualquier logueado sirve
};

/**
 * Utilidad para mostrar/ocultar elementos según rol
 * @param {string} selector - Selector CSS de los elementos a controlar
 * @param {string} role - Rol requerido
 */
window.applyRoleVisibility = function(selector, role = 'admin') {
  const elements = document.querySelectorAll(selector);
  const hasAccess = window.hasPermission(role);
  elements.forEach(el => {
    if (hasAccess) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
};
