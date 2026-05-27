// =============================================
// CyberArena — TEAMS MODULE
// =============================================

window.TeamsModule = {
  render: function() {
    this.renderTeams();
  },

  renderTeams: function() {
    const grid = document.getElementById('teams-grid');
    if (!grid) return;
    
    grid.innerHTML = window.teams.map(t => `
      <div class="team-card">
        <div class="team-logo">${t.logo}</div>
        <div class="team-name">${t.name}</div>
        <div class="team-game">${t.game}</div>
        <div class="team-stats">
          <div class="ts-item"><div class="ts-val">${t.wins}</div><div class="ts-lbl">Victorias</div></div>
          <div class="ts-item"><div class="ts-val">${t.losses}</div><div class="ts-lbl">Derrotas</div></div>
          <div class="ts-item"><div class="ts-val">${Math.round((t.wins / (t.wins + t.losses)) * 100)}%</div><div class="ts-lbl">Win Rate</div></div>
        </div>
        <div class="team-members">
          ${t.members.map(m => `<div class="member-avatar-sm">${m}</div>`).join('')}
        </div>
        <button class="btn-outline full-width btn-sm"><i class="fas fa-info-circle"></i> Ver equipo</button>
      </div>
    `).join('');
  }
};
