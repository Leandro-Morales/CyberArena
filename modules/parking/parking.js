// =============================================
// CyberArena — PARKING MODULE
// =============================================

window.ParkingModule = {
  render: function() {
    this.renderParking();
  },

  renderParking: function() {
    const stats = document.getElementById('parking-stats');
    if (!stats) return;
    
    const free = window.parkingSpots.filter(s => s.status === 'free').length;
    const occupied = window.parkingSpots.filter(s => s.status === 'occupied').length;
    const reserved = window.parkingSpots.filter(s => s.status === 'reserved').length;
    
    stats.innerHTML = `
      <div class="pstat"><div class="pstat-val" style="color:var(--green)">${free}</div><div class="pstat-lbl">Libres</div></div>
      <div class="pstat"><div class="pstat-val" style="color:var(--red)">${occupied}</div><div class="pstat-lbl">Ocupados</div></div>
      <div class="pstat"><div class="pstat-val" style="color:var(--yellow)">${reserved}</div><div class="pstat-lbl">Reservados</div></div>
      <div class="pstat"><div class="pstat-val">${window.parkingSpots.length}</div><div class="pstat-lbl">Total</div></div>
    `;

    const map = document.getElementById('parking-map');
    if (!map) return;
    
    const rows = ['A', 'B', 'C', 'D'];
    map.innerHTML = rows.map(row => {
      const spots = window.parkingSpots.filter(s => s.label.startsWith(row));
      return `
        <div class="parking-row">
          ${spots.map(s => `
            <div class="parking-spot ${s.status}" onclick="${s.status === 'free' ? `ParkingModule.reserveParking(${s.id})` : ''}" title="${s.label} - ${s.status}">
              <span class="spot-icon">${s.status === 'free' ? '🅿️' : (s.status === 'occupied' ? '🚗' : '📋')}</span>
              <span class="spot-num">${s.label}</span>
            </div>
          `).join('')}
        </div>
      `;
    }).join('') + '<div class="parking-road">═══ ENTRADA ═══</div>';
  },

  reserveParking: function(id) {
    if (!window.currentUser) return window.openModal('modal-login');
    const spot = window.parkingSpots.find(s => s.id === id);
    if (!spot || spot.status !== 'free') return;
    
    spot.status = 'reserved';
    const ticketNum = 'TKT-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    document.getElementById('modal-ticket-body').innerHTML = `
      <div class="ticket-visual">
        <div class="ticket-num">${ticketNum}</div>
        <div class="ticket-spot">Espacio: ${spot.label}</div>
        <div class="ticket-time">Válido hasta: ${new Date(Date.now() + 86400000).toLocaleString()}</div>
      </div>
      <p style="color:var(--text-dim);margin-bottom:12px">Ticket generado exitosamente. Presenta este código al ingresar.</p>
      <button class="btn-primary full-width" onclick="closeModal('modal-ticket')">Entendido</button>
    `;
    window.openModal('modal-ticket');
    this.renderParking();
    window.showToast(`Espacio ${spot.label} reservado`, 'success');
  }
};
