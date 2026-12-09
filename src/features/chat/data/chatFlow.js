// Textos y recorrido adaptados de Textos_chatbot_Metropoli y su ejemplo de bot.
const U = path => path;
const PDF = {
  ZMP: U('/chat/cartograf%C3%ADa%20metropolitana/zmpachuca-cartografia.pdf'),
  ZMT: U('/chat/cartograf%C3%ADa%20metropolitana/zmtulancingo-cartografia.pdf'),
  ZMVM: U('/chat/cartograf%C3%ADa%20metropolitana/zmvm-cartografia.pdf')
};
const BIBLIOTECA = 'https://bibliotecadigitaluplaph.hidalgo.gob.mx/';
const MAPA = U('/#mapa-interactivo');
const PO = s => 'https://periodico.hidalgo.gob.mx/?tribe_events=' + s;
const PMD = s => 'http://planestataldedesarrollo.hidalgo.gob.mx/pdf/PMD/2020-2024/PMD_' + s + '2020-2024.pdf';
const ATLAS = s => 'http://rmgir.proyectomesoamerica.org/AtlasMunPDF/' + s;

/* Fichas del mapa interactivo (popup de cada municipio) */
const ZONAS = {
  ZMP: { nombre: 'Zona Metropolitana de Pachuca', corto: 'ZM de Pachuca', pobMet: '665,929', munis: [
    {n:'Epazoyucan', pob:'16,285', m:'8,406', h:'7,879', sup:'142.230', pmdu:null, pmd:['Consultar (2020)', PMD('Epazoyucan')], atlas:null},
    {n:'Mineral de la Reforma', pob:'202,749', m:'106,490', h:'96,259', sup:'112.448', pmdu:['Periódico Oficial (2022)', PO('periodico-oficial-alcance-4-del-01-de-septiembre-de-2022')], pmd:['Consultar (2020)', PO('periodico-oficial-alcance-0-del-12-de-enero-de-2022')], atlas:['Consultar (2018)', ATLAS('2018/13051_MINERAL_DE_LA_REFORMA_2018.PDF')]},
    {n:'Mineral del Monte', pob:'14,324', m:'7,507', h:'6,817', sup:'53.386', pmdu:null, pmd:['Consultar (2020)', PMD('MineraldelMonte')], atlas:null},
    {n:'Pachuca de Soto', pob:'314,331', m:'164,772', h:'149,559', sup:'153.909', pmdu:['Periódico Oficial (2022)', PO('periodico-oficial-alcance-1-del-21-de-noviembre-de-2022')], pmd:['Consultar (2020)', PO('Periodico-Oficial-Alcance-5-del-15-de-junio-de-2021')], atlas:['Consultar (2022)', ATLAS('2022/13048_PACHUCA_2022.pdf')]},
    {n:'San Agustín Tlaxiaca', pob:'38,891', m:'19,941', h:'18,950', sup:'297.127', pmdu:null, pmd:['Consultar (2020)', PMD('SanAgustinTlaxiaca')], atlas:['Consultar (2014)', ATLAS('2014/13052_SAN_AGUSTIN_TLAXIACA_2014.pdf')]},
    {n:'Zapotlán de Juárez', pob:'21,443', m:'11,101', h:'10,342', sup:'105.174', pmdu:['Periódico Oficial (2016)', PO('periodico-oficial-ordinario-0-del-18-de-enero-de-2016')], pmd:['Consultar (2020)', PMD('ZapotlandeJuarez')], atlas:['Consultar (2014)', ATLAS('2014/13082_ZAPOTLAN_DE_JUAREZ_2014.PDF')]},
    {n:'Zempoala', pob:'57,906', m:'30,000', h:'27,906', sup:'319.633', pmdu:['Periódico Oficial (2022)', PO('periodico-oficial-alcance-6-del-02-de-septiembre-de-2022')], pmd:['Consultar (2020)', PMD('Zempoala')], atlas:null}
  ]},
  ZMT: { nombre: 'Zona Metropolitana de Tulancingo', corto: 'ZM de Tulancingo', pobMet: '268,351', munis: [
    {n:'Cuautepec de Hinojosa', pob:'60,421', m:'31,555', h:'28,866', sup:'391.136', pmdu:null, pmd:['Consultar (2020)', PMD('CuautepecdeHinojosa')], atlas:['Consultar (2012)', ATLAS('2012/13016_CUAUTEPEC_HINOJOSA_2012.PDF')]},
    {n:'Santiago Tulantepec de Lugo Guerrero', pob:'39,561', m:'20,915', h:'18,646', sup:'64.246', pmdu:null, pmd:['Consultar (2020)', PMD('SantiagoTulantepec')], atlas:null},
    {n:'Tulancingo de Bravo', pob:'168,369', m:'88,602', h:'79,767', sup:'217.266', pmdu:['Periódico Oficial (2022)', PO('periodico-oficial-alcance-0-del-20-de-junio-de-2022')], pmd:['Consultar (2020)', PMD('Tulancingo')], atlas:['Consultar (2017)', ATLAS('2017/13077_TULANCINGO_HGO_2017.PDF')]}
  ]},
  ZMVM: { nombre: 'Zona Metropolitana del Valle de México', corto: 'ZM del Valle de México', pobMet: '22,339,924', soloHgo: true, munis: [
    {n:'Atitalaquia', pob:'31,525', m:'16,044', h:'15,481', sup:'62.401'},
    {n:'Atotonilco de Tula', pob:'62,470', m:'32,056', h:'30,414', sup:'122.225'},
    {n:'Tepeji del Río de Ocampo', pob:'90,546', m:'46,484', h:'44,062', sup:'353.156'},
    {n:'Tizayuca', pob:'168,302', m:'86,255', h:'82,047', sup:'76.748'},
    {n:'Tlaxcoapan', pob:'28,626', m:'14,720', h:'13,906', sup:'38.950'},
    {n:'Tolcayuca', pob:'21,362', m:'11,058', h:'10,304', sup:'128.704'},
    {n:'Tula de Allende', pob:'115,107', m:'59,519', h:'55,588', sup:'335.857'},
    {n:'Villa de Tezontepec', pob:'13,032', m:'6,706', h:'6,326', sup:'90.656'}
  ]}
};

/* Páginas del sitio para la opción A */
const PAGINAS = [
  {ruta:'/', match:p=>p==='/'||p==='', nombre:'Inicio', nodo:'A_inicio'},
  {ruta:'/zm-pachuca', match:p=>p.startsWith('/zm-pachuca'), nombre:'Zona Metropolitana de Pachuca', nodo:'A_zmp'},
  {ruta:'/pimus', match:p=>p.startsWith('/pimus'), nombre:'PIMUS ZMP', nodo:'A_pimus'},
  {ruta:'/pmiu-zmp', match:p=>p.startsWith('/pmiu-zmp'), nombre:'Imagen Urbana ZMP', nodo:'A_pmiu'},
  {ruta:'/zm-tulanciongo', match:p=>p.startsWith('/zm-tulanciongo'), nombre:'Zona Metropolitana de Tulancingo', nodo:'A_zmt'},
  {ruta:'/zmvm', match:p=>p.startsWith('/zmvm'), nombre:'Zona Metropolitana del Valle de México', nodo:'A_zmvm'},
  {ruta:'/actualizacion-pozmvm', match:p=>p.startsWith('/actualizacion-pozmvm'), nombre:'Actualización del POZMVM', nodo:'A_pozmvm'},
  {ruta:'/noticias', match:p=>p==='/noticias'||p==='/noticias/', nombre:'Noticias', nodo:'A_noticias'},
  {ruta:'/noticias/(nombre-de-la-noticia)', match:p=>p.startsWith('/noticias/'), nombre:'Una noticia', nodo:'A_noticia'},
  {ruta:'/integrantes', match:p=>p.startsWith('/integrantes'), nombre:'Integrantes (coordinación metropolitana)', nodo:'A_integrantes'},
  {ruta:'/buenas-practicas-metropolitanas', match:p=>p.startsWith('/buenas-practicas-metropolitanas'), nombre:'Buenas prácticas metropolitanas', nodo:'A_bp'},
  {ruta:'(cualquier otra, p. ej. /acuerdos-metropolitanos)', match:()=>true, nombre:'Otra página', nodo:'A_otra'}
];

/* =========================================================
   NODOS — cada pantalla del chatbot
   o: opciones → {l: texto, to: nodo} | {l, href} | {l, act}
   ========================================================= */
const ul = arr => '<ul>' + arr.map(x => '<li>' + x + '</li>').join('') + '</ul>';
const QUE_SON = [
  'Las zonas metropolitanas son áreas donde varios municipios convergen conformando un continuo urbano, compartiendo actividades económicas, sociales y de infraestructura.',
  'Las zonas metropolitanas formalizan esta integración para mejorar la coordinación en temas clave como el desarrollo urbano, la movilidad y la gestión de servicios públicos.',
  'Esto permite la colaboración entre municipios para asegurar un crecimiento ordenado, sostenible y que mejore la calidad de vida de sus habitantes.'
];

const NODOS = {
  MENU: { t:'Menú principal', grupo:'Inicio', src:[],
    m:['¡Hola! ¿Cómo puedo ayudarte hoy?'],
    o:[{l:'A) ¿En dónde estoy?', to:'A'},
       {l:'B) Quiero saber más sobre las zonas metropolitanas', to:'B'},
       {l:'C) Quiero aprender más de Hidalgo', to:'C'},
       {l:'D) Todo bien por el momento, gracias', to:'D'}] },

  /* ---------------- A · ¿En dónde estoy? ---------------- */
  A_inicio: { t:'A · Inicio', grupo:'A', src:['/'],
    m:['Estás en la <b>página de inicio</b> de Metrópoli Hidalgo.',
       'Aquí puedes elegir una zona metropolitana, ver el video «Dale play y conoce más de Metrópoli Hidalgo» y explorar el mapa interactivo.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Qué son las zonas metropolitanas?', to:'A_inicio_1'},
       {l:'¿Cómo uso el mapa interactivo?', to:'A_inicio_2'},
       {l:'¿Qué zonas metropolitanas hay?', to:'A_inicio_3'}] },
  A_inicio_1: { t:'A · Inicio · Qué son', grupo:'A', src:['/'],
    m:QUE_SON, o:[{l:'Quiero saber más de una zona', to:'B_elige'}] },
  A_inicio_2: { t:'A · Inicio · Mapa', grupo:'A', src:['/'],
    m:['En el mapa interactivo elige una zona: ZM de Pachuca, ZM de Tulancingo o ZM del Valle de México.',
       'Haz clic en cada zona para consultar información de sus municipios, así como sus principales características.'],
    o:[{l:'Ir al mapa interactivo', href:MAPA},{l:'Ver los datos de un municipio aquí', to:'C'}] },
  A_inicio_3: { t:'A · Inicio · Zonas', grupo:'A', src:['/'],
    m:['En Metrópoli Hidalgo puedes consultar tres zonas metropolitanas. ¿Cuál te interesa?'],
    o:[{l:'ZM de Pachuca', to:'B_ZMP'},{l:'ZM de Tulancingo', to:'B_ZMT'},{l:'ZM del Valle de México', to:'B_ZMVM'}] },

  A_zmp: { t:'A · ZM de Pachuca', grupo:'A', src:['/zm-pachuca'],
    m:['Estás en la página de la <b>Zona Metropolitana de Pachuca</b>.',
       'Una visión compartida para conectar municipios, mejorar la movilidad y cuidar la identidad de nuestro territorio.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Qué municipios la integran?', to:'A_zmp_1'},{l:'¿Qué planes y proyectos tiene?', to:'A_zmp_2'},{l:'¿Quiénes participan en su coordinación?', to:'A_zmp_3'}] },
  A_zmp_1: { t:'A · ZMP · Municipios', grupo:'A', src:['/zm-pachuca'],
    m:['La Zona Metropolitana de Pachuca se integra por 7 municipios:' + ul(ZONAS.ZMP.munis.map(x=>x.n))],
    o:[{l:'Ver los datos de un municipio', to:'C_ZMP'},{l:'Ir a esta sección', href:U('/zm-pachuca#territorio')}] },
  A_zmp_2: { t:'A · ZMP · Planes', grupo:'A', src:['/zm-pachuca'],
    m:['Encontrarás:' + ul([
       '<b>PIMUS ZMP</b> (movilidad sustentable): conoce el Plan Integral de Movilidad Urbana Sustentable y su visión para movernos mejor entre municipios.',
       '<b>Imagen Urbana ZMP</b> (identidad y espacio público): explora el Plan Maestro de Imagen Urbana y las propuestas para cuidar nuestro entorno y patrimonio.'])],
    o:[{l:'Ir al PIMUS ZMP', href:U('/pimus')},{l:'Ir a Imagen Urbana ZMP', href:U('/pmiu-zmp')}] },
  A_zmp_3: { t:'A · ZMP · Integrantes', grupo:'A', src:['/zm-pachuca'],
    m:['Consulta quiénes participan en la planeación y el desarrollo de la Zona Metropolitana de Pachuca.'],
    o:[{l:'Ver integrantes', href:U('/integrantes?zona=ZMP')}] },

  A_zmt: { t:'A · ZM de Tulancingo', grupo:'A', src:['/zm-tulanciongo'],
    m:['Estás en la página de la <b>Zona Metropolitana de Tulancingo</b>.',
       'Tres municipios, una visión común: fortalecer la infraestructura, los servicios y el desarrollo urbano de la región.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Qué municipios la integran?', to:'A_zmt_1'},{l:'¿Qué iniciativas tiene?', to:'A_zmt_2'},{l:'¿Quiénes participan en su coordinación?', to:'A_zmt_3'}] },
  A_zmt_1: { t:'A · ZMT · Municipios', grupo:'A', src:['/zm-tulanciongo'],
    m:['La Zona Metropolitana de Tulancingo se integra por 3 municipios:' + ul(ZONAS.ZMT.munis.map(x=>x.n))],
    o:[{l:'Ver los datos de un municipio', to:'C_ZMT'},{l:'Ir a esta sección', href:U('/zm-tulanciongo#territorio')}] },
  A_zmt_2: { t:'A · ZMT · Iniciativas', grupo:'A', src:['/zm-tulanciongo'],
    m:['Encontrarás:' + ul([
       '<b>Se está creando la historia</b>: conoce la biblioteca de buenas prácticas metropolitanas y descubre experiencias de planeación y colaboración.',
       '<b>Actualidad metropolitana</b>: consulta las noticias, talleres y actividades que se comparten en Metrópoli Hidalgo.'])],
    o:[{l:'Ir a buenas prácticas metropolitanas', href:U('/buenas-practicas-metropolitanas')},{l:'Ir a Noticias', href:U('/noticias')}] },
  A_zmt_3: { t:'A · ZMT · Integrantes', grupo:'A', src:['/zm-tulanciongo'],
    m:['Consulta quiénes participan en la planeación y el desarrollo de la Zona Metropolitana de Tulancingo.'],
    o:[{l:'Ver integrantes', href:U('/integrantes?zona=ZMTulancingo')}] },

  A_zmvm: { t:'A · ZMVM', grupo:'A', src:['/zmvm'],
    m:['Estás en la página de la <b>Zona Metropolitana del Valle de México</b>.',
       'Un territorio conectado por sus personas, su economía y su cultura. Conoce la metrópoli que comparten cuatro entidades del país.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Cómo se integra?', to:'A_zmvm_1'},{l:'¿Qué iniciativas tiene?', to:'A_zmvm_2'},{l:'¿Qué comisiones metropolitanas hay?', to:'A_zmvm_3'},{l:'¿Quiénes participan en su coordinación?', to:'A_zmvm_4'}] },
  A_zmvm_1: { t:'A · ZMVM · Integración', grupo:'A', src:['/zmvm'],
    m:['La ZMVM reúne 84 municipios y alcaldías de cuatro entidades:' + ul(['Estado de México: 59','Ciudad de México: 16','Hidalgo: 8','Morelos: 1'])],
    o:[{l:'Ver los datos de los municipios de Hidalgo', to:'C_ZMVM'},{l:'Ir a esta sección', href:U('/zmvm#territorio')}] },
  A_zmvm_2: { t:'A · ZMVM · Iniciativas', grupo:'A', src:['/zmvm'],
    m:['Encontrarás:' + ul([
       '<b>Actualización del POZMVM</b> (ordenación del territorio): consulta los ejes, principios y avances del Programa de Ordenación de la Zona Metropolitana del Valle de México.',
       '<b>Coordinación metropolitana</b> (gobernanza y participación): conoce a quienes participan en los espacios de coordinación de las zonas metropolitanas.'])],
    o:[{l:'Ir a Actualización del POZMVM', href:U('/actualizacion-pozmvm')},{l:'Ir a Coordinación metropolitana', href:U('/integrantes?zona=ZMVM')}] },
  A_zmvm_3: { t:'A · ZMVM · Comisiones', grupo:'A', src:['/zmvm'],
    m:['Las comisiones metropolitanas son espacios de coordinación para atender los temas que conectan a la metrópoli:' + ul([
       'Comisión Metropolitana de Seguridad Pública y Procuración de Justicia (CMSPYPJ)',
       'Comisión Metropolitana de Gestión Integral de Riesgos (COMEPROC)',
       'Comisión Metropolitana de Desarrollo Económico, Competitividad y Turismo (COMEDECO)',
       'Comisión Metropolitana de Asentamientos Humanos (COMETAH)',
       'Comisión Metropolitana de Movilidad (COMEMOVI)',
       'Comisión Metropolitana de Salud (COMESA)',
       'Comisión de Agua y Drenaje del Área Metropolitana (CADAM)',
       'Comisión Ambiental Metropolitana (CAM)'])],
    o:[{l:'Ver las comisiones en la página', href:U('/zmvm')}] },
  A_zmvm_4: { t:'A · ZMVM · Integrantes', grupo:'A', src:['/zmvm'],
    m:['Consulta quiénes participan en la planeación y el desarrollo de la Zona Metropolitana del Valle de México.'],
    o:[{l:'Ver integrantes', href:U('/integrantes?zona=ZMVM')}] },

  A_pimus: { t:'A · PIMUS ZMP', grupo:'A', src:['/pimus'],
    m:['Estás en la página del <b>PIMUS ZMP</b>, el Plan Integral de Movilidad Urbana Sustentable de la Zona Metropolitana de Pachuca.',
       'Es un instrumento de planeación para mejorar la movilidad de forma sostenible, eficiente y segura. Busca reducir congestión y tiempos de traslado mediante la integración de transporte peatonal, ciclista, público y privado.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Por qué un PIMUS ZMP?', to:'A_pimus_1'},{l:'¿Cuáles son sus objetivos?', to:'A_pimus_2'},{l:'¿Qué trae para ti?', to:'A_pimus_3'},{l:'¿Qué municipios abarca?', to:'A_pimus_4'}] },
  A_pimus_1: { t:'A · PIMUS · Por qué', grupo:'A', src:['/pimus'],
    m:['Por los desafíos que enfrentan las y los habitantes de la Zona Metropolitana de Pachuca: congestión vehicular, contaminación y largos tiempos de traslado diarios.',
       'Su objetivo es mejorar y transformar la movilidad metropolitana mediante la creación y optimización de rutas, la identificación de nuevas necesidades viales, la organización de los flujos de tránsito y el fortalecimiento de la circulación entre vehículos, para lograr traslados más seguros, ágiles y ordenados.'],
    o:[] },
  A_pimus_2: { t:'A · PIMUS · Objetivos', grupo:'A', src:['/pimus'],
    m:['El PIMUS de la Zona Metropolitana de Pachuca tiene cinco objetivos estratégicos:' + ul([
       'Mejorar la eficiencia del transporte público.',
       'Ordenar el crecimiento urbano y la conectividad metropolitana.',
       'Reducir la congestión vial y los impactos negativos del transporte.',
       'Incrementar la seguridad vial y la educación en movilidad.',
       'Fortalecer la gobernanza metropolitana y la participación ciudadana.'])],
    o:[{l:'Ver el detalle en la página', href:U('/pimus')}] },
  A_pimus_3: { t:'A · PIMUS · Para ti', grupo:'A', src:['/pimus'],
    m:['Una movilidad más segura, incluyente y eficiente:' + ul(['Transporte moderno y accesible','Menos contaminación, mejor aire','Movilidad incluyente','Impulso económico metropolitano','Desarrollo sustentable a futuro']),
       'Este plan se alinea con los Objetivos de Desarrollo Sostenible (ODS) y las políticas nacionales de movilidad urbana.'],
    o:[{l:'Ver el detalle en la página', href:U('/pimus')}] },
  A_pimus_4: { t:'A · PIMUS · Municipios', grupo:'A', src:['/pimus'],
    m:['El plan comprende a los municipios de la Zona Metropolitana de Pachuca:' + ul(['Pachuca de Soto','Mineral de la Reforma','Epazoyucan','Mineral del Monte','San Agustín Tlaxiaca','Zapotlán de Juárez','Zempoala'])],
    o:[{l:'Ver los datos de un municipio', to:'C_ZMP'}] },

  A_pmiu: { t:'A · Imagen Urbana ZMP', grupo:'A', src:['/pmiu-zmp'],
    m:['Estás en la página del <b>Plan Maestro de Imagen Urbana de la Zona Metropolitana de Pachuca (PMIU-ZMP)</b>.',
       'Surge como respuesta a los desafíos derivados del crecimiento urbano acelerado, la pérdida de identidad visual y la necesidad de conservar el patrimonio arquitectónico, natural y cultural.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Cuál es su objetivo?', to:'A_pmiu_1'},{l:'¿Qué es la imagen urbana?', to:'A_pmiu_2'},{l:'¿Dónde se hicieron los talleres participativos?', to:'A_pmiu_3'},{l:'¿Cuántas personas participaron en la consulta digital?', to:'A_pmiu_4'}] },
  A_pmiu_1: { t:'A · PMIU · Objetivo', grupo:'A', src:['/pmiu-zmp'],
    m:['Su objetivo es armonizar el entorno natural y construido mediante una intervención integral, con la participación ciudadana y el cumplimiento normativo.'], o:[] },
  A_pmiu_2: { t:'A · PMIU · Imagen urbana', grupo:'A', src:['/pmiu-zmp'],
    m:['«La imagen urbana se define como la percepción colectiva que los individuos construyen del entorno urbano a partir de la experiencia visual, espacial y simbólica del mismo.»<br><i>Kevin Lynch (1960), The Image of the City.</i>'], o:[] },
  A_pmiu_3: { t:'A · PMIU · Talleres', grupo:'A', src:['/pmiu-zmp'],
    m:['En la fase de diagnóstico se recopiló información y percepciones ciudadanas sobre las características arquitectónicas, urbanísticas y socioeconómicas de la Zona Metropolitana de Pachuca.',
       'Talleres participativos de mejoramiento urbano del espacio público:' + ul([
       'Epazoyucan: 26 de septiembre · 63 personas','Mineral del Monte: 25 de septiembre · 80 personas','Mineral de la Reforma: 30 de septiembre · 66 personas','Pachuca de Soto: 01 de octubre · 98 personas','San Agustín Tlaxiaca: 26 de septiembre · 40 personas','Zapotlán de Juárez: 30 de octubre · 55 personas','Zempoala: 01 de octubre · 88 personas'])],
    o:[{l:'Ver los resultados en la página', href:U('/pmiu-zmp')}] },
  A_pmiu_4: { t:'A · PMIU · Consulta digital', grupo:'A', src:['/pmiu-zmp'],
    m:['Participaciones ciudadanas en la consulta digital sobre identidad urbana y acciones prioritarias:' + ul([
       'Pachuca de Soto: 128','Mineral de la Reforma: 107','Zempoala: 87','Mineral del Monte: 63','Zapotlán de Juárez: 44','San Agustín Tlaxiaca: 37','Epazoyucan: 28'])],
    o:[{l:'Ver lugares y acciones prioritarias', href:U('/pmiu-zmp')}] },

  A_pozmvm: { t:'A · Actualización del POZMVM', grupo:'A', src:['/actualizacion-pozmvm'],
    m:['Estás en la página de la <b>Actualización del POZMVM</b> (Programa de Ordenación de la Zona Metropolitana del Valle de México).',
       'Es un proceso de revisión, rediseño y fortalecimiento del instrumento de planeación territorial, que busca pautas para ordenar el crecimiento urbano y el desarrollo de la metrópoli.',
       '¿Qué te gustaría saber de esta página?'],
    o:[{l:'¿Cuáles son sus antecedentes?', to:'A_pozmvm_1'},{l:'¿Cuáles son sus ejes transversales?', to:'A_pozmvm_2'},{l:'¿En qué fase va?', to:'A_pozmvm_3'},{l:'¿Qué talleres se hicieron en Hidalgo?', to:'A_pozmvm_4'}] },
  A_pozmvm_1: { t:'A · POZMVM · Antecedentes', grupo:'A', src:['/actualizacion-pozmvm'],
    m:[ul(['El Programa de Ordenación de la Zona Metropolitana del Valle de México vigente fue publicado en 1998.',
       'En 2012 y 2015 se llevó a cabo un intento de actualización del programa.',
       'Actualmente, la ZMVM enfrenta nuevas dinámicas territoriales, sociales, económicas y ambientales, por lo que es necesario actualizar este instrumento.'])], o:[] },
  A_pozmvm_2: { t:'A · POZMVM · Ejes', grupo:'A', src:['/actualizacion-pozmvm'],
    m:['Ejes transversales en la actualización del POZMVM:' + ul(['Derechos Humanos','Participación Social y Ciudadana','Perspectiva de Género e Inclusión','Enfoque de Cuenca y Manejo de Acuíferos','Gestión Integral de Riesgo y Adaptación al Cambio Climático'])],
    o:[{l:'Ver también los principios rectores', href:U('/actualizacion-pozmvm')}] },
  A_pozmvm_3: { t:'A · POZMVM · Fase', grupo:'A', src:['/actualizacion-pozmvm'],
    m:['La fase actual en curso es la <b>Fase 3: Modelo de Ordenamiento Territorial y Consulta Indígena (Etapa Deliberativa)</b>.',
       'Las cuatro fases son:' + ul(['Fase 1: Preparativos; Fundamentación y Consulta Indígena (Etapa Preparativa)','Fase 2: Diagnóstico; Pronóstico; Imagen Objetivo y Consulta Indígena (Etapa Informativa)','Fase 3: Modelo de Ordenamiento Territorial y Consulta Indígena (Etapa Deliberativa)','Fase 4: Instrumentación; Monitoreo y evaluación; Anteproyecto del Programa y Ficha Síntesis'])], o:[] },
  A_pozmvm_4: { t:'A · POZMVM · Talleres', grupo:'A', src:['/actualizacion-pozmvm'],
    m:['Así se vivieron los talleres en Hidalgo: Tizayuca, Tlaxcoapan, Tula de Allende y Atitalaquia.',
       'Además, comunidades indígenas del municipio de Tula de Allende participaron en la Consulta Indígena (22 de mayo, 2026).'],
    o:[{l:'Leer la noticia de la Consulta Indígena', href:U('/noticias/asi-se-vivio-la-consulta-indigena-en-hidalgo')},{l:'Ir a Noticias', href:U('/noticias')}] },

  A_noticias: { t:'A · Noticias', grupo:'A', src:['/noticias'],
    m:['Estás en <b>Noticias de las Zonas Metropolitanas</b>.',
       'Puedes filtrar las noticias por categoría (ZMVM, PIMUS ZMP, Imagen Urbana), zona metropolitana, tema y año.',
       '¿Qué te gustaría saber?'],
    o:[{l:'¿Qué temas puedo consultar?', to:'A_noticias_1'},{l:'Quiero saber más de una zona', to:'B_elige'}] },
  A_noticias_1: { t:'A · Noticias · Temas', grupo:'A', src:['/noticias'],
    m:['Los temas del filtro son:' + ul(['Movilidad y transporte','Participación ciudadana','Imagen urbana','Planeación metropolitana'])], o:[] },

  A_noticia: { t:'A · Una noticia', grupo:'A', src:['/noticias'],
    m:['Estás leyendo una <b>noticia</b> de Metrópoli Hidalgo.'],
    o:[{l:'Ver todas las noticias', href:U('/noticias')},{l:'Quiero saber más de una zona', to:'B_elige'}] },

  A_integrantes: { t:'A · Integrantes', grupo:'A', src:['/integrantes?zona=ZMP','/integrantes?zona=ZMTulancingo','/integrantes?zona=ZMVM'],
    m:['Estás en la página de <b>integrantes</b>. Aquí consultas quiénes participan en la planeación y el desarrollo de cada zona metropolitana.',
       '¿De qué zona quieres ver a sus integrantes?'],
    o:[{l:'Consejo de Desarrollo Metropolitano del Valle de México', href:U('/integrantes?zona=ZMVM')},
       {l:'Comisión de Ordenamiento Metropolitano de la ZM de Pachuca', href:U('/integrantes?zona=ZMP')},
       {l:'Comisión de Ordenamiento Metropolitano de la ZM de Tulancingo', href:U('/integrantes?zona=ZMTulancingo')}] },

  A_bp: { t:'A · Buenas prácticas', grupo:'A', src:['/zm-tulanciongo','/buenas-practicas-metropolitanas'],
    m:['Estás en la <b>biblioteca de buenas prácticas metropolitanas</b>. Aquí descubres experiencias de planeación y colaboración.',
       'Los documentos están organizados por categorías y subcategorías.'], o:[] },

  A_otra: { t:'A · Otra página', grupo:'A', src:['(pie de página del sitio)'],
    m:['Todavía no tengo una explicación para esta página.',
       'Si necesitas ayuda, comunícate con la Coordinación General de Planeación y Proyectos: Tel. 771 717 6000 ext. 6410 · cg.planeacion@hidalgo.gob.mx'], o:[] },

  /* ---------------- B · Zonas metropolitanas ---------------- */
  B: { t:'B · Zonas metropolitanas', grupo:'B', src:['/'],
    m:[...QUE_SON, '¿Quieres saber más de alguna en específico?'],
    o:[{l:'ZM de Pachuca', to:'B_ZMP'},{l:'ZM de Tulancingo', to:'B_ZMT'},{l:'ZM del Valle de México', to:'B_ZMVM'}] },
  B_elige: { t:'B · Elegir zona', grupo:'B', src:[],
    m:['¿De qué zona metropolitana quieres saber más?'],
    o:[{l:'ZM de Pachuca', to:'B_ZMP'},{l:'ZM de Tulancingo', to:'B_ZMT'},{l:'ZM del Valle de México', to:'B_ZMVM'}] },
  B_ZMP: { t:'B · ZM de Pachuca', grupo:'B', src:['/zm-pachuca'],
    m:['La Zona Metropolitana de Pachuca es un territorio clave en el desarrollo urbano del estado de Hidalgo, conformada por los municipios de Epazoyucan, Mineral de la Reforma, Mineral del Monte, Pachuca de Soto, San Agustín Tlaxiaca, Zapotlán de Juárez y Zempoala.',
       'Esta área representa una integración funcional y territorial que facilita la planificación conjunta en aspectos económicos, sociales y de infraestructura, promoviendo un crecimiento ordenado y sostenible que mejora la calidad de vida de sus habitantes.'],
    o:[{l:'Ir a la página de la ZM de Pachuca', href:U('/zm-pachuca')},{l:'Ver los datos de sus municipios', to:'C_ZMP'},{l:'Ver la cartografía (PDF)', href:PDF.ZMP},{l:'Conocer a sus integrantes', href:U('/integrantes?zona=ZMP')},{l:'Ver noticias', href:U('/noticias')}] },
  B_ZMT: { t:'B · ZM de Tulancingo', grupo:'B', src:['/zm-tulanciongo'],
    m:['La Zona Metropolitana de Tulancingo, ubicada en el estado de Hidalgo, está conformada por los municipios de Cuautepec de Hinojosa, Santiago Tulantepec de Lugo Guerrero y Tulancingo de Bravo.',
       'Esta Zona Metropolitana representa una integración estratégica para impulsar el desarrollo económico, social y urbano, fortaleciendo la infraestructura y servicios, y promoviendo un crecimiento sostenible que beneficie a los habitantes de los municipios que la integran.'],
    o:[{l:'Ir a la página de la ZM de Tulancingo', href:U('/zm-tulanciongo')},{l:'Ver los datos de sus municipios', to:'C_ZMT'},{l:'Ver la cartografía (PDF)', href:PDF.ZMT},{l:'Conocer a sus integrantes', href:U('/integrantes?zona=ZMTulancingo')},{l:'Ver noticias', href:U('/noticias')}] },
  B_ZMVM: { t:'B · ZM del Valle de México', grupo:'B', src:['/zmvm'],
    m:['La Zona Metropolitana del Valle de México (ZMVM) es uno de los núcleos urbanos más extensos y dinámicos del país. Integra 16 alcaldías de la Ciudad de México, así como 59 municipios del Estado de México, 8 municipios del Estado de Hidalgo y 1 municipio del Estado de Morelos.',
       'Este territorio metropolitano, estrechamente interconectado en lo social, económico y cultural, constituye un motor clave del desarrollo metropolitano de México.'],
    o:[{l:'Ir a la página de la ZM del Valle de México', href:U('/zmvm')},{l:'Ver los datos de sus municipios de Hidalgo', to:'C_ZMVM'},{l:'Ver la cartografía (PDF)', href:PDF.ZMVM},{l:'Conocer a sus integrantes', href:U('/integrantes?zona=ZMVM')},{l:'Ver noticias', href:U('/noticias')}] },

  /* ---------------- C · Aprender más de Hidalgo ---------------- */
  C: { t:'C · Aprender más de Hidalgo', grupo:'C', src:['/#mapa-interactivo'],
    m:['En el mapa interactivo de Metrópoli Hidalgo puedes consultar información de los municipios de cada zona metropolitana, así como sus principales características: población, superficie e instrumentos de planeación.',
       'Te muestro aquí la ficha de cada municipio. ¿De qué zona metropolitana quieres consultar?'],
    o:[{l:'ZM de Pachuca (7 municipios)', to:'C_ZMP'},{l:'ZM de Tulancingo (3 municipios)', to:'C_ZMT'},{l:'ZM del Valle de México (8 municipios de Hidalgo)', to:'C_ZMVM'},{l:'Ir al mapa interactivo', href:MAPA}] }
};

/* Genera pantallas de lista de municipios y fichas */
Object.entries(ZONAS).forEach(([k,z])=>{
  NODOS['C_'+k] = { t:'C · ' + z.corto, grupo:'C', src:['/#mapa-interactivo'],
    m:['Elige un municipio de la ' + z.nombre + (z.soloHgo ? ' (municipios del estado de Hidalgo)' : '') + ':'],
    o:[...z.munis.map((x,i)=>({l:x.n, to:'F_'+k+'_'+i})), {l:'Ver la cartografía de la zona (PDF)', href:PDF[k]}] };
  z.munis.forEach((x,i)=>{
    NODOS['F_'+k+'_'+i] = { t:'C · Ficha · ' + x.n, grupo:'C', src:['/#mapa-interactivo'], ficha:{zona:k, i},
      m:[], o:[{l:'Descargar datos en Excel (.xlsx)', act:'xlsx'},{l:'Descargar datos en CSV', act:'csv'},{l:'Ver otro municipio', to:'C_'+k},{l:'Ver en el mapa interactivo', href:MAPA},{l:'Ver la cartografía de la zona (PDF)', href:PDF[k]},
               ...(z.soloHgo ? [] : [{l:'Consultar más instrumentos de planeación (Biblioteca digital)', href:BIBLIOTECA}])] };
  });
});

/* ---------------- D · Cierre ---------------- */
NODOS.D = { t:'D · Cerrar chat', grupo:'D', src:['(pie de página del sitio)'],
  m:['¡Gracias por visitar Metrópoli Hidalgo!',
     'Si necesitas más información, comunícate con la Coordinación General de Planeación y Proyectos, Dirección General de Desarrollo Regional y Metropolitano:<br>Tel. 771 717 6000 ext. 6410<br>cg.planeacion@hidalgo.gob.mx'],
  o:[{l:'Cerrar chat', act:'close'},{l:'Volver al menú', to:'MENU'}] };

export { ZONAS as chatZones, NODOS as chatNodes };

export function getChatPage(pathname = '/') {
  return PAGINAS.find(page => page.match(pathname));
}

