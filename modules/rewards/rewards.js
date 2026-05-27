// =============================================
// CyberArena — REWARDS MODULE
// =============================================

window.RewardsModule = {
  render: function() {
    this.renderRewards();
    this.renderBadges();
  },

  renderRewards: function() {
    const grid = document.getElementById('rewards-grid');
    if (!grid) return;
    
    const userLevel = window.currentUser ? window.currentUser.level || 1 : 1;
    const userPts = window.currentUser ? window.currentUser.points || 0 : 0;
    
    grid.innerHTML = window.rewards.map(r => {
      const locked = userLevel < r.level || userPts < r.pts;
      const claimed = window.rewardsClaimed.includes(r.id);
      return `
        <div class="reward-card ${locked ? 'locked' : 'available'}">
          <div class="reward-icon">${r.icon}</div>
          <div class="reward-name">${r.name}</div>
          <div class="reward-req">${r.desc}</div>
          <div class="reward-pts">${r.pts} pts | Nivel ${r.level}</div>
          ${claimed ? '<span style="color:var(--green)">✓ Canjeado</span>' : 
            locked ? '<span style="color:var(--text-dim)">🔒 Bloqueado</span>' :
            `<button class="btn-primary btn-sm" onclick="RewardsModule.claimReward(${r.id})">Canjear</button>`}
        </div>
      `;
    }).join('');

    // Rewards XP Card
    const card = document.getElementById('rewards-xp-card');
    if (card) {
      card.innerHTML = `
        <div class="rpc-level"><div class="rpc-level-num">${userLevel}</div><div class="rpc-level-label">NIVEL</div></div>
        <div class="rpc-info">
          <div class="rpc-name">${window.currentUser ? window.currentUser.name : 'Invitado'}</div>
          <div class="rpc-xp-bar">
            <div class="xp-label"><span>XP</span><span>${userPts} / ${userLevel * 1000}</span></div>
            <div class="xp-track"><div class="xp-fill" style="width:${Math.min(100, (userPts / (userLevel * 1000)) * 100)}%"></div></div>
          </div>
          <div class="rpc-stats" style="margin-top:14px">
            <div class="rpc-stat"><div class="rpc-stat-val">${window.rewardsClaimed.length}</div><div class="rpc-stat-lbl">Canjeadas</div></div>
            <div class="rpc-stat"><div class="rpc-stat-val">${window.rewards.length - window.rewardsClaimed.length}</div><div class="rpc-stat-lbl">Disponibles</div></div>
          </div>
        </div>
      `;
    }
  },

  renderBadges: function() {
    const grid = document.getElementById('badges-grid');
    if (!grid) return;
    grid.innerHTML = window.badges.map(b => `
      <div class="badge-item ${b.unlocked ? 'unlocked' : 'locked'}">
        <span class="badge-icon">${b.icon}</span>
        <span class="badge-name">${b.name}</span>
        ${!b.unlocked ? `<span style="font-size:0.7rem;color:var(--text-dim);display:block;margin-top:4px">${b.req}</span>` : ''}
      </div>
    `).join('');
  },

  claimReward: function(id) {
    if (!window.currentUser) return window.openModal('modal-login');
    if (window.rewardsClaimed.includes(id)) return window.showToast('Ya canjeaste esta recompensa', 'warning');
    const reward = window.rewards.find(r => r.id === id);
    if (!reward) return;
    
    window.rewardsClaimed.push(id);
    localStorage.setItem('cyberarena_rewards', JSON.stringify(window.rewardsClaimed));
    
    document.getElementById('modal-reward-body').innerHTML = `
      <div style="font-size:4rem">${reward.icon}</div>
      <h3 style="font-family:Orbitron;margin:12px 0">${reward.name}</h3>
      <p>${reward.desc}</p>
      <p style="color:var(--green);margin-top:10px">¡Recompensa canjeada exitosamente!</p>
    `;
    window.openModal('modal-reward');
    this.render();
    window.showToast(`¡${reward.name} canjeada!`, 'success');
  }
};
