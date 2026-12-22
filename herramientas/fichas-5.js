/* Herramientas del Maletín · tanda 5: Objetivos y Decisión */
const PESOS = ['×1', '×2', '×3', '×4', '×5'];
const totalOp = k => st => {
  const cr = st.crit || [], v = st[k] || {};
  let t = 0, n = 0;
  for (const c of cr) { const x = v[c.t]; if (x == null || c.n == null) continue; t += x * Number(c.n.slice(1)); n++ }
  return n ? 'Total: ' + t + ' puntos' : '';
};
FICHAS.push(
{
  id: 'smart', c: 'Objetivos y acción', n: 'Smart, Pure, Clear', d: 'Revisa tu objetivo con una lista de comprobación', titulo: 'Mi objetivo, revisado', sub: ['Mi objetivo', 'obj'],
  intro: ['Tres listas para comprobar que tu objetivo está bien formulado', 'SMART: que sea concreto y medible', 'PURE y CLEAR: que sea tuyo, positivo, ético y bueno para tu vida'],
  pasos: [
    { corto: 'Tu objetivo', t: '¿Qué quieres conseguir?', d: 'Escríbelo tal como te sale ahora. Al final lo reescribirás.', campos: [{ k: 'obj', l: 'Mi objetivo', t: 'linea', ph: 'Quiero tener más tiempo para mí' }] },
    { corto: 'SMART', t: 'SMART · Concreto y medible', q: ['¿Qué quieres conseguir específicamente?'], campos: [
      { k: 's', l: 'Específico: ¿qué exactamente?', t: 'linea' }, { k: 'm', l: 'Medible: ¿cómo sabrás que lo has conseguido?', t: 'linea' }, { k: 'a', l: 'Alcanzable: ¿depende de ti?', t: 'linea' }, { k: 'r', l: 'Realista: ¿es posible con lo que tienes?', t: 'linea' }, { k: 'tf', l: 'Con fecha: ¿para cuándo?', t: 'linea' }] },
    { corto: 'PURE', t: 'PURE · Tuyo y en positivo', q: ['¿Cómo puedes expresarlo en positivo?', '¿Por qué es importante para ti?'], campos: [{ k: 'pure', t: 'elige', l: 'Marca lo que tu objetivo ya cumple', op: ['Está dicho en positivo (lo que quiero, no lo que evito)', 'Lo entiendo con claridad', 'Es relevante para mí', 'Es ético'], opc: 1 }, { k: 'porque', l: '¿Por qué es importante para ti?' }] },
    { corto: 'CLEAR', t: 'CLEAR · Bueno para tu vida', campos: [{ k: 'clear', t: 'elige', l: 'Marca lo que tu objetivo ya cumple', op: ['Es un reto para mí', 'Es legal', 'Es bueno para mi vida y para quienes me rodean', 'Encaja con mi momento', 'Lo tengo por escrito'], opc: 1 }, { k: 'falta', l: '¿Qué le falta a tu objetivo?', opc: 1 }] }
  ],
  finT: 'Tu objetivo, reescrito',
  fin: [{ k: 'nuevo', l: 'Escribe tu objetivo de nuevo, cumpliendo lo que has revisado' }, { k: 'paso', l: 'Tu primer paso', t: 'linea' }]
},
{
  id: 'grow', c: 'Objetivos y acción', n: 'GROW', d: 'De la meta a la acción: meta, realidad, opciones y plan', titulo: 'Mi sesión GROW', sub: ['Mi meta', 'meta'],
  intro: ['Cuatro pasos para ir de lo que quieres a lo que vas a hacer', 'G: meta · R: realidad · O: opciones · W: plan y voluntad', 'Modelo de John Whitmore'],
  pasos: [
    { corto: 'Meta', t: 'G · Tu meta', q: ['¿Qué te gustaría conseguir?'], campos: [{ k: 'meta', l: '¿Qué quieres conseguir?', t: 'linea' }, { k: 'hoy', l: '¿Y qué quieres llevarte hoy de esta conversación?', t: 'linea', opc: 1 }] },
    { corto: 'Realidad', t: 'R · Tu realidad', q: ['¿Dónde estás ahora?', '¿Qué has hecho ya?'], campos: [{ k: 'ahora', l: '¿Cómo está la situación hoy?' }, { k: 'hecho', l: '¿Qué has hecho ya, y qué ha pasado?', opc: 1 }, { k: 'recursos', l: '¿Con qué recursos cuentas?' }, { k: 'dist', t: 'escala', l: '¿Lo cerca que estás de tu meta?', min: 0, max: 10, ext: ['muy lejos', 'ya he llegado'] }] },
    { corto: 'Opciones', t: 'O · Tus opciones', d: 'Escribe todas las que se te ocurran, sin filtrar. Después marca cuánto te atrae cada una.', q: ['¿Qué más podrías hacer?'], campos: [{ k: 'ops', t: 'lista', l: 'Mis opciones', ph: 'Hablar con mi jefa', maxi: 8, min: 2, largo: 120, nota: { l: 'Me atrae', op: ['Poco', 'Bastante', 'Mucho'] } }] },
    { corto: 'Plan', t: 'W · Tu plan', campos: [{ k: 'elige', l: '¿Qué vas a hacer?', t: 'linea' }, { k: 'cuando', l: '¿Cuándo?', t: 'linea' }, { k: 'ayuda', l: '¿Quién o qué te puede ayudar?', t: 'linea', opc: 1 }, { k: 'comp', t: 'escala', l: 'Del 1 al 10, ¿cuál es tu compromiso?', min: 1, max: 10, ext: ['poco', 'total'] }] }
  ],
  finT: 'Tu compromiso',
  fin: [{ k: 'diez', l: 'Si no has puesto un 10, ¿qué te impide ponerlo, y qué lo acercaría?', opc: 1 }, { k: 'obst', l: '¿Qué obstáculo podría aparecer, y qué harás si aparece?' }]
},
{
  id: 'esquela', c: 'Objetivos y acción', n: 'La esquela', d: 'Mira tu vida de hoy desde lejos para ver lo que importa', titulo: 'Mi esquela', sos: 1,
  intro: ['No hablamos de la muerte, sino de la vida que tienes por delante', 'Escribes lo que se diría hoy de tu vida y lo que te gustaría que se dijera', 'La distancia entre las dos te muestra qué quieres cambiar'],
  nota: 'Es un ejercicio que puede remover emociones. Si hoy no es buen momento para ti, déjalo para otro día o hazlo en sesión.',
  pasos: [
    { corto: 'La de hoy', t: 'Tu esquela de hoy', d: 'Escribe lo que se diría hoy de ti y de tu vida: cómo eras, qué te importaba, qué hiciste, a quién quisiste.', campos: [{ k: 'hoy', l: 'Mi esquela de hoy', filas: 8, max: 2000 }] },
    { corto: 'Al leerla', t: 'Léela despacio', q: ['¿Qué te llama la atención?', '¿Qué echas en falta?'], campos: [{ k: 'llama', l: '¿Qué te llama la atención?' }, { k: 'falta', l: '¿Qué echas en falta?' }] },
    { corto: 'La deseada', t: 'La esquela que te gustaría', d: 'Imagina que han pasado uno, dos o cinco años. Escribe lo que te gustaría que se dijera de ti entonces.', campos: [{ k: 'plazo', t: 'elige', l: 'Dentro de…', op: ['1 año', '2 años', '5 años'], maxsel: 1 }, { k: 'deseada', l: 'Mi esquela deseada', filas: 8, max: 2000 }] }
  ],
  finT: 'De una a otra',
  fin: [{ k: 'cambiar', l: '¿Qué tendría que pasar para que esta fuera tu esquela?' }, { k: 'paso', l: '¿Qué cambio vas a empezar ya?', t: 'linea' }]
},
{
  id: 'matriz', c: 'Análisis y decisiones', n: 'Matriz de decisiones', d: 'Compara tus opciones con tus propios criterios', titulo: 'Mi matriz de decisión', sub: ['La decisión', 'dec'],
  intro: ['Comparas hasta tres opciones según lo que es importante para ti', 'Cada criterio tiene su peso, y la matriz suma los puntos', 'Al final escuchas cómo te sientes con el resultado'],
  pasos: [
    { corto: 'La decisión', t: '¿Qué tienes que decidir?', d: 'Incluye opciones intermedias, y también la de no hacer nada si tiene sentido.', campos: [{ k: 'dec', l: 'La decisión', t: 'linea', ph: 'Qué hago con mi trabajo' }, { k: 'cuando', l: '¿Para cuándo?', t: 'linea', opc: 1 }, { k: 'oa', l: 'Opción A', t: 'linea', ph: 'Seguir como estoy' }, { k: 'ob', l: 'Opción B', t: 'linea', ph: 'Cambiar de trabajo' }, { k: 'oc', l: 'Opción C', t: 'linea', opc: 1, ph: 'Reducir la jornada' }] },
    { corto: 'Criterios', t: '¿Qué es importante para ti en esta decisión?', d: 'Escribe tus criterios (estabilidad, crecimiento, tiempo para la familia…) y dale a cada uno un peso: ×5 si es muy importante, ×1 si lo es poco.', campos: [{ k: 'crit', t: 'lista', l: 'Mis criterios', ph: 'Estabilidad', maxi: 6, min: 2, largo: 60, nota: { l: 'Peso', op: PESOS } }] },
    { corto: 'Puntúa', t: 'Puntúa cada opción', d: 'Del 1 al 5: cuánto cumple cada opción cada criterio. La matriz multiplica por el peso y suma.', campos: [
      { k: 'pa', t: 'escalas', l: 'Opción A', extra: 'crit', min: 1, max: 5, ext: ['lo cumple poco', 'lo cumple mucho'], vacio: 'Primero escribe tus criterios en el paso anterior.', calc: totalOp('pa') },
      { k: 'pb', t: 'escalas', l: 'Opción B', extra: 'crit', min: 1, max: 5, ext: ['lo cumple poco', 'lo cumple mucho'], vacio: 'Primero escribe tus criterios en el paso anterior.', calc: totalOp('pb') },
      { k: 'pc', t: 'escalas', l: 'Opción C (si la tienes)', extra: 'crit', min: 1, max: 5, ext: ['lo cumple poco', 'lo cumple mucho'], opc: 1, calc: totalOp('pc') }] },
    { corto: 'Escúchate', t: 'Si el resultado fuera definitivo…', d: 'Si sientes alivio, la decisión suele ir alineada contigo. Si sientes rechazo, quizá falta un criterio o algún peso no es real.', q: ['¿Cómo te sientes?'], campos: [{ k: 'siente', l: '¿Cómo te sientes ante el resultado?' }, { k: 'ajuste', l: '¿Falta algún criterio o cambiarías algún peso?', opc: 1 }] }
  ],
  finT: 'Tu decisión',
  fin: [{ k: 'elijo', l: '¿Qué eliges?', t: 'linea' }, { k: 'paso', l: 'Tu primer paso', t: 'linea' }]
},
{
  id: 'quieropuedo', c: 'Objetivos y acción', n: 'Quiero · Puedo', d: 'Une lo que deseas con lo que ya sabes hacer', titulo: 'Quiero · Puedo',
  intro: ['Escribes todo lo que quieres hacer ahora, sin filtros', 'Después todo lo que puedes hacer: tus capacidades', 'Y buscas dónde se encuentran las dos listas'],
  pasos: [
    { corto: 'Quiero', t: 'Todo lo que quieres hacer aquí y ahora', d: 'Sin filtros, aunque te parezca imposible.', q: ['¿Qué querrías si nada te lo impidiera?'], campos: [{ k: 'quiero', t: 'lista', l: 'Quiero…', ph: 'Viajar sola', maxi: 10, min: 2 }] },
    { corto: 'Puedo', t: 'Todo lo que puedes hacer', d: 'Tus capacidades, tengan o no que ver con lo anterior.', q: ['¿Qué has demostrado que puedes hacer?'], campos: [{ k: 'puedo', t: 'lista', l: 'Puedo…', ph: 'Organizar planes con poco presupuesto', maxi: 10, min: 2 }] },
    { corto: 'Para qué', t: 'El «para qué» de cada quiero', d: 'Detrás de cada deseo hay una necesidad.', q: ['¿Para qué lo quieres?', '¿Qué te daría conseguirlo?'], campos: [{ k: 'para', l: 'Lo que me daría cada uno de mis «quiero»', filas: 6 }] },
    { corto: 'Cómo', t: 'El «cómo» de cada puedo', campos: [{ k: 'como', l: '¿Cómo pueden tus capacidades cubrir esas necesidades?' }] }
  ],
  finT: 'Tu acción',
  fin: [{ k: 'accion', l: '¿Qué vas a hacer, aquí y ahora, con lo que quieres y lo que puedes?', t: 'linea' }, { k: 'cuando', l: '¿Cuándo?', t: 'linea' }]
},
{
  id: 'cocrear', c: 'Objetivos y acción', n: 'Co-crear acciones', d: 'Del «qué podría hacer» al «qué voy a hacer»', titulo: 'Mi plan de acción', sub: ['Mi objetivo', 'obj'],
  intro: ['Primero abres todas las opciones, sin juzgarlas', 'Después eliges y concretas', 'Mezclar las dos cosas bloquea la creatividad'],
  pasos: [
    { corto: 'Abre', t: '¿Qué podrías hacer?', d: 'Todas las ideas valen. ¿Qué más? ¿Qué harías si supieras que no puedes fallar?', campos: [{ k: 'obj', l: 'Mi objetivo', t: 'linea' }, { k: 'ideas', t: 'lista', l: 'Mis ideas', ph: 'Pedir una reunión con mi jefa', maxi: 10, min: 3, largo: 120 }] },
    { corto: 'Elige', t: '¿Cuáles te acercan más?', d: 'Quédate con las que más te acercan a tu objetivo y caben en tu agenda.', campos: [{ k: 'elegidas', l: 'Las acciones que elijo' }] },
    { corto: 'Concreta', t: 'Concreta cada acción', campos: [{ k: 'que', l: '¿Qué harás exactamente?', t: 'linea' }, { k: 'cuando', l: '¿Cuándo?', t: 'linea' }, { k: 'recursos', l: '¿Con qué recursos o ayuda?', t: 'linea', opc: 1 }, { k: 'sabre', l: '¿Cómo sabrás que lo has hecho?', t: 'linea' }] }
  ],
  finT: 'Tu compromiso',
  fin: [{ k: 'comp', l: 'Del 1 al 10, ¿cuál es tu compromiso? Si es menos de 7, ¿cómo harías la acción más pequeña o más clara?' }]
}
);
const HF5={"smart": "2b8da0082892b0c68f2fae32a82ef44178fcba7f8539ae8e6f6f3a50b455f48e", "grow": "5d76e98de69155ea3a92206646b507c23a96a8b1018e8717efa6b57fe67f5c0e", "esquela": "1ec56c58402bf219277c5fffb25e5bbf3c587caa981126d17208185843d637d0", "matriz": "d6cdbb63aa0c44c6ec62538a36cd5c608436b85cb4bb5992200c9d4aa1801fbc", "quieropuedo": "f5db28a2b18419c899ff4ec9ef869ddca8c7701754a790b61fd52df918be5611", "cocrear": "ad0fe136ec41e676d35723f1eca891f100f67d00fa6e7726a7a086b512cd13ff"};
FICHAS.forEach(f=>{if(HF5[f.id])f.h=HF5[f.id]});
