/* Browser-local chat demonstration. Real customers require an authenticated backend. */
(function (root) {
  'use strict';
  const KEY = 'aj-autos-chat-demo-v1';
  const VISITOR_KEY = 'aj-autos-chat-visitor-v1';
  const PRESENCE = ['online', 'away', 'offline'];
  const LIMIT = 250000;
  const idPattern = /^[a-z0-9][a-z0-9-]{0,99}$/;
  const copy = value => JSON.parse(JSON.stringify(value));
  const clean = (value, max) => String(value ?? '').trim().slice(0, max);
  function unread(thread, viewer) {
    if (!thread) return 0;
    const read = viewer === 'owner' ? thread.ownerRead : thread.visitorRead;
    return thread.messages.filter((message, index) => index >= read && message.role !== viewer).length;
  }
  function normalise(input) {
    if (!input || input.version !== 1 || !PRESENCE.includes(input.presence) || !Array.isArray(input.threads) || input.threads.length > 30) throw new Error('Invalid chat data.');
    const threads = input.threads.map(thread => {
      if (!idPattern.test(thread.id) || !idPattern.test(thread.visitorId) || !['open', 'closed'].includes(thread.state) || !Array.isArray(thread.messages) || thread.messages.length > 200) throw new Error('Invalid conversation.');
      const messages = thread.messages.map(message => {
        if (!idPattern.test(message.id) || !['visitor', 'owner'].includes(message.role) || !clean(message.text, 1200)) throw new Error('Invalid message.');
        return { id: message.id, role: message.role, text: clean(message.text, 1200), at: clean(message.at, 40) };
      });
      for (const key of ['ownerRead', 'visitorRead']) if (!Number.isInteger(thread[key]) || thread[key] < 0 || thread[key] > messages.length) throw new Error('Invalid read position.');
      if (new Set(messages.map(message => message.id)).size !== messages.length) throw new Error('Duplicate messages.');
      return { id: thread.id, visitorId: thread.visitorId, name: clean(thread.name, 50) || 'Visitor', context: clean(thread.context, 160), state: thread.state, createdAt: clean(thread.createdAt, 40), updatedAt: clean(thread.updatedAt, 40), ownerRead: thread.ownerRead, visitorRead: thread.visitorRead, messages };
    });
    if (new Set(threads.map(thread => thread.id)).size !== threads.length) throw new Error('Duplicate conversations.');
    return { version: 1, presence: input.presence, threads };
  }
  function createStore({ storage = null, now = () => new Date().toISOString(), makeId = () => `chat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}` } = {}) {
    const listeners = new Set();
    const empty = () => ({ version: 1, presence: 'offline', threads: [] });
    let problem = '';
    function read() {
      problem = '';
      if (!storage) { problem = 'Chat preview needs browser storage. Please call AJ Autos on 07496 297013.'; return empty(); }
      try {
        const raw = storage.getItem(KEY);
        if (raw === null) return empty();
        if (raw.length > LIMIT) throw new Error();
        return normalise(JSON.parse(raw));
      } catch { problem = 'Saved chat data could not be read. Chat preview is unavailable in this browser.'; return empty(); }
    }
    function snapshot() { const state = read(); return { ...copy(state), problem }; }
    function commit(state) {
      const next = normalise(state);
      const json = JSON.stringify(next);
      if (json.length > LIMIT) throw new Error('This chat preview has reached its storage limit. Please call AJ Autos.');
      try { storage.setItem(KEY, json); } catch { throw new Error('This browser could not save the message. Nothing was sent. Please call AJ Autos.'); }
      listeners.forEach(listener => listener());
      return snapshot();
    }
    function writable() { const state = read(); if (problem) throw new Error(problem); return state; }
    function uniqueId(existing) {
      for (let attempt = 0; attempt < 20; attempt += 1) { const id = makeId(); if (idPattern.test(id) && !existing.has(id)) return id; }
      throw new Error('A message reference could not be created. Please try again.');
    }
    function message(state, role, text) {
      const value = clean(text, 1200);
      if (!value) throw new Error('Write a message first.');
      return { id: uniqueId(new Set(state.threads.flatMap(thread => thread.messages.map(item => item.id)))), role, text: value, at: now() };
    }
    return {
      snapshot,
      setPresence(value) { if (!PRESENCE.includes(value)) throw new Error('Choose online, away or offline.'); const state = writable(); state.presence = value; return commit(state); },
      sendVisitor({ visitorId, name, text, context = '' }) {
        if (!idPattern.test(visitorId)) throw new Error('Invalid visitor reference.');
        const state = writable();
        let thread = state.threads.find(item => item.visitorId === visitorId && item.state === 'open');
        const nextMessage = message(state, 'visitor', text);
        if (!thread) {
          if (state.threads.length >= 30) throw new Error('The chat preview is full. Please contact AJ Autos by phone.');
          thread = { id: uniqueId(new Set(state.threads.map(item => item.id))), visitorId, name: clean(name, 50) || 'Visitor', context: clean(context, 160), state: 'open', createdAt: now(), updatedAt: now(), ownerRead: 0, visitorRead: 0, messages: [] };
          state.threads.unshift(thread);
        }
        if (thread.messages.length >= 200) throw new Error('This conversation has reached the preview limit. Please call AJ Autos.');
        thread.messages.push(nextMessage); thread.visitorRead = thread.messages.length; thread.updatedAt = now();
        commit(state); return thread.id;
      },
      reply(id, text) {
        const state = writable(); const thread = state.threads.find(item => item.id === id);
        if (!thread) throw new Error('Choose a conversation first.');
        if (thread.state !== 'open') throw new Error('Reopen this conversation before replying.');
        if (thread.messages.length >= 200) throw new Error('This conversation has reached the preview limit.');
        thread.messages.push(message(state, 'owner', text)); thread.ownerRead = thread.messages.length; thread.updatedAt = now();
        return commit(state);
      },
      markRead(id, viewer) {
        if (!['owner', 'visitor'].includes(viewer)) return;
        const state = writable(); const thread = state.threads.find(item => item.id === id);
        if (!thread) return;
        const key = viewer === 'owner' ? 'ownerRead' : 'visitorRead';
        if (thread[key] === thread.messages.length) return;
        thread[key] = thread.messages.length; return commit(state);
      },
      setThreadState(id, value) {
        if (!['open', 'closed'].includes(value)) throw new Error('Choose open or closed.');
        const state = writable(); const thread = state.threads.find(item => item.id === id);
        if (!thread) throw new Error('Conversation not found.');
        thread.state = value; thread.updatedAt = now(); return commit(state);
      },
      visitorId() {
        writable();
        try {
          const saved = storage.getItem(VISITOR_KEY);
          if (saved && idPattern.test(saved)) return saved;
          const id = uniqueId(new Set()); storage.setItem(VISITOR_KEY, id); return id;
        } catch { throw new Error('Chat preview cannot save in this browser. Please call AJ Autos.'); }
      },
      subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
      notify() { listeners.forEach(listener => listener()); }
    };
  }
  const api = { createStore, normalise, unread, PRESENCE, KEY, VISITOR_KEY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AJChat = api;
  if (typeof document !== 'undefined') {
    let storage; try { storage = root.localStorage; } catch { storage = null; }
    api.store = createStore({ storage });
    root.addEventListener('storage', event => { if (event.key === KEY) api.store.notify(); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
