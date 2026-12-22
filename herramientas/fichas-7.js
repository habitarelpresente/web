/* Herramientas del Maletín · tanda 7: Inicio y cierre del proceso (para la clienta) y Para mí como coach */
const ICF = ['1 · Demuestra una práctica ética', '2 · Encarna una mentalidad de coaching', '3 · Establece y mantiene acuerdos', '4 · Cultiva confianza y seguridad', '5 · Mantiene presencia', '6 · Escucha activamente', '7 · Evoca conciencia', '8 · Facilita el crecimiento del cliente'];
const IC = 'Inicio y cierre del proceso', YO = 'Para mí como coach';
FICHAS.push(
/* ---------- Inicio y cierre del proceso ---------- */
{
  id: 'bienvenida', cierre: 'Lo comentaremos en nuestra primera sesión.', c: IC, n: 'Bienvenida al proceso', d: 'Antes de la primera sesión: quién eres y qué esperas', titulo: 'Mi bienvenida al proceso',
  intro: ['Esto es para antes de nuestra primera sesión', 'Me cuentas un poco quién eres, qué te trae y qué esperas', 'No hay respuestas buenas ni malas: escribe lo que quieras compartir'],
  pasos: [
    { corto: 'Quién eres', t: 'Preséntate como quieras', d: 'Lo que te parezca importante que sepa de ti: tu momento de vida, tu familia, tu trabajo, lo que te gusta…', campos: [{ k: 'yo', l: 'Así soy yo', filas: 6 }] },
    { corto: 'Qué te trae', t: '¿Qué te trae al coaching?', q: ['¿Qué esperas de este proceso?'], campos: [{ k: 'trae', l: '¿Qué te ha hecho buscar este acompañamiento ahora?' }, { k: 'espera', l: '¿Qué esperas de este proceso?' }, { k: 'merece', l: '¿Cómo sabrás que ha merecido la pena?' }] },
    { corto: 'Qué necesitas', t: 'Lo que necesitas de mí', campos: [{ k: 'necesita', l: '¿Qué necesitas de mí como coach?' }, { k: 'ayuda', t: 'elige', l: '¿Qué te ayuda más?', op: ['Que me escuchen sin prisa', 'Que me hagan preguntas que me remuevan', 'Ir paso a paso', 'Ejercicios para hacer entre sesiones', 'Que me digan lo que ven'], otra: 'Otra cosa' }, { k: 'evitar', l: '¿Hay algo que prefieras que evitemos o que tenga en cuenta?', opc: 1 }] },
    { corto: 'Compromisos', t: 'Lo que nos comprometemos a cuidar', d: 'El coaching funciona cuando las dos partes ponemos de nuestra parte. Yo me comprometo a escucharte sin juzgar, a respetar tu ritmo y a guardar la confidencialidad.', campos: [{ k: 'comp', t: 'elige', l: 'Por tu parte, marca lo que te comprometes a cuidar', op: ['Venir a las sesiones o avisar con tiempo si no puedo', 'Ser sincera conmigo y contigo', 'Hacer lo que acordemos entre sesiones, a mi ritmo', 'Decirte si algo no me sirve'], opc: 1 }] }
  ],
  finT: 'Para nuestra primera sesión',
  fin: [{ k: 'primera', l: '¿De qué te gustaría hablar en la primera sesión?', opc: 1 }]
},
{
  id: 'confianza', cierre: 'Lo comentaremos en nuestra primera sesión.', c: IC, n: 'Confianza y confidencialidad', d: 'Lo que necesitas para sentirte segura en las sesiones', titulo: 'Nuestro espacio de confianza',
  intro: ['Lo que hablamos en las sesiones queda entre nosotras', 'Aquí ves qué significa eso y sus límites', 'Y me cuentas qué necesitas para sentirte cómoda'],
  nota: 'Esto no sustituye al acuerdo de coaching que firmamos: lo complementa.',
  pasos: [
    { corto: 'Lo acordado', t: 'Lo que te garantizo', d: 'Lo que me cuentas es confidencial. Solo podría romper esa confidencialidad si hubiera un riesgo grave para tu vida o la de otra persona, o si la ley me obligara. Mis notas son para preparar las sesiones y las guardo de forma segura.', campos: [{ k: 'leido', t: 'elige', l: 'Marca lo que has leído y entiendes', op: ['Lo que hablamos es confidencial', 'Conozco los límites de la confidencialidad', 'Sé qué pasa con las notas de la coach'] }, { k: 'dudas', l: '¿Tienes alguna duda?', opc: 1 }] },
    { corto: 'Tu comodidad', t: '¿Qué necesitas para sentirte cómoda?', q: ['¿Hay algo que quieras que quede solo entre nosotras?'], campos: [{ k: 'comoda', l: '¿Qué necesitas para sentirte cómoda hablando de lo que te importa?' }, { k: 'temas', l: '¿Hay algún tema delicado que quieras que trate con especial cuidado?', opc: 1 }] },
    { corto: 'Si hay empresa', t: 'Si el proceso lo paga tu empresa', d: 'Solo si es tu caso. Acordamos por escrito qué se comparte (por ejemplo, solo la asistencia) y qué no.', campos: [{ k: 'empresa', t: 'elige', l: '¿Es tu caso?', op: ['No, es un proceso personal', 'Sí, lo paga mi empresa'], maxsel: 1 }, { k: 'compartir', l: 'Si es así, ¿qué te parece bien que se comparta con tu empresa?', opc: 1 }] }
  ],
  finT: 'Al terminar',
  fin: [{ k: 'notas', t: 'elige', l: 'Al cerrar el proceso, prefieres que mis notas…', op: ['Se borren', 'Se guarden de forma segura por si volvemos a trabajar juntas'], maxsel: 1 }]
},
{
  id: 'cierre', cierre: 'Gracias por el camino que hemos recorrido juntos/as.', c: IC, n: 'Cierre y valoración del proceso', d: 'Lo conseguido, lo aprendido y cómo seguir sin acompañamiento', titulo: 'El cierre de mi proceso', sub: ['Mi objetivo', 'obj'],
  intro: ['Para la última sesión: miramos juntas el camino recorrido', 'Lo que has conseguido, lo que has aprendido y cómo vas a sostenerlo', 'Y tu valoración del proceso, que me ayuda a mejorar'],
  pasos: [
    { corto: 'De dónde vienes', t: '¿Cómo llegaste al proceso?', q: ['¿Qué te preocupaba entonces?'], campos: [{ k: 'obj', l: 'Mi objetivo al empezar', t: 'linea' }, { k: 'antes', l: '¿Cómo estabas al empezar?' }, { k: 'ahora', l: '¿Y cómo estás ahora?' }] },
    { corto: 'Lo conseguido', t: 'Lo que has conseguido y aprendido', q: ['¿Qué has aprendido de ti?'], campos: [{ k: 'logros', t: 'lista', l: 'Lo que he conseguido', ph: 'Poner límites en el trabajo', maxi: 8, min: 1, largo: 120 }, { k: 'aprendi', l: '¿Qué has aprendido de ti?' }, { k: 'celebra', l: '¿Cómo vas a celebrarlo?', t: 'linea', opc: 1 }] },
    { corto: 'Mantenerlo', t: 'Cómo seguir sin acompañamiento', campos: [{ k: 'alerta', l: '¿Qué señales te dirían que estás volviendo atrás?' }, { k: 'hare', l: 'Si las notas, ¿qué harás?' }, { k: 'apoyos', l: '¿Con qué apoyos cuentas?', t: 'linea' }] },
    { corto: 'Tu valoración', t: '¿Cómo ha sido el proceso para ti?', campos: [{ k: 'val', t: 'escalas', l: 'Del 0 al 10', filas: ['Me ha ayudado a avanzar', 'Me he sentido escuchada y respetada', 'El ritmo de las sesiones ha sido el adecuado', 'Lo recomendaría a alguien'], ext: ['nada', 'totalmente'] }, { k: 'mejor', l: '¿Qué ha sido lo más útil?' }, { k: 'mejora', l: '¿Qué podría mejorar?', opc: 1 }] }
  ],
  finT: 'Para terminar',
  fin: [{ k: 'testim', t: 'elige', l: '¿Me permites usar tus palabras sobre el proceso como testimonio?', op: ['Sí, con mi nombre', 'Sí, sin mi nombre', 'Prefiero que no'], maxsel: 1 }, { k: 'palabras', l: 'Si quieres, escribe aquí unas palabras sobre el proceso', opc: 1 }]
},
/* ---------- Para mí como coach ---------- */
{
  id: 'guionses', cierre: '', c: YO, n: 'Guion orientativo de sesión', d: 'Prepara y repasa una sesión con sus cuatro fases', titulo: 'Guion de sesión', sub: ['Clienta', 'cli'],
  intro: ['Cuatro fases: acuerdo, proyecto, exploración y acción', 'No es una receta: la combinas con tu intuición', 'Tus cuatro responsabilidades: descubrir, estimular, obtener y responsabilizar'],
  pasos: [
    { corto: 'Acuerdo', t: 'Fase 0 · Acuerdo', d: '«¿De qué quieres hablar hoy?»', campos: [{ k: 'cli', l: 'Clienta (nombre o código) y n.º de sesión', t: 'linea' }, { k: 'tema', l: 'Tema de la sesión', t: 'linea' }, { k: 'llevar', l: 'Lo que quiere llevarse hoy', t: 'linea' }] },
    { corto: 'Proyecto', t: 'Fase 1 · Proyecto', campos: [{ k: 'obj', l: 'Objetivos' }, { k: 'valores', l: 'Valores que hay detrás', opc: 1 }] },
    { corto: 'Exploración', t: 'Fase 2 · Exploración', d: '«¿Qué te frena?»', campos: [{ k: 'realidad', l: 'Realidad presente: fortalezas, áreas de mejora, creencias' }, { k: 'herram', l: 'Herramientas que usé o que podría usar', t: 'linea', opc: 1 }] },
    { corto: 'Acción', t: 'Fase 3 · Acción', d: 'Deja tiempo para que la clienta resuma. «¿Qué te llevas de hoy?»', campos: [{ k: 'plan', l: 'Plan de acción co-creado' }, { k: 'resumen', l: 'Lo que la clienta dice que se lleva' }] }
  ],
  finT: 'Después de la sesión',
  fin: [{ k: 'resp', t: 'elige', l: '¿Qué responsabilidades cuidé bien?', op: ['Descubrir lo que quiere', 'Estimular que se descubra', 'Obtener sus propias soluciones', 'Mantener su responsabilidad'], opc: 1 }, { k: 'tiempo', l: '¿Cómo gestioné el tiempo?', t: 'linea', opc: 1 }]
},
{
  id: 'registro', cierre: '', c: YO, n: 'Registro de seguimiento', d: 'Tema, avances y acuerdos de cada sesión', titulo: 'Registro de sesión', sub: ['Clienta', 'cli'],
  intro: ['Un registro por sesión para seguir acuerdos y compromisos', 'Identifica a la clienta con un código y recoge solo lo necesario', 'Las horas y los pagos siguen en tu Excel de clientes'],
  pasos: [
    { corto: 'Sesión', t: 'Datos de la sesión', campos: [{ k: 'cli', l: 'Código de la clienta', t: 'linea', ph: 'C-07' }, { k: 'num', l: 'N.º de sesión y fecha', t: 'linea' }, { k: 'tipo', t: 'elige', l: 'Tipo', op: ['Online', 'Presencial', 'Teléfono'], maxsel: 1 }] },
    { corto: 'Desde la última', t: '¿Qué ha pasado desde la última sesión?', d: '«¿Qué acordamos y qué has hecho?»', campos: [{ k: 'desde', l: 'Lo que ha pasado' }, { k: 'acuerdos', l: 'Acuerdos de la sesión anterior: qué ha hecho' }] },
    { corto: 'Hoy', t: 'La sesión de hoy', campos: [{ k: 'tema', l: 'Tema', t: 'linea' }, { k: 'avances', l: 'Avances' }, { k: 'nuevos', l: 'Nuevos acuerdos y compromisos' }] }
  ],
  finT: 'Mi aprendizaje como coach',
  fin: [{ k: 'aprend', l: '¿Qué he aprendido yo en esta sesión?' }]
},
{
  id: 'escucha', cierre: '', c: YO, n: 'Escucha estructurada', d: 'Animar, aclarar, sintetizar y reflexionar', titulo: 'Mi práctica de escucha',
  intro: ['Cuatro movimientos de la escucha activa: animar, aclarar, sintetizar y reflexionar', 'No es una secuencia rígida: te mueves entre ellos según la conversación', 'Úsala para repasar una sesión o una conversación de práctica'],
  pasos: [
    { corto: 'Animar', t: 'Animar', d: '«¿Y qué más?» Señales verbales y no verbales que invitan a seguir hablando.', campos: [{ k: 'animar', l: '¿Cómo animé a la otra persona a seguir hablando?' }] },
    { corto: 'Aclarar', t: 'Aclarar', d: '«Si te he entendido bien, lo que más te preocupa es… ¿Es así?»', campos: [{ k: 'aclarar', l: '¿Qué reformulé para comprobar que había entendido?' }] },
    { corto: 'Sintetizar', t: 'Sintetizar y reflexionar', d: '«De todo lo que has contado, ¿qué es lo esencial para ti?»', campos: [{ k: 'sint', l: '¿Le pedí que resumiera lo esencial?' }, { k: 'refl', l: '¿Cómo validé y pensé con ella sobre lo escuchado?' }, { k: 'valor', t: 'escalas', l: '¿Cómo lo hice?', filas: ['Animar', 'Aclarar', 'Sintetizar', 'Reflexionar'], min: 1, max: 5, ext: ['poco', 'muy bien'] }] }
  ],
  finT: 'Para la próxima',
  fin: [{ k: 'foco', l: '¿Qué movimiento quiero cuidar más en la próxima sesión?', t: 'linea' }]
},
{
  id: 'reformula', cierre: '', c: YO, n: 'Reformulación', d: 'Devolver la esencia con sus palabras, sin interpretar', titulo: 'Mi práctica de reformulación',
  intro: ['Escucha, construye con sus palabras clave, valida y avanza', 'Sin juicios ni opiniones', 'Practica con frases reales de una sesión'],
  pasos: [
    { corto: 'Lo que dijo', t: 'Lo que dijo la clienta', d: 'Deja que desarrolle la idea hasta el final.', campos: [{ k: 'dijo', l: 'Sus palabras, lo más literal posible', filas: 4 }, { k: 'clave', l: 'Sus palabras clave', t: 'linea' }] },
    { corto: 'Reformula', t: 'Tu reformulación', d: '«Déjame ver si te he entendido…»', campos: [{ k: 'ref', l: 'Mi reformulación' }, { k: 'revisa', t: 'elige', l: 'Comprueba', op: ['Usa sus palabras clave', 'No añade interpretaciones', 'No lleva juicios ni consejos', 'Es breve'], opc: 1 }] },
    { corto: 'Valida y avanza', t: 'Valida y avanza', campos: [{ k: 'valida', l: 'Pregunta para validar', t: 'linea', ph: '¿Es esto lo que querías expresar?' }, { k: 'avanza', l: 'Pregunta para avanzar', t: 'linea', ph: '¿Qué es lo más importante de todo esto?' }] }
  ],
  finT: 'Lo que aprendo',
  fin: [{ k: 'aprend', l: '¿Qué he aprendido de esta reformulación?', opc: 1 }]
},
{
  id: 'preguntas', cierre: '', c: YO, n: 'Banco de preguntas', d: 'Tus preguntas poderosas para cada momento de la sesión', titulo: 'Mi banco de preguntas',
  intro: ['Una pregunta poderosa es breve, clara y abierta', 'Sin «¿por qué?» y sin un consejo escondido', 'Aquí vas guardando las tuyas, para cada momento de la sesión'],
  pasos: [
    { corto: 'Apertura y objetivo', t: 'Apertura y objetivo', d: 'Ejemplo: «¿Qué quieres conseguir?»', campos: [{ k: 'ap', t: 'lista', l: 'Mis preguntas de apertura', maxi: 8, largo: 140, opc: 1, ph: '¿De qué quieres hablar hoy?' }, { k: 'ob', t: 'lista', l: 'Mis preguntas de objetivo', maxi: 8, largo: 140, opc: 1, ph: '¿Qué te gustaría que fuera diferente?' }] },
    { corto: 'Diagnóstico y opciones', t: 'Diagnóstico y opciones', d: 'Ejemplo: «¿Qué está pasando realmente?»', campos: [{ k: 'di', t: 'lista', l: 'Mis preguntas de diagnóstico', maxi: 8, largo: 140, opc: 1, ph: '¿Qué te impide avanzar?' }, { k: 'op', t: 'lista', l: 'Mis preguntas de opciones', maxi: 8, largo: 140, opc: 1, ph: '¿Qué opciones tienes?' }] },
    { corto: 'Acción y cierre', t: 'Acción y cierre', d: 'Ejemplo: «¿Qué vas a hacer?»', campos: [{ k: 'ac', t: 'lista', l: 'Mis preguntas de acción', maxi: 8, largo: 140, opc: 1, ph: '¿Cuál es tu primer paso?' }, { k: 'ci', t: 'lista', l: 'Mis preguntas de cierre', maxi: 8, largo: 140, opc: 1, ph: '¿Qué te llevas de hoy?' }] }
  ],
  finT: 'Revisa tus preguntas',
  fin: [{ k: 'cambiar', l: '¿Alguna empieza por «¿por qué?» o lleva un consejo dentro? Escríbela de nuevo', opc: 1 }]
},
{
  id: 'feedback', cierre: '', c: YO, n: 'Preparar un feedback', d: 'De la observación al compromiso, sin juicio', titulo: 'Mi feedback preparado', sub: ['Clienta', 'cli'],
  intro: ['El feedback ofrece una mirada neutra para que la clienta vea su impacto', 'Antes: comprueba si estás en sintonía y si es el momento', 'Cinco pasos: observación, efecto, validación, alternativas y compromiso'],
  pasos: [
    { corto: 'Antes', t: 'Antes de darlo', campos: [{ k: 'cli', l: 'Clienta (nombre o código)', t: 'linea' }, { k: 'antes', t: 'elige', l: 'Comprueba', op: ['Estoy en sintonía con ella', 'Es el momento adecuado', 'No hay carga emocional mía'] }] },
    { corto: 'Observación y efecto', t: 'Observación y efecto', d: '«¿Puedo compartir contigo algo que he observado?»', campos: [{ k: 'obs', l: 'Observación: lo que he visto u oído (hechos, sin interpretar)', ph: 'He notado que cuando hablas de tu equipo bajas la voz' }, { k: 'efecto', l: 'Efecto: lo que me ha provocado', ph: 'Me cuesta oírte justo ahí' }] },
    { corto: 'Validación', t: 'Validación y alternativas', campos: [{ k: 'valida', l: 'Pregunta para contrastarlo con ella', t: 'linea', ph: '¿Te reconoces en esto?' }, { k: 'alt', l: 'Preguntas para que busque otras formas de actuar', opc: 1 }] }
  ],
  finT: 'Compromiso',
  fin: [{ k: 'comp', l: '¿Cómo le preguntaré cuándo lo pondrá en práctica?', t: 'linea' }, { k: 'como', l: 'Después de darlo: ¿cómo lo recibió?', opc: 1 }]
},
{
  id: 'noverbal', cierre: '', c: YO, n: 'Lenguaje verbal y no verbal', d: 'Palabras, voz y cuerpo: ¿dicen lo mismo?', titulo: 'Mi observación de la comunicación', sub: ['Persona observada', 'quienobs'],
  intro: ['Tres canales: palabras (qué decimos), voz (cómo suena) y cuerpo (cómo se mueve)', 'Lo útil es detectar cuándo no dicen lo mismo y explorarlo', 'Entrena primero con personas que no sean clientas'],
  nota: 'La regla del 7 %, 38 % y 55 % (Mehrabian) solo se aplica cuando alguien expresa sentimientos y sus palabras contradicen su tono o su gesto.',
  pasos: [
    { corto: 'Línea base', t: 'Su línea base', d: 'Cómo es su voz y su postura cuando está tranquila.', campos: [{ k: 'quienobs', l: 'A quién observo (nombre o código)', t: 'linea' }, { k: 'base', l: 'Su voz y su postura en calma' }] },
    { corto: 'Señales', t: 'Señales que observo', campos: [{ k: 'voz', t: 'elige', l: 'Voz', op: ['Cambia el volumen', 'Cambia el tono', 'Habla más rápido', 'Habla más despacio', 'Se entrecorta'], opc: 1 }, { k: 'cuerpo', t: 'elige', l: 'Cuerpo', op: ['Baja la mirada', 'Sonríe', 'Cambia la postura', 'Gestos con las manos', 'Cambia la respiración'], opc: 1 }, { k: 'incong', l: '¿En qué momento palabras, voz y cuerpo no decían lo mismo?' }] },
    { corto: 'Devolverlo', t: 'Devuélvelo sin interpretar', d: 'Describe lo que ves y deja que ella le dé significado.', campos: [{ k: 'devol', l: 'Cómo se lo devolvería', ph: 'Al hablar de tu ascenso has sonreído y has bajado la mirada. ¿Qué pasa ahí?' }] }
  ],
  finT: 'Mi coherencia',
  fin: [{ k: 'yo', l: '¿Mi cuerpo, mi tono y mi ritmo acompañaban lo que decía?' }]
},
{
  id: 'presencia', cierre: '', c: YO, n: 'La presencia del coach', d: 'Después de la sesión: ¿dónde seguiste a la clienta y dónde tu plan?', titulo: 'Mi presencia en la sesión', sub: ['Sesión', 'ses'],
  intro: ['La presencia es seguir lo que surge, no un guion: una danza entre coach y clienta', 'Curiosidad, intuición, flexibilidad, humor, silencio y emociones', 'Repasa la sesión poco después de terminar, en un momento tranquilo'],
  pasos: [
    { corto: 'Puntúa', t: '¿Cómo estuve presente?', d: 'Del 1 al 10, con ejemplos concretos de la sesión.', campos: [{ k: 'ses', l: 'Sesión (clienta y fecha)', t: 'linea' }, { k: 'pres', t: 'escalas', l: 'Del 1 al 10', filas: ['Pregunté desde la curiosidad genuina', 'Confié en mi intuición', 'Me adapté a lo que surgía', 'Usé el humor cuando encajaba', 'Dejé espacio al silencio', 'Sostuve las emociones intensas sin miedo'], min: 1, max: 10, ext: ['poco', 'del todo'] }] },
    { corto: 'Momentos', t: 'Los momentos de la sesión', q: ['¿En qué momento me fui de la sesión?', '¿Dónde seguí a la clienta y dónde mi plan?'], campos: [{ k: 'mefui', l: '¿En qué momento me fui de la sesión?' }, { k: 'plan', l: '¿Dónde seguí a la clienta y dónde mi plan?' }] },
    { corto: 'Flexibilidad', t: 'Tu flexibilidad', campos: [{ k: 'flex', t: 'lista', l: 'Tres maneras en las que fui, o podría haber sido, flexible', maxi: 3, min: 1, largo: 140 }] }
  ],
  finT: 'Para la próxima',
  fin: [{ k: 'necesita', l: '¿Qué necesita esta clienta de mí en la próxima sesión?' }]
},
{
  id: 'compicf', cierre: '', c: YO, n: 'Autoevaluación en las 8 competencias', d: 'Revisa cada sesión con las competencias de la ICF', titulo: 'Mi autoevaluación ICF', sub: ['Sesión', 'ses'],
  intro: ['Después de cada sesión, revisas cómo pusiste en juego las 8 competencias de la ICF', 'Puntúa con conductas concretas, no con sensaciones', 'Y elige una sola competencia para cuidar en la próxima'],
  pasos: [
    { corto: 'La sesión', t: 'Recorre la sesión', q: ['¿Qué momento recuerdo con más claridad?'], campos: [{ k: 'ses', l: 'Sesión (clienta y fecha)', t: 'linea' }, { k: 'momentos', l: 'Momentos clave: preguntas que abrieron algo, bloqueos, cambios de energía' }] },
    { corto: 'Puntúa', t: 'Puntúa cada competencia', d: 'Del 1 al 5. «¿Qué hice exactamente que me lleva a esta puntuación?»', campos: [{ k: 'icf', t: 'escalas', l: 'Del 1 al 5', filas: ICF, min: 1, max: 5, ext: ['a mejorar', 'muy bien'] }] },
    { corto: 'A favor y a mejorar', t: 'Lo que funcionó y lo que cambiaría', campos: [{ k: 'favor', l: 'A favor: lo que funcionó' }, { k: 'mejorar', l: 'A mejorar: si repitiera la sesión, ¿qué cambiaría?' }] }
  ],
  finT: 'Mi foco',
  fin: [{ k: 'foco', l: 'La competencia que cuidaré en la próxima sesión', t: 'linea' }, { k: 'como', l: '¿Cómo lo haré?', t: 'linea' }]
},
{
  id: 'bitacora', cierre: '', c: YO, n: 'Cuaderno de bitácora del coach', d: 'Tu misión, visión, valores y lo que necesitas para ejercer', titulo: 'Mi cuaderno de bitácora',
  intro: ['Un documento vivo para tener presente lo que es básico para ti como coach', 'Tu misión, tu visión, tus valores, tus límites y lo que necesitas', 'Revísalo cada trimestre o cuando notes un cambio importante'],
  pasos: [
    { corto: 'Identidad', t: 'Tu identidad como coach', campos: [{ k: 'mision', l: 'Mi misión: para qué acompaño' }, { k: 'vision', l: 'Mi visión: hacia dónde voy como coach' }, { k: 'valores', t: 'lista', l: 'Mis valores al ejercer', maxi: 6, min: 1, largo: 60, ph: 'Respeto al ritmo de cada persona' }] },
    { corto: 'Límites', t: 'Tus límites y necesidades', campos: [{ k: 'limites', l: 'Mis límites: lo que no hago o no acepto' }, { k: 'necesito', l: 'Lo que necesito para estar bien al acompañar (descanso, supervisión, espacio…)' }, { k: 'patrones', l: 'Mis patrones: lo que me pasa a veces en sesión y tengo que vigilar', opc: 1 }] },
    { corto: 'Hoy', t: 'Tu momento actual', q: ['¿Qué ha cambiado desde la última vez?'], campos: [{ k: 'fecha', l: 'Fecha de esta revisión', t: 'linea' }, { k: 'cambio', l: '¿Qué ha cambiado en mi realidad personal o profesional?' }, { k: 'fuertes', l: 'Mis fortalezas como coach ahora' }, { k: 'desarrollo', l: 'Lo que quiero desarrollar' }] }
  ],
  finT: 'Para supervisión',
  fin: [{ k: 'llevar', l: '¿Qué quiero llevar a supervisión o compartir con mi mentor?', opc: 1 }]
}
);
const HF7={"bienvenida": "d198ad2d8c7f4216aeb10b34671b0b84770cba8fdcfead7f54d3bd9d6744627e", "confianza": "2a4d928e4c664209ac9fa0529f225ec7c63263429941ebc7e94a2d471f4a1e4d", "cierre": "853c4ff5732cf2352424e099b64fc991f7b4608be5feaeed7919ef2b31283641", "guionses": "7bbc76b42f800ac4e1ce6fb85c2de7732cc07a8f25de2016eac5894d608a9019", "registro": "083751a03991d7323d8c8da22a1079cf7a9ade40d41a6f503188aa4ad97218da", "escucha": "fde103fe0445a2014109d535a183375a946f487f4ac53c76b261a07db4cfbc6f", "reformula": "b31e53f591cff012409a08dfae406a7fe6ceea7c72d6cab22c8b533dfd7115fd", "preguntas": "91e97526c6d472cba912ea3cd71a5d5983e70c5c84b91a6daf125226bc9561c4", "feedback": "08e6c40eeada30091cc2788411bd35c9d6dd1a99d9e8bcc9743c5f9026eaf27b", "noverbal": "1e94b4909c5f11c5e7df080bd80429d9c2dc071196b0b4c7757126bc63b3e204", "presencia": "f8d0f1a137d07385890c33fb065a73dfb0db2722438fafdd0a723b01b95d16ee", "compicf": "9f4a951863f6fccbb55fd2e7944e7218172d37232ace0154810c29a9838232ef", "bitacora": "ca9725b0a7491381658f5d43d2a7f4803370dadbf42cd1d2e1a00bbc0bc4fcd9"};
FICHAS.forEach(f=>{if(HF7[f.id])f.h=HF7[f.id]});
