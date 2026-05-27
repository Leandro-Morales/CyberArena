// =============================================
// CyberArena — CALENDAR MODULE
// =============================================

window.CalendarModule = {
  currentDate: new Date(),
  selectedDateStr: null,
  activeFilter: 'todas',
  isAnimating: false,
  eventos: [], // Local state for events, can be synced from window.tournaments

  init: function() {
    this.currentDate = new Date();
    this.selectedDateStr = null;
    this.activeFilter = 'todas';
    this.isAnimating = false;
    
    // Sync events from global data (tournaments)
    this.syncFromGlobalData();
    
    // Initial render
    this.render();
    
    console.log("Calendar Module Initialized");
  },

  render: function() {
    this.renderStats();
    this.renderFilters();
    this.renderCalendar(false);
    this.renderSelectedInfo();
    this.renderUpcoming();
    this.renderLegend();
    this.bindNavButtons();
  },

  syncFromGlobalData: function() {
    // Transform tournaments into calendar events
    const tournaments = window.tournaments || [];
    this.eventos = tournaments.map(t => ({
      id: 'tourney-' + t.id,
      titulo: t.name,
      descripcion: `Torneo de ${t.game} - Premio: $${t.prize}`,
      fecha: t.date, // Assumes YYYY-MM-DD
      hora: '12:00',
      categoria: 'torneo',
      estado: t.status === 'open' ? 'programado' : (t.status === 'live' ? 'en curso' : 'finalizado')
    }));

    // Add some dummy training events if needed
    if (this.eventos.length < 10) {
      const today = new Date();
      for (let i = 1; i <= 3; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() + i * 2);
        const dateStr = d.toISOString().split('T')[0];
        this.eventos.push({
          id: 'train-' + i,
          titulo: 'Entrenamiento Equipo ' + i,
          descripcion: 'Sesión de práctica estratégica',
          fecha: dateStr,
          hora: '18:00',
          categoria: 'entrenamiento',
          estado: 'programado'
        });
      }
    }
  },

  // ─── Helpers ───
  toDateStr: function(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  getTodayStr: function() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this.toDateStr(today);
  },

  isPastDate: function(dateStr) {
    return dateStr < this.getTodayStr();
  },

  getMonthName: function(m) {
    const names = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return names[m];
  },

  getDayName: function(d) {
    const names = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return names[d];
  },

  getFilteredEvents: function() {
    if (this.activeFilter !== 'todas') {
      return this.eventos.filter(e => e.categoria === this.activeFilter);
    }
    return this.eventos;
  },

  // ─── Nav Buttons ───
  bindNavButtons: function() {
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnToday = document.getElementById('btn-today');

    if (btnPrev) btnPrev.onclick = () => this.navigate(-1);
    if (btnNext) btnNext.onclick = () => this.navigate(1);
    if (btnToday) btnToday.onclick = () => this.goToday();
  },

  navigate: function(dir) {
    if (this.isAnimating) return;
    this.currentDate.setMonth(this.currentDate.getMonth() + dir);
    this.renderCalendar(false); // Animations could be added later if desired
    this.selectedDateStr = null;
    this.renderSelectedInfo();
    this.renderUpcoming();
  },

  goToday: function() {
    this.currentDate = new Date();
    this.selectedDateStr = this.getTodayStr();
    this.renderCalendar(false);
    this.renderSelectedInfo();
    this.renderUpcoming();
  },

  // ─── Stats ───
  renderStats: function() {
    const region = document.getElementById('cal-stats-region');
    if (!region) return;

    const todayStr = this.getTodayStr();
    const now = new Date();
    const esteMes = this.eventos.filter(e => {
      const d = new Date(e.fecha);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const upcoming = this.eventos.filter(e => e.fecha >= todayStr && e.estado !== 'cancelado').length;
    const torneosCount = this.eventos.filter(e => e.categoria === 'torneo').length;

    region.innerHTML = `
      <div class="cal-stats-row">
        <div class="cal-stat-item"><div class="stat-num">${esteMes.length}</div><div class="stat-label">Este mes</div></div>
        <div class="cal-stat-item"><div class="stat-num">${upcoming}</div><div class="stat-label">Próximos</div></div>
        <div class="cal-stat-item"><div class="stat-num">${torneosCount}</div><div class="stat-label">Torneos</div></div>
        <div class="cal-stat-item"><div class="stat-num">${this.eventos.length}</div><div class="stat-label">Total</div></div>
      </div>
    `;
  },

  // ─── Filters ───
  renderFilters: function() {
    const region = document.getElementById('cal-filters-region');
    if (!region) return;

    const categorias = [
      { value: 'todas', label: 'Todas' },
      { value: 'torneo', label: 'Torneo' },
      { value: 'entrenamiento', label: 'Entrenamiento' },
      { value: 'reserva', label: 'Reserva' },
      { value: 'partida', label: 'Partida' },
      { value: 'evento especial', label: 'Especial' }
    ];

    region.innerHTML = `
      <div class="cal-filters-row">
        ${categorias.map(c => `
          <button class="cal-filter-chip ${c.value === this.activeFilter ? 'active' : ''}" data-filter="${c.value}">
            ${c.label}
          </button>
        `).join('')}
      </div>
    `;

    region.querySelectorAll('.cal-filter-chip').forEach(el => {
      el.onclick = () => {
        this.activeFilter = el.dataset.filter;
        this.renderFilters();
        this.renderCalendar(false);
        this.renderUpcoming();
      };
    });
  },

  // ─── Calendar Grid ───
  renderCalendar: function(animate) {
    const grid = document.getElementById('cal-grid');
    const monthYear = document.getElementById('cal-month-year');
    if (!grid || !monthYear) return;

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const eventos = this.getFilteredEvents();
    const todayStr = this.getTodayStr();

    monthYear.textContent = `${this.getMonthName(month)} ${year}`;

    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    const cells = [];

    // Prev month days
    for (let i = startOffset - 1; i >= 0; i--) {
      const day = prevMonthLastDay - i;
      let m = month - 1; let y = year;
      if (m < 0) { m = 11; y--; }
      const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      cells.push({ day, dateStr, isOtherMonth: true, isToday: dateStr === todayStr, isPast: this.isPastDate(dateStr), events: [] });
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = eventos.filter(e => e.fecha === dateStr);
      cells.push({ day: d, dateStr, isOtherMonth: false, isToday: dateStr === todayStr, isPast: this.isPastDate(dateStr), events: dayEvents });
    }

    // Next month days
    const remaining = 42 - cells.length;
    for (let d = 1; d <= remaining; d++) {
      let m = month + 1; let y = year;
      if (m > 11) { m = 0; y++; }
      const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, dateStr, isOtherMonth: true, isToday: dateStr === todayStr, isPast: this.isPastDate(dateStr), events: [] });
    }

    grid.innerHTML = cells.map(cell => {
      const catMap = { 'torneo': 'torneo', 'entrenamiento': 'entrenamiento', 'reserva': 'reserva', 'partida': 'partida', 'evento especial': 'evento-especial' };
      const eventDots = cell.events.slice(0, 4).map(ev => `<span class="event-dot ${catMap[ev.categoria] || 'torneo'}"></span>`).join('');

      const classes = ['cal-day'];
      if (cell.isToday) classes.push('today');
      if (cell.isPast && !cell.isOtherMonth) classes.push('past');
      if (cell.isOtherMonth) classes.push('other-month');
      if (cell.dateStr === this.selectedDateStr && !cell.isPast && !cell.isOtherMonth) classes.push('selected');
      if (cell.events.length && !cell.isOtherMonth) classes.push('has-events');

      return `
        <div class="${classes.join(' ')}" data-date="${cell.dateStr}">
          <span class="day-number">${cell.day}</span>
          ${eventDots ? `<div class="event-dots">${eventDots}</div>` : ''}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.cal-day').forEach(el => {
      el.onclick = () => {
        const dateStr = el.dataset.date;
        const isPast = el.classList.contains('past');
        const isOther = el.classList.contains('other-month');
        const isReserved = el.classList.contains('has-events');

        if (isPast) {
          window.showToast("No puedes seleccionar fechas pasadas", "warning");
          return;
        }
        if (isOther) return;

        // EJEMPLO SOLICITADO: Llamada a showToast si la fecha tiene eventos (reservada)
        if (isReserved) {
          window.showToast("Esta fecha ya tiene eventos programados", "info");
        }

        this.selectDate(dateStr);
      };
    });
  },

  selectDate: function(dateStr) {
    this.selectedDateStr = dateStr;
    this.renderCalendar(false);
    this.renderSelectedInfo();
  },

  renderSelectedInfo: function() {
    const region = document.getElementById('selected-date-region');
    if (!region) return;

    if (!this.selectedDateStr) {
      region.innerHTML = '<div class="selected-date-info"><div class="selected-date-text">Selecciona una fecha para ver detalles</div></div>';
      return;
    }

    const d = new Date(this.selectedDateStr + 'T12:00:00');
    const dayName = this.getDayName(d.getDay());
    const formatted = `${dayName}, ${d.getDate()} de ${this.getMonthName(d.getMonth())} de ${d.getFullYear()}`;
    const eventos = this.getFilteredEvents().filter(e => e.fecha === this.selectedDateStr);

    region.innerHTML = `
      <div class="selected-date-info">
        <div class="selected-date-text">
          <strong>${formatted}</strong>
          ${eventos.length ? ` &middot; ${eventos.length} evento${eventos.length !== 1 ? 's' : ''}` : ''}
        </div>
        <div class="selected-date-actions">
          <button class="btn-primary btn-sm" onclick="window.showToast('Funcionalidad de reserva próximamente', 'info')">
            <i class="fas fa-plus"></i> Agendar
          </button>
        </div>
      </div>
    `;
  },

  renderUpcoming: function() {
    const region = document.getElementById('cal-upcoming-region');
    if (!region) return;

    const todayStr = this.getTodayStr();
    const eventos = this.getFilteredEvents()
      .filter(e => e.fecha >= todayStr)
      .sort((a, b) => a.fecha.localeCompare(b.fecha))
      .slice(0, 5);

    if (!eventos.length) {
      region.innerHTML = `
        <div class="upcoming-section-title"><i class="fas fa-clock"></i> Próximos Eventos</div>
        <div class="cal-empty" style="text-align:center;padding:20px;color:var(--text-dim)">
          <i class="fas fa-calendar-times" style="font-size:2rem;margin-bottom:10px;display:block"></i>
          No hay eventos próximos
        </div>
      `;
      return;
    }

    const diffDays = (dateStr) => {
      const diff = Math.ceil((new Date(dateStr + 'T12:00:00') - new Date(todayStr + 'T12:00:00')) / (1000 * 60 * 60 * 24));
      if (diff === 0) return 'hoy';
      if (diff === 1) return 'mañana';
      return `en ${diff} días`;
    };

    region.innerHTML = `
      <div class="upcoming-section-title"><i class="fas fa-clock"></i> Próximos Eventos</div>
      <div class="upcoming-list">
        ${eventos.map(ev => {
          const dayLabel = diffDays(ev.fecha);
          const badgeClass = dayLabel === 'hoy' ? 'hoy' : dayLabel === 'mañana' ? 'manana' : '';
          return `
            <div class="upcoming-item" onclick="window.showToast('${ev.titulo}', 'info')">
              <span class="ui-date">${ev.fecha}</span>
              <span class="ui-title">${ev.titulo}</span>
              <span class="ui-badge ${badgeClass}">${dayLabel}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderLegend: function() {
    const region = document.getElementById('cal-legend-region');
    if (!region) return;

    const items = [
      { color: 'var(--pink)', label: 'Torneo' },
      { color: 'var(--green)', label: 'Entrenamiento' },
      { color: 'var(--yellow)', label: 'Reserva' },
      { color: 'var(--blue)', label: 'Partida' },
      { color: 'var(--cyan)', label: 'Especial' }
    ];

    region.innerHTML = `
      <div class="cal-legend">
        ${items.map(i => `
          <div class="cal-legend-item">
            <span class="cal-legend-dot" style="background:${i.color}"></span>
            ${i.label}
          </div>
        `).join('')}
      </div>
    `;
  }
};
