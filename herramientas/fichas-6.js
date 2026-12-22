/* Herramientas del Maletín · tanda 6: Liderazgo, prioridades y transiciones */
const ARQ = ['Conector · personas, clima y escucha', 'Arquitecto · procesos, orden y control', 'Visionario · estrategia, futuro y posibilidades', 'Ejecutor · acción rápida y resultados'];
const DIMS = ['Visión', 'Comunicación', 'Toma de decisiones', 'Desarrollo de personas', 'Gestión emocional', 'Orientación a resultados', 'Coherencia y ejemplo', 'Gestión del cambio'];
FICHAS.push(
{
  id: 'arquetipos', c: 'Liderazgo', n: 'Los 4 arquetipos ante la incertidumbre', d: 'Cómo respondes cuando aprieta la presión o el cambio', titulo: 'Mis arquetipos ante la incertidumbre', sub: ['La situación', 'sit'],
  intro: ['Cuatro formas de responder cuando la incertidumbre se intensifica: Conector, Arquitecto, Visionario y Ejecutor', 'Todas tienen fortalezas y un riesgo cuando se usan en exceso', 'No se trata de encajar en una, sino de ganar flexibilidad para elegir'],
  pasos: [
    { corto: 'La situación', t: 'Piensa en una situación de presión o cambio', campos: [{ k: 'sit', l: 'La situación', t: 'linea', ph: 'Reorganización del equipo' }, { k: 'hice', l: '¿Qué hiciste o qué sueles hacer en momentos así?' }] },
    { corto: 'Tu tendencia', t: '¿Con qué arquetipo te reconoces más?', d: 'Conector: empatía y cuidado; en exceso, evita decisiones difíciles. Arquitecto: orden y rigor; en exceso, rigidez. Visionario: visión e inspiración; en exceso, se desconecta del día a día. Ejecutor: energía y determinación; en exceso, impulsividad.', campos: [{ k: 'tend', t: 'escalas', l: 'Cuánto te reconoces en cada uno', filas: ARQ, ext: ['nada', 'totalmente'] }, { k: 'princ', t: 'elige', l: 'Mi respuesta principal', op: ['Conector', 'Arquitecto', 'Visionario', 'Ejecutor'], maxsel: 1 }] },
    { corto: 'Luces y riesgos', t: 'Lo que aporta y lo que arriesga', campos: [{ k: 'aporta', l: '¿Qué aporta tu forma de responder en esta situación?' }, { k: 'riesgo', l: '¿Qué pasa cuando la usas en exceso?' }] },
    { corto: 'Flexibilidad', t: '¿Qué necesita esta situación?', campos: [{ k: 'necesita', t: 'elige', l: '¿Qué arquetipo necesitaría más esta situación?', op: ['Conector', 'Arquitecto', 'Visionario', 'Ejecutor'], maxsel: 2 }, { k: 'como', l: '¿Cómo sería responder desde ahí?' }] }
  ],
  finT: 'Tu elección',
  fin: [{ k: 'paso', l: '¿Qué harás distinto la próxima vez?', t: 'linea' }]
},
{
  id: 'espejos', c: 'Liderazgo', n: 'Los 4 espejos del liderazgo', d: 'Lo visible, lo que no ves, tu potencial y lo que cuidas', titulo: 'Mis cuatro espejos', sub: ['La situación', 'sit'],
  intro: ['Miras tu liderazgo desde cuatro espejos', 'Transparente (lo visible), oscuro (lo que no ves), inspirador (tu potencial) y protector (lo que cuidas)', 'Sin juzgarte: con curiosidad y compasión'],
  pasos: [
    { corto: 'Situación', t: 'Elige una situación de liderazgo que estés viviendo', campos: [{ k: 'sit', l: 'La situación', t: 'linea' }] },
    { corto: 'Transparente y oscuro', t: 'Lo que se ve y lo que no', campos: [{ k: 'transp', l: 'Espejo transparente: ¿quién eres hoy como líder? ¿Qué perciben los demás?' }, { k: 'oscuro', l: 'Espejo oscuro: ¿qué evitas, qué no estás mirando, qué limita tu liderazgo?' }] },
    { corto: 'Inspirador y protector', t: 'Tu potencial y lo que cuidas', campos: [{ k: 'insp', l: 'Espejo inspirador: ¿qué líder te estás convirtiendo? ¿Cuál quieres ser?' }, { k: 'prot', l: 'Espejo protector: ¿cómo cuidas a las personas y al entorno? ¿Qué necesitas cuidar para sostenerte?' }] },
    { corto: 'Integra', t: 'Junta las cuatro miradas', q: ['¿Qué necesita de ti esta situación ahora?'], campos: [{ k: 'patron', l: '¿Qué se repite? ¿Qué fortalezas y qué áreas de mejora ves?' }] }
  ],
  finT: 'Tu compromiso',
  fin: [{ k: 'de', l: 'De…', t: 'linea', ph: 'Resolverlo todo yo' }, { k: 'a', l: 'A…', t: 'linea', ph: 'Preguntar antes al equipo' }, { k: 'para', l: 'Para…', t: 'linea', ph: 'Que se sientan parte' }]
},
{
  id: 'radar', c: 'Liderazgo', n: 'Radar de liderazgo', d: 'Valora ocho dimensiones de tu liderazgo con ejemplos', titulo: 'Mi radar de liderazgo',
  intro: ['Ocho dimensiones del liderazgo para valorar del 1 al 10', 'Con un ejemplo concreto que justifique cada nota', 'Comparas dónde estás hoy y dónde quieres llegar'],
  pasos: [
    { corto: 'Hoy', t: '¿Dónde estás hoy?', d: 'Puntúa cada dimensión del 1 al 10.', campos: [{ k: 'hoy', t: 'escalas', l: 'Mi liderazgo hoy', filas: DIMS, min: 1, max: 10, ext: ['muy bajo', 'excelente'] }] },
    { corto: 'Evidencias', t: '¿En qué te basas?', q: ['¿Qué hiciste la última vez que demuestra esa puntuación?'], campos: [{ k: 'evid', l: 'Un ejemplo concreto para las notas más altas y las más bajas', filas: 6 }] },
    { corto: 'Dónde quieres llegar', t: '¿Dónde quieres llegar?', campos: [{ k: 'meta', t: 'escalas', l: 'Donde quiero llegar', filas: DIMS, min: 1, max: 10, ext: ['muy bajo', 'excelente'] }, { k: 'fb', l: 'Si pides su valoración a dos o tres colaboradores, ¿dónde coincide y dónde no?', opc: 1 }] }
  ],
  finT: 'Tus prioridades',
  fin: [{ k: 'prio', l: '¿Qué dimensión, si mejorara, arrastraría a las demás?', t: 'linea' }, { k: 'paso', l: '¿Qué harás para mejorarla?' }]
},
{
  id: 'situacional', c: 'Liderazgo', n: 'Liderazgo situacional', d: 'Ajusta tu estilo a lo que necesita cada persona', titulo: 'Mi liderazgo situacional',
  intro: ['No hay un único estilo de liderazgo eficaz (modelo de Hersey y Blanchard)', 'Combinas dirección (decir qué y cómo) y apoyo (escuchar, animar, implicar)', 'Según la competencia y el compromiso de cada persona en cada tarea'],
  nota: 'Esta ficha sirve para reflexionar. No es el cuestionario oficial del modelo.',
  pasos: [
    { corto: 'Personas y tareas', t: '¿En quién y en qué tarea piensas?', d: 'Escribe cada persona con su tarea.', campos: [{ k: 'pers', t: 'lista', l: 'Persona · tarea', ph: 'Ana · preparar los informes', maxi: 5, min: 1, largo: 100, nota: { l: 'Su competencia', op: ['Baja', 'Media', 'Alta'] } }] },
    { corto: 'Compromiso', t: '¿Y su compromiso o motivación con esa tarea?', q: ['¿Qué te hace pensar eso? ¿Cómo lo sabes?'], campos: [{ k: 'compr', l: 'El compromiso de cada persona, y en qué lo notas' }] },
    { corto: 'Tu estilo', t: '¿Qué estilo usas con cada una?', d: 'Dirigir: mucha dirección, poco apoyo. Persuadir: mucha dirección y mucho apoyo. Participar: mucho apoyo, poca dirección. Delegar: poca dirección y poco apoyo.', campos: [{ k: 'estilo', l: 'El estilo que uso con cada persona' }, { k: 'reacc', l: '¿Cómo reacciona cada una a tu estilo?' }] }
  ],
  finT: 'Ajusta',
  fin: [{ k: 'ajuste', l: '¿Con quién cambiarías de estilo, y hacia cuál?' }, { k: 'conv', l: '¿Qué conversación necesitas tener?', t: 'linea' }]
},
{
  id: 'eisenhower', c: 'Objetivos y acción', n: 'Matriz de Eisenhower', d: 'Ordena tus tareas: hacer, planificar, delegar o eliminar', titulo: 'Mi matriz de prioridades',
  intro: ['Ordenas tus tareas según si son urgentes y si son importantes', 'Importante es lo que contribuye a tus objetivos y valores', 'La clave: dedicar más tiempo a lo importante que no es urgente'],
  pasos: [
    { corto: 'Tus tareas', t: 'Todo lo que ocupa tu agenda esta semana', d: 'Escribe cada tarea y marca a qué cuadrante va. Hacer: urgente e importante. Planificar: importante, no urgente. Delegar: urgente, no importante. Eliminar: ni lo uno ni lo otro.', q: ['¿Esto es importante para ti o para otra persona?'], campos: [{ k: 'tareas', t: 'lista', l: 'Mis tareas', ph: 'Preparar la propuesta del cliente', maxi: 15, min: 3, largo: 100, nota: { l: 'Cuadrante', op: ['Hacer', 'Planificar', 'Delegar', 'Eliminar'] } }] },
    { corto: 'Decide', t: 'Decide qué hacer con cada grupo', q: ['¿Qué puedes soltar?', '¿Cuándo, exactamente?'], campos: [{ k: 'delego', l: '¿Qué delegas, y a quién?', opc: 1 }, { k: 'elimino', l: '¿Qué eliminas o dejas de hacer?', opc: 1 }, { k: 'agenda', l: '¿Cuándo harás las de «planificar»?' }] }
  ],
  finT: 'Protege lo importante',
  fin: [{ k: 'c2', l: '¿Qué tarea de «planificar», si la hicieras con regularidad, cambiaría tus resultados?', t: 'linea' }, { k: 'bloque', l: '¿Qué hueco vas a reservar en tu agenda para ella?', t: 'linea' }]
},
{
  id: 'transicion', c: 'Cambios y transiciones', n: 'Curva de la transición', d: 'Final, zona neutra y nuevo comienzo: dónde estás tú', titulo: 'Mi transición', sub: ['El cambio', 'cambio'], sos: 1,
  intro: ['El cambio es lo que pasa fuera; la transición es cómo lo vives por dentro (William Bridges)', 'Toda transición tiene tres fases que se mezclan: un final, una zona neutra y un nuevo comienzo', 'Saber dónde estás te ayuda a darte lo que necesitas'],
  pasos: [
    { corto: 'El cambio', t: '¿Qué está cambiando en tu vida?', campos: [{ k: 'cambio', l: 'El cambio', t: 'linea' }, { k: 'dentro', l: '¿Cómo lo estás viviendo por dentro?' }] },
    { corto: 'Dónde estás', t: '¿En qué fase te reconoces?', d: 'Final: soltar lo que termina (tristeza, enfado o miedo). Zona neutra: lo viejo ya no está y lo nuevo aún no ha llegado (confusión, pero también creatividad). Nuevo comienzo: energía e identidad renovadas.', campos: [{ k: 'fase', t: 'elige', l: 'Me reconozco en…', op: ['El final', 'La zona neutra', 'El nuevo comienzo'], maxsel: 2 }] },
    { corto: 'Lo que termina', t: 'Lo que termina y lo que se queda', q: ['¿Qué termina para ti con este cambio?', '¿Cómo te gustaría despedirte de esa etapa?'], campos: [{ k: 'termina', l: '¿Qué termina o se pierde?' }, { k: 'conserva', l: '¿Qué conservas?' }, { k: 'despedida', l: '¿Cómo te gustaría despedirte?', opc: 1 }] },
    { corto: 'Lo que empieza', t: 'Hacia lo nuevo', campos: [{ k: 'cuidar', l: 'En la fase en la que estás, ¿qué necesitas para cuidarte?' }, { k: 'nuevo', l: '¿Qué imagen tienes de lo nuevo, y qué papel quieres tener en ello?', opc: 1 }] }
  ],
  finT: 'Un paso',
  fin: [{ k: 'paso', l: '¿Qué harás esta semana para cuidar la fase en la que estás?', t: 'linea' }]
},
{
  id: 'inflexion', c: 'Cambios y transiciones', n: 'Punto de inflexión personal', d: 'Un momento que marcó un antes y un después', titulo: 'Mi punto de inflexión', sub: ['El momento', 'mom'], sos: 1,
  intro: ['Exploras a fondo un momento que cambió tu vida o tu carrera, o uno que está pasando ahora', 'Qué lo provocó, qué terminó, qué empezó y qué aprendiste', 'Y qué decides a partir de ahí'],
  pasos: [
    { corto: 'El momento', t: '¿Qué momento marcó un antes y un después?', campos: [{ k: 'mom', l: 'El momento', t: 'linea' }, { k: 'cuando', t: 'elige', l: 'Es un momento…', op: ['Que ya pasó', 'Que estoy viviendo ahora'], maxsel: 1 }] },
    { corto: 'Antes', t: 'El antes y lo que lo provocó', q: ['¿Qué pasó exactamente?'], campos: [{ k: 'antes', l: '¿Cómo era tu vida antes?' }, { k: 'deton', l: '¿Qué lo provocó?' }] },
    { corto: 'Después', t: 'Lo que terminó y lo que empezó', q: ['¿Qué se abrió que antes no existía?'], campos: [{ k: 'termino', l: '¿Qué terminó o dejó de ser?' }, { k: 'empezo', l: '¿Qué empezó o se abrió?' }] },
    { corto: 'Aprendizaje', t: 'Lo que descubriste', campos: [{ k: 'aprend', l: '¿Qué descubriste de ti?' }, { k: 'recursos', l: '¿Qué recursos mostraste?' }] }
  ],
  finT: 'Tu decisión',
  fin: [{ k: 'elijo', l: '¿Qué eliges ahora, a partir de lo aprendido?' }]
},
{
  id: 'lineatrans', c: 'Cambios y transiciones', n: 'Línea de transición', d: 'Pasa de un trabajo o proyecto a otro a tu ritmo', titulo: 'Mi línea de transición', sub: ['Mi transición', 'de'],
  intro: ['Para pasar de un trabajo o proyecto a otro que lo sustituye: de empleo a emprender, de un puesto a otro…', 'Lo actual se va desescalando y lo nuevo va creciendo hasta el punto de cambio', 'Herramienta de Marcos Tomaino'],
  pasos: [
    { corto: 'El presente', t: '¿Desde dónde y hacia dónde?', campos: [{ k: 'de', l: 'Lo actual', t: 'linea', ph: 'Mi trabajo en la empresa' }, { k: 'a', l: 'Lo nuevo', t: 'linea', ph: 'Mi propio proyecto' }, { k: 'ded', t: 'escalas', l: 'Tiempo y energía que dedicas hoy', filas: ['A lo actual', 'A lo nuevo'], ext: ['nada', 'todo'] }] },
    { corto: 'El para qué', t: 'Valores y necesidades', q: ['¿Para qué este cambio?'], campos: [{ k: 'valores', l: 'Valores: ¿qué es importante para ti y qué sentido tiene el cambio?' }, { k: 'neces', l: 'Necesidades: ¿qué tiene que estar cubierto para avanzar sin ponerte en riesgo? (economía, familia, descanso…)' }] },
    { corto: 'Punto de cambio', t: 'El punto de cambio', campos: [{ k: 'punto', l: '¿Qué tiene que darse para que lo nuevo pase a ser lo principal?' }, { k: 'tiempo', l: 'Tiempo: ¿a qué ritmo es sostenible para ti?', t: 'linea' }, { k: 'habil', l: 'Habilidades: ¿con qué cuentas y qué necesitas desarrollar?' }] },
    { corto: 'Los hitos', t: 'Marca los puntos clave', d: 'Lo que irás soltando de lo actual y lo que irás construyendo en lo nuevo. Ejemplos: lo comparto, reduzco jornada, primer cliente, ingresos estables.', campos: [{ k: 'hitos', t: 'lista', l: 'Mis hitos, en orden', ph: 'Primer cliente', maxi: 10, min: 2, largo: 100, nota: { l: 'Es de', op: ['Lo que suelto', 'Lo que construyo'] } }] }
  ],
  finT: 'Primer paso y revisión',
  fin: [{ k: 'paso', l: 'Tu primer paso', t: 'linea' }, { k: 'rev', l: '¿Cuándo revisarás tu línea?', t: 'linea' }]
}
);
const HF6={"arquetipos": "5c50182fd68232e6dfcc7c9a5e45e6635a950b73cec20895203c311a2db24dab", "espejos": "26a19c1632b1ee4d94d02974e4f606bbca1c603896a85e15b7f7168ced6f9cda", "radar": "3c69e4949abe41cbfd224c78a567e40afa2bd29921fe41f3500763a33dc23e04", "situacional": "b2e15a6073b7dd2a97535077c32ece92c2d8566e828bcf16a05baacbf5fbd9bf", "eisenhower": "086485a84b9e17af50d270878fb28668d1cebcede068939aae2d9c7aeedcea03", "transicion": "1b8b3993cbcddb29c8ad7f9e3ce3616c0bf5d773b1b6ce13644b68a38358bceb", "inflexion": "135a3b534c396138ab04241af4b6ecb87e16ef3071c3335a3a87800eccbfca66", "lineatrans": "273f6b6dfdb5e228e70c15994bc9b24ddf3db9317577ef5c9ef093772b194b14"};
FICHAS.forEach(f=>{if(HF6[f.id])f.h=HF6[f.id]});
