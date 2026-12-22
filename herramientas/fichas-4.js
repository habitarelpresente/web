/* Herramientas del Maletín · tanda 4: Creencias y perspectiva */
const SOMBREROS = ['Blanco · Datos', 'Rojo · Emociones', 'Negro · Riesgos', 'Amarillo · Beneficios', 'Verde · Creatividad'];
FICHAS.push(
{
  id: 'creencias', c: 'Creencias', n: 'Reconozco mis creencias', d: 'Lo que te dices: lo que te impulsa y lo que te frena', titulo: 'Mis creencias', sub: ['Mi objetivo', 'obj'],
  intro: ['Una creencia es una idea que das por cierta sin cuestionarla', 'Algunas te impulsan y otras te frenan sin que te des cuenta', 'Aquí las escribes, les buscas la frase contraria y miras si de verdad son tuyas'],
  pasos: [
    { corto: 'Tu objetivo', t: '¿Hacia dónde vas?', d: 'Para mirar tus creencias, primero pon nombre a lo que quieres conseguir.', campos: [{ k: 'obj', l: 'Mi objetivo', t: 'linea', ph: 'Cambiar de trabajo este año' }, { k: 'freno', l: '¿Qué notas que te frena?', opc: 1 }] },
    { corto: 'Lo que te dices', t: '¿Qué te dices cuando piensas en tu objetivo?', d: 'Escribe hasta cinco frases tal como te las dices: «tengo que…», «no puedo…», «debería…», «siempre…», «nunca…».', campos: [{ k: 'lim', t: 'lista', l: 'Mis creencias', ph: 'No soy capaz de hablar en público', maxi: 5, min: 1, largo: 140, nota: { l: 'Esta creencia', op: ['Me frena', 'Me impulsa', 'No lo sé'] } }] },
    { corto: 'La contraria', t: 'Escribe la frase contraria de cada una', d: 'No hace falta que te la creas todavía: solo escríbela.', q: ['¿Qué tendría de cierto la frase contraria?'], campos: [{ k: 'contra', t: 'lista', l: 'La frase contraria, en el mismo orden', ph: 'Soy capaz de hablar en público', maxi: 5, largo: 140 }, { k: 'cierto', l: '¿Qué tiene de cierto alguna de estas frases contrarias?', opc: 1 }] },
    { corto: '¿Es tuya?', t: 'Mira cada «debería»', q: ['¿Tiene sentido aquí y ahora?', '¿Es lo que tú quieres o lo que esperan de ti?'], campos: [{ k: 'deberia', l: '¿Qué «debería» tiene sentido hoy y cuál ya no?' }, { k: 'deotros', l: '¿Qué creencia responde más a lo que esperan los demás que a lo que tú quieres?', opc: 1 }] }
  ],
  finT: 'Lo que te llevas',
  fin: [{ k: 'darse', l: '¿De qué te has dado cuenta?' }, { k: 'revisar', l: '¿Qué creencia quieres revisar con más calma?', t: 'linea' }]
},
{
  id: 'trabcreencia', c: 'Creencias', n: 'Trabajo con creencias', d: 'Cuestiona una creencia que te frena y elige una nueva', titulo: 'Trabajo con una creencia', sub: ['La creencia', 'cree'],
  intro: ['Partes de una creencia que ya sabes que te frena', 'Miras lo que te cuesta, el miedo que la sostiene y qué pasaría sin ella', 'Y terminas con una creencia nueva y un primer paso'],
  nota: 'Si todavía no sabes qué creencia te frena, empieza por «Reconozco mis creencias».',
  pasos: [
    { corto: 'La creencia', t: '¿Qué creencia te está frenando?', d: 'Escríbela en una sola frase, como te la dices.', campos: [{ k: 'cree', l: 'La creencia', t: 'linea', ph: 'Si digo que no, dejarán de quererme' }, { k: 'fuerza', t: 'escala', l: '¿Cuánto te la crees hoy?', min: 0, max: 10, ext: ['nada', 'totalmente'] }] },
    { corto: 'El precio', t: '¿Qué te cuesta creer esto?', q: ['¿Qué dejas de hacer por esta creencia?', '¿Qué te pierdes?'], campos: [{ k: 'precio', l: 'Lo que me cuesta esta creencia' }, { k: 'gana', l: '¿Y qué te da, o de qué te protege?', opc: 1 }] },
    { corto: 'El miedo', t: '¿Qué miedo la sostiene?', d: 'Detrás de muchas creencias hay un miedo que tiene sentido. Nómbralo sin juzgarlo.', q: ['¿De qué tienes miedo si te comportas según esta creencia?', '¿Y si no lo haces?'], campos: [{ k: 'miedo', l: 'El miedo que hay debajo' }] },
    { corto: 'Desafíala', t: 'Ponla a prueba', q: ['¿Siempre ha sido verdad?', '¿Qué pasará dentro de cinco años si sigues creyéndola?', '¿Qué harías si no tuvieras esta creencia?'], campos: [{ k: 'prueba', l: '¿Cuándo no ha sido verdad?' }, { k: 'futuro', l: 'Si sigues creyéndola, ¿cómo será tu vida dentro de cinco años?' }, { k: 'sin', l: '¿Qué harías si no la tuvieras?' }] },
    { corto: 'La nueva', t: 'Tu nueva creencia', campos: [{ k: 'nueva', l: 'La creencia que quieres tener a partir de ahora', t: 'linea' }, { k: 'nfuerza', t: 'escala', l: '¿Cuánto te crees ya la nueva?', min: 0, max: 10, ext: ['nada', 'totalmente'] }] }
  ],
  finT: 'Desde tu nueva creencia',
  fin: [{ k: 'paso', l: '¿Qué primer paso darás desde esta nueva creencia?', t: 'linea' }]
},
{
  id: 'tresr', c: 'Creencias', n: 'Técnica de las 3R', d: 'Reconocer, replantear y responder ante una creencia', titulo: 'Las 3R de mi creencia', sub: ['La creencia', 'cree'],
  intro: ['Tres movimientos para revisar una creencia: reconocerla, replantearla y responder', 'Es corta y la puedes repetir con otras creencias', 'Acaba con una acción pequeña para comprobar la nueva mirada'],
  pasos: [
    { corto: 'Reconocer', t: 'R1 · Reconocer', d: 'Nombra la creencia, mira de dónde viene y qué efecto tiene hoy.', q: ['¿Qué te dices?', '¿Desde cuándo lo piensas?'], campos: [{ k: 'cree', l: 'La creencia', t: 'linea', ph: 'No se me dan bien los números' }, { k: 'origen', l: '¿De dónde viene?', opc: 1 }, { k: 'efecto', l: '¿Qué efecto tiene hoy en tu vida?' }] },
    { corto: 'Replantear', t: 'R2 · Replantear', d: 'Busca excepciones y construye una frase que puedas creerte. No hace falta que sea la contraria exacta: basta con que sea más útil y creíble.', q: ['¿Cuándo no ha sido así?'], campos: [{ k: 'excep', t: 'lista', l: 'Las veces en que no fue así', ph: 'Llevo las cuentas de casa sin problema', maxi: 4 }, { k: 'alt', l: 'Mi creencia alternativa', t: 'linea', ph: 'Puedo aprender lo que necesito de los números' }] },
    { corto: 'Responder', t: 'R3 · Responder', d: 'Diseña una acción pequeña para ensayar la nueva creencia.', q: ['¿Qué harías si ya lo creyeras?'], campos: [{ k: 'accion', l: 'Mi acción para ensayarla', t: 'linea' }, { k: 'cuando', l: '¿Cuándo la harás?', t: 'linea' }, { k: 'senal', l: '¿Cómo sabrás que ha funcionado?', opc: 1 }] }
  ],
  finT: 'Después de ensayarla',
  fin: [{ k: 'paso', l: '¿Qué ha pasado al hacerlo?', opc: 1, ayuda: 'Puedes volver a escribirlo aquí después de ensayarla.' }, { k: 'aprende', l: '¿Qué te dice eso de tu creencia?', opc: 1 }]
},
{
  id: 'osar', c: 'Creencias', n: 'Modelo OSAR', d: 'Del resultado que tienes al observador que eres', titulo: 'Mi modelo OSAR', sub: ['El resultado', 'res'],
  intro: ['OSAR: observador, sistema, acción y resultado (Rafael Echeverría)', 'Lo que obtienes depende de lo que haces, y lo que haces depende de cómo miras', 'Cuando cambiar lo que haces no basta, toca cambiar cómo miras'],
  pasos: [
    { corto: 'Resultado', t: 'R · El resultado', q: ['¿Qué resultado estás obteniendo que no te satisface?'], campos: [{ k: 'res', l: 'El resultado que obtengo', t: 'linea' }, { k: 'quiero', l: 'El resultado que quiero', t: 'linea' }] },
    { corto: 'Acción', t: 'A · Lo que haces', d: 'Si con cambiar lo que haces basta, ya tienes el camino. Si lo has intentado y no cambia nada, sigue al siguiente paso.', q: ['¿Qué estás haciendo para conseguirlo?', '¿Qué dejas de hacer?'], campos: [{ k: 'hago', l: 'Lo que hago' }, { k: 'nohago', l: 'Lo que dejo de hacer', opc: 1 }] },
    { corto: 'Observador', t: 'O · Cómo miras', d: 'Tus creencias, juicios, emociones, cómo está tu cuerpo y las palabras que usas.', q: ['¿Cómo interpretas lo que pasa?'], campos: [{ k: 'juicios', l: 'Lo que pienso y doy por hecho' }, { k: 'emo', l: 'Lo que siento', t: 'linea' }, { k: 'cuerpo', l: 'Cómo está mi cuerpo', t: 'linea', opc: 1 }] },
    { corto: 'Sistema', t: 'S · Tu contexto', d: 'Familia, cultura, trabajo, entorno: lo que refuerza esta forma de mirar.', campos: [{ k: 'sistema', l: '¿Qué de tu contexto refuerza esta forma de mirar?' }] }
  ],
  finT: 'Un nuevo observador',
  fin: [{ k: 'otra', l: '¿Qué otra forma de mirar esta situación es posible?' }, { k: 'nuevas', l: '¿Qué acciones nuevas te abre esa mirada?' }]
},
{
  id: 'metamodelo', c: 'Creencias', n: 'Metamodelo', d: 'Afina tus palabras para ver lo que hay detrás', titulo: 'Mis frases con precisión',
  intro: ['Al contar lo que vivimos dejamos cosas fuera, convertimos un caso en una regla o damos cosas por hechas', 'Aquí escribes frases tuyas y les haces preguntas de precisión', 'Así recuperas información y descubres más opciones'],
  pasos: [
    { corto: 'Tus frases', t: 'Frases que te dices', d: 'Fíjate en palabras como siempre, nunca, todo, nadie, tengo que, no puedo, me hace sentir…', campos: [{ k: 'frases', t: 'lista', l: 'Una frase por línea', ph: 'Nadie me tiene en cuenta en el trabajo', maxi: 5, min: 1, largo: 140, nota: { l: 'Qué pasa en la frase', op: ['Falta información', 'Un caso se vuelve regla', 'Doy algo por hecho'] } }] },
    { corto: 'Pregúntale', t: 'Hazle preguntas a la frase que más te limita', d: 'Ejemplos: ¿quién exactamente? ¿Nunca? ¿Ha habido alguna vez en que sí? ¿Qué te lo impide? ¿Qué pasaría si lo hicieras? ¿Cómo lo sabes?', campos: [{ k: 'elegida', l: 'La frase que más te limita', t: 'linea' }, { k: 'resp', l: 'Tus respuestas a esas preguntas', filas: 6 }] },
    { corto: 'Reescríbela', t: 'Escríbela con más precisión', campos: [{ k: 'nueva', l: 'La frase, más precisa', t: 'linea', ph: 'En la reunión del lunes no me pidieron opinión' }] }
  ],
  finT: 'Lo que cambia',
  fin: [{ k: 'cambia', l: '¿Qué cambia al decirlo así?' }, { k: 'opcion', l: '¿Qué opción ves ahora que antes no veías?', opc: 1 }]
},
{
  id: 'polaridades', c: 'Creencias', n: 'Mapa de polaridades', d: 'Luces y sombras de dos polos, sin tener que elegir uno', titulo: 'Mi mapa de polaridades', sub: ['La polaridad', 'pola'],
  intro: ['Algunas tensiones no se resuelven eligiendo: estabilidad y cambio, dar y recibir, trabajo y descanso', 'Cada polo tiene luces (lo que aporta) y sombras (lo que pasa cuando te pasas)', 'Basado en la gestión de polaridades de Barry Johnson'],
  pasos: [
    { corto: 'Los polos', t: '¿Entre qué dos cosas te sientes tirando?', d: 'Ponles nombres neutros: ninguno de los dos es malo.', campos: [{ k: 'pa', l: 'Polo A', t: 'linea', ph: 'Estabilidad' }, { k: 'pb', l: 'Polo B', t: 'linea', ph: 'Cambio' }, { k: 'pola', l: 'En una frase, ¿dónde notas esta tensión?', t: 'linea', opc: 1 }, { k: 'pref', t: 'elige', l: '¿Hacia qué polo tiendes más?', op: ['Polo A', 'Polo B', 'Depende del momento'], maxsel: 1 }] },
    { corto: 'Luces', t: 'Las luces de cada polo', d: 'Lo que aporta cada uno. Empieza por el que prefieres.', q: ['¿Qué aporta el polo que menos te gusta?'], campos: [{ k: 'la', l: 'Luces del polo A' }, { k: 'lb', l: 'Luces del polo B' }] },
    { corto: 'Sombras', t: 'Las sombras de cada polo', d: 'Lo que pasa cuando te quedas demasiado en él.', campos: [{ k: 'sa', l: 'Sombras del polo A' }, { k: 'sb', l: 'Sombras del polo B' }] },
    { corto: 'Señales', t: 'Señales de alerta', d: 'Quien vive en la sombra de un polo suele saltar al otro. La clave es darte cuenta a tiempo.', q: ['¿Cómo te das cuenta?'], campos: [{ k: 'aa', l: 'Me doy cuenta de que entro en la sombra del polo A cuando…', t: 'linea' }, { k: 'ab', l: 'Me doy cuenta de que entro en la sombra del polo B cuando…', t: 'linea' }] }
  ],
  finT: 'Lo mejor de los dos',
  fin: [{ k: 'acca', l: '¿Qué harás para cuidar las luces del polo A?' }, { k: 'accb', l: '¿Qué harás para cuidar las luces del polo B?' }]
},
{
  id: 'sombreros', c: 'Creencias', n: 'Seis sombreros para pensar', d: 'Mira un tema desde seis perspectivas, una cada vez', titulo: 'Mis seis sombreros', sub: ['El tema', 'tema'],
  intro: ['Edward de Bono propuso pensar con seis sombreros, uno cada vez', 'Así no mezclas datos, emociones, riesgos e ideas a la vez', 'Empiezas y terminas con el sombrero azul, el que ordena'],
  pasos: [
    { corto: 'Azul', t: 'Sombrero azul · Empezar', d: 'El azul organiza el pensamiento.', campos: [{ k: 'tema', l: '¿Sobre qué quieres pensar?', t: 'linea', ph: 'Si acepto la propuesta de trabajo' }, { k: 'para', l: '¿Qué quieres tener claro al terminar?', t: 'linea', opc: 1 }] },
    { corto: 'Blanco y rojo', t: 'Blanco y rojo', campos: [{ k: 'blanco', l: 'Blanco · Datos: ¿qué sabes? ¿Qué te falta saber?' }, { k: 'rojo', l: 'Rojo · Emociones: ¿qué sientes ante esto? (sin justificarlo)' }] },
    { corto: 'Negro y amarillo', t: 'Negro y amarillo', campos: [{ k: 'negro', l: 'Negro · Riesgos: ¿qué podría salir mal?' }, { k: 'amarillo', l: 'Amarillo · Beneficios: ¿qué ganarías?' }] },
    { corto: 'Verde', t: 'Sombrero verde · Creatividad', campos: [{ k: 'verde', l: '¿Qué otras opciones o ideas nuevas aparecen?' }, { k: 'habitual', t: 'elige', l: '¿Qué sombrero usas siempre?', op: SOMBREROS, maxsel: 1, opc: 1 }, { k: 'evitas', t: 'elige', l: '¿Y cuál sueles evitar?', op: SOMBREROS, maxsel: 1, opc: 1 }] }
  ],
  finT: 'Sombrero azul · Cerrar',
  fin: [{ k: 'concl', l: '¿Qué has concluido?' }, { k: 'paso', l: '¿Cuál es el siguiente paso?', t: 'linea' }]
},
{
  id: 'metafora', c: 'Creencias', n: 'Metáfora', d: 'Mira tu situación como un paisaje, una película o un objeto', titulo: 'Mi metáfora', sub: ['Mi imagen', 'imagen'],
  intro: ['A veces una imagen dice más que muchas explicaciones', 'Describes tu situación como si fuera un paisaje, una película o un objeto', 'Y después vuelves a tu vida real con lo que te ha dicho esa imagen'],
  pasos: [
    { corto: 'La situación', t: '¿Qué estás viviendo?', campos: [{ k: 'sit', l: 'En pocas palabras, la situación', t: 'linea' }, { k: 'propia', l: '¿Usas alguna imagen para describirla? («es una montaña», «voy a contracorriente»…)', t: 'linea', opc: 1 }] },
    { corto: 'La imagen', t: 'Si tu situación fuera una imagen…', d: 'Elige una forma o usa la tuya, y descríbela con detalle: colores, clima, sonidos, quién hay.', campos: [{ k: 'forma', t: 'elige', l: 'Sería…', op: ['Un paisaje', 'Una película', 'Un objeto', 'Un animal', 'Un viaje'], maxsel: 1, otra: 'Otra imagen' }, { k: 'imagen', l: 'Descríbela', filas: 6 }] },
    { corto: 'Explórala', t: 'Entra en la imagen', q: ['¿Dónde estás tú en ella?', '¿Qué está a punto de cambiar?'], campos: [{ k: 'donde', l: '¿Dónde estás tú?' }, { k: 'cambia', l: '¿Qué tendría que pasar en la imagen para que te sintieras mejor?' }] }
  ],
  finT: 'De vuelta a tu vida',
  fin: [{ k: 'dice', l: '¿Qué te dice esta imagen sobre lo que estás viviendo?' }, { k: 'paso', l: '¿Qué podrías hacer en tu vida real que se parezca a ese cambio?', t: 'linea' }]
}
);
const HF4={"creencias": "ab28d4b90abf9bf7b55937a7efe0f2800b3dfdc95e3ee8e39f660e53e0221c23", "trabcreencia": "bb1aa3a9ff3065e0f13bac343805eb63e2065fe04c871b6288f8eba753d76f01", "tresr": "c14b689af8bc3eb236856edf84daf1479d2859ba8b87a20f787e486de717a1d7", "osar": "44460caf9adb731711617aa3b286b080c6dcc4efac9b522a7abe6643e4a519f6", "metamodelo": "bc51536b2b4146d2ba86bc92c243ac7b30d0d56383215f3a30f86fb9047cd64b", "polaridades": "c25ac66a22961f56b1b585b14fdfd47a354d61d37aa0356124e95045db75dc16", "sombreros": "5d2f0dab082ebba04f8873b13370815e6eb2aa09d8918dee4fd04ce6d5d9da34", "metafora": "c2db03c58382f162013c0cab0923e9d44c805c613933ef236de8f3a13e54da70"};
FICHAS.forEach(f=>{if(HF4[f.id])f.h=HF4[f.id]});
