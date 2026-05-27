// =============================================
// CyberArena — SEATS MODULE
// =============================================

window.SeatsModule = {
  render: function() {
    this.renderSeats();
  },

  renderSeats: function(filter = window.currentSeatFilter) {
    const map = document.getElementById('seats-map');
    if (!map) return;
    
    const filtered = window.seats.filter(s => s.type === filter);
    map.innerHTML = filtered.map(s => {
      const icon = s.type === 'pc' ? '🖥️' : (s.type === 'console' ? '🎮' : '📦');
      return `
        <div class="seat-item ${s.status}" onclick="${s.status === 'available' ? `SeatsModule.reserveSeat(${s.id})` : ''}">
          <span class="seat-icon">${icon}</span>
          <span class="seat-id">${s.label}</span>
          <span class="seat-status">${s.status === 'available' ? 'Disponible' : (s.status === 'in-use' ? 'En uso' : 'Reservado')}</span>
        </div>
      `;
    }).join('');
  },

  filterSeats: function(type, btn) {
    window.currentSeatFilter = type;
    document.querySelectorAll('.seats-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.renderSeats(type);
  },

  reserveSeat: function(id) {
    if (!window.currentUser) return window.openModal('modal-login');
    const seat = window.seats.find(s => s.id === id);
    if (!seat || seat.status !== 'available') return;
    
    seat.status = 'reserved';
    this.renderSeats(window.currentSeatFilter);
    window.showToast(`Puesto ${seat.label} reservado por 4 horas`, 'success');
  }
};
