// =============================================
// CyberArena — HOME MODULE
// =============================================

window.HomeModule = {
  render: function() {
    this.updateHeroStats();
    this.renderHomeStats();
    this.renderHomeTournaments();
    this.renderHomeTopPlayers();
  },

  updateHeroStats: function() {
    const liveTours = window.tournaments.filter(t => t.status === 'live').length;
    const totalPrize = window.tournaments.reduce((sum, t) => sum + t.prize, 0);
    const hsTournaments = document.getElementById('hs-tournaments');
    const hsPlayers = document.getElementById('hs-players');
    const hsPrize = document.getElementById('hs-prize');
    
    if (hsTournaments) hsTournaments.textContent = window.tournaments.length;
    if (hsPlayers) hsPlayers.textContent = window.players.length;
    if (hsPrize) hsPrize.textContent = '$' + totalPrize.toLocaleString();
  },

  renderHomeStats: function() {
    const grid = document.getElementById('home-stats-grid');
    if (!grid) return;
    
    const live = window.tournaments.filter(t => t.status === 'live').length;
    const open = window.tournaments.filter(t => t.status === 'open').length;
    const totalPrize = window.tournaments.reduce((s, t) => s + t.prize, 0);
    
    grid.innerHTML = `
      <div class="stat-card">
        <div class="stat-icon pink"><i class="fas fa-trophy"></i></div>
        <div><div class="stat-value">${open}</div><div class="stat-label">Torneos Abiertos</div><div class="stat-change">▲ Inscripciones activas</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue"><i class="fas fa-users"></i></div>
        <div><div class="stat-value">${window.players.length}</div><div class="stat-label">Jugadores</div><div class="stat-change">▲ +12 esta semana</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green"><i class="fas fa-dollar-sign"></i></div>
        <div><div class="stat-value">$${totalPrize.toLocaleString()}</div><div class="stat-label">Premios Totales</div><div class="stat-change">▲ Nuevos premios</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon yellow"><i class="fas fa-signal"></i></div>
        <div><div class="stat-value">${live}</div><div class="stat-label">En Vivo</div><div class="stat-change pulse-dot" style="display:inline-block"></div></div>
      </div>
    `;
  },

  renderHomeTournaments: function() {
    const grid = document.getElementById('home-tournaments-grid');
    if (!grid) return;
    
    const featured = window.tournaments.filter(t => t.status !== 'finished').slice(0, 3);
    grid.innerHTML = featured.map(t => this.createTournamentCard(t)).join('');
  },

  renderHomeTopPlayers: function() {
    const row = document.getElementById('home-top-players');
    if (!row) return;
    
    const top5 = [...window.players].sort((a, b) => b.points - a.points).slice(0, 8);
    row.innerHTML = top5.map((p, i) => `
      <div class="player-mini-card" onclick="navigate('rankings')">
        <div class="pmc-avatar">${p.avatar}</div>
        <div class="pmc-rank">#${i + 1} ${p.game}</div>
        <div class="pmc-name">${p.name}</div>
        <div class="pmc-pts">${p.points} pts</div>
      </div>
    `).join('');
  },

  createTournamentCard: function(t) {
    const gameIcon = window.gameIcons[t.game] || '🎮';
    const statusClass = t.status === 'open' ? 'status-open' : (t.status === 'live' ? 'status-live' : 'status-finished');
    const statusText = t.status === 'open' ? 'ABIERTO' : (t.status === 'live' ? 'EN VIVO' : 'FINALIZADO');
    const progress = Math.round((t.registered / t.slots) * 100);
    const isFav = window.favorites.includes(t.id);
    
    return `
      <div class="tournament-card" onclick="TournamentsModule.showTournamentDetail(${t.id})">
        <div class="tc-banner" style="background:linear-gradient(135deg, rgba(255,92,186,0.2), rgba(43,0,255,0.15))">${gameIcon}</div>
        <span class="tc-status ${statusClass}">${statusText}</span>
        <div class="tc-body">
          <div class="tc-game">${t.game}</div>
          <div class="tc-name">${t.name}</div>
          <div class="tc-info">
            <div class="tc-info-item"><div class="tc-info-label">Premio</div><div class="tc-info-value prize">$${t.prize.toLocaleString()}</div></div>
            <div class="tc-info-item"><div class="tc-info-label">Cupos</div><div class="tc-info-value">${t.registered}/${t.slots}</div></div>
            <div class="tc-info-item"><div class="tc-info-label">Fecha</div><div class="tc-info-value">${t.date}</div></div>
            <div class="tc-info-item"><div class="tc-info-label">Juego</div><div class="tc-info-value">${t.game}</div></div>
          </div>
          <div class="tc-progress">
            <span style="font-size:0.75rem;color:var(--text-dim)">${progress}% completado</span>
            <div class="tc-progress-bar"><div class="tc-progress-fill" style="width:${progress}%"></div></div>
          </div>
          <div class="tc-actions">
            <button class="btn-primary btn-sm" onclick="event.stopPropagation(); TournamentsModule.joinTournament(${t.id})">Unirse</button>
            <button class="tc-fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); TournamentsModule.toggleFavorite(${t.id}, this)" title="Favorito"><i class="fas fa-star"></i></button>
            <button class="tc-fav-btn" onclick="event.stopPropagation(); TournamentsModule.shareTournament(${t.id})" title="Compartir"><i class="fas fa-share-alt"></i></button>
          </div>
        </div>
      </div>
    `;
  }
};
