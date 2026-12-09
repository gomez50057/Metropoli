import test from 'node:test';
import assert from 'node:assert/strict';
import { chatNodes, chatZones, getChatPage } from '../src/features/chat/data/chatFlow.js';
import { createChatState, navigateChat, parseChatText } from '../src/features/chat/utils/conversation.js';
import { municipalityRows, municipalityCsv, createMunicipalityXlsx } from '../src/features/chat/utils/exportMunicipality.js';

test('todas las opciones apuntan a pantallas existentes o acciones válidas', () => {
  for (const [id, node] of Object.entries(chatNodes)) {
    for (const option of node.o) {
      if (option.to) assert.ok(option.to === 'A' || chatNodes[option.to], id + ': ' + option.to);
      else if (option.act) assert.ok(['close', 'csv', 'xlsx'].includes(option.act));
      else assert.match(option.href, /^(\/|https?:\/\/)/);
    }
    for (const text of node.m) {
      assert.equal(text.replace(/<\/?(?:b|i|ul|li)>|<br>/g, '').includes('<'), false);
      assert.ok(Array.isArray(parseChatText(text)));
    }
  }
});

test('la ayuda distingue inicio, zonas, planes, noticias y páginas sin explicación', () => {
  const routes = {
    '/': 'A_inicio', '/zm-pachuca': 'A_zmp', '/zm-tulanciongo': 'A_zmt', '/zmvm': 'A_zmvm',
    '/pimus': 'A_pimus', '/pmiu-zmp': 'A_pmiu', '/actualizacion-pozmvm': 'A_pozmvm',
    '/noticias': 'A_noticias', '/noticias/una-noticia': 'A_noticia', '/integrantes': 'A_integrantes',
    '/buenas-practicas-metropolitanas': 'A_bp', '/acuerdos-metropolitanos': 'A_otra',
  };
  for (const [route, node] of Object.entries(routes)) assert.equal(getChatPage(route).nodo, node);
  assert.equal(navigateChat(createChatState(), 'A', '¿En dónde estoy?', '/pimus').history.at(-1), 'A_pimus');
});

test('regresar recupera la pantalla anterior y el menú reinicia la navegación', () => {
  const start = createChatState();
  let state = navigateChat(start, 'C', 'Quiero aprender más de Hidalgo');
  state = navigateChat(state, 'C_ZMP', 'ZM de Pachuca');
  state = navigateChat(state, 'F_ZMP_0', 'Epazoyucan');
  assert.deepEqual(state.history, ['MENU', 'C', 'C_ZMP', 'F_ZMP_0']);
  assert.deepEqual(state.messages.at(-1).municipality, { zona: 'ZMP', i: 0 });
  state = navigateChat(state, 'BACK', 'Regresar');
  assert.equal(state.history.at(-1), 'C_ZMP');
  state = navigateChat(state, 'MENU', 'Menú principal');
  assert.deepEqual(state.history, ['MENU']);
  assert.equal(state.messages.at(-1).text, '¿En qué más puedo ayudarte?');
  assert.deepEqual(start.history, ['MENU']);
  assert.equal(navigateChat(start, 'BACK', 'Regresar'), start);
  assert.equal(navigateChat(start, 'no-existe', 'Inválido'), start);
});

test('el formato de mensajes conserva énfasis y listas sin interpretar HTML arbitrario', () => {
  const parsed = parseChatText('Texto <b>importante</b><br><ul><li>Municipio</li></ul>');
  assert.equal(parsed[1].tag, 'b');
  assert.equal(parsed[2].tag, 'br');
  assert.equal(parsed[3].children[0].tag, 'li');
  assert.deepEqual(parseChatText('<script>alert(1)</script>'), ['<script>alert(1)</script>']);
});

test('las fichas y exportaciones incluyen los 18 municipios y cifras numéricas', () => {
  assert.deepEqual(Object.values(chatZones).map(zone => zone.munis.length), [7, 3, 8]);
  for (const [zoneKey, zone] of Object.entries(chatZones)) {
    zone.munis.forEach((municipality, index) => {
      const [headers, values] = municipalityRows(zoneKey, index);
      assert.equal(headers.length, values.length);
      assert.equal(values[1], municipality.n);
      assert.ok(values.slice(2, 7).every(Number.isFinite));
      assert.equal(values[2], values[3] + values[4]);
      assert.equal(headers.includes('PMDU'), !zone.soloHgo);
    });
  }
  assert.match(municipalityCsv([['Dato'], ['México, "Hidalgo"']]), /^\uFEFFDato\r\n"México, ""Hidalgo"""$/);
});

test('Excel genera un ZIP válido con hoja, estilos y números sin convertirlos a texto', async () => {
  const file = createMunicipalityXlsx(municipalityRows('ZMP', 0));
  assert.equal(file.type, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const decoder = new TextDecoder();
  const entries = {};
  let offset = 0;
  while (view.getUint32(offset, true) === 0x04034b50) {
    const size = view.getUint32(offset + 18, true);
    const nameLength = view.getUint16(offset + 26, true);
    const extraLength = view.getUint16(offset + 28, true);
    const name = decoder.decode(bytes.slice(offset + 30, offset + 30 + nameLength));
    const start = offset + 30 + nameLength + extraLength;
    entries[name] = decoder.decode(bytes.slice(start, start + size));
    offset = start + size;
  }
  assert.equal(Object.keys(entries).length, 6);
  assert.match(entries['xl/worksheets/sheet1.xml'], /Epazoyucan/);
  assert.match(entries['xl/worksheets/sheet1.xml'], /<c r="C2"><v>16285<\/v><\/c>/);
  assert.match(entries['xl/worksheets/sheet1.xml'], /<c r="F2"><v>142\.23<\/v><\/c>/);
  assert.equal(view.getUint32(bytes.length - 22, true), 0x06054b50);
});
