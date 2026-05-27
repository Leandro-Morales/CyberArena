// =============================================
// CyberArena — CHAT MODULE
// =============================================

window.ChatModule = {
  render: function() {
    this.renderChat();
  },

  renderChat: function() {
    const list = document.getElementById('chat-list');
    if (!list) return;
    
    const chats = ['General', 'Valorant', 'CS2', 'LoL', 'Fortnite'];
    list.innerHTML = chats.map(c => {
      const key = c.toLowerCase();
      const unread = window.chatMessages[key].filter(m => !m.read).length;
      return `
        <div class="chat-contact ${window.currentChat === key ? 'active' : ''}" onclick="ChatModule.switchChat('${key}')">
          <div class="chat-contact-avatar">${c.charAt(0)}</div>
          <div class="chat-contact-info">
            <div class="cc-name">${c}</div>
            <div class="cc-preview">${window.chatMessages[key].length > 0 ? window.chatMessages[key][window.chatMessages[key].length - 1].text.substring(0, 25) + '...' : 'Sin mensajes'}</div>
          </div>
          ${unread > 0 ? `<span class="cc-badge">${unread}</span>` : ''}
        </div>
      `;
    }).join('');
    
    const header = document.getElementById('chat-header');
    if (header) header.innerHTML = `<i class="fas fa-hashtag"></i> ${window.currentChat.charAt(0).toUpperCase() + window.currentChat.slice(1)}`;
    this.renderChatMessages();
  },

  switchChat: function(chatKey) {
    window.currentChat = chatKey;
    window.chatMessages[chatKey].forEach(m => m.read = true);
    this.renderChat();
  },

  renderChatMessages: function() {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    const msgs = window.chatMessages[window.currentChat] || [];
    container.innerHTML = msgs.map(m => `
      <div class="msg-row ${m.user === (window.currentUser ? window.currentUser.name : '') ? 'own' : ''}">
        <div class="msg-avatar-sm">${m.user.charAt(0)}</div>
        <div>
          <div class="msg-bubble">${m.text}</div>
          <div class="msg-time">${m.user} • ${m.time}</div>
        </div>
      </div>
    `).join('');
    container.scrollTop = container.scrollHeight;
  },

  sendChatMessage: function() {
    const input = document.getElementById('chat-input');
    if (!input) return;
    
    const text = input.value.trim();
    if (!text) return;
    if (!window.currentUser) return window.openModal('modal-login');
    
    const msg = {
      user: window.currentUser.name,
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    
    if (!window.chatMessages[window.currentChat]) window.chatMessages[window.currentChat] = [];
    window.chatMessages[window.currentChat].push(msg);
    input.value = '';
    this.renderChatMessages();
    this.renderChat();
  },

  insertEmoji: function(emoji) {
    const input = document.getElementById('chat-input');
    if (!input) return;
    input.value += emoji;
    input.focus();
  }
};
