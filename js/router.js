// =============================================
// CyberArena — ROUTER
// =============================================

window.navigate = function(section) {
  // SEGURIDAD EN RUTAS: Verificar acceso a admin
  const adminRoutes = ['admin'];
  const isAdmin = window.currentUser && window.currentUser.role === 'admin';

  if (adminRoutes.includes(section) && !isAdmin) {
    window.showToast("Acceso denegado: Se requieren permisos de administrador", "error");
    // Redirigir al dashboard (home)
    window.navigate('home');
    return;
  }

  window.currentSection = section;
  
  // Ocultar todas las secciones
  document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
  
  // Mostrar sección objetivo
  const target = document.getElementById('section-' + section);
  if (target) target.classList.remove('hidden');
  
  // Actualizar items de navegación
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const nav = document.querySelector(`.nav-item[data-section="${section}"]`);
  if (nav) nav.classList.add('active');
  
  // Renderizar contenido del módulo correspondiente
  switch (section) {
    case 'home': if (window.HomeModule) window.HomeModule.render(); break;
    case 'tournaments': if (window.TournamentsModule) window.TournamentsModule.render(); break;
    case 'calendar': if (window.CalendarModule) window.CalendarModule.init(); break;
    case 'matches': if (window.MatchesModule) window.MatchesModule.render(); break;
    case 'rankings': if (window.RankingsModule) window.RankingsModule.render(); break;
    case 'teams': if (window.TeamsModule) window.TeamsModule.render(); break;
    case 'rewards': if (window.RewardsModule) window.RewardsModule.render(); break;
    case 'parking': if (window.ParkingModule) window.ParkingModule.render(); break;
    case 'seats': if (window.SeatsModule) window.SeatsModule.render(); break;
    case 'chat': if (window.ChatModule) window.ChatModule.render(); break;
    case 'profile': if (window.ProfileModule) window.ProfileModule.render(); break;
    case 'admin': if (window.AdminModule) window.AdminModule.render(); break;
  }
  
  // Cerrar sidebar en móviles
  if (window.innerWidth <= 768) window.closeSidebar();
  
  // Scroll al inicio
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
