// =============================================
// CyberArena — GLOBAL STATE & DATA
// =============================================

// ---- STATE ----
window.currentUser = null;
window.currentSection = 'home';
window.currentTournamentFilter = 'all';
window.currentRankingFilter = 'global';
window.currentSeatFilter = 'pc';
window.currentBracket = null;
window.currentChat = 'general';
window.favorites = JSON.parse(localStorage.getItem('cyberarena_favorites') || '[]');
window.rewardsClaimed = JSON.parse(localStorage.getItem('cyberarena_rewards') || '[]');
window.parkingSpots = [];
window.seats = [];
window.chatMessages = {
  general: [],
  valorant: [],
  cs2: [],
  lol: [],
  fortnite: []
};

// ---- DATA ----
window.games = ['Valorant', 'CS2', 'League of Legends', 'Fortnite', 'Apex Legends', 'FIFA 25'];
window.gameIcons = { 'Valorant': '🎯', 'CS2': '🔫', 'League of Legends': '⚔️', 'Fortnite': '🛠️', 'Apex Legends': '🦾', 'FIFA 25': '⚽' };

window.players = [
  { id: 1, name: 'ShadowStrike', team: 'Phantom Esports', game: 'Valorant', wins: 142, points: 9850, avatar: 'S' },
  { id: 2, name: 'CyberWolf', team: 'Digital Wolves', game: 'CS2', wins: 128, points: 9120, avatar: 'C' },
  { id: 3, name: 'NeonBlade', team: 'Neon Knights', game: 'League of Legends', wins: 115, points: 8750, avatar: 'N' },
  { id: 4, name: 'PixelQueen', team: 'Lunar Gaming', game: 'Valorant', wins: 108, points: 8320, avatar: 'P' },
  { id: 5, name: 'ThunderX', team: 'Storm Riders', game: 'CS2', wins: 98, points: 7890, avatar: 'T' },
  { id: 6, name: 'FrostByte', team: 'Arctic Esports', game: 'Fortnite', wins: 92, points: 7450, avatar: 'F' },
  { id: 7, name: 'BlazeKing', team: 'Inferno Squad', game: 'Apex Legends', wins: 87, points: 7120, avatar: 'B' },
  { id: 8, name: 'VoidWalker', team: 'Abyss Gaming', game: 'League of Legends', wins: 81, points: 6890, avatar: 'V' },
  { id: 9, name: 'StarDust', team: 'Cosmic Force', game: 'Valorant', wins: 76, points: 6540, avatar: 'S' },
  { id: 10, name: 'IronFist', team: 'Steel Brotherhood', game: 'CS2', wins: 71, points: 6210, avatar: 'I' },
  { id: 11, name: 'LunaMoth', team: 'Moonlight', game: 'Fortnite', wins: 65, points: 5980, avatar: 'L' },
  { id: 12, name: 'RazorEdge', team: 'Sharp Gaming', game: 'Apex Legends', wins: 60, points: 5620, avatar: 'R' },
  { id: 13, name: 'EmberSoul', team: 'Phoenix Rising', game: 'League of Legends', wins: 55, points: 5340, avatar: 'E' },
  { id: 14, name: 'GhostX9', team: 'Shadow Ops', game: 'Valorant', wins: 50, points: 5010, avatar: 'G' },
  { id: 15, name: 'TitanForce', team: 'Colossus', game: 'CS2', wins: 47, points: 4780, avatar: 'T' }
];

window.teams = [
  { id: 1, name: 'Phantom Esports', game: 'Valorant', logo: '👻', wins: 45, losses: 12, members: ['S', 'P', 'R', 'E', 'G'] },
  { id: 2, name: 'Digital Wolves', game: 'CS2', logo: '🐺', wins: 42, losses: 15, members: ['C', 'T', 'I', 'B', 'F'] },
  { id: 3, name: 'Neon Knights', game: 'League of Legends', logo: '⚡', wins: 38, losses: 18, members: ['N', 'V', 'L', 'R', 'S'] },
  { id: 4, name: 'Lunar Gaming', game: 'Valorant', logo: '🌙', wins: 35, losses: 20, members: ['P', 'C', 'F', 'E', 'T'] },
  { id: 5, name: 'Inferno Squad', game: 'Apex Legends', logo: '🔥', wins: 30, losses: 24, members: ['B', 'I', 'G', 'L', 'N'] },
  { id: 6, name: 'Abyss Gaming', game: 'League of Legends', logo: '🌊', wins: 28, losses: 26, members: ['V', 'S', 'T', 'R', 'C'] }
];

window.tournaments = [
  { id: 1, name: 'Valorant Cyber Cup 2025', game: 'Valorant', prize: 10000, slots: 32, registered: 28, date: '2025-04-15', status: 'live', players: [] },
  { id: 2, name: 'CS2 Global Masters', game: 'CS2', prize: 8000, slots: 24, registered: 18, date: '2025-04-20', status: 'open', players: [] },
  { id: 3, name: 'League of Legends Arena', game: 'League of Legends', prize: 12000, slots: 16, registered: 12, date: '2025-04-25', status: 'open', players: [] },
  { id: 4, name: 'Fortnite Build Battle', game: 'Fortnite', prize: 5000, slots: 64, registered: 55, date: '2025-04-10', status: 'live', players: [] },
  { id: 5, name: 'Apex Legends Survival', game: 'Apex Legends', prize: 7500, slots: 20, registered: 20, date: '2025-03-28', status: 'finished', players: [] },
  { id: 6, name: 'FIFA 25 Ultimate Cup', game: 'FIFA 25', prize: 6000, slots: 16, registered: 16, date: '2025-03-15', status: 'finished', players: [] },
  { id: 7, name: 'Valorant Night Series', game: 'Valorant', prize: 15000, slots: 48, registered: 10, date: '2025-05-01', status: 'open', players: [] },
  { id: 8, name: 'CS2 Winter Clash', game: 'CS2', prize: 9000, slots: 32, registered: 32, date: '2025-03-20', status: 'finished', players: [] }
];

window.reports = [
  { id: 1, user: 'ToxicPlayer99', reason: 'toxic', desc: 'Insultos constantes en el chat de Valorant.', status: 'pending' },
  { id: 2, user: 'CheaterXx', reason: 'cheat', desc: 'Aimbot detectado en partida CS2.', status: 'pending' },
  { id: 3, user: 'SpamBot42', reason: 'spam', desc: 'Spam de enlaces en chat general.', status: 'pending' }
];

window.activityLog = [
  { icon: '🎮', color: 'pink', text: 'Nuevo torneo creado: Valorant Cyber Cup', time: 'Hace 5 min' },
  { icon: '👤', color: 'blue', text: 'ShadowStrike alcanzó 9850 puntos', time: 'Hace 12 min' },
  { icon: '🏆', color: 'yellow', text: 'Torneo FIFA 25 finalizado', time: 'Hace 1 hora' },
  { icon: '🚗', color: 'green', text: 'Nuevo ticket de estacionamiento emitido', time: 'Hace 2 horas' },
  { icon: '⚠️', color: 'red', text: 'Reporte #001 revisado por admin', time: 'Hace 3 horas' }
];

window.notifications = [
  { icon: '🏆', text: '¡Felicidades! Has subido al nivel 5' },
  { icon: '🎮', text: 'Valorant Cyber Cup está en vivo ahora' },
  { icon: '🎁', text: 'Nueva recompensa disponible: Skin Exclusiva' },
  { icon: '👑', text: 'ShadowStrike es el #1 del ranking global' }
];

window.badges = [
  { id: 'first_win', name: 'Primera Victoria', icon: '🏅', req: 'Gana tu primera partida', unlocked: true },
  { id: 'streak_5', name: 'Racha de 5', icon: '🔥', req: '5 victorias consecutivas', unlocked: true },
  { id: 'veteran', name: 'Veterano', icon: '🎖️', req: '50 partidas jugadas', unlocked: true },
  { id: 'legend', name: 'Leyenda', icon: '👑', req: 'Top 10 global', unlocked: false },
  { id: 'million', name: 'Millonario', icon: '💎', req: '10,000 puntos', unlocked: false },
  { id: 'collector', name: 'Coleccionista', icon: '🌟', req: '10 recompensas canjeadas', unlocked: false },
  { id: 'admin_badge', name: 'Admin Elite', icon: '🛡️', req: 'Acceso administrativo', unlocked: false },
  { id: 'founder', name: 'Fundador', icon: '⚡', req: 'Beta tester', unlocked: true }
];

window.rewards = [
  { id: 1, name: 'Skin Exclusiva Valorant', icon: '🔫', pts: 500, level: 3, desc: 'Skin de arma personalizada' },
  { id: 2, name: 'Entrada Torneo Gratis', icon: '🎟️', pts: 300, level: 2, desc: 'Participa sin costo en 1 torneo' },
  { id: 3, name: 'Insignia Dorada', icon: '🥇', pts: 800, level: 5, desc: 'Insignia exclusiva de perfil' },
  { id: 4, name: 'Parking VIP Mensual', icon: '🚗', pts: 1200, level: 7, desc: 'Estacionamiento reservado por 1 mes' },
  { id: 5, name: 'Puesto Gamer Premium', icon: '💻', pts: 1500, level: 8, desc: 'Reserva prioritaria de puestos' },
  { id: 6, name: 'Trofeo Digital', icon: '🏆', pts: 2000, level: 10, desc: 'Trofeo visible en tu perfil' }
];

window.brackets = {
  'Valorant Cyber Cup 2025': {
    rounds: [
      { name: 'Cuartos', matches: [{ p1: 'ShadowStrike', p2: 'PixelQueen', s1: 2, s2: 1, w: 'p1' }, { p1: 'NeonBlade', p2: 'VoidWalker', s1: 1, s2: 2, w: 'p2' }] },
      { name: 'Semis', matches: [{ p1: 'ShadowStrike', p2: 'VoidWalker', s1: 0, s2: 0, w: null }] },
      { name: 'Final', matches: [{ p1: 'TBD', p2: 'TBD', s1: 0, s2: 0, w: null }] }
    ]
  },
  'CS2 Global Masters': {
    rounds: [
      { name: 'Cuartos', matches: [{ p1: 'CyberWolf', p2: 'ThunderX', s1: 16, s2: 12, w: 'p1' }, { p1: 'IronFist', p2: 'BlazeKing', s1: 8, s2: 16, w: 'p2' }] },
      { name: 'Semis', matches: [{ p1: 'CyberWolf', p2: 'BlazeKing', s1: 0, s2: 0, w: null }] },
      { name: 'Final', matches: [{ p1: 'TBD', p2: 'TBD', s1: 0, s2: 0, w: null }] }
    ]
  }
};

// ---- SHARED FUNCTIONS ----
window.showToast = function(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

window.openModal = function(id) {
  document.getElementById('modal-overlay').classList.remove('hidden');
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.add('show'), 10);
  }
};

window.closeModal = function(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }
  setTimeout(() => {
    const visibleModals = document.querySelectorAll('.modal.show');
    if (visibleModals.length === 0) {
      document.getElementById('modal-overlay').classList.add('hidden');
    }
  }, 300);
};

window.toggleSidebar = function() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebar-overlay').classList.toggle('hidden');
};

window.closeSidebar = function() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.add('hidden');
};

window.globalSearch = function(query) {
  const dropdown = document.getElementById('search-results');
  if (!query || query.length < 1) {
    dropdown.classList.add('hidden');
    return;
  }
  dropdown.classList.remove('hidden');
  const q = query.toLowerCase();
  const results = [
    ...window.players.filter(p => p.name.toLowerCase().includes(q)).map(p => ({ type: 'player', name: p.name, sub: `${p.game} • ${p.points} pts`, avatar: p.avatar })),
    ...window.tournaments.filter(t => t.name.toLowerCase().includes(q)).map(t => ({ type: 'tournament', name: t.name, sub: `${t.game} • $${t.prize}`, avatar: window.gameIcons[t.game] || '🎮' })),
    ...window.teams.filter(t => t.name.toLowerCase().includes(q)).map(t => ({ type: 'team', name: t.name, sub: t.game, avatar: t.logo }))
  ].slice(0, 8);
  
  dropdown.innerHTML = results.length > 0 ? results.map(r => `
    <div class="search-item" onclick="navigate('${r.type === 'player' ? 'rankings' : (r.type === 'tournament' ? 'tournaments' : 'teams')}'); document.getElementById('search-results').classList.add('hidden')">
      <div class="search-avatar">${r.avatar}</div>
      <div class="search-info"><div class="s-name">${r.name}</div><div class="s-sub">${r.sub}</div></div>
    </div>
  `).join('') : '<div class="search-item" style="color:var(--text-dim)">Sin resultados</div>';
};

window.generateParkingSpots = function() {
  const letters = ['A', 'B', 'C', 'D'];
  window.parkingSpots = [];
  let id = 1;
  letters.forEach(letter => {
    for (let i = 1; i <= 6; i++) {
      const status = Math.random() < 0.4 ? 'free' : (Math.random() < 0.7 ? 'occupied' : 'reserved');
      window.parkingSpots.push({ id: id, label: `${letter}${i}`, status: status });
      id++;
    }
  });
};

window.generateSeats = function() {
  const types = ['pc', 'console', 'booth'];
  window.seats = [];
  let id = 1;
  types.forEach(type => {
    for (let i = 1; i <= 8; i++) {
      const status = Math.random() < 0.5 ? 'available' : (Math.random() < 0.7 ? 'in-use' : 'reserved');
      window.seats.push({ id: id, type: type, label: `${type.charAt(0).toUpperCase()}${i}`, status: status });
      id++;
    }
  });
};

window.updateAuthUI = function() {
  const loggedIn = !!window.currentUser;
  
  // Renderizar sidebar dinámicamente según rol
  if (window.Components && window.Components.renderSidebar) {
    window.Components.renderSidebar();
  }

  // Sidebar User Info
  const sidebarUsername = document.getElementById('sidebar-username');
  const sidebarRole = document.getElementById('sidebar-role');
  const sidebarAvatar = document.getElementById('sidebar-avatar');

  if (sidebarUsername) sidebarUsername.textContent = loggedIn ? window.currentUser.name : 'Invitado';
  if (sidebarRole) sidebarRole.textContent = loggedIn ? (window.currentUser.role === 'admin' ? 'Administrador' : 'Jugador') : '— sin sesión —';
  if (sidebarAvatar) sidebarAvatar.textContent = loggedIn ? window.currentUser.name.charAt(0).toUpperCase() : '?';
  
  const loginBtn = document.getElementById('sidebar-login-btn');
  const logoutBtn = document.getElementById('sidebar-logout-btn');
  if (loginBtn) loginBtn.classList.toggle('hidden', loggedIn);
  if (logoutBtn) logoutBtn.classList.toggle('hidden', !loggedIn);
  
  // Topbar
  const topbarAvatar = document.getElementById('topbar-avatar');
  if (topbarAvatar) topbarAvatar.textContent = loggedIn ? window.currentUser.name.charAt(0).toUpperCase() : '?';
  
  // Admin items globales (clase helper)
  window.applyRoleVisibility('.admin-only', 'admin');
  
  // Profile
  if (window.currentSection === 'profile' && window.ProfileModule) window.ProfileModule.render();
};

window.logout = function() {
  window.currentUser = null;
  localStorage.removeItem('cyberarena_session');
  window.updateAuthUI();
  window.navigate('home');
  window.showToast('Sesión cerrada', 'info');
};

window.toggleNotifications = function() {
  const panel = document.getElementById('notif-panel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    panel.innerHTML = window.notifications.map(n => `
      <div class="notif-item">
        <span class="notif-icon">${n.icon}</span>
        <span>${n.text}</span>
      </div>
    `).join('');
    // Close on outside click
    setTimeout(() => {
      const handler = (e) => {
        if (!panel.contains(e.target) && !e.target.closest('.topbar-btn.notif')) {
          panel.classList.add('hidden');
          document.removeEventListener('click', handler);
        }
      };
      document.addEventListener('click', handler);
    }, 100);
  }
};

window.submitReport = function() {
  const user = document.getElementById('report-user').value.trim();
  const reason = document.getElementById('report-reason').value;
  const desc = document.getElementById('report-desc').value.trim();
  if (!user || !reason || !desc) return window.showToast('Completa todos los campos', 'warning');
  
  const newReport = {
    id: window.reports.length + 1,
    user: user,
    reason: reason,
    desc: desc,
    status: 'pending'
  };
  window.reports.unshift(newReport);
  window.activityLog.unshift({ icon: '⚠️', color: 'red', text: `Nuevo reporte: ${user}`, time: 'Ahora' });
  window.closeModal('modal-report');
  window.showToast('Reporte enviado. Gracias por ayudar a la comunidad.', 'success');
  
  // Limpiar campos
  document.getElementById('report-user').value = '';
  document.getElementById('report-reason').value = '';
  document.getElementById('report-desc').value = '';
  
  if (window.currentSection === 'admin' && window.AdminModule) window.AdminModule.render();
};
