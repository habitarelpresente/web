/* Herramientas del Maletín · tanda 8: Formulación del objetivo */
FICHAS.push({
  id: 'formulacion', c: 'Objetivos y acción', n: 'Formulación del objetivo', d: 'Las 10 variables para definir un objetivo completo', titulo: 'Mi objetivo, formulado', sub: ['Mi objetivo', 'estado'],
  intro: ['Diez preguntas para mirar tu objetivo desde todos los ángulos antes de lanzarte', 'Primero el sentido, después la concreción y, por último, el camino', 'Puedes hacerla en más de un día'],
  pasos: [
    { corto: 'Sentido', t: 'El para qué y el qué', d: 'Escribe tu objetivo en positivo (lo que quieres, no lo que evitas) y que dependa de ti.', q: ['¿Qué conseguirás obteniendo este objetivo?'], campos: [
      { k: 'meta', l: '1 · Metaobjetivo: ¿para qué lo quieres? ¿Qué conseguirás con él?' },
      { k: 'estado', l: '2 · Estado deseado: ¿qué quieres conseguir?', t: 'linea', ph: 'Quiero estar tranquila cuando hablo con mi jefe' },
      { k: 'sentidos', l: 'Si piensas en tu objetivo ya conseguido, ¿qué ves, qué oyes, qué sientes?' },
      { k: 'fechas', l: '¿Cuándo empiezas y para cuándo lo quieres?', t: 'linea' }] },
    { corto: 'Concreción', t: '¿Cómo sabrás, dónde y a qué precio?', campos: [
      { k: 'indic', l: '3 · Indicador de evidencia: ¿cómo sabrás que has llegado?' },
      { k: 'contexto', l: '4 · Contexto: ¿dónde, cuándo y con quién lo quieres?' },
      { k: 'ecol', l: '5 · Ecología: ¿qué ganas y qué pierdes al conseguirlo? ¿Cómo afecta a las personas de tu alrededor?' }] },
    { corto: 'Camino', t: '¿Qué te frena y con qué cuentas?', q: ['¿Con qué recursos cuentas ya?'], campos: [
      { k: 'limit', l: '6 · Limitaciones: ¿qué te frena o te impide conseguirlo ahora?' },
      { k: 'recdisp', l: '7 · Recursos disponibles: ¿con qué cuentas ya? (capacidades, personas, tiempo, dinero…)' },
      { k: 'recad', l: '8 · Recursos adicionales: ¿qué te falta y dónde lo puedes conseguir?' }] },
    { corto: 'Alternativas', t: 'Opciones y escenas difíciles', campos: [
      { k: 'alt', t: 'lista', l: '9 · Alternativas: ¿de qué maneras distintas podrías conseguirlo?', ph: 'Pedir una reunión a solas', maxi: 6, min: 2, largo: 120 },
      { k: 'escenas', l: '10 · Escenas difíciles: ¿qué situaciones pueden ponértelo difícil, y qué harás si aparecen?' }] }
  ],
  finT: 'Tu objetivo completo',
  fin: [{ k: 'final', l: 'Escribe tu objetivo de nuevo, con todo lo que has descubierto' }, { k: 'paso', l: 'Tu primer paso', t: 'linea' }]
});
const HF8={"formulacion": "42980a195ab75e19cec26f322b6b8582cd502b3cf1137a23b7dc4f3fddd86590"};
FICHAS.forEach(f=>{if(HF8[f.id])f.h=HF8[f.id]});
