// =============================================
// CyberArena — RANKINGS MODULE
// =============================================

window.RankingsModule = {
  render: function() {
    this.renderRankingsPodium();
    this.renderRankingsTable();
  },

  renderRankingsPodium: function() {
    const podium = document.getElementById('rankings-podium');
    if (!podium) return;
    
    const sorted = [...window.players].sort((a, b) => b.points - a.points);
    const top3 = sorted.slice(0, 3);
    const crowns = ['🥇', '🥈', '🥉'];
    const classes = ['first', 'second', 'third'];
    
    podium.innerHTML = top3.map((p, i) => `
      <div class="podium-place ${classes[i]}">
        <span class="podium-crown">${crowns[i]}</span>
        <div class="podium-avatar">${p.avatar}</div>
        <div class="podium-name">${p.name}</div>
        <div class="podium-pts">${p.points} pts</div>
        <div class="podium-bar">#${i + 1}</div>
      </div>
    `).join('');
  },

  renderRankingsTable: function(filter = window.currentRankingFilter) {
    const tbody = document.getElementById('rankings-tbody');
    if (!tbody) return;
    
    let filtered = [...window.players];
    if (filter !== 'global') {
      const gameMap = { 'valorant': 'Valorant', 'cs2': 'CS2', 'lol': 'League of Legends' };
      filtered = window.players.filter(p => p.game === gameMap[filter]);
    }
    
    filtered.sort((a, b) => b.points - a.points);
    
    tbody.innerHTML = filtered.map((p, i) => {
      const rankClass = i === 0 ? 'rank-1' : (i === 1 ? 'rank-2' : (i === 2 ? 'rank-3' : 'rank-other'));
      return `
        <tr>
          <td><span class="rank-badge ${rankClass}">${i + 1}</span></td>
          <td><div class="player-cell"><div class="player-cell-avatar">${p.avatar}</div>${p.name}</div></td>
          <td>${p.team}</td>
          <td>${p.game}</td>
          <td>${p.wins}</td>
          <td><strong style="color:var(--pink)">${p.points}</strong></td>
          <td>
            <button class="btn-outline btn-sm" onclick="RankingsModule.viewProfile('${p.name}')"><i class="fas fa-eye"></i></button>
            <button class="btn-outline btn-sm" onclick="openModal('modal-report'); document.getElementById('report-user').value='${p.name}'"><i class="fas fa-flag"></i></button>
          </td>
        </tr>
      `;
    }).join('');
  },

  filterRankings: function(filter, btn) {
    window.currentRankingFilter = filter;
    document.querySelectorAll('#section-rankings .filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.renderRankingsTable(filter);
  },

  viewProfile: function(name) {
    window.navigate('profile');
    setTimeout(() => {
      const nameEl = document.getElementById('profile-name');
      const avatarEl = document.getElementById('profile-avatar');
      if (nameEl) nameEl.textContent = name;
      if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();
    }, 100);
  }
};
