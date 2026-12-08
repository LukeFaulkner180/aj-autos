/* Customer-side chat preview. Messages stay at this browser address. */
(() => {
  'use strict';
  const api = window.AJChat, ui = window.AJChatUI;
  if (!api?.store || !ui || document.body.classList.contains('owner-body')) return;
  const store = api.store;
  const shell = document.createElement('div');
  shell.className = 'aj-chat-widget';
  shell.innerHTML = `<button class="chat-launcher" type="button" aria-expanded="false" aria-controls="aj-chat-panel"><svg class="icon" aria-hidden="true"><use href="#i-chat"></use></svg><span>Ask AJ Autos</span><span class="chat-unread-badge" data-visitor-unread hidden></span></button><section class="customer-chat-panel" id="aj-chat-panel" role="dialog" aria-modal="false" aria-labelledby="aj-chat-title" hidden><header class="customer-chat-header"><span class="chat-aj-mark" aria-hidden="true">AJ</span><div><h2 id="aj-chat-title">Let’s talk cars.</h2><p><span class="chat-presence-dot" data-visitor-presence-dot></span><span data-visitor-presence>Offline</span></p></div><button type="button" class="chat-close" aria-label="Close chat">×</button></header><p class="chat-preview-note">Chat preview · Messages stay in this browser.</p><div class="customer-chat-history" data-visitor-messages aria-label="Conversation" aria-live="polite" aria-relevant="additions text"></div><div class="chat-quick-questions"><button type="button" data-chat-question="I’d like to ask about a car.">Car availability</button><button type="button" data-chat-question="I’d like to arrange a service.">Servicing</button><button type="button" data-chat-question="Can I arrange a viewing?">A viewing</button></div><p class="chat-availability-note" data-visitor-availability></p><form class="customer-chat-form"><div data-chat-name-row><label for="chat-visitor-name">Your name <span>(optional)</span></label><input id="chat-visitor-name" name="name" type="text" maxlength="50" autocomplete="given-name" placeholder="What should we call you?"></div><label class="sr-only" for="chat-visitor-message">Your message</label><textarea id="chat-visitor-message" name="message" rows="2" maxlength="1200" required placeholder="What can we help with?"></textarea><div class="customer-chat-form-bottom"><a href="tel:+447496297013">Prefer to call?</a><button type="submit" class="button" data-chat-send>Send message</button></div><p class="chat-feedback" data-chat-feedback role="status"></p></form></section>`;
  document.body.appendChild(shell);
  const find = selector => shell.querySelector(selector);
  const launcher = find('.chat-launcher'), panel = find('#aj-chat-panel');
  const form = find('form'), name = find('#chat-visitor-name'), message = find('#chat-visitor-message');
  const history = find('[data-visitor-messages]'), feedback = find('[data-chat-feedback]');
  let visitorId = '', open = false, drawn = '';
  try { visitorId = store.visitorId(); } catch (error) { feedback.textContent = error.message; }
  const params = new URLSearchParams(location.search);
  const vehicleId = document.body.dataset.vehicleId || params.get('id') || params.get('vehicle');
  const car = vehicleId && window.AJStock?.list(true).find(item => item.id === vehicleId);
  const context = car ? `${car.make} ${car.model} (${car.stockRef || car.id})` : '';
  if (car) find('[data-chat-question]').dataset.chatQuestion = `Is the ${car.make} ${car.model} still available?`;
  function render() {
    const state = store.snapshot();
    const own = state.threads.filter(thread => thread.visitorId === visitorId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const thread = own.find(item => item.state === 'open') || own[0];
    if (open && thread && api.unread(thread, 'visitor')) {
      try { store.markRead(thread.id, 'visitor'); return; } catch (error) { feedback.textContent = error.message; }
    }
    const count = own.reduce((sum, item) => sum + api.unread(item, 'visitor'), 0);
    const badge = find('[data-visitor-unread]'); badge.textContent = String(count); badge.hidden = !count;
    launcher.setAttribute('aria-label', `Chat with AJ Autos${count ? `, ${count} unread ${count === 1 ? 'reply' : 'replies'}` : ''}`);
    const presence = ui.presence[state.presence];
    find('[data-visitor-presence]').textContent = presence.title;
    find('[data-visitor-presence-dot]').dataset.presence = state.presence;
    find('[data-visitor-availability]').textContent = thread?.state === 'closed' ? 'This conversation is closed. Send a new question to start another.' : presence.text;
    find('[data-chat-name-row]').hidden = Boolean(thread && thread.state === 'open');
    if (thread && !name.value) name.value = thread.name === 'Visitor' ? '' : thread.name;
    find('.chat-quick-questions').hidden = Boolean(thread);
    const signature = `${thread?.id}:${thread?.messages.length}:${thread?.state}`;
    if (signature !== drawn) {
      const atBottom = !drawn || history.scrollHeight - history.scrollTop - history.clientHeight < 70;
      history.innerHTML = ui.messages(thread, 'visitor'); drawn = signature;
      if (atBottom) history.scrollTop = history.scrollHeight;
    }
    const problem = state.problem || (!visitorId ? 'Chat preview cannot save in this browser. Please call AJ Autos.' : '');
    find('[data-chat-send]').disabled = Boolean(problem); message.disabled = Boolean(problem);
    if (problem) feedback.textContent = problem;
  }
  function setOpen(value) {
    open = value; panel.hidden = !value; launcher.setAttribute('aria-expanded', String(value));
    if (value) { render(); (find('[data-chat-name-row]').hidden ? message : name).focus(); }
    else launcher.focus();
  }
  launcher.addEventListener('click', () => setOpen(!open));
  find('.chat-close').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); setOpen(false); } });
  shell.querySelectorAll('[data-chat-question]').forEach(button => button.addEventListener('click', () => { message.value = button.dataset.chatQuestion; message.focus(); }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    try { store.sendVisitor({ visitorId, name: name.value, text: message.value, context }); message.value = ''; feedback.textContent = 'Added to this chat preview.'; render(); message.focus(); }
    catch (error) { feedback.textContent = error.message; }
  });
  store.subscribe(render); render();
  if (params.get('chat') === '1') setOpen(true);
})();
