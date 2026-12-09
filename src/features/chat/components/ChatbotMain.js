"use client";

import { createElement, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ChatbotWelcome from './ChatbotWelcome';
import { chatNodes, chatZones, getChatPage } from '../data/chatFlow';
import { createChatState, navigateChat, parseChatText } from '../utils/conversation';
import { downloadMunicipality } from '../utils/exportMunicipality';
import styles from './ChatbotMain.module.css';

const ICONS = {
  close: 'm6 6 12 12M6 18 18 6',
  home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Zm6 11v-8h6v8',
  back: 'm12 5-7 7 7 7M5 12h15',
  arrow: 'm9 5 7 7-7 7',
  external: 'M14 3h7v7m0-7L10 14M10 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
  location: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  zones: 'm12 3 10 6-10 6L2 9l10-6Zm-10 9 10 6 10-6M2 16l10 6 10-6',
  map: 'm9 3-7 3v15l7-3 6 3 7-3V3l-7 3-6-3Zm0 0v15m6-12v15',
  check: 'M9 12l2 2 4-4M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
};

const MENU_ICONS = ['location', 'zones', 'map', 'check'];

function ChatIcon({ name }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>;
}

function richText(content) {
  const render = nodes => nodes.map((node, index) => typeof node === 'string'
    ? node
    : createElement(node.tag, { key: index }, ...render(node.children)));
  return render(parseChatText(content));
}

function MunicipalityCard({ zoneKey, index }) {
  const zone = chatZones[zoneKey];
  const municipality = zone.munis[index];
  const rows = [
    ['Población municipal', municipality.pob],
    ['Mujeres', municipality.m],
    ['Hombres', municipality.h],
    ['Superficie', municipality.sup + ' km²'],
    ['Población metropolitana', zone.pobMet],
  ];
  return (
    <article className={styles.municipality} aria-label={'Ficha de ' + municipality.n}>
      <p className={styles.zoneName}>{zone.soloHgo ? 'Hidalgo · ' : ''}{zone.nombre}</p>
      <h3>{municipality.n}</h3>
      <dl className={styles.facts}>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {!zone.soloHgo && (
        <>
          <h4>Instrumentos de planeación</h4>
          <dl className={styles.instruments}>
            {[['PMDU', municipality.pmdu], ['PMD', municipality.pmd], ['Atlas de Riesgos', municipality.atlas]].map(([label, instrument]) => (
              <div key={label}><dt>{label}</dt><dd>{instrument ? <a href={instrument[1]} target="_blank" rel="noopener noreferrer">{instrument[0]} <ChatIcon name="external" /></a> : 'No existe'}</dd></div>
            ))}
          </dl>
        </>
      )}
      <p className={styles.source}>Fuente: mapa interactivo de Metrópoli Hidalgo.</p>
    </article>
  );
}

export default function ChatbotMain() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState(createChatState);
  const [visibleCount, setVisibleCount] = useState(1);
  const [downloadNotice, setDownloadNotice] = useState(null);
  const launcherRef = useRef(null);
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  const responseRef = useRef(null);
  const typingTimerRef = useRef(null);
  const typingRef = useRef(null);
  const currentId = state.history.at(-1);
  const current = chatNodes[currentId];
  const lastUserIndex = state.messages.findLastIndex(message => message.role === 'user');
  const isTyping = visibleCount < state.messages.length;

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isTyping) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCount(state.messages.length);
      return;
    }
    typingTimerRef.current = setTimeout(() => setVisibleCount(count => count + 1), 380);
    return () => clearTimeout(typingTimerRef.current);
  }, [isOpen, isTyping, visibleCount, state.messages.length]);

  useEffect(() => {
    if (!isOpen || !bodyRef.current) return;
    if (state.messages.length <= 2) {
      bodyRef.current.scrollTop = 0;
    } else if (isTyping) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      typingRef.current?.focus({ preventScroll: true });
    } else if (responseRef.current) {
      bodyRef.current.scrollTop = responseRef.current.offsetTop - 12;
      responseRef.current.focus({ preventScroll: true });
    }
  }, [isOpen, isTyping, visibleCount, state.messages.length]);

  const closeChat = () => {
    clearTimeout(typingTimerRef.current);
    setIsOpen(false);
    setState(createChatState());
    setVisibleCount(1);
    setDownloadNotice(null);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  const goTo = (target, label) => {
    clearTimeout(typingTimerRef.current);
    setDownloadNotice(null);
    const visibleState = { ...state, messages: state.messages.slice(0, visibleCount) };
    const nextState = navigateChat(visibleState, target, label, pathname || '/');
    if (nextState === visibleState) return;
    setVisibleCount(visibleState.messages.length + 1);
    setState(nextState);
  };

  const download = format => {
    try {
      downloadMunicipality(current.ficha.zona, current.ficha.i, format);
      setDownloadNotice({ text: 'Descarga de ' + chatZones[current.ficha.zona].munis[current.ficha.i].n + ' preparada en ' + format.toUpperCase() + '.', error: false });
    } catch {
      setDownloadNotice({ text: 'No se pudo preparar el archivo. Intenta descargarlo nuevamente.', error: true });
    }
  };

  if (!isOpen) {
    return (
      <button ref={launcherRef} type="button" className={styles.launcher} aria-label="Abrir chatbot" title="Abrir chatbot" aria-expanded="false" aria-controls="metropoli-chat" onClick={() => setIsOpen(true)}>
        <img src="/img/sidebarRecurso.webp" alt="" width="96" height="96" />
      </button>
    );
  }

  return (
    <section id="metropoli-chat" role="dialog" aria-label="Chatbot de Metrópoli Hidalgo" className={styles.container} onKeyDown={event => {
      if (event.key === 'Escape') { event.stopPropagation(); closeChat(); }
    }}>
      <header className={styles.header}>
        <div className={styles.headerActions}>
          <button type="button" className={styles.iconButton} aria-label="Menú principal" title="Menú principal" onClick={() => goTo('MENU', 'Menú principal')}><ChatIcon name="home" /></button>
          <button ref={closeRef} type="button" className={styles.iconButton} aria-label="Cerrar chat" title="Cerrar chat" onClick={closeChat}><ChatIcon name="close" /></button>
        </div>
      </header>
      <div ref={bodyRef} className={styles.body}>
        <ChatbotWelcome />
        <p className={styles.pageContext}>Estás consultando: <strong>{getChatPage(pathname || '/').nombre}</strong></p>
        <div role="log" aria-label="Conversación" aria-live="polite" aria-relevant="additions" className={styles.conversation}>
          {state.messages.slice(0, visibleCount).map((message, index) => (
            <div key={index} ref={index === lastUserIndex + 1 ? responseRef : undefined} tabIndex={index === lastUserIndex + 1 ? -1 : undefined} className={[styles.message, message.role === 'user' ? styles.userMessage : styles.botMessage].join(' ')}>
              {message.municipality
                ? <MunicipalityCard zoneKey={message.municipality.zona} index={message.municipality.i} />
                : richText(message.text)}
            </div>
          ))}
        </div>
        {isTyping && (
          <div ref={typingRef} className={styles.typing} role="status" tabIndex={-1}>
            <span className={styles.srOnly}>El asistente está escribiendo</span>
            <span className={styles.typingDot} aria-hidden="true" />
            <span className={styles.typingDot} aria-hidden="true" />
            <span className={styles.typingDot} aria-hidden="true" />
          </div>
        )}
        {!isTyping && <>
        <div className={styles.options} role="group" aria-label="Opciones del chatbot">
          {current.o.map((option, index) => {
            const icon = option.href ? 'external' : ['csv', 'xlsx'].includes(option.act) ? 'download' : 'arrow';
            const contents = <>{currentId === 'MENU' && <span className={styles.optionIcon}><ChatIcon name={MENU_ICONS[index]} /></span>}<span>{option.l.replace(/^[A-D]\) /, '')}</span><ChatIcon name={icon} /></>;
            const className = [styles.option, ['csv', 'xlsx'].includes(option.act) ? styles.download : ''].join(' ');
            if (option.href) {
              const external = /^https?:\/\//.test(option.href) || /\.pdf(?:$|[?#])/i.test(option.href);
              return external
                ? <a key={option.l} href={option.href} target="_blank" rel="noopener noreferrer" className={className}>{contents}<span className={styles.srOnly}> (abre en otra pestaña)</span></a>
                : <Link key={option.l} href={option.href} className={className}>{contents}</Link>;
            }
            return <button key={option.l} type="button" className={className} onClick={() => {
              if (option.to) goTo(option.to, option.l);
              else if (option.act === 'close') closeChat();
              else download(option.act);
            }}>{contents}</button>;
          })}
        </div>
        {downloadNotice && <p className={styles.notice} role={downloadNotice.error ? 'alert' : 'status'}>{downloadNotice.text}</p>}
        {currentId !== 'MENU' && (
          <nav className={styles.navigation} aria-label="Navegación del chatbot">
            {state.history.length > 1 && <button type="button" onClick={() => goTo('BACK', 'Regresar')}><ChatIcon name="back" />Regresar</button>}
            <button type="button" onClick={() => goTo('MENU', 'Menú principal')}><ChatIcon name="home" />Menú principal</button>
          </nav>
        )}
        </>}
      </div>
      <footer className={styles.footer}>Información y orientación metropolitana</footer>
    </section>
  );
}
