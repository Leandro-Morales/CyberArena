// =============================================
// CyberArena — ADMIN MODULE
// =============================================

window.AdminModule = {
  render: function() {
    if (!window.currentUser || window.currentUser.role !== 'admin') return;
    this.renderAdminStats();
    this.renderAdminActivity();
    this.renderAdminReports();
    this.renderAdminUsers();
    this.renderAdminTournaments();
    this.renderRevenueChart();
  },

  renderAdminStats: function() {
    const grid = document.getElementById('admin-stats-grid');
    if (!grid) return;
    
    const pendingReports = window.reports.filter(r => r.status === 'pending').length;
    const totalPrize = window.tournaments.reduce((s, t) => s + t.prize, 0);
    
    grid.innerHTML = `
      <div class="stat-card"><div class="stat-icon pink"><i class="fas fa-users"></i></div><div><div class="stat-value">${window.players.length}</div><div class="stat-label">Usuarios</div></div></div>
      <div class="stat-card"><div class="stat-icon blue"><i class="fas fa-trophy"></i></div><div><div class="stat-value">${window.tournaments.length}</div><div class="stat-label">Torneos</div></div></div>
      <div class="stat-card"><div class="stat-icon red"><i class="fas fa-flag"></i></div><div><div class="stat-value">${pendingReports}</div><div class="stat-label">Reportes</div></div></div>
      <div class="stat-card"><div class="stat-icon yellow"><i class="fas fa-dollar-sign"></i></div><div><div class="stat-value">$${totalPrize.toLocaleString()}</div><div class="stat-label">Premios</div></div></div>
    `;
  },

  renderAdminActivity: function() {
    const container = document.getElementById('admin-activity');
    if (!container) return;
    
    container.innerHTML = window.activityLog.map(a => `
      <div class="activity-item">
        <div class="activity-icon" style="background:rgba(255,92,186,0.15);color:var(--pink)">${a.icon}</div>
        <span>${a.text}</span>
        <span class="activity-time">${a.time}</span>
      </div>
    `).join('');
  },

  renderAdminReports: function() {
    const container = document.getElementById('admin-reports-list');
    if (!container) return;
    
    const pending = window.reports.filter(r => r.status === 'pending');
    container.innerHTML = pending.map(r => `
      <div class="admin-report-item">
        <div class="ari-header"><span class="ari-user">${r.user}</span><span class="ari-reason">${r.reason}</span></div>
        <div class="ari-desc">${r.desc}</div>
        <div class="ari-actions">
          <button class="btn-primary btn-sm" onclick="AdminModule.resolveReport(${r.id}, 'resolved')">Resolver</button>
          <button class="btn-danger btn-sm" onclick="AdminModule.resolveReport(${r.id}, 'dismissed')">Descartar</button>
        </div>
      </div>
    `).join('') || '<p style="color:var(--text-dim)">No hay reportes pendientes.</p>';
  },

  renderAdminUsers: function() {
    const container = document.getElementById('admin-users-list');
    if (!container) return;
    
    container.innerHTML = window.players.map(p => `
      <div class="admin-user-row">
        <div class="player-cell-avatar">${p.avatar}</div>
        <div class="aur-info"><div class="aur-name">${p.name}</div><div class="aur-meta">${p.game} • ${p.points} pts</div></div>
        <button class="btn-outline btn-sm"><i class="fas fa-edit"></i></button>
        <button class="btn-danger btn-sm"><i class="fas fa-ban"></i></button>
      </div>
    `).join('');
  },

  renderAdminTournaments: function() {
    const container = document.getElementById('admin-tournaments-list');
    if (!container) return;
    
    container.innerHTML = window.tournaments.slice(0, 4).map(t => `
      <div class="admin-tournament-row">
        <span>${window.gameIcons[t.game] || '🎮'}</span>
        <div class="atr-info"><div class="atr-name">${t.name}</div><div class="atr-meta">${t.status} • $${t.prize}</div></div>
        <button class="btn-outline btn-sm" onclick="TournamentsModule.showTournamentDetail(${t.id})"><i class="fas fa-eye"></i></button>
      </div>
    `).join('');
  },

  renderRevenueChart: function() {
    const chart = document.getElementById('revenue-chart');
    if (!chart) return;
    
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
    const values = [1200, 2800, 4500, 3800, 6200, 5100];
    const maxVal = Math.max(...values);
    
    chart.innerHTML = months.map((m, i) => `
      <div class="rev-bar-wrap">
        <div class="rev-val">$${values[i]}</div>
        <div class="rev-bar" style="height:${(values[i] / maxVal) * 130}px"></div>
        <div class="rev-label">${m}</div>
      </div>
    `).join('');
  },

  resolveReport: function(id, action) {
    const report = window.reports.find(r => r.id === id);
    if (!report) return;
    report.status = action;
    window.showToast(`Reporte ${action === 'resolved' ? 'resuelto' : 'descartado'}`, action === 'resolved' ? 'success' : 'info');
    if (action === 'resolved') {
      window.activityLog.unshift({ icon: '✅', color: 'green', text: `Reporte #${id} resuelto`, time: 'Ahora' });
    }
    this.render();
  },

  adminSearchUser: function(query) {
    const list = document.getElementById('admin-users-list');
    if (!list) return;
    if (!query) {
      this.renderAdminUsers();
      return;
    }
    const filtered = window.players.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    list.innerHTML = filtered.map(p => `
      <div class="admin-user-row">
        <div class="player-cell-avatar">${p.avatar}</div>
        <div class="aur-info"><div class="aur-name">${p.name}</div><div class="aur-meta">${p.game} • ${p.points} pts</div></div>
        <button class="btn-outline btn-sm"><i class="fas fa-edit"></i></button>
        <button class="btn-danger btn-sm"><i class="fas fa-ban"></i></button>
      </div>
    `).join('') || '<p style="color:var(--text-dim)">No se encontraron usuarios.</p>';
  }
};
