import { chatNodes, getChatPage } from '../data/chatFlow.js';

function nodeMessages(id) {
  const node = chatNodes[id];
  const messages = node.m.map(text => ({ role: 'bot', text }));
  if (node.ficha) messages.push({ role: 'bot', municipality: node.ficha });
  return messages;
}

export function createChatState() {
  return {
    history: ['MENU'],
    messages: [{ role: 'user', text: 'Hola' }, ...nodeMessages('MENU')],
  };
}

export function navigateChat(state, target, label, pathname = '/') {
  let history;
  let id;
  if (target === 'BACK') {
    if (state.history.length < 2) return state;
    history = state.history.slice(0, -1);
    id = history.at(-1);
  } else {
    id = target === 'A' ? getChatPage(pathname).nodo : target;
    if (!chatNodes[id]) return state;
    history = id === 'MENU' ? ['MENU'] : [...state.history, id];
  }

  const response = id === 'MENU'
    ? [{ role: 'bot', text: '¿En qué más puedo ayudarte?' }]
    : nodeMessages(id);

  return {
    history,
    messages: [...state.messages, { role: 'user', text: label.replace(/^[A-D]\) /, '') }, ...response],
  };
}

// Solo se admiten las etiquetas de formato presentes en los textos del bot.
export function parseChatText(content) {
  const root = { children: [] };
  const stack = [root];
  for (const token of content.split(/(<\/?(?:b|i|ul|li)>|<br>)/g)) {
    if (!token) continue;
    const tag = token.match(/^<(\/?)(b|i|ul|li|br)>$/);
    if (!tag) {
      stack.at(-1).children.push(token);
    } else if (tag[1]) {
      if (stack.at(-1).tag === tag[2]) stack.pop();
    } else {
      const element = { tag: tag[2], children: [] };
      stack.at(-1).children.push(element);
      if (tag[2] !== 'br') stack.push(element);
    }
  }
  return root.children;
}
