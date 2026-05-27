// =============================================
// CyberArena — TOURNAMENTS MODULE
// =============================================

window.TournamentsModule = {
  render: function() {
    this.renderTournamentsGrid();
    this.renderGameFilter();
    
    // Aplicar visibilidad basada en roles
    window.applyRoleVisibility('.admin-only', 'admin');
  },

  renderTournamentsGrid: function() {
    const grid = document.getElementById('tournaments-grid');
    if (!grid) return;
    
    let filtered = window.tournaments;
    if (window.currentTournamentFilter !== 'all') {
      filtered = window.tournaments.filter(t => t.status === window.currentTournamentFilter);
    }
    grid.innerHTML = filtered.length > 0 
      ? filtered.map(t => HomeModule.createTournamentCard(t)).join('') 
      : '<p style="grid-column:1/-1;text-align:center;color:var(--text-dim)">No hay torneos que mostrar.</p>';
  },

  renderGameFilter: function() {
    const container = document.getElementById('game-filter');
    if (!container) return;
    container.innerHTML = window.games.map(g => `<span class="game-chip" onclick="TournamentsModule.filterByGame('${g}', this)">${window.gameIcons[g] || '🎮'} ${g}</span>`).join('');
  },

  filterTournaments: function(filter, btn) {
    window.currentTournamentFilter = filter;
    document.querySelectorAll('#section-tournaments .filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.renderTournamentsGrid();
  },

  filterByGame: function(game, chip) {
    document.querySelectorAll('.game-chip').forEach(c => c.classList.remove('active'));
    if (chip) chip.classList.add('active');
    const grid = document.getElementById('tournaments-grid');
    if (!grid) return;
    const filtered = window.tournaments.filter(t => t.game === game && (window.currentTournamentFilter === 'all' || t.status === window.currentTournamentFilter));
    grid.innerHTML = filtered.length > 0 
      ? filtered.map(t => HomeModule.createTournamentCard(t)).join('') 
      : '<p style="grid-column:1/-1;text-align:center;color:var(--text-dim)">Sin torneos para este juego.</p>';
  },

  joinTournament: function(id) {
    if (!window.currentUser) return window.openModal('modal-login');
    const t = window.tournaments.find(t => t.id === id);
    if (!t || t.status === 'finished') return window.showToast('Torneo no disponible', 'error');
    if (t.registered >= t.slots) return window.showToast('Cupos llenos', 'error');
    if (t.players.includes(window.currentUser.name)) return window.showToast('Ya estás registrado', 'warning');
    
    t.registered++;
    t.players.push(window.currentUser.name);
    if (t.registered >= t.slots) t.status = 'live';
    
    window.showToast(`¡Te uniste a ${t.name}!`, 'success');
    window.navigate(window.currentSection); // Re-render current section
  },

  toggleFavorite: function(id, btn) {
    const idx = window.favorites.indexOf(id);
    if (idx > -1) {
      window.favorites.splice(idx, 1);
      if (btn) btn.classList.remove('active');
      window.showToast('Eliminado de favoritos', 'info');
    } else {
      window.favorites.push(id);
      if (btn) btn.classList.add('active');
      window.showToast('Añadido a favoritos', 'success');
    }
    localStorage.setItem('cyberarena_favorites', JSON.stringify(window.favorites));
  },

  shareTournament: function(id) {
    const t = window.tournaments.find(t => t.id === id);
    if (!t) return;
    if (navigator.share) {
      navigator.share({ title: t.name, text: `¡Únete al torneo ${t.name} en CyberArena! Premio: $${t.prize}`, url: window.location.href });
    } else {
      window.showToast('Enlace copiado al portapapeles', 'success');
    }
  },

  showTournamentDetail: function(id) {
    const t = window.tournaments.find(t => t.id === id);
    if (!t) return;
    document.getElementById('modal-tournament-title').textContent = t.name;
    const body = document.getElementById('modal-tournament-body');
    const bracketData = window.brackets[t.name];
    let bracketHTML = '';
    if (bracketData) {
      bracketHTML = '<div class="tournament-bracket-mini">';
      bracketData.rounds.forEach(round => {
        bracketHTML += `<div class="tb-round"><div class="tb-round-title">${round.name}</div><div class="tb-matches">`;
        round.matches.forEach(m => {
          bracketHTML += `<div class="tb-match">${m.p1} <span class="tb-vs">vs</span> ${m.p2} ${m.w ? (m.w === 'p1' ? `(${m.s1}-${m.s2})` : `(${m.s2}-${m.s1})`) : ''}</div>`;
        });
        bracketHTML += '</div></div>';
      });
      bracketHTML += '</div>';
    }
    body.innerHTML = `
      <div style="display:flex;gap:20px;flex-wrap:wrap;margin-bottom:20px">
        <div><span style="color:var(--text-dim)">Juego:</span> <strong>${t.game}</strong></div>
        <div><span style="color:var(--text-dim)">Premio:</span> <strong style="color:var(--yellow)">$${t.prize.toLocaleString()}</strong></div>
        <div><span style="color:var(--text-dim)">Cupos:</span> <strong>${t.registered}/${t.slots}</strong></div>
        <div><span style="color:var(--text-dim)">Fecha:</span> <strong>${t.date}</strong></div>
        <div><span style="color:var(--text-dim)">Estado:</span> <strong>${t.status.toUpperCase()}</strong></div>
      </div>
      ${bracketHTML ? '<h3 style="margin-bottom:12px;font-family:Orbitron">🏆 Bracket</h3>' + bracketHTML : ''}
      <h3 style="margin-bottom:12px;font-family:Orbitron;margin-top:12px">👥 Jugadores inscritos (${t.players.length})</h3>
      <div class="tournament-players-list">
        ${t.players.length > 0 ? t.players.map(p => `<div class="tpl-item"><div class="player-cell-avatar">${p.charAt(0)}</div>${p}</div>`).join('') : '<p style="color:var(--text-dim)">Sin inscritos aún.</p>'}
      </div>
      ${t.status !== 'finished' ? `<button class="btn-primary full-width" style="margin-top:16px" onclick="TournamentsModule.joinTournament(${t.id});closeModal('modal-tournament')">Unirse al Torneo</button>` : ''}
    `;
    window.openModal('modal-tournament');
  },

  createTournament: function() {
    if (!window.currentUser || window.currentUser.role !== 'admin') return window.showToast('Solo admins pueden crear torneos', 'error');
    const name = document.getElementById('ct-name').value.trim();
    const game = document.getElementById('ct-game').value;
    const prize = parseInt(document.getElementById('ct-prize').value) || 0;
    const slots = parseInt(document.getElementById('ct-slots').value) || 0;
    const date = document.getElementById('ct-date').value;
    
    if (!name || !prize || !slots || !date) return window.showToast('Completa todos los campos', 'warning');
    
    const newTournament = {
      id: window.tournaments.length + 1,
      name, game, prize, slots,
      registered: 0,
      date,
      status: 'open',
      players: []
    };
    window.tournaments.unshift(newTournament);
    window.activityLog.unshift({ icon: '🎮', color: 'pink', text: `Torneo creado: ${name}`, time: 'Ahora' });
    window.closeModal('modal-create-tournament');
    window.showToast('Torneo creado exitosamente', 'success');
    this.render();
    if (window.AdminModule) window.AdminModule.render();
    
    // Clear inputs
    document.getElementById('ct-name').value = '';
    document.getElementById('ct-prize').value = '';
    document.getElementById('ct-slots').value = '';
    document.getElementById('ct-date').value = '';
  }
};
