// =============================================
// CyberArena — MATCHES MODULE
// =============================================

window.MatchesModule = {
  render: function() {
    this.renderBracketSelector();
  },

  renderBracketSelector: function() {
    const container = document.getElementById('bracket-selector');
    if (!container) return;
    
    const tourneyNames = Object.keys(window.brackets);
    if (tourneyNames.length === 0) {
      container.innerHTML = '<p style="color:var(--text-dim)">No hay brackets disponibles.</p>';
      return;
    }
    
    container.innerHTML = tourneyNames.map((name, i) => `
      <button class="bracket-tab ${(window.currentBracket === name || (!window.currentBracket && i === 0)) ? 'active' : ''}" onclick="MatchesModule.selectBracket('${name}', this)">${name}</button>
    `).join('');
    
    if (!window.currentBracket) window.currentBracket = tourneyNames[0];
    this.renderBracket(window.currentBracket);
  },

  selectBracket: function(name, btn) {
    window.currentBracket = name;
    document.querySelectorAll('.bracket-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.renderBracket(name);
  },

  renderBracket: function(name) {
    const container = document.getElementById('bracket-container');
    if (!container) return;
    
    const data = window.brackets[name];
    if (!data) { container.innerHTML = '<p style="color:var(--text-dim)">Bracket no disponible.</p>'; return; }
    
    container.innerHTML = data.rounds.map(round => `
      <div class="bracket-round">
        <div class="bracket-round-title">${round.name}</div>
        <div class="bracket-matches">
          ${round.matches.map(m => `
            <div class="bracket-match">
              <div class="bm-player ${m.w === 'p1' ? 'winner' : (m.w === 'p2' ? 'loser' : '')}">
                <span>${m.p1}</span>
                <span class="bm-score">${m.w === 'p1' ? m.s1 : (m.w === 'p2' ? m.s1 : '-')}</span>
              </div>
              <div class="bm-player ${m.w === 'p2' ? 'winner' : (m.w === 'p1' ? 'loser' : '')}">
                <span>${m.p2}</span>
                <span class="bm-score">${m.w === 'p2' ? m.s2 : (m.w === 'p1' ? m.s2 : '-')}</span>
              </div>
              ${m.w ? `<span class="bm-status" style="background:rgba(255,92,186,0.15);color:var(--pink)">Finalizado</span>` : '<span class="bm-status" style="background:rgba(255,255,255,0.06);color:var(--text-dim)">Pendiente</span>'}
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }
};
