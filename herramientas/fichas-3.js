/* Herramientas propias de Habitar el presente · Duelo y Duelo perinatal */
FICHAS.push(
/* ---------- DUELO ---------- */
{
  id: 'crecer', c: 'Duelo', n: 'Crecer alrededor del duelo', d: 'Tu duelo no se hace pequeño: tu vida crece a su alrededor', titulo: 'Crecer alrededor del duelo', sos: 1, sub: ['A quién o qué echo de menos', 'quien1'],
  intro: ['Lois Tonkin observó que el duelo no suele hacerse más pequeño con el tiempo', 'Lo que pasa es que la vida va creciendo a su alrededor', 'Miras cuánto ocupa hoy tu duelo y qué ha ido creciendo, o puede crecer, a su alrededor'],
  nota: 'Imagina un círculo que es tu vida y, dentro, otro círculo que es tu duelo. Al principio el duelo lo llena casi todo. Con el tiempo no desaparece, pero a su alrededor aparecen personas, momentos y proyectos nuevos.',
  pasos: [
    { corto: 'Tu duelo', t: '¿Cuánto ocupa hoy tu duelo?', campos: [{ k: 'quien1', l: '¿A quién o qué echas de menos?', t: 'linea' }, { k: 'ocupa', t: 'escala', l: 'Hoy, ¿cuánto de tu vida ocupa el duelo?', min: 0, max: 10, ext: ['casi nada', 'lo llena todo'] }, { k: 'como', l: '¿Cómo es ese duelo hoy? ¿Qué lo hace más grande o más presente?', opc: 1 }] },
    { corto: 'Lo que crece', t: '¿Qué ha ido creciendo a su alrededor?', d: 'Personas, rutinas, momentos, aprendizajes, proyectos… aunque sean pequeños.', campos: [{ k: 'crece', t: 'lista', l: 'Lo que hay en mi vida, además del duelo', ph: 'Los paseos con mi perro', maxi: 10 }] },
    { corto: 'Lo que puede crecer', t: '¿Qué te gustaría que creciera?', campos: [{ k: 'quiero', t: 'lista', l: 'Lo que me gustaría añadir o cuidar', ph: 'Volver a quedar con mis amigas', maxi: 6 }] }
  ],
  finT: 'Un pequeño crecimiento',
  fin: [{ k: 'paso', l: '¿Qué pequeño paso puedes dar para que algo crezca alrededor de tu duelo, sin dejarlo de lado?' }]
},
{
  id: 'tareas', c: 'Duelo', n: 'Las tareas del duelo', d: 'Dónde estás hoy en cuatro movimientos del duelo', titulo: 'Mis tareas del duelo', sos: 1,
  intro: ['William Worden habla de cuatro tareas que vamos haciendo en el duelo, a nuestro ritmo y no siempre en orden', 'Miras cómo estás hoy en cada una', 'No es un examen: es una forma de ver qué necesitas ahora'],
  pasos: [
    { corto: 'Las cuatro tareas', t: '¿Cómo estás hoy en cada una?', d: 'De 0 (todavía no he podido) a 10 (lo siento bastante integrado). Todas las respuestas valen.', campos: [{ k: 't', t: 'escalas', l: 'Las tareas del duelo', filas: ['1 · Aceptar la realidad de la pérdida', '2 · Sentir y atravesar el dolor', '3 · Adaptarme a un mundo en el que no está', '4 · Mantener un vínculo con quien murió mientras sigo viviendo'], ext: ['todavía no he podido', 'bastante integrado'] }] },
    { corto: 'Lo que cuesta', t: '¿Qué tarea te pide más atención ahora?', campos: [{ k: 'cuesta', t: 'elige', l: 'La que más me cuesta', op: ['Aceptar la realidad', 'Sentir el dolor', 'Adaptarme', 'Mantener el vínculo y seguir viviendo'], maxsel: 1 }, { k: 'porque', l: '¿Qué te hace difícil esa tarea?' }] },
    { corto: 'Lo que ayuda', t: '¿Qué te ayuda?', campos: [{ k: 'ayuda', l: '¿Qué te ha ayudado hasta ahora a avanzar, aunque sea un poco?' }] }
  ],
  finT: 'Lo que necesitas ahora',
  fin: [{ k: 'necesito', l: '¿Qué necesitas para cuidar esa tarea?' }, { k: 'paso', l: 'Un primer paso pequeño' }]
},
{
  id: 'irvenir', c: 'Duelo', n: 'El ir y venir del duelo', d: 'Entre mirar la pérdida y mirar la vida que sigue', titulo: 'El ir y venir de mi duelo', sos: 1,
  intro: ['Margaret Stroebe y Henk Schut describen el duelo como un ir y venir', 'A ratos miramos la pérdida: lloramos, recordamos, echamos de menos', 'A ratos miramos la vida que sigue: trabajamos, organizamos, incluso nos reímos. Las dos cosas forman parte del duelo'],
  nota: 'Puedes ir rellenándola durante una semana: lo que escribes se queda guardado en este dispositivo.',
  pasos: [
    { corto: 'Tu semana', t: 'Mis momentos de la semana', d: 'Apunta momentos de tu semana y marca hacia dónde miraban.', campos: [{ k: 'mom', t: 'lista', l: 'Momento', ph: 'Lunes por la noche, mirando sus fotos', maxi: 14, nota: { l: 'Miraba', op: ['Hacia la pérdida', 'Hacia la vida', 'Las dos cosas'] } }] },
    { corto: 'Tu equilibrio', t: '¿Cómo está tu ir y venir?', q: ['¿Hay un lado en el que pasas casi todo el tiempo?', '¿Hay un lado que evitas?'], campos: [{ k: 've', l: 'Lo que descubro' }, { k: 'evito', l: '¿Qué te cuesta permitirte: llorar y recordar, o descansar y disfrutar?', opc: 1 }] }
  ],
  finT: 'Tu propio ritmo',
  fin: [{ k: 'perdida', l: 'Un momento para tu pérdida esta semana (recordar, escribir, visitar un lugar…)' }, { k: 'vida', l: 'Un momento para la vida esta semana (algo que te cuide o te dé un respiro)' }]
},
{
  id: 'carta', c: 'Duelo', n: 'Carta a quien ya no está', d: 'Escríbele y deja que te responda', titulo: 'Carta a quien ya no está', sos: 1, sub: ['Para', 'para'],
  intro: ['Escribes una carta a la persona que ha muerto: lo que quieres contarle, agradecerle o preguntarle', 'Después escribes la carta que crees que te respondería', 'Puedes leerlas en voz alta, sola o en sesión'],
  nota: 'Escribe sin corregir. No hace falta que sea bonita: hace falta que sea tuya.',
  pasos: [
    { corto: 'Tu carta', t: 'Querida… / Querido…', d: 'Algunas ideas: lo que echas de menos, lo que no pudiste decir, lo que te dejó, cómo quieres que siga formando parte de tu vida.', campos: [{ k: 'para', l: '¿A quién escribes?', t: 'linea', ph: 'Mamá' }, { k: 'carta', l: 'Tu carta', filas: 12, max: 4000 }] },
    { corto: 'Su respuesta', t: 'Lo que te respondería', d: 'Imagina que la recibe y te contesta, con sus palabras y su forma de hablar.', campos: [{ k: 'resp', l: 'Su carta', filas: 10, max: 4000 }] }
  ],
  finT: 'Después de escribir',
  fin: [{ k: 'siento', l: '¿Cómo te sientes ahora?' }, { k: 'llevo', l: '¿Qué te llevas de su respuesta?', opc: 1 }]
},
{
  id: 'legado', c: 'Duelo', n: 'Lo que me dejó', d: 'El vínculo que continúa: lo que quieres llevar contigo', titulo: 'Lo que me dejó', sos: 1, sub: ['Quién', 'quien1'],
  intro: ['La relación con quien ha muerto no se termina: cambia de forma', 'Recoges lo que te dejó: valores, frases, costumbres, maneras de mirar la vida', 'Y eliges qué quieres seguir llevando contigo'],
  pasos: [
    { corto: 'Quién era', t: 'Quién era para ti', campos: [{ k: 'quien1', l: '¿En quién piensas?', t: 'linea' }, { k: 'era', l: 'Tres palabras que le describen', t: 'linea' }, { k: 'recuerdo', l: 'Un recuerdo que te gusta volver a mirar' }] },
    { corto: 'Lo que dejó', t: 'Lo que te dejó', campos: [{ k: 'dejo', t: 'lista', l: 'Valores, frases, costumbres o aprendizajes', ph: 'Su forma de recibir a todo el mundo en casa', maxi: 10 }] },
    { corto: 'Lo que llevo', t: 'Lo que quieres llevar contigo', campos: [{ k: 'llevo', l: '¿Qué de todo eso quieres que siga vivo en ti?' }, { k: 'como', l: '¿Cómo puedes honrarlo en tu día a día?' }] }
  ],
  finT: 'Tu forma de recordar',
  fin: [{ k: 'gesto', l: 'Un gesto, ritual o costumbre para seguir sintiéndole cerca' }]
},
{
  id: 'fechas', c: 'Duelo', n: 'Mapa de fechas difíciles', d: 'Anticipa las fechas que duelen y decide cómo cuidarte', titulo: 'Mi mapa de fechas difíciles', sos: 1,
  intro: ['Hay fechas que reactivan el duelo: cumpleaños, aniversarios, fiestas, el primer día de algo', 'Muchas se pueden ver venir', 'Las apuntas y decides cómo quieres vivir cada una y qué apoyo necesitas'],
  pasos: [
    { corto: 'Las fechas', t: '¿Qué fechas te pesan?', campos: [{ k: 'fechas', t: 'lista', l: 'Fecha y qué es', ph: '14 de marzo · su cumpleaños', maxi: 12, nota: { l: 'Cuánto me pesa', op: ['Un poco', 'Bastante', 'Mucho'] } }] },
    { corto: 'Cómo vivirlas', t: 'La que tienes más cerca', campos: [{ k: 'proxima', l: '¿Cuál es la próxima fecha difícil?', t: 'linea' }, { k: 'quiero', l: '¿Cómo te gustaría vivirla? ¿Con quién, dónde, haciendo qué… o sin hacer nada?' }, { k: 'recordar', l: '¿Quieres recordarle de alguna forma ese día?', opc: 1 }] },
    { corto: 'Tu apoyo', t: 'Tu red para ese día', campos: [{ k: 'apoyo', l: '¿A quién puedes avisar o pedir compañía?' }, { k: 'plan', l: 'Si el día se hace muy cuesta arriba, ¿qué harás?' }] }
  ],
  finT: 'Tu plan',
  fin: [{ k: 'paso', l: '¿Qué puedes preparar ya para esa fecha?' }]
},
{
  id: 'otraspe', c: 'Duelo', n: 'Las otras pérdidas', d: 'Todo lo que cambió además de la persona', titulo: 'Las otras pérdidas', sos: 1, sub: ['La pérdida principal', 'princ'],
  intro: ['Cuando alguien muere, o termina una etapa, se pierden también otras cosas: rutinas, roles, planes, ingresos, una forma de vernos', 'Ponerles nombre ayuda a entender por qué duele tanto', 'Y a ver qué necesita atención ahora'],
  pasos: [
    { corto: 'La pérdida', t: '¿Qué pérdida estás viviendo?', campos: [{ k: 'princ', l: 'La pérdida principal', t: 'linea' }] },
    { corto: 'Lo que cambió', t: 'Lo que también has perdido', d: 'Piensa en tu día a día, tus planes, tus relaciones, tu casa, tu economía, cómo te ves.', campos: [{ k: 'otras', t: 'lista', l: 'Otras pérdidas', ph: 'Las comidas de los domingos', maxi: 12, nota: { l: 'Cuánto me afecta', op: ['Un poco', 'Bastante', 'Mucho'] } }] },
    { corto: 'Lo que pide', t: '¿Qué necesita atención ahora?', campos: [{ k: 'atencion', l: '¿Cuál de estas pérdidas te pesa más hoy, y qué necesitas con ella?' }] }
  ],
  finT: 'Un primer cuidado',
  fin: [{ k: 'paso', l: '¿Qué podrías hacer para cuidar esa parte?' }]
},
{
  id: 'red', c: 'Duelo', n: 'Mi red en el duelo', d: 'Quién está, qué te aporta cada persona y qué puedes pedir', titulo: 'Mi red en el duelo', sos: 1,
  intro: ['En el duelo, cada persona de tu entorno puede ayudarte de una forma distinta', 'Unas escuchan, otras acompañan en silencio, otras echan una mano con lo práctico', 'Haces tu mapa y decides qué pedir y a quién'],
  pasos: [
    { corto: 'Tu red', t: '¿Quién está cerca de ti?', campos: [{ k: 'red', t: 'lista', l: 'Persona', ph: 'Mi hermana', maxi: 12, nota: { l: 'Me ayuda con', op: ['Escuchar', 'Acompañar', 'Lo práctico', 'Distraerme'] } }] },
    { corto: 'Lo que necesitas', t: '¿Qué necesitas ahora?', campos: [{ k: 'nec', t: 'elige', l: 'Lo que más necesito', op: ['Que me escuchen sin dar consejos', 'Compañía', 'Ayuda con tareas de casa', 'Ayuda con papeleo', 'Que me pregunten cómo estoy', 'Que hablen de ella o de él', 'Tiempo a solas', 'Planes que me distraigan'], otra: 'Otra cosa' }, { k: 'falta', l: '¿Hay algo que nadie te está dando?', opc: 1 }] }
  ],
  finT: 'Una petición',
  fin: [{ k: 'peticion', l: '¿Qué vas a pedir, a quién y cómo se lo dirás?' }]
},
/* ---------- DUELO PERINATAL ---------- */
{
  id: 'cajarec', c: 'Duelo perinatal', n: 'Caja de recuerdos', d: 'Un lugar para lo que guardas de tu bebé, ahora o cuando quieras', titulo: 'La caja de recuerdos de mi bebé', sos: 1,
  intro: ['Guardar recuerdos de tu bebé ayuda a darle un lugar', 'Nunca es tarde: puedes hacerla ahora, aunque haya pasado tiempo', 'Esta guía te acompaña a pensar qué quieres guardar y dónde'],
  nota: 'Hay recuerdos que se tienen y otros que se crean después: una carta, una flor, un objeto elegido para él o para ella. Todos cuentan.',
  pasos: [
    { corto: 'Lo que tienes', t: 'Lo que ya tienes', campos: [{ k: 'tengo', t: 'elige', l: 'Recuerdos que tengo', op: ['Ecografías', 'Prueba de embarazo', 'Pulsera del hospital', 'Huellas', 'Fotos', 'Mechón de pelo', 'Ropita o mantita', 'Mensajes o tarjetas', 'Diario del embarazo'], otra: 'Otro recuerdo' }] },
    { corto: 'Lo que creas', t: 'Lo que puedes crear ahora', campos: [{ k: 'crear', t: 'elige', l: 'Me gustaría añadir', op: ['Una carta para mi bebé', 'Su nombre escrito', 'Un objeto elegido para él o ella', 'Una flor o una planta', 'Un dibujo', 'Una joya o un símbolo', 'Una canción'], otra: 'Otra idea' }] },
    { corto: 'Dónde y cuándo', t: 'Su lugar', campos: [{ k: 'donde', l: '¿Dónde quieres guardarla?', t: 'linea', ph: 'En mi armario, en una caja de madera' }, { k: 'cuando', l: '¿Cuándo te gustaría hacerla? ¿Sola, en pareja, con alguien más?' }] }
  ],
  finT: 'Antes de empezar',
  fin: [{ k: 'siento', l: '¿Qué sientes al pensar en hacerla?' }]
},
{
  id: 'cartabebe', c: 'Duelo perinatal', n: 'Carta a mi bebé', d: 'Escríbele lo que quieras que sepa', titulo: 'Carta a mi bebé', sos: 1,
  intro: ['Una carta para tu bebé, para decirle lo que quieras', 'Puedes contarle cómo le esperabas, lo que sentiste, lo que imaginabas, cómo le recuerdas', 'Escribe sin corregir: no hace falta que sea bonita, hace falta que sea tuya'],
  pasos: [
    { corto: 'Tu carta', t: 'Para ti', campos: [{ k: 'nombre', l: '¿Cómo quieres llamarle en la carta?', t: 'linea', ph: 'Su nombre, «mi bebé», «mi amor»…' }, { k: 'carta', l: 'Tu carta', filas: 14, max: 5000 }] }
  ],
  finT: 'Después de escribir',
  fin: [{ k: 'siento', l: '¿Cómo te sientes ahora?' }, { k: 'donde', l: '¿Qué quieres hacer con la carta? (guardarla en la caja de recuerdos, leerla en voz alta, compartirla…)', opc: 1 }]
},
{
  id: 'nombre', c: 'Duelo perinatal', n: 'Su nombre y su historia', d: 'Nombrarle, contar su historia y decidir quién la conoce', titulo: 'Su nombre y su historia', sos: 1, sub: ['Mi bebé', 'nom'],
  intro: ['Tu bebé existió y forma parte de tu historia', 'Si quieres, le das un nombre o recuerdas el que ya tiene', 'Escribes su historia y decides con quién quieres compartirla'],
  pasos: [
    { corto: 'Su nombre', t: 'Su nombre', d: 'Si no tiene nombre y no quieres ponérselo, está bien. Puedes escribir cómo te gusta llamarle.', campos: [{ k: 'nom', l: 'Su nombre o cómo le llamo', t: 'linea' }, { k: 'porque', l: '¿Por qué ese nombre? ¿Qué significa para ti?', opc: 1 }] },
    { corto: 'Su historia', t: 'Su historia', d: 'Cuándo supiste que venía, cómo le esperabas, lo que pasó, cómo le recuerdas.', campos: [{ k: 'historia', l: 'La historia de mi bebé', filas: 10, max: 4000 }] },
    { corto: 'Quién la conoce', t: '¿Con quién quieres compartirla?', campos: [{ k: 'saben', l: '¿Quién conoce su existencia?' }, { k: 'quiero', l: '¿A quién te gustaría que se la contaras, y cómo?', opc: 1 }] }
  ],
  finT: 'Su lugar',
  fin: [{ k: 'lugar', l: '¿Cómo quieres que tu bebé esté presente en tu vida y en la de tu familia?' }]
},
{
  id: 'misfechas', c: 'Duelo perinatal', n: 'Mis fechas', d: 'La fecha prevista, el día de su muerte y otras fechas que duelen', titulo: 'Mis fechas', sos: 1,
  intro: ['Hay fechas que pesan: la fecha prevista de parto, el día en que tu bebé murió, el 15 de octubre (día del duelo gestacional y perinatal)', 'También otras: anuncios de embarazo, cumpleaños de otros bebés, Navidad', 'Las apuntas y decides cómo cuidarte en cada una'],
  pasos: [
    { corto: 'Las fechas', t: 'Tus fechas', campos: [{ k: 'fechas', t: 'lista', l: 'Fecha y qué es', ph: '3 de mayo · fecha prevista de parto', maxi: 10, nota: { l: 'Cuánto me pesa', op: ['Un poco', 'Bastante', 'Mucho'] } }] },
    { corto: 'Cómo vivirla', t: 'La próxima fecha', campos: [{ k: 'proxima', l: '¿Cuál es la próxima?', t: 'linea' }, { k: 'quiero', l: '¿Cómo te gustaría vivirla? (un ritual, una vela, un paseo, estar en casa, trabajar o no…)' }, { k: 'pareja', l: 'Si tienes pareja, ¿cómo quiere vivirla ella o él? ¿Qué podéis hacer juntos/as?', opc: 1 }] },
    { corto: 'Tu apoyo', t: 'Tu red para ese día', campos: [{ k: 'apoyo', l: '¿A quién puedes avisar o pedir compañía?' }] }
  ],
  finT: 'Tu plan',
  fin: [{ k: 'paso', l: '¿Qué puedes preparar ya para esa fecha?' }]
},
{
  id: 'pareja', c: 'Duelo perinatal', n: 'Nuestro duelo en pareja', d: 'Cómo lo vive cada uno y qué necesitáis', titulo: 'Nuestro duelo en pareja', sos: 1,
  intro: ['Cada persona de la pareja puede vivir el duelo de una forma distinta, y a ritmos distintos', 'Eso no significa que a una le importe menos', 'Lo ideal es que cada uno responda por su lado y después lo pongáis en común'],
  pasos: [
    { corto: 'Cómo lo vivo yo', t: 'Cómo lo vivo yo', campos: [{ k: 'yo', l: '¿Cómo estoy viviendo la muerte de nuestro bebé?' }, { k: 'yoayuda', l: '¿Qué me ayuda?' }, { k: 'yonec', l: '¿Qué necesito de ti?' }] },
    { corto: 'Cómo lo veo en ti', t: 'Cómo creo que lo vives tú', campos: [{ k: 'tu', l: '¿Cómo creo que lo estás viviendo?' }, { k: 'dif', l: '¿Qué diferencias noto entre los dos? ¿Cómo me hacen sentir?' }] },
    { corto: 'Lo nuestro', t: 'Lo que compartimos', campos: [{ k: 'juntos', l: '¿Qué nos ha unido en este tiempo?' }, { k: 'cuesta', l: '¿Qué nos está costando como pareja?' }] }
  ],
  finT: 'Para los dos',
  fin: [{ k: 'acuerdo', l: 'Un gesto o acuerdo para cuidarnos en el duelo', ph: 'Hablar de nuestro bebé los domingos por la noche' }]
},
{
  id: 'frases', c: 'Duelo perinatal', n: 'Frases que duelen y lo que necesito', d: 'Para cuando el entorno no sabe acompañar', titulo: 'Frases que duelen y lo que necesito', sos: 1,
  intro: ['«Al menos…», «Ya vendrá otro», «Era muy pronto»… hay frases que duelen aunque se digan con cariño', 'Escribes las que te han dolido y lo que te habría gustado oír', 'Y preparas qué responder y qué pedir'],
  pasos: [
    { corto: 'Lo que duele', t: 'Frases que me han dolido', campos: [{ k: 'duelen', t: 'lista', l: 'Frase', ph: 'Ya vendrá otro', maxi: 8, largo: 120 }, { k: 'siento', l: '¿Qué sientes cuando te las dicen?', opc: 1 }] },
    { corto: 'Lo que necesito', t: 'Lo que me habría gustado oír', campos: [{ k: 'oir', t: 'lista', l: 'Frase o gesto', ph: 'Siento mucho que tu bebé haya muerto', maxi: 8, largo: 120 }] },
    { corto: 'Qué responder', t: 'Prepara tus respuestas', campos: [{ k: 'responder', l: '¿Qué puedes responder cuando te digan algo que duele?', ph: 'Sé que lo dices para ayudarme, pero me duele. Lo que necesito es…' }, { k: 'pedir', l: '¿A quién quieres explicarle lo que necesitas, y cómo?', opc: 1 }] }
  ],
  finT: 'Para ti',
  fin: [{ k: 'cuidar', l: '¿Cómo te vas a cuidar cuando alguien no sepa acompañarte?' }]
},
{
  id: 'ritual', c: 'Duelo perinatal', n: 'Un ritual para recordarle', d: 'Crea tu propia forma de despedirte o de recordar a tu bebé', titulo: 'Un ritual para mi bebé', sos: 1,
  intro: ['Los rituales ayudan a dar un lugar a lo que ha pasado', 'Si no pudiste despedirte como querías, o quieres recordar a tu bebé de una forma especial, puedes crear tu propio ritual', 'Nunca es tarde'],
  pasos: [
    { corto: 'Para qué', t: '¿Para qué quieres este ritual?', campos: [{ k: 'para', t: 'elige', l: 'Quiero…', op: ['Despedirme', 'Recordarle en una fecha', 'Darle un lugar en la familia', 'Agradecer su existencia', 'Soltar algo que me pesa'], otra: 'Otra intención' }] },
    { corto: 'Cómo', t: 'Cómo sería tu ritual', d: 'Algunas ideas: encender una vela, plantar un árbol o una flor, escribir y leer una carta, soltar algo en el mar o en un río, hacer una pieza con sus iniciales, reunir a quien quieras.', campos: [{ k: 'que', l: '¿Qué harás?' }, { k: 'donde', l: '¿Dónde y cuándo?', t: 'linea' }, { k: 'conquien', l: '¿Con quién, o a solas?', t: 'linea' }, { k: 'palabras', l: 'Palabras que te gustaría decir', opc: 1, filas: 5 }] }
  ],
  finT: 'Antes del ritual',
  fin: [{ k: 'preparar', l: '¿Qué necesitas preparar?' }, { k: 'despues', l: '¿Cómo te vas a cuidar después?', opc: 1 }]
},
{
  id: 'hermanos', c: 'Duelo perinatal', n: 'Contárselo a los hermanos', d: 'Cómo explicarlo según su edad', titulo: 'Contárselo a sus hermanos', sos: 1,
  intro: ['Los niños y las niñas también hacen su duelo, a su manera', 'Necesitan una explicación sencilla, sincera y adaptada a su edad', 'Esta ficha te ayuda a preparar qué decir y cómo acompañarles'],
  nota: 'Usar palabras claras ayuda: «el bebé ha muerto» se entiende mejor que «se ha ido» o «se ha dormido», que pueden confundir o asustar.',
  pasos: [
    { corto: 'Tus hijos', t: '¿A quién se lo vas a contar?', campos: [{ k: 'hijos', t: 'lista', l: 'Nombre y edad', ph: 'Marc, 6 años', maxi: 6 }, { k: 'saben', l: '¿Qué saben ya? ¿Qué han notado?', opc: 1 }] },
    { corto: 'Qué decir', t: 'Prepara lo que vas a decir', campos: [{ k: 'decir', l: 'Lo que les vas a explicar, con tus palabras', filas: 5 }, { k: 'preguntas', l: '¿Qué preguntas crees que te pueden hacer? ¿Qué les responderías?', opc: 1 }] },
    { corto: 'Acompañar', t: 'Cómo acompañarles', campos: [{ k: 'participar', l: '¿Cómo pueden participar, si quieren? (un dibujo, una carta, el ritual, la caja de recuerdos…)', opc: 1 }, { k: 'atento', l: '¿A qué vas a estar atenta o atento en los próximos días?' }] }
  ],
  finT: 'Para ti también',
  fin: [{ k: 'apoyo', l: '¿Quién puede ayudarte a ti a sostenerles?' }]
},
{
  id: 'arcoiris', c: 'Duelo perinatal', n: 'Un nuevo embarazo con miedo', d: 'Miedos, apoyos y cuidados en un embarazo después de una pérdida', titulo: 'Mi nuevo embarazo', sos: 1,
  intro: ['Un embarazo después de la muerte de un bebé puede traer alegría y miedo a la vez', 'Las dos cosas pueden convivir, y este nuevo bebé no sustituye al anterior', 'Miras tus miedos, lo que te ayuda y cómo quieres vivir este embarazo'],
  pasos: [
    { corto: 'Lo que siento', t: '¿Cómo estás viviendo este embarazo?', campos: [{ k: 'siento', t: 'elige', l: 'Lo que siento', op: ['Ilusión', 'Miedo', 'Culpa', 'Alegría', 'Desconfianza', 'Esperanza', 'Tristeza', 'Calma'], otra: 'Otra emoción' }, { k: 'miedo', t: 'escala', l: '¿Cuánto miedo sientes hoy?', min: 0, max: 10, ext: ['nada', 'muchísimo'] }] },
    { corto: 'Tus miedos', t: '¿Qué te da miedo?', campos: [{ k: 'miedos', t: 'lista', l: 'Mis miedos', ph: 'Las ecografías', maxi: 8 }, { k: 'momentos', l: '¿Qué momentos o fechas te ponen más nerviosa o nervioso?', opc: 1 }] },
    { corto: 'Lo que ayuda', t: 'Lo que te ayuda', campos: [{ k: 'ayuda', t: 'lista', l: 'Lo que me ayuda', ph: 'Ir acompañada a las revisiones', maxi: 8 }, { k: 'bebeant', l: '¿Cómo quieres que tu bebé anterior esté presente en este embarazo?', opc: 1 }] }
  ],
  finT: 'Tu forma de vivirlo',
  fin: [{ k: 'pedir', l: '¿Qué vas a pedir a tu equipo médico o a tu entorno?' }, { k: 'paso', l: 'Un cuidado para esta semana' }]
}
);
const HF3={"crecer": "55c15e7bdb22d6c59bb71514ede074a475f5133afd462b128cbb4c25b7c6c822", "tareas": "51ca17edf70d007837a9af9438cae1e35515b0f5003c659916bea816c46507a1", "irvenir": "9554ce700277b2fde1d1ea26a5e0adc6cc820690cdbf9cf47b440a76365f65ac", "carta": "8e74bd67cd2f0cfc084f9c8251e25adff1419721441fc5069f048582138f055d", "legado": "333d6910c25aa1733729cd26b9bd8f9007b7eae17725258e492b6a5a6d3ea03d", "fechas": "58412a1bb50a0d011be7ce62e571c78a96f4161332f073b11618562b5476b0ab", "otraspe": "b9d15117b8323b5fa08b505fd098af9748704d951ca2697ee90a3a71d87b36b0", "red": "30adfd36445e08dd0714af2651f6e407e3b00fc22b6ddecc580a2a745cf22cc4", "cajarec": "e6aca19fdbd3d22b3cc7d970f9497cb2ba8b8727510768de82ab938e16244b8e", "cartabebe": "a850fde393a7f93604f74f152093f10b3c1be58c1bc4e05791fa065d0e202bb8", "nombre": "657898d7185dab5d04ca0b71d2ea7cb5546e96043e21a1d38dcaece5f1b5e29b", "misfechas": "9349532904181aa0dd595b23c86b3f7214d1adf41020684733ea71b0bd3f1df7", "pareja": "5e3e650c67ac7a38881a4a9340a1d69bb4dd825906b15274df734364ea3dd18e", "frases": "680d683ef40b120194fd36e7f5f90de88af1252f9b76e68fbc5cd16c5521f364", "ritual": "62d4f8eca4d7892263a2f1537dc36076ecd982739f93d9c41a78d49f659c141a", "hermanos": "c9fd86b06b6ed7f0fdefcf48f30ef9df095b20b97325949d1dd2d876c85398dc", "arcoiris": "f09d8014670f813795c91b9b690621e835aa11dcde6ba8be35597d08366185b4"};
FICHAS.forEach(f=>{if(HF3[f.id])f.h=HF3[f.id]});
