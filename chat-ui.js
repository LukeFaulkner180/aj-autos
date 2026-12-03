(function (root) {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const presence = {
    online: { title: 'Online', text: 'AJ Autos is available for questions.' },
    away: { title: 'Away', text: 'Leave a question or call us on 07496 297013.' },
    offline: { title: 'Offline', text: 'Leave a question or call us on 07496 297013.' }
  };
  function time(value) { const date = new Date(value); return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(date) : ''; }
  function messages(thread, viewer) {
    if (!thread?.messages?.length) return '<div class="chat-empty-history"><strong>What can we help with?</strong><p>Ask about a car, arrange a viewing or tell us what your vehicle needs.</p></div>';
    return thread.messages.map(message => `<div class="chat-message ${message.role === viewer ? 'from-self' : 'from-other'}"><span class="chat-message-who">${message.role === 'owner' ? 'AJ Autos' : escape(thread.name)}</span><p>${escape(message.text).replace(/\n/g, '<br>')}</p><time datetime="${escape(message.at)}">${escape(time(message.at))}</time></div>`).join('');
  }
  const api = { escape, presence, time, messages };
  root.AJChatUI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
