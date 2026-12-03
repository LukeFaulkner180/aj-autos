/* Owner inbox for the browser-local chat demonstration. */
(() => {
  'use strict';
  const api = window.AJChat, ui = window.AJChatUI;
  const form = document.querySelector('#owner-chat-form');
  if (!api?.store || !ui || !form) return;
  const store = api.store;
  const find = selector => document.querySelector(selector);
  const list = find('[data-chat-thread-list]'), history = find('[data-owner-chat-messages]');
  const reply = find('#owner-chat-reply'), search = find('#owner-chat-search'), presence = find('#owner-chat-presence');
  const feedback = find('[data-owner-chat-feedback]');
  const drafts = new Map();
  let selectedId = '', drawn = '';
  function render() {
    const state = store.snapshot();
    const visible = document.body.dataset.ownerPanel === 'chat';
    const sorted = [...state.threads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const filtered = sorted.filter(thread => terms.every(term => `${thread.name} ${thread.context} ${thread.messages.map(message => message.text).join(' ')}`.toLowerCase().includes(term)));
    if (!selectedId && sorted.length) { selectedId = sorted[0].id; reply.value = drafts.get(selectedId) || ''; }
    const thread = state.threads.find(item => item.id === selectedId);
    if (visible && thread && api.unread(thread, 'owner')) { try { store.markRead(thread.id, 'owner'); return; } catch (error) { feedback.textContent = error.message; } }
    const unread = state.threads.reduce((sum, item) => sum + api.unread(item, 'owner'), 0);
    document.querySelectorAll('[data-owner-chat-unread]').forEach(element => { element.textContent = String(unread); element.hidden = !unread; });
    find('[data-chat-open-count]').textContent = String(state.threads.filter(item => item.state === 'open').length);
    presence.value = state.presence; presence.disabled = Boolean(state.problem);
    const presenceLabel = find('[data-owner-presence-label]'); presenceLabel.textContent = ui.presence[state.presence].title; presenceLabel.dataset.presence = state.presence;
    list.innerHTML = filtered.length ? filtered.map(item => {
      const count = api.unread(item, 'owner'), last = item.messages[item.messages.length - 1];
      return `<button class="owner-chat-thread" type="button" data-chat-thread="${item.id}" aria-pressed="${item.id === selectedId}"><span class="thread-monogram" aria-hidden="true">${ui.escape(item.name[0].toUpperCase())}</span><span class="thread-summary"><strong>${ui.escape(item.name)}</strong><span>${ui.escape(last?.text.slice(0, 80) || 'New question')}</span><small>${item.state === 'closed' ? 'Closed' : ui.escape(item.context || 'General enquiry')}</small></span><span class="thread-meta"><time>${ui.escape(ui.time(item.updatedAt))}</time>${count ? `<span class="chat-unread-badge">${count}</span>` : ''}</span></button>`;
    }).join('') : `<div class="owner-chat-list-empty"><strong>${terms.length ? 'No matching conversations.' : 'No questions yet.'}</strong><p>${terms.length ? 'Try a name, vehicle or message.' : 'Open the customer preview to try the chat.'}</p></div>`;
    find('[data-chat-no-selection]').hidden = Boolean(thread);
    find('[data-chat-conversation]').hidden = !thread;
    if (thread) {
      find('[data-owner-thread-title]').textContent = thread.name;
      find('[data-owner-thread-context]').textContent = thread.context || 'General enquiry';
      const close = find('[data-chat-toggle-closed]'); close.textContent = thread.state === 'closed' ? 'Reopen conversation' : 'Close conversation';
      const stateLabel = find('[data-owner-thread-state]'); stateLabel.textContent = thread.state === 'closed' ? 'Closed' : 'Open';
      const signature = `${thread.id}:${thread.messages.length}:${thread.state}`;
      if (signature !== drawn) {
        const atBottom = !drawn || !drawn.startsWith(thread.id + ':') || history.scrollHeight - history.scrollTop - history.clientHeight < 70;
        history.innerHTML = ui.messages(thread, 'owner'); drawn = signature;
        if (atBottom) history.scrollTop = history.scrollHeight;
      }
      reply.disabled = Boolean(state.problem || thread.state === 'closed');
      find('[data-owner-chat-send]').disabled = reply.disabled;
      reply.placeholder = thread.state === 'closed' ? 'Reopen this conversation to reply.' : 'Write a reply as AJ Autos…';
    }
    if (state.problem) feedback.textContent = state.problem;
  }
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-chat-thread]');
    if (!button) return;
    selectedId = button.dataset.chatThread; reply.value = drafts.get(selectedId) || ''; feedback.textContent = ''; render();
  });
  presence.addEventListener('change', () => { try { store.setPresence(presence.value); feedback.textContent = `Customer preview now shows ${ui.presence[presence.value].title.toLowerCase()}.`; } catch (error) { feedback.textContent = error.message; render(); } });
  search.addEventListener('input', render);
  reply.addEventListener('input', () => { drafts.set(selectedId, reply.value); feedback.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault(); if (!form.reportValidity()) return;
    try { store.reply(selectedId, reply.value); drafts.delete(selectedId); reply.value = ''; feedback.textContent = 'Reply added to this chat preview.'; render(); }
    catch (error) { feedback.textContent = error.message; }
  });
  find('[data-chat-toggle-closed]').addEventListener('click', () => {
    const thread = store.snapshot().threads.find(item => item.id === selectedId); if (!thread) return;
    try { store.setThreadState(selectedId, thread.state === 'closed' ? 'open' : 'closed'); feedback.textContent = thread.state === 'closed' ? 'Conversation reopened.' : 'Conversation closed. It can be reopened here.'; }
    catch (error) { feedback.textContent = error.message; }
  });
  window.AJOwnerChat = { refresh: render };
  store.subscribe(render); render();
})();
