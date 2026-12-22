/*
 * marcajes.js — Patrones rítmicos por estilo para el Metrónomo de estilos (los 20 más escuchados).
 * (Mismo formato que el metrónomo flamenco: el objeto global se sigue llamando FlamencoMarcajes
 *  y cada estilo ocupa el lugar de un «palo».)
 *
 * window.FlamencoMarcajes[estilo] = [ marcaje, ... ]
 *   marcaje = {
 *     id, nombre, nivel (1 básico .. 3 avanzado), uso ('estudio' | 'cante' = con voz | 'baile' = con banda),
 *     descripcion, pulsosPorCompas, subdivision,
 *     pistas: { instrumento: [vel 0..1, ...] },   // longitud = pulsosPorCompas * subdivision
 *     acentos: [n.º de pulso, ...]
 *   }
 * Instrumentos: ver FlamencoSonidos.CATALOGO en sonidos.js.
 *
 * Metadatos (no enumerables): FlamencoMarcajes.info[estilo] = { nombre, estado, grupo, cuenta, bpm: {min, max, defecto}, nota }
 *   bpm = tiempos por minuto como en cualquier metrónomo, con la escritura habitual de cada estilo:
 *   negra en 4/4, 3/4 y 2/4; blanca en la rumba; negra con puntillo en 6/8 y 12/8.
 *   info[estilo].pulsosPorTiempo (por defecto 1) = pulsos de la rejilla que caben en un tiempo del metrónomo;
 *   el motor suena a bpm × pulsosPorTiempo pulsos por minuto. FlamencoMarcajes.pulsosPorTiempo(estilo), figuraTiempo(estilo).
 *
 * Notación de los patrones: X = 1 (acento)   x = 0.7   o = 0.4 (suave)   . = silencio   espacios y | se ignoran
 * Cada grupo separado por espacios es un pulso.
 */
(function (global) {
  'use strict';

  const VALORES = { X: 1, x: 0.7, o: 0.4, '.': 0 };

  function parse(patron, longitud, donde) {
    const limpio = patron.replace(/[\s|]/g, '');
    if (limpio.length !== longitud) {
      throw new Error(`marcajes.js: ${donde} mide ${limpio.length} y debería medir ${longitud}`);
    }
    return [...limpio].map(c => {
      if (!(c in VALORES)) throw new Error(`marcajes.js: carácter '${c}' en ${donde}`);
      return VALORES[c];
    });
  }

  function marcaje(estilo, def) {
    const largo = def.pulsosPorCompas * def.subdivision;
    const pistas = {};
    Object.keys(def.pistas).forEach(k => {
      pistas[k] = parse(def.pistas[k], largo, `${estilo}/${def.id}/${k}`);
    });
    return Object.assign({}, def, { pistas });
  }
  // E(estilo, pulsos, subdivision, [defs]): los ids se escriben sin el estilo delante
  const E = (estilo, n, sub, defs) => defs.map(d => marcaje(estilo, Object.assign(
    { pulsosPorCompas: n, subdivision: sub }, d, { id: estilo + '-' + d.id })));

  // Notación: cada grupo es un tiempo; con subdivisión 4, cada carácter es una semicorchea.
  // B = bombo, etc. Ver CATALOGO en sonidos.js para los nombres de instrumento.

  // ======================= POP (4/4, semicorcheas) =======================
  const pop = E('pop', 4, 4, [
    { id: 'basico', nombre: 'Bombo y caja', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en el 1 y el 3 y caja en el 2 y el 4: el esqueleto de casi toda la música pop.',
      pistas: { bombo: 'X... .... X... ....', caja: '.... X... .... X...' } },
    { id: 'charles', nombre: 'Pop básico con charles', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Lo mismo con el charles en corcheas: el ritmo que hay que tener en las manos antes que ningún otro.',
      pistas: { bombo: 'X... .... X... ....', caja: '.... X... .... X...', charles: 'x.o. x.o. x.o. x.o.' } },
    { id: 'voz', nombre: 'Pop para cantar', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Bombo suave, aro en el 2 y el 4 y shaker en semicorcheas: deja todo el sitio a la voz.',
      pistas: { bombo: 'x... .... x... ....', aro: '.... x... .... x...', shaker: 'xooo xooo xooo xooo' } },
    { id: 'actual', nombre: 'Pop de hoy', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Bombo con su empujón antes del 3, caja y clap juntos en el 2 y el 4 y charles en corcheas.',
      pistas: { bombo: 'X... ...o X.x. ....', caja: '.... X... .... X...', clap: '.... x... .... x...', charles: 'x.o. x.o. x.o. x.o.' } },
    { id: 'estribillo', nombre: 'Estribillo con ride', nivel: 3, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'Para el estribillo: crash al principio, ride en corcheas y el bombo más movido.',
      pistas: { bombo: 'X... ..x. X... ..x.', caja: '.... X... .... X...', ride: 'x.o. x.o. x.o. x.o.', crash: 'X... .... .... ....' } },
  ]);

  // ======================= ROCK (4/4, corcheas) =======================
  const rock = E('rock', 4, 2, [
    { id: 'basico', nombre: 'Rock básico', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en el 1 y el 3, caja en el 2 y el 4 y charles en corcheas: el ritmo de rock de toda la vida.',
      pistas: { bombo: 'X. .. x. ..', caja: '.. X. .. X.', charles: 'xo xo xo xo' } },
    { id: 'negras', nombre: 'Charles a negras', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Más sencillo: el charles solo en los tiempos. Para empezar o para tempos muy rápidos.',
      pistas: { bombo: 'X. .. x. ..', caja: '.. X. .. X.', charles: 'x. x. x. x.' } },
    { id: 'voz', nombre: 'Rock suave', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Aro en lugar de caja y charles suave: para estrofas o versiones acústicas.',
      pistas: { bombo: 'X. .. x. ..', aro: '.. x. .. x.', charles: 'o. o. o. o.' } },
    { id: 'empuje', nombre: 'Rock con bombo empujado', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Un bombo de más en el «y» del 2 que empuja el compás hacia el 3.',
      pistas: { bombo: 'X. .x X. ..', caja: '.. X. .. X.', charles: 'xo xo xo xo' } },
    { id: 'ride', nombre: 'Estribillo en el ride', nivel: 2, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'Crash en el 1 y ride en corcheas: el estribillo que sube.',
      pistas: { bombo: 'X. .x X. ..', caja: '.. X. .. X.', ride: 'xo xo xo xo', crash: 'X. .. .. ..' } },
    { id: 'toms', nombre: 'Toms (ritmo tribal)', nivel: 3, uso: 'baile', acentos: [1, 3],
      descripcion: 'El tom grave lleva el ritmo con la caja en el 2 y el 4: el rock más tribal.',
      pistas: { tomGrave: 'X. .x x. .x', tomAgudo: '.. .. .. x.', caja: '.. X. .. X.' } },
  ]);

  // ======================= HIP HOP (boom bap) =======================
  const hipHop = E('hipHop', 4, 4, [
    { id: 'simple', nombre: 'Bombo y caja', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'El «boom» del bombo y el «bap» de la caja en el 2 y el 4.',
      pistas: { bombo: 'X... .... X.x. ....', caja: '.... X... .... X...' } },
    { id: 'boombap', nombre: 'Boom bap', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'El hip hop de los noventa: bombo sincopado, caja seca y charles en corcheas.',
      pistas: { bombo: 'X... ...x ..X. ....', caja: '.... X... .... X...', charles: 'x.o. x.o. x.o. x.o.' } },
    { id: 'voz', nombre: 'Base para rapear', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Pocos golpes y bien puestos, con clap en vez de caja: el hueco es para la letra.',
      pistas: { bombo: 'X... ...x ..X. ....', clap: '.... x... .... x...', charles: 'o.o. o.o. o.o. o.o.' } },
    { id: 'lofi', nombre: 'Lo-fi para estudiar', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Suave y perezoso: aro en el 2 y el 4 y shaker muy bajito.',
      pistas: { bombo: 'x... ..o. ..x. ....', aro: '.... x... .... x...', shaker: 'o.o. o.o. o.o. o.o.' } },
    { id: 'palmas', nombre: 'Con palmas y pandereta', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'El boom bap con palmas en el 2 y el 4 y la pandereta en los contratiempos.',
      pistas: { bombo: 'X... ...x ..X. ....', palmaClara: '.... X... .... X...', pandero: '..o. ..o. ..o. ..o.' } },
    { id: 'oldSchool', nombre: 'Old school con 808', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'Caja de ritmos de los ochenta: bombo 808, clap y charles en semicorcheas.',
      pistas: { bombo808: 'X... .... ..X. ...x', clap: '.... X... .... X...', charles: 'xoxo xoxo xoxo xoxo' } },
  ]);

  // ======================= TRAP (a medio tiempo: la caja cae en el 3) =======================
  const trap = E('trap', 4, 4, [
    { id: 'basico', nombre: '808 y clap en el 3', nivel: 1, uso: 'estudio', acentos: [1, 3],
      descripcion: 'Lo mínimo del trap: el 808 en el 1 y el clap en el 3. Se siente a la mitad de velocidad.',
      pistas: { bombo808: 'X... .... .... ....', clap: '.... .... X... ....' } },
    { id: 'charles', nombre: 'Charles en semicorcheas', nivel: 1, uso: 'estudio', acentos: [1, 3],
      descripcion: 'Añade el charles corriendo en semicorcheas: la marca del trap.',
      pistas: { bombo808: 'X... .... .... ..x.', clap: '.... .... X... ....', charles: 'xooo xooo xooo xooo' } },
    { id: 'voz', nombre: 'Para cantar o rapear', nivel: 2, uso: 'cante', acentos: [1, 3],
      descripcion: 'El 808 largo, chasquido en el 3 y charles suave en corcheas.',
      pistas: { bombo808: 'X... .... .... ....', chasquido: '.... .... X... ....', charles: 'o.o. o.o. o.o. o.o.' } },
    { id: 'completo', nombre: 'Trap completo', nivel: 2, uso: 'baile', acentos: [1, 3],
      descripcion: 'Bombo sincopado, clap en el 3, redoble de charles en el 3 y un charles abierto al final.',
      pistas: { bombo808: 'X... ..x. .... .x..', clap: '.... .... X... ....', charles: 'xoxo xoxo xxxx xo..', charlesAbierto: '.... .... .... ..o.' } },
    { id: 'drill', nombre: 'Drill', nivel: 3, uso: 'baile', acentos: [1, 3],
      descripcion: 'El primo oscuro del trap: charles a saltos, clap en el 3 y un golpe más justo antes del 1.',
      pistas: { bombo808: 'X... .... ..x. ....', clap: '.... .... X... ..x.', charles: 'x..x ..x. x..x ..x.' } },
  ]);

  // ======================= REGUETÓN (dembow) =======================
  const reggaeton = E('reggaeton', 4, 4, [
    { id: 'dembow', nombre: 'Dembow', nivel: 1, uso: 'estudio', acentos: [1, 3],
      descripcion: 'Bombo en cada tiempo y la caja en el «pum-pá… pá» del dembow.',
      pistas: { bombo: 'X... x... X... x...', caja: '...X ..X. ...X ..X.' } },
    { id: 'palmas', nombre: 'Dembow con palmas', nivel: 1, uso: 'estudio', acentos: [1, 3],
      descripcion: 'El mismo dembow con palmas en lugar de caja: para practicarlo con las manos.',
      pistas: { bombo: 'X... x... X... x...', palmaClara: '...X ..X. ...X ..X.' } },
    { id: 'voz', nombre: 'Reguetón para cantar', nivel: 2, uso: 'cante', acentos: [1, 3],
      descripcion: 'Bombo suave, aro en el dembow y shaker en corcheas.',
      pistas: { bombo: 'x... o... x... o...', aro: '...x ..x. ...x ..x.', shaker: 'o.o. o.o. o.o. o.o.' } },
    { id: 'completo', nombre: 'Reguetón completo', nivel: 2, uso: 'baile', acentos: [1, 3],
      descripcion: 'Bombo, caja y clap en el dembow y charles en los contratiempos.',
      pistas: { bombo: 'X... x... X... x...', caja: '...X ..X. ...X ..X.', clap: '...x ..x. ...x ..x.', charles: '..x. ..x. ..x. ..x.' } },
    { id: 'perreo', nombre: 'Perreo con toms', nivel: 3, uso: 'baile', acentos: [1, 3],
      descripcion: 'El dembow con 808 y un relleno de toms al final del compás.',
      pistas: { bombo808: 'X... x... X... x...', caja: '...X ..X. ...X ..X.', tomAgudo: '.... .... .... .x..', tomGrave: '.... .... .... ...x' } },
  ]);

  // ======================= EDM Y HOUSE (bombo a negras) =======================
  const edm = E('edm', 4, 4, [
    { id: 'cuatro', nombre: 'Bombo a negras', nivel: 1, uso: 'estudio', acentos: [1, 2, 3, 4],
      descripcion: 'Un bombo en cada tiempo («four on the floor»): la base de toda la música de baile.',
      pistas: { bombo: 'X... x... x... x...' } },
    { id: 'house', nombre: 'House', nivel: 1, uso: 'estudio', acentos: [1, 2, 3, 4],
      descripcion: 'Bombo en cada tiempo, clap en el 2 y el 4 y charles abierto en los contratiempos.',
      pistas: { bombo: 'X... X... X... X...', clap: '.... X... .... X...', charlesAbierto: '..x. ..x. ..x. ..x.' } },
    { id: 'voz', nombre: 'Deep house suave', nivel: 2, uso: 'cante', acentos: [1, 2, 3, 4],
      descripcion: 'El house a media luz: todo suave para cantar encima.',
      pistas: { bombo: 'x... x... x... x...', clap: '.... o... .... o...', charlesAbierto: '..o. ..o. ..o. ..o.' } },
    { id: 'completo', nombre: 'Pista llena', nivel: 2, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'House con shaker en semicorcheas y el charles cerrado en los tiempos.',
      pistas: { bombo: 'X... X... X... X...', clap: '.... X... .... X...', charlesAbierto: '..x. ..x. ..x. ..x.', shaker: 'oxoo oxoo oxoo oxoo' } },
    { id: 'subida', nombre: 'Subida (antes del drop)', nivel: 3, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'La caja se va apretando dentro del compás hasta el siguiente 1, como antes del drop.',
      pistas: { bombo: 'X... X... X... X...', caja: 'o.o. o.o. xxxx XXXX' } },
  ]);

  // ======================= R&B =======================
  const rnb = E('rnb', 4, 4, [
    { id: 'chasquidos', nombre: 'Chasquidos en el 2 y el 4', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en el 1 y el 3 y chasquidos de dedos en el 2 y el 4: el R&B más desnudo.',
      pistas: { bombo: 'X... .... X... ....', chasquido: '.... X... .... X...' } },
    { id: 'basico', nombre: 'R&B básico', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo que se adelanta al 3, caja en el 2 y el 4.',
      pistas: { bombo: 'X... .... ..x. ....', caja: '.... X... .... X...' } },
    { id: 'actual', nombre: 'R&B de hoy', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Bombo sincopado, chasquido en el 2 y el 4 y charles suave en semicorcheas.',
      pistas: { bombo: 'X... ...x ..x. ....', chasquido: '.... X... .... X...', charles: 'xooo xooo xooo xooo' } },
    { id: 'noventa', nombre: 'R&B de los noventa', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Bombo con rebote, caja seca y charles en corcheas.',
      pistas: { bombo: 'X..x ..x. ..x. ....', caja: '.... X... .... X...', charles: 'x.x. x.x. x.x. x.x.' } },
    { id: 'neoSoul', nombre: 'Neo soul', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'Aro en vez de caja, notas fantasma y un bombo que llega tarde.',
      pistas: { bombo: 'X... ...x ..x. ...x', aro: '.... X..o .... X..o', charles: 'x.ox x.ox x.ox x.ox' } },
  ]);

  // ======================= COUNTRY =======================
  const country = E('country', 4, 2, [
    { id: 'basico', nombre: 'Bum-chas', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en el 1 y el 3 y caja en el 2 y el 4: el country de siempre.',
      pistas: { bombo: 'X. .. x. ..', caja: '.. x. .. x.' } },
    { id: 'voz', nombre: 'Country para cantar', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Aro en el 2 y el 4 y la guitarra apagando en los contratiempos.',
      pistas: { bombo: 'X. .. x. ..', aro: '.. x. .. x.', rasgueoApagado: '.o .o .o .o' } },
    { id: 'dosPasos', nombre: 'Two-step (para bailar)', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'El ritmo del baile en pareja: bombo en los fuertes, caja en los débiles y charles en corcheas.',
      pistas: { bombo: 'X. .. X. ..', caja: '.. X. .. X.', charles: 'xo xo xo xo' } },
    { id: 'tren', nombre: 'Ritmo de tren', nivel: 3, uso: 'baile', acentos: [2, 4], subdivision: 4,
      descripcion: 'Escobillas en semicorcheas con el 2 y el 4 marcados: suena a locomotora.',
      pistas: { bombo: 'X... .... X... ....', escobilla: 'xoxo Xoxo xoxo Xoxo' } },
    { id: 'pop', nombre: 'Country pop de hoy', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'El country de las listas: clap en el 2 y el 4 y bombo que empuja.',
      pistas: { bombo: 'X. .x X. ..', clap: '.. X. .. X.', charles: 'xo xo xo xo' } },
  ]);

  // ======================= AFROBEATS =======================
  const afrobeats = E('afrobeats', 4, 4, [
    { id: 'palmas', nombre: 'Palmas en 3-3-2', nivel: 1, uso: 'estudio', acentos: [1, 3],
      descripcion: 'Las palmas en el tresillo 3-3-2 que sostiene el afrobeats.',
      pistas: { palmaClara: 'X..x ..x. X..x ..x.' } },
    { id: 'basico', nombre: 'Afrobeats básico', nivel: 1, uso: 'estudio', acentos: [1, 3],
      descripcion: 'Bombo en 3-3-2 y clap en el 2 y el 4.',
      pistas: { bombo: 'X..x ..x. X..x ..x.', clap: '.... X... .... X...' } },
    { id: 'voz', nombre: 'Afrobeats para cantar', nivel: 2, uso: 'cante', acentos: [1, 3],
      descripcion: 'Bombo suave en 3-3-2, aro en el 2 y el 4 y shaker bajito.',
      pistas: { bombo: 'x..o ..o. x..o ..o.', aro: '.... x... .... x...', shaker: 'oooo oooo oooo oooo' } },
    { id: 'completo', nombre: 'Afrobeats completo', nivel: 2, uso: 'baile', acentos: [1, 3],
      descripcion: 'Con shaker en semicorcheas y el aro bailando a contratiempo.',
      pistas: { bombo: 'X..x ..x. X..x ..x.', clap: '.... X... .... X...', shaker: 'xoox xoox xoox xoox', aro: '..x. .... ..x. ..x.' } },
    { id: 'amapiano', nombre: 'Amapiano', nivel: 3, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'El primo sudafricano: bombo a negras, tom grave a saltos y shaker.',
      pistas: { bombo: 'X... X... X... X...', tomGrave: 'x..x ..x. ..x. x...', clap: '.... X... .... X...', shaker: 'oxox oxox oxox oxox' } },
  ]);

  // ======================= K-POP =======================
  const kpop = E('kpop', 4, 4, [
    { id: 'basico', nombre: 'Bombo a negras y clap', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'La base de baile del K-pop: bombo en cada tiempo y clap en el 2 y el 4.',
      pistas: { bombo: 'X... X... X... X...', clap: '.... X... .... X...' } },
    { id: 'voz', nombre: 'Verso suave', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Para la estrofa: poco bombo, chasquidos y shaker.',
      pistas: { bombo: 'X... .... ..x. ....', chasquido: '.... X... .... X...', shaker: 'o.o. o.o. o.o. o.o.' } },
    { id: 'coreo', nombre: 'Coreografía', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Golpes muy marcados para bailar: caja y clap juntos y crash al empezar.',
      pistas: { bombo: 'X... ..x. X.x. ....', caja: '.... X... .... X...', clap: '.... x... .... x...', charles: 'x.x. x.x. x.x. x.x.', crash: 'X... .... .... ....' } },
    { id: 'drop', nombre: 'Drop del estribillo', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'El estribillo electrónico: 808 sincopado, clap y charles a ráfagas.',
      pistas: { bombo808: 'X... ..x. ..x. x...', clap: '.... X... .... X...', charles: 'xxxx xoxo xxxx xoxo' } },
  ]);

  // ======================= FUNK =======================
  const funk = E('funk', 4, 4, [
    { id: 'basico', nombre: 'Funk básico', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo sincopado, caja en el 2 y el 4 y charles en corcheas.',
      pistas: { bombo: 'X... ..x. ..x. ....', caja: '.... X... .... X...', charles: 'x.x. x.x. x.x. x.x.' } },
    { id: 'guitarra', nombre: 'Con guitarra apagada', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'La guitarra rascando cuerdas apagadas a contratiempo, sobre un ritmo sencillo.',
      pistas: { bombo: 'X... .... ..x. ....', caja: '.... X... .... X...', rasgueoApagado: '.x.x .x.x .x.x .x.x' } },
    { id: 'semis', nombre: 'Funk en semicorcheas', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Charles en semicorcheas y notas fantasma de caja: el funk de los setenta.',
      pistas: { bombo: 'X... ..x. ..X. .x..', caja: '.... X..o .o.. X...', charles: 'xoxo xoxo xoxo xoxo' } },
    { id: 'break', nombre: 'Break de funk', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'Un break lleno de notas fantasma, de los que se han sampleado mil veces.',
      pistas: { bombo: 'X.x. ..x. ..x. .x..', caja: '.... X..o .o.o X..o', charles: 'x.x. x.x. x.x. x.x.' } },
    { id: 'cencerro', nombre: 'Funk con cencerro', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'El cencerro a negras por encima del groove.',
      pistas: { bombo: 'X... ..x. ..x. ....', caja: '.... X... .... X...', cencerro: 'x... x... x... x...' } },
  ]);

  // ======================= DISCO =======================
  const disco = E('disco', 4, 4, [
    { id: 'basico', nombre: 'Bombo a negras y caja', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en cada tiempo y caja en el 2 y el 4.',
      pistas: { bombo: 'X... X... X... X...', caja: '.... X... .... X...' } },
    { id: 'abierto', nombre: 'Charles abierto a contratiempo', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'El «chis» del charles abierto en cada «y»: el sonido de la música disco.',
      pistas: { bombo: 'X... X... X... X...', caja: '.... X... .... X...', charles: 'x... x... x... x...', charlesAbierto: '..x. ..x. ..x. ..x.' } },
    { id: 'voz', nombre: 'Disco para cantar', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Todo más suave, con aro y el charles abierto bajito.',
      pistas: { bombo: 'X... x... x... x...', aro: '.... x... .... x...', charlesAbierto: '..o. ..o. ..o. ..o.' } },
    { id: 'completo', nombre: 'Disco con pandereta', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Charles en semicorcheas, pandereta y clap en el 2 y el 4.',
      pistas: { bombo: 'X... X... X... X...', caja: '.... X... .... X...', charles: 'xoxo xoxo xoxo xoxo', pandero: '.... X... .... X...' } },
    { id: 'nuDisco', nombre: 'Nu disco', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'La disco de hoy: clap, shaker y cencerro a contratiempo.',
      pistas: { bombo: 'X... X... X... X...', clap: '.... X... .... X...', shaker: 'oxox oxox oxox oxox', cencerro: '..x. .... ..x. ..x.' } },
  ]);

  // ======================= REGGAE (corcheas en tresillo) =======================
  const reggae = E('reggae', 4, 3, [
    { id: 'skank', nombre: 'Guitarra en el 2 y el 4', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'El acorde cortado (skank) en el 2 y el 4, con el bombo en el 3.',
      pistas: { rasgueoApagado: '... X.. ... X..', bombo: '... ... x.. ...' } },
    { id: 'oneDrop', nombre: 'One drop', nivel: 1, uso: 'estudio', acentos: [3],
      descripcion: 'El bombo y el aro caen juntos SOLO en el 3; el 1 queda vacío. El ritmo de Jamaica.',
      pistas: { bombo: '... ... X.. ...', aro: '... ... X.. ...', charles: 'x.o x.o x.o x.o' } },
    { id: 'voz', nombre: 'One drop para cantar', nivel: 2, uso: 'cante', acentos: [3],
      descripcion: 'El one drop suave con la guitarra en el 2 y el 4.',
      pistas: { bombo: '... ... x.. ...', aro: '... ... x.. ...', rasgueoApagado: '... x.. ... x..' } },
    { id: 'rockers', nombre: 'Rockers', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Bombo en cada tiempo, aro en el 2 y el 4 y la guitarra cortando.',
      pistas: { bombo: 'X.. x.. X.. x..', aro: '... x.. ... X..', charles: 'x.o x.o x.o x.o', rasgueoApagado: '... x.. ... x..' } },
    { id: 'steppers', nombre: 'Steppers', nivel: 3, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'Bombo a negras sin parar, aro solo en el 3 y charles en los contratiempos.',
      pistas: { bombo: 'X.. X.. X.. X..', aro: '... ... X.. ...', charles: '..x ..x ..x ..x' } },
  ]);

  // ======================= METAL =======================
  const metal = E('metal', 4, 4, [
    { id: 'basico', nombre: 'Metal básico', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo y caja con el charles en corcheas, para coger el tempo.',
      pistas: { bombo: 'X... .... X... ....', caja: '.... X... .... X...', charles: 'x.x. x.x. x.x. x.x.' } },
    { id: 'pesado', nombre: 'Medio tiempo pesado', nivel: 2, uso: 'cante', acentos: [1, 3],
      descripcion: 'La caja solo en el 3 y el charles abierto a negras: lento y pesado.',
      pistas: { bombo: 'X... ..x. .... ....', caja: '.... .... X... ....', charlesAbierto: 'x... x... x... x...' } },
    { id: 'galope', nombre: 'Galope', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Bombo en «ta-taca» en cada tiempo: el galope del heavy clásico.',
      pistas: { bombo: 'X.xx X.xx X.xx X.xx', caja: '.... X... .... X...', charles: 'x... x... x... x...' } },
    { id: 'doble', nombre: 'Doble bombo', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'El doble pedal en semicorcheas sin parar, con ride a negras.',
      pistas: { bombo: 'Xxxx Xxxx Xxxx Xxxx', caja: '.... X... .... X...', ride: 'x... x... x... x...', crash: 'X... .... .... ....' } },
    { id: 'blast', nombre: 'Blast beat', nivel: 3, uso: 'baile', acentos: [1],
      descripcion: 'Bombo y caja alternándose a toda velocidad: el metal extremo.',
      pistas: { bombo: 'X.x. x.x. x.x. x.x.', caja: '.x.x .x.x .x.x .x.x', crash: 'X... .... .... ....' } },
  ]);

  // ======================= PUNK =======================
  const punk = E('punk', 4, 2, [
    { id: 'basico', nombre: 'Punk básico', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo y caja de rock, rápido y sin adornos.',
      pistas: { bombo: 'X. .. X. ..', caja: '.. X. .. X.', charles: 'x. x. x. x.' } },
    { id: 'popPunk', nombre: 'Pop punk', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Charles abierto en cada tiempo y un bombo de más en el «y» del 2.',
      pistas: { bombo: 'X. .x X. ..', caja: '.. X. .. X.', charlesAbierto: 'x. x. x. x.' } },
    { id: 'skate', nombre: 'Skate punk', nivel: 2, uso: 'baile', acentos: [1, 2, 3, 4],
      descripcion: 'Bombo en cada tiempo y caja en cada «y»: el «chunda-chunda» rapidísimo.',
      pistas: { bombo: 'X. X. X. X.', caja: '.X .X .X .X', ride: 'x. x. x. x.' } },
    { id: 'dBeat', nombre: 'D-beat', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'El bombo cae en el 1, el «y» del 2, el 3 y el «y» del 4, con crash a negras.',
      pistas: { bombo: 'X. .x X. .x', caja: '.. X. .. X.', crash: 'x. x. x. x.' } },
  ]);

  // ======================= DRUM AND BASS =======================
  const dnb = E('dnb', 4, 4, [
    { id: 'basico', nombre: 'Dos pasos', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en el 1 y en el «y» del 3 y caja en el 2 y el 4, muy rápido.',
      pistas: { bombo: 'X... .... ..X. ....', caja: '.... X... .... X...' } },
    { id: 'liquid', nombre: 'Liquid suave', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Los dos pasos con aro y shaker: el drum and bass más melódico.',
      pistas: { bombo: 'x... .... ..x. ....', aro: '.... x... .... x...', shaker: 'xoxo xoxo xoxo xoxo' } },
    { id: 'completo', nombre: 'Drum and bass completo', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Dos pasos con charles en corcheas y un charles abierto al final.',
      pistas: { bombo: 'X... .... ..X. ....', caja: '.... X... .... X...', charles: 'x.x. x.x. x.x. x.x.', charlesAbierto: '.... .... .... ..o.' } },
    { id: 'break', nombre: 'Break troceado', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'Un break de funk acelerado y troceado, lleno de notas fantasma.',
      pistas: { bombo: 'X.X. .... ..XX ....', caja: '.... X..o .o.o X..o', charles: 'x.x. x.x. x.x. x.x.' } },
  ]);

  // ======================= JAZZ (swing, corcheas en tresillo) =======================
  const jazz = E('jazz', 4, 3, [
    { id: 'ride', nombre: 'Ride de swing', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'El «ding, ding-ga-ding» del ride y el charles con el pie en el 2 y el 4.',
      pistas: { ride: 'x.. x.x x.. x.x', charlesPie: '... X.. ... X..' } },
    { id: 'negras', nombre: 'Bombo suave a negras', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Añade el bombo muy suave en cada tiempo, como hacían los bateristas de swing.',
      pistas: { ride: 'x.. x.x x.. x.x', charlesPie: '... X.. ... X..', bombo: 'o.. o.. o.. o..' } },
    { id: 'escobillas', nombre: 'Escobillas', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Escobillas en swing para baladas y voces: casi un susurro.',
      pistas: { escobilla: 'x.o X.o x.o X.o', charlesPie: '... x.. ... x..' } },
    { id: 'aDos', nombre: 'A dos (two feel)', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'El bombo solo en el 1 y el 3: el compás respira a la mitad.',
      pistas: { ride: 'x.. x.x x.. x.x', charlesPie: '... X.. ... X..', bombo: 'x.. ... x.. ...' } },
    { id: 'comping', nombre: 'Con caja (comping)', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'La caja contesta a contratiempo sobre el ride, como en un combo.',
      pistas: { ride: 'x.. x.x x.. x.x', charlesPie: '... X.. ... X..', caja: '..o ... ..x ..o', bombo: 'o.. ... ... ..o' } },
  ]);

  // ======================= BLUES (shuffle) =======================
  const blues = E('blues', 4, 3, [
    { id: 'palmas', nombre: 'Palmas en el 2 y el 4', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Pie en el 1 y el 3 y palmas en el 2 y el 4.',
      pistas: { bombo: 'X.. ... X.. ...', palmaClara: '... X.. ... X..' } },
    { id: 'shuffle', nombre: 'Shuffle', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'El charles en largo-corto: el balanceo del blues.',
      pistas: { charles: 'x.x x.x x.x x.x', bombo: 'X.. ... x.. ...', caja: '... X.. ... X..' } },
    { id: 'lento', nombre: 'Blues lento', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Las tres corcheas de cada tiempo en el ride y aro en el 2 y el 4.',
      pistas: { ride: 'xoo xoo xoo xoo', bombo: 'X.. ... x.. ...', aro: '... x.. ... x..' } },
    { id: 'rockAndRoll', nombre: 'Rock and roll', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'El shuffle de los cincuenta con el ride y la caja bien fuerte.',
      pistas: { bombo: 'X.. ..x X.. ..x', caja: '... X.. ... X..', ride: 'x.x x.x x.x x.x' } },
    { id: 'texas', nombre: 'Texas shuffle', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'La caja también hace el largo-corto, con el 2 y el 4 marcados.',
      pistas: { caja: 'x.o X.o x.o X.o', bombo: 'X.. x.. X.. x..', charlesPie: '... x.. ... x..' } },
  ]);

  // ======================= SOUL Y MOTOWN =======================
  const soul = E('soul', 4, 4, [
    { id: 'basico', nombre: 'Soul básico', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Bombo en el 1 y el 3 y caja con pandereta en el 2 y el 4.',
      pistas: { bombo: 'X... .... X... ....', caja: '.... X... .... X...', pandero: '.... X... .... X...' } },
    { id: 'motown', nombre: 'Motown (caja a negras)', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'La caja y la pandereta en los cuatro tiempos, más fuertes en el 2 y el 4: el sonido de Detroit.',
      pistas: { bombo: 'X... .... X.x. ....', caja: 'x... X... x... X...', pandero: 'x... X... x... X...' } },
    { id: 'balada', nombre: 'Balada soul', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Lenta y con aro, para cantar con todo el alma.',
      pistas: { bombo: 'X... .... ..x. ....', aro: '.... x... .... x...', charles: 'o.o. o.o. o.o. o.o.' } },
    { id: 'palmas', nombre: 'Palmas y pandereta', nivel: 2, uso: 'baile', acentos: [2, 4],
      descripcion: 'Palmas en el 2 y el 4 y la pandereta en corcheas.',
      pistas: { bombo: 'X... .... X... ....', palmaClara: '.... X... .... X...', pandero: 'x.o. x.o. x.o. x.o.' } },
    { id: 'southern', nombre: 'Soul sureño', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'Bombo que se adelanta, caja seca y charles en corcheas: el soul de Memphis.',
      pistas: { bombo: 'X... ..x. ..x. ....', caja: '.... X... .... X...', charles: 'x.x. x.x. x.x. x.x.' } },
  ]);

  // ======================= GOSPEL (12/8) =======================
  const gospel = E('gospel', 4, 3, [
    { id: 'palmas', nombre: 'Palmas en el 2 y el 4', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Pie en el 1 y el 3 y palmas del coro en el 2 y el 4.',
      pistas: { bombo: 'X.. ... X.. ...', palmaClara: '... X.. ... X..' } },
    { id: 'tresillos', nombre: 'Tresillos', nivel: 1, uso: 'estudio', acentos: [2, 4],
      descripcion: 'Las tres corcheas de cada tiempo en el charles: el balanceo del 12/8.',
      pistas: { charles: 'xoo xoo xoo xoo', bombo: 'X.. ... X.. ...', caja: '... X.. ... X..' } },
    { id: 'coro', nombre: 'Para el coro', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Aro suave y pandereta en tresillos: deja cantar al coro.',
      pistas: { bombo: 'X.. ... x.. ...', aro: '... x.. ... x..', pandero: 'xoo xoo xoo xoo' } },
    { id: 'balada', nombre: 'Balada gospel', nivel: 2, uso: 'cante', acentos: [2, 4],
      descripcion: 'Lenta: chasquidos en el 2 y el 4 y el bombo que prepara el siguiente compás.',
      pistas: { bombo: 'X.. ... x.. ..o', chasquido: '... X.. ... X..' } },
    { id: 'shout', nombre: 'Shout', nivel: 3, uso: 'baile', acentos: [2, 4],
      descripcion: 'El gospel que se levanta de la silla: bombo y caja sin parar y palmas en el 2 y el 4.',
      pistas: { bombo: 'X.x X.. X.x X..', caja: '..x X.x ..x X.x', palmaClara: '... X.. ... X..', pandero: 'xoo xoo xoo xoo' } },
  ]);

  const FlamencoMarcajes = {
    pop, rock, hipHop, trap, reggaeton, edm, rnb, country,
    afrobeats, kpop, funk, disco, reggae, metal, punk, dnb,
    jazz, blues, soul, gospel,
  };

  Object.defineProperty(FlamencoMarcajes, 'info', {
    enumerable: false,
    value: {
      pop:       { nombre: 'Pop',          estado: 'listo', cuenta: 4, bpm: { min: 70,  max: 140, defecto: 110 },
                   nota: 'El estilo más escuchado del mundo. Bombo en el 1 y el 3 y caja en el 2 y el 4.' },
      rock:      { nombre: 'Rock',         estado: 'listo', cuenta: 4, bpm: { min: 70,  max: 190, defecto: 120 },
                   nota: 'Del rock clásico al de hoy: el golpe de caja en el 2 y el 4 manda.' },
      hipHop:    { nombre: 'Hip hop',      estado: 'listo', cuenta: 4, bpm: { min: 70,  max: 110, defecto: 90 },
                   nota: 'Boom bap: el bombo hace «boom» y la caja «bap» en el 2 y el 4.' },
      trap:      { nombre: 'Trap',         estado: 'listo', cuenta: 4, bpm: { min: 120, max: 170, defecto: 140 },
                   nota: 'Se cuenta rápido pero se siente a la mitad: el clap cae en el 3.' },
      reggaeton: { nombre: 'Reguetón',     estado: 'listo', cuenta: 4, bpm: { min: 80,  max: 105, defecto: 92 },
                   nota: 'El dembow: bombo en cada tiempo y la caja en el «pum-pá… pá».' },
      edm:       { nombre: 'EDM y house',  estado: 'listo', cuenta: 4, bpm: { min: 115, max: 135, defecto: 124 },
                   nota: 'Bombo en los cuatro tiempos y charles abierto a contratiempo.' },
      rnb:       { nombre: 'R&B',          estado: 'listo', cuenta: 4, bpm: { min: 60,  max: 110, defecto: 80 },
                   nota: 'Lento y sincopado, con chasquidos o caja en el 2 y el 4.' },
      country:   { nombre: 'Country',      estado: 'listo', cuenta: 4, bpm: { min: 80,  max: 200, defecto: 120 },
                   nota: 'El bum-chas: bombo en los fuertes y caja en los débiles.' },
      afrobeats: { nombre: 'Afrobeats',    estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 95, max: 120, defecto: 106 },
                   nota: 'De Nigeria y Ghana al mundo: el tresillo 3-3-2 en el bombo y las palmas.' },
      kpop:      { nombre: 'K-pop',        estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 95, max: 140, defecto: 120 },
                   nota: 'Pop de baile de Corea: golpes muy marcados para la coreografía.' },
      funk:      { nombre: 'Funk',         estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 85, max: 120, defecto: 100 },
                   nota: 'Todo gira alrededor del 1, con semicorcheas y notas fantasma.' },
      disco:     { nombre: 'Disco',        estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 110, max: 130, defecto: 120 },
                   nota: 'Bombo a negras y el charles abierto en cada «y».' },
      reggae:    { nombre: 'Reggae',       estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 60, max: 90, defecto: 74 },
                   nota: 'Corcheas en tresillo y el golpe en el 3 (one drop); la guitarra en el 2 y el 4.' },
      metal:     { nombre: 'Metal',        estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 80, max: 220, defecto: 150 },
                   nota: 'Del galope al doble bombo y el blast beat.' },
      punk:      { nombre: 'Punk',         estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 140, max: 240, defecto: 180 },
                   nota: 'Rápido y directo, en corcheas.' },
      dnb:       { nombre: 'Drum and bass', estado: 'listo', grupo: 'mas', cuenta: 4, bpm: { min: 160, max: 180, defecto: 174 },
                   nota: 'Breaks muy rápidos: bombo en el 1 y en el «y» del 3, caja en el 2 y el 4.' },
      jazz:      { nombre: 'Jazz (swing)', estado: 'listo', grupo: 'clasicos', cuenta: 4, bpm: { min: 80, max: 300, defecto: 140 },
                   nota: 'Corcheas en tresillo (swing): el ride lleva el tiempo y el pie cierra el charles en el 2 y el 4.' },
      blues:     { nombre: 'Blues',        estado: 'listo', grupo: 'clasicos', cuenta: 4, bpm: { min: 55, max: 160, defecto: 92 },
                   nota: 'Cada tiempo partido en largo-corto (shuffle).' },
      soul:      { nombre: 'Soul y Motown', estado: 'listo', grupo: 'clasicos', cuenta: 4, bpm: { min: 70, max: 140, defecto: 112 },
                   nota: 'La caja y la pandereta en el 2 y el 4 (o en los cuatro tiempos, como en Motown).' },
      gospel:    { nombre: 'Gospel',       estado: 'listo', grupo: 'clasicos', cuenta: 4, bpm: { min: 45, max: 90, defecto: 66 }, tiempo: 'negra con puntillo',
                   nota: 'En 12/8: cuatro tiempos partidos en tres, con palmas en el 2 y el 4.' },
    },
  });

  // Pulsos de la rejilla por cada tiempo del metrónomo (ver arriba) y nombre de esa figura
  Object.defineProperty(FlamencoMarcajes, 'pulsosPorTiempo', { enumerable: false,
    value: e => { const i = FlamencoMarcajes.info[e]; return (i && i.pulsosPorTiempo) || 1; } });
  Object.defineProperty(FlamencoMarcajes, 'figuraTiempo', { enumerable: false,
    value: e => { const i = FlamencoMarcajes.info[e]; return (i && i.tiempo) || 'negra'; } });

  // ---------- Marcajes generados para todos los estilos ----------
  // A partir de los acentos de cada estilo: pulso simple (aro), solo cajón, solo golpes en la tapa.
  (function () {
    const contra = sub => sub === 2 ? 1 : sub === 3 ? 2 : 2;     // paso del «y» dentro del tiempo (en tresillo, el último)
    Object.keys(FlamencoMarcajes).forEach(estilo => {
      const lista = FlamencoMarcajes[estilo];
      const ref = lista.find(m => m.uso === 'estudio') || lista[0];
      const n = ref.pulsosPorCompas, sub = ref.subdivision, largo = n * sub;
      const acentos = ref.acentos.slice();
      const esAcento = i => acentos.includes(i + 1);
      const vacia = () => new Array(largo).fill(0);
      const base = { pulsosPorCompas: n, subdivision: sub, acentos, uso: 'estudio' };
      const nombre = (FlamencoMarcajes.info[estilo] || {}).nombre || estilo;
      const contraTiempoFuerte = n === 4 && !acentos.includes(1);
      const nuevos = [];
      // 1) Pulso simple: un clic de aro en cada tiempo, el 1 más fuerte (el metrónomo de siempre)
      {
        const a = vacia();
        for (let i = 0; i < n; i++) a[i * sub] = i === 0 ? 1 : 0.55;
        nuevos.push({ id: estilo + '-clic', nombre: 'Clic: solo el pulso', nivel: 1,
          descripcion: 'Un golpe de aro en cada tiempo con el 1 más fuerte: el metrónomo de toda la vida, con el compás de ' + nombre + '.',
          pistas: { aro: a } });
      }
      // 2) Solo cajón
      {
        const ba = vacia(), ag = vacia();
        for (let i = 0; i < n; i++) {
          if (contraTiempoFuerte) { if (esAcento(i)) ag[i * sub] = 1; else ba[i * sub] = i === 0 ? 1 : 0.7; }
          else if (i === 0 || esAcento(i)) ba[i * sub] = i === 0 ? 1 : 0.7; else ag[i * sub] = 0.55;
          if (sub >= 2 && esAcento((i + 1) % n)) ag[i * sub + contra(sub)] = Math.max(ag[i * sub + contra(sub)], 0.4);
        }
        nuevos.push({ id: estilo + '-solo-cajon', nombre: 'Solo cajón', nivel: 1,
          descripcion: contraTiempoFuerte ? 'Solo cajón: grave en el 1 y el 3 y agudo fuerte en el 2 y el 4.'
            : 'Solo cajón: grave en los acentos de ' + nombre + ', agudo en los demás tiempos y un agudo suave antes de cada acento.',
          pistas: { cajonBajo: ba, cajonAgudo: ag } });
      }
      // 3) Solo palmas
      {
        const t = vacia();
        for (let i = 0; i < n; i++) t[i * sub] = i === 0 ? 1 : esAcento(i) ? 0.85 : 0.4;
        nuevos.push({ id: estilo + '-solo-palmas', nombre: 'Solo palmas', nivel: 1,
          descripcion: 'Solo palmas: fuertes en los acentos y suaves en el resto.',
          pistas: { palmaClara: t } });
      }
      nuevos.forEach(d => lista.push(Object.assign({}, base, d)));
    });
  })();

  // ---------- Compás en silencio (para secuencias) ----------
  (function () {
    Object.keys(FlamencoMarcajes).forEach(estilo => {
      const lista = FlamencoMarcajes[estilo];
      const ref = lista.find(m => m.uso === 'estudio') || lista[0];
      if (!ref) return;
      lista.push({ id: estilo + '-silencio', nombre: 'Compás en silencio', nivel: 2, uso: 'estudio', soloSecuencia: true,
        descripcion: 'No suena nada: el compás lo llevas tú. Se usa en secuencias, entre compases que sí suenan.',
        pulsosPorCompas: ref.pulsosPorCompas, subdivision: ref.subdivision, acentos: ref.acentos.slice(),
        pistas: { aro: new Array(ref.pulsosPorCompas * ref.subdivision).fill(0) } });
    });
  })();

  // Esta web no lleva jaleos ni voces: el jaleador nunca dice nada (el motor lo sigue llamando).
  function crearJaleador() { const f = () => null; f.reiniciar = () => {}; return f; }
  Object.defineProperty(FlamencoMarcajes, 'crearJaleador', { enumerable: false, value: crearJaleador });

  // ---------- Marcajes complejos (22-dic, pedido de Lito): 4 más en cada estilo que tenía 4 o menos ----------
  // Aquí solo van los golpes; nombres, descripciones y traducciones están en musica-comun/v1/metronomo/complejos.js.
  if (global.MusicaComplejos) global.MusicaComplejos.poner(FlamencoMarcajes, {
    kpop: [
      ['relleno',   { bombo: 'X..x ..x. ..x. ....', caja: '.o.. X..o .o.o X..o', charles: 'xoxo xoxo xoxo xoxx' }],
      ['cambiados', { charles: 'X..x ..x. .x.. x.x.', bombo808: 'X... .... ..x. ....', clap: '.... X... .... X...' }],
      ['completo',  { bombo: 'X..x ..x. X.x. ....', caja: '.... X... .... X...', clap: '.... x... .... x..x', charles: 'xoxo xoxo xoxo xo.o', charlesAbierto: '.... .... .... ..x.', shaker: '..o. ..o. ..o. ..o.' }],
      ['redoble',   { bombo: 'X..x ..x. X... ....', caja: '.... X... ..xx Xxxx', charles: 'x.x. x.x. x... ....', crash: 'X... .... .... ....' }],
    ],
    punk: [
      ['cruzado',   { bombo: 'X. X. X. X.', caja: '.x .x .x .X' }],
      ['cambiados', { crash: 'X. .x .. X.', bombo: 'X. .x .. X.', caja: '.. x. .x ..' }],
      ['remate',    { caja: '.. X. X. ..', bombo: 'X. .x X. ..', crash: 'x. x. X. ..' }],
      ['redoble',   { bombo: 'X. .x X. ..', caja: '.. X. .. XX', tomAgudo: '.. .. .x x.', tomGrave: '.. .. .. .x' }],
    ],
    dnb: [
      ['relleno',   { bombo: 'X... .... ..X. ....', caja: '..o. X..o .o.. X.oo', charles: 'x.o. x.o. x.o. x.o.' }],
      ['cambiados', { ride: 'X..x ..x. .x.. x.x.', bombo: 'X... .... ..X. ....', caja: '.... X... .... X...' }],
      ['completo',  { bombo: 'X.x. .... ..X. ....', caja: '.... X..o .o.. X..o', charles: 'x.x. x.x. x.x. x...', charlesAbierto: '.... .... .... ..x.', shaker: 'oxox oxox oxox oxox' }],
      ['redoble',   { bombo: 'X... .... ..X. ....', caja: '.... X..o .o.x Xxxx', charles: 'x.x. x.x. x.x. ....' }],
    ],
  });

  global.FlamencoMarcajes = FlamencoMarcajes;
})(typeof window !== 'undefined' ? window : globalThis);
