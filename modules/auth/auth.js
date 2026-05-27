// =============================================
// CyberArena — AUTH MODULE
// =============================================

window.AuthModule = {
  render: function() {
    // No dynamic section to render, but could initialize auth-related UI
  },

  loginAs: function(role) {
    const name = role === 'admin' ? 'AdminMaster' : 'Player' + Math.floor(Math.random() * 1000);
    const points = Math.floor(Math.random() * 8000) + 1000;
    
    window.currentUser = {
      name: name,
      role: role,
      avatar: name.charAt(0).toUpperCase(),
      level: Math.floor(points / 1000) + 1,
      points: points,
      wins: Math.floor(Math.random() * 100)
    };
    
    localStorage.setItem('cyberarena_session', JSON.stringify(window.currentUser));
    window.closeModal('modal-login');
    window.updateAuthUI();
    window.navigate(window.currentSection); // Re-render current section with auth info
    window.showToast(`Bienvenido, ${name}! (${role})`, 'success');
  }
};
