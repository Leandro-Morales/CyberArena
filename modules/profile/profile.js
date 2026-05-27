// =============================================
// CyberArena — PROFILE MODULE
// =============================================

window.ProfileModule = {
  render: function() {
    this.renderProfile();
  },

  renderProfile: function() {
    const profileName = document.getElementById('profile-name');
    if (!profileName) return;

    if (!window.currentUser) {
      profileName.textContent = 'Invitado';
      document.getElementById('profile-avatar').textContent = '?';
      document.getElementById('profile-level').textContent = '1';
      document.getElementById('profile-role-badge').textContent = 'Jugador';
      document.getElementById('profile-xp-val').textContent = '0 / 1000';
      document.getElementById('profile-xp-fill').style.width = '0%';
      document.getElementById('profile-stats-grid').innerHTML = '<p style="color:var(--text-dim)">Inicia sesión para ver estadísticas.</p>';
      document.getElementById('profile-games').innerHTML = '';
      document.getElementById('profile-recent-matches').innerHTML = '';
      document.getElementById('profile-badges-mini').innerHTML = '';
      return;
    }

    const user = window.currentUser;
    const level = user.level || 1;
    const xp = user.points || 0;
    const nextLevel = level * 1000;
    
    profileName.textContent = user.name;
    document.getElementById('profile-avatar').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('profile-level').textContent = level;
    document.getElementById('profile-role-badge').textContent = user.role === 'admin' ? 'Administrador' : 'Jugador';
    document.getElementById('profile-xp-val').textContent = `${xp} / ${nextLevel}`;
    document.getElementById('profile-xp-fill').style.width = Math.min(100, (xp / nextLevel) * 100) + '%';

    document.getElementById('profile-stats-grid').innerHTML = `
      <div class="ps-card"><div class="ps-val">${xp}</div><div class="ps-lbl">Puntos Totales</div></div>
      <div class="ps-card"><div class="ps-val">${user.wins || 0}</div><div class="ps-lbl">Victorias</div></div>
      <div class="ps-card"><div class="ps-val">${level}</div><div class="ps-lbl">Nivel</div></div>
    `;

    document.getElementById('profile-games').innerHTML = window.games.slice(0, 4).map(g => `<span class="game-tag">${window.gameIcons[g]} ${g}</span>`).join('');
    
    document.getElementById('profile-recent-matches').innerHTML = [
      { result: 'win', vs: 'CyberWolf', game: 'Valorant' },
      { result: 'loss', vs: 'NeonBlade', game: 'CS2' },
      { result: 'win', vs: 'PixelQueen', game: 'LoL' }
    ].map(m => `
      <div class="recent-match-row">
        <span class="rm-result ${m.result}">${m.result === 'win' ? 'W' : 'L'}</span>
        <span>vs ${m.vs}</span>
        <span style="margin-left:auto;color:var(--text-dim)">${m.game}</span>
      </div>
    `).join('');

    document.getElementById('profile-badges-mini').innerHTML = window.badges.filter(b => b.unlocked).slice(0, 4).map(b => `
      <div class="badge-mini" title="${b.name}">${b.icon}</div>
    `).join('');
  }
};
