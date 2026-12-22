/* Herramientas del Maletín · tanda 2: Autoconocimiento e identidad */
const VALORES = ['Amor', 'Familia', 'Amistad', 'Libertad', 'Seguridad', 'Salud', 'Honestidad', 'Respeto', 'Justicia', 'Lealtad', 'Responsabilidad', 'Autonomía', 'Creatividad', 'Aprendizaje', 'Crecimiento personal', 'Espiritualidad', 'Paz interior', 'Alegría', 'Aventura', 'Belleza', 'Naturaleza', 'Reconocimiento', 'Éxito', 'Estabilidad económica', 'Generosidad', 'Compasión', 'Gratitud', 'Humildad', 'Coherencia', 'Compromiso', 'Pertenencia', 'Colaboración', 'Servicio a los demás', 'Equilibrio', 'Calma', 'Superación', 'Valentía', 'Sencillez', 'Tradición', 'Diversión'];
const FORTALEZAS = ['Creatividad', 'Curiosidad', 'Buen juicio', 'Amor por aprender', 'Perspectiva', 'Valentía', 'Perseverancia', 'Honestidad', 'Entusiasmo', 'Capacidad de amar', 'Amabilidad', 'Inteligencia social', 'Trabajo en equipo', 'Sentido de la justicia', 'Liderazgo', 'Perdón', 'Humildad', 'Prudencia', 'Autocontrol', 'Aprecio de la belleza', 'Gratitud', 'Esperanza', 'Sentido del humor', 'Espiritualidad', 'Organización', 'Escucha', 'Paciencia', 'Resolución de problemas'];
FICHAS.push(
{
  id: 'quiensoy', c: 'Autoconocimiento', n: 'Quién soy yo', d: 'Frases para completar y mirarte con calma', titulo: 'Quién soy yo',
  intro: ['Frases para completar sobre tus deseos, emociones, miedos, fortalezas y cómo te ves', 'No hay respuestas buenas ni malas: escribe lo primero que te venga', 'Tómate tu tiempo; puedes hacerlo en varios ratos'],
  nota: 'Lo que escribes se queda guardado en este dispositivo, así que puedes dejarlo y volver más tarde.',
  pasos: [
    { corto: 'Cómo soy', t: 'Cómo soy', campos: [
      { k: 'a1', l: 'Soy una persona que…', t: 'linea' }, { k: 'a2', l: 'Lo que más me gusta de mí es…', t: 'linea' }, { k: 'a3', l: 'Lo que menos me gusta de mí es…', t: 'linea' }, { k: 'a4', l: 'Las personas que me conocen dirían que soy…', t: 'linea' }, { k: 'a5', l: 'Me siento yo de verdad cuando…', t: 'linea' }, { k: 'a6', l: 'Algo de mí que poca gente conoce es…', t: 'linea', opc: 1 }] },
    { corto: 'Lo que siento', t: 'Lo que siento', campos: [
      { k: 'b1', l: 'Me hace feliz…', t: 'linea' }, { k: 'b2', l: 'Me pone triste…', t: 'linea' }, { k: 'b3', l: 'Me enfada…', t: 'linea' }, { k: 'b4', l: 'Me da miedo…', t: 'linea' }, { k: 'b5', l: 'Me cuesta expresar…', t: 'linea' }, { k: 'b6', l: 'Me siento en paz cuando…', t: 'linea' }] },
    { corto: 'Lo que quiero', t: 'Lo que tengo y lo que quiero', campos: [
      { k: 'c1', l: 'Se me da bien…', t: 'linea' }, { k: 'c2', l: 'Estoy orgullosa u orgulloso de…', t: 'linea' }, { k: 'c3', l: 'Me gustaría aprender…', t: 'linea' }, { k: 'c4', l: 'Lo que más deseo ahora es…', t: 'linea' }, { k: 'c5', l: 'Si no tuviera miedo, yo…', t: 'linea' }, { k: 'c6', l: 'Me gustaría que quienes mejor me conocen dijeran de mí que…', t: 'linea' }] }
  ],
  finT: 'Al leerlo todo junto',
  fin: [{ k: 'sorpresa', l: '¿Qué te sorprende o te llama la atención?' }, { k: 'olvidado', l: '¿Qué parte de ti habías dejado olvidada?', opc: 1 }]
},
{
  id: 'valores', c: 'Autoconocimiento', n: 'Reconozco mis valores', d: 'Lo que de verdad te importa y si tu objetivo lo respeta', titulo: 'Mis valores',
  intro: ['Los valores son lo que consideras más importante en tu vida', 'Eliges los que hoy más pesan, los ordenas y dices qué significan para ti', 'Al final compruebas si tu objetivo va en la misma dirección'],
  pasos: [
    { corto: 'Elige', t: '¿Qué es lo más importante en tu vida hoy?', d: 'Elige entre 5 y 10. Si falta alguno, añádelo con tus palabras.', campos: [{ k: 'val', t: 'elige', l: 'Mis valores de hoy', op: VALORES, maxsel: 10, otra: 'Otro valor' }] },
    { corto: 'Ordena', t: 'Tus cinco valores principales', d: 'De los que has elegido, escribe los cinco más importantes, del primero al quinto.', campos: [{ k: 'top', t: 'lista', l: 'Del más importante al quinto', ph: 'Libertad', maxi: 5, min: 3 }] },
    { corto: 'Significado', t: '¿Qué significa cada uno para ti?', d: 'La palabra es de todos, pero lo que significa es tuyo. Por ejemplo, «libertad» puede ser decidir mi horario o poder decir que no.', campos: [{ k: 'sig', l: 'Lo que significa cada uno de tus cinco valores', filas: 6, max: 1200 }, { k: 'no', l: '¿Qué es lo que nunca negociarías?', t: 'linea' }] }
  ],
  finT: 'Tus valores y tu objetivo',
  fin: [{ k: 'obj', l: '¿Qué objetivo tienes ahora mismo?', t: 'linea' }, { k: 'alin', l: '¿Cómo se relaciona con tus valores? ¿Alguno choca con él?' }, { k: 'ajuste', l: '¿Qué cambiarías para que tu objetivo cuide lo que te importa?', opc: 1 }]
},
{
  id: 'fortalezas', c: 'Autoconocimiento', n: 'Mis fortalezas personales', d: 'Lo mejor de ti: reconocerlo, cuidarlo y usarlo', titulo: 'Mis fortalezas',
  intro: ['Una fortaleza es algo que haces bien, que te da energía y que te sale con naturalidad', 'Las descubres a partir de momentos en los que algo te salió bien', 'Y miras cuáles usas, cuáles tienes dormidas y cuáles usas en exceso'],
  pasos: [
    { corto: 'Tus éxitos', t: 'Momentos en los que algo te salió bien', d: 'Grandes o pequeños, de cualquier etapa de tu vida.', q: ['¿Qué hiciste tú para que saliera bien?'], campos: [{ k: 'exitos', t: 'lista', l: 'Un momento por línea', ph: 'Cuando organicé la mudanza de mi madre', maxi: 6 }, { k: 'hice', l: '¿Qué hiciste tú, en esos momentos, para que salieran bien?' }] },
    { corto: 'Nómbralas', t: '¿Qué fortalezas aparecen?', d: 'Elige las que reconoces en tus historias. Puedes añadir otras.', campos: [{ k: 'fz', t: 'elige', l: 'Mis fortalezas', op: FORTALEZAS, maxsel: 8, otra: 'Otra fortaleza' }, { k: 'otros', l: 'Si se lo preguntas a dos personas que te conozcan bien, ¿qué te dicen?', opc: 1, ayuda: 'Puedes preguntarlo esta semana y volver a escribirlo aquí.' }] },
    { corto: 'Cómo las usas', t: 'En uso, dormidas o en exceso', d: 'En uso: la usas a menudo y te ayuda. Dormida: la tienes, pero la usas poco. En exceso: la usas tanto que juega en tu contra (la confianza se vuelve imprudencia).', campos: [{ k: 'uso', l: 'En uso', t: 'linea' }, { k: 'dormida', l: 'Dormidas', t: 'linea', opc: 1 }, { k: 'exceso', l: 'En exceso', t: 'linea', opc: 1 }] }
  ],
  finT: 'Úsala de otra forma',
  fin: [{ k: 'nueva', l: '¿Qué fortaleza quieres usar más, y dónde?' }, { k: 'paso', l: '¿Cómo la vas a poner en marcha esta semana?' }]
},
{
  id: 'lineatiempo', c: 'Autoconocimiento', n: 'Línea del tiempo', d: 'Tu historia en hitos, para ver lo que se repite y lo que aprendiste', titulo: 'Mi línea del tiempo', sos: 1,
  intro: ['Ordenas los momentos más importantes de tu vida, desde que naciste hasta hoy', 'Miras qué pasó, qué decidiste y qué aprendiste', 'Y llevas la línea hacia el futuro'],
  nota: 'Puede que aparezcan recuerdos difíciles. Escribe solo lo que quieras escribir: lo demás lo podéis mirar en sesión.',
  pasos: [
    { corto: 'Los hitos', t: 'Tus momentos importantes', d: 'Escribe cada momento con su año, en orden. Después marca si lo recuerdas como positivo, difícil o las dos cosas.', campos: [{ k: 'hitos', t: 'lista', l: 'Año y momento', ph: '2015 · Me mudé a Girona', maxi: 15, largo: 110, nota: { l: 'Lo recuerdo como', op: ['Positivo', 'Difícil', 'Las dos cosas'] } }] },
    { corto: 'Lo aprendido', t: 'Mira los que más te marcaron', q: ['¿Qué momentos marcaron un antes y un después?', '¿Qué recursos pusiste en juego entonces?'], campos: [{ k: 'antes', l: 'Los momentos que marcaron un antes y un después, y qué decidiste en ellos' }, { k: 'recursos', l: 'Lo que aprendiste y los recursos que usaste' }] },
    { corto: 'Lo que se repite', t: 'Mira la línea entera', campos: [{ k: 'patron', l: '¿Qué se repite en tu historia? (situaciones, decisiones, ciclos)' }] }
  ],
  finT: 'Hacia el futuro',
  fin: [{ k: 'futuro', l: '¿Qué próximos hitos te gustaría escribir en tu línea?' }, { k: 'usar', l: '¿Qué de lo aprendido quieres llevarte hacia allí?' }]
},
{
  id: 'novela', c: 'Autoconocimiento', n: 'Novela de mi vida laboral', d: 'Escribe tu día a día en el trabajo como si fuera una novela', titulo: 'La novela de mi vida laboral',
  intro: ['Describes cómo eres en el trabajo como si fueras el personaje de una novela', 'Escribes el guion de tu día a día y lo que se repite', 'Ponerlo en palabras ayuda a ver patrones que no ves desde dentro'],
  pasos: [
    { corto: 'El personaje', t: 'Cómo eres en el trabajo', campos: [{ k: 'pos', t: 'lista', l: 'Cinco rasgos positivos', ph: 'Resolutiva', maxi: 5, min: 3 }, { k: 'neg', t: 'lista', l: 'Cinco rasgos que te gustaría cambiar', ph: 'Me cuesta delegar', maxi: 5, min: 3 }] },
    { corto: 'La novela', t: 'Tu novela', d: 'Escríbela en tercera persona, de forma descriptiva: cómo empieza el día, con quién se cruza, qué decide, cómo termina. Lo que se repite.', campos: [{ k: 'titulo', l: 'Título de la novela', t: 'linea', opc: 1 }, { k: 'texto', l: 'La novela', filas: 10, max: 3000, ph: 'Cada mañana, Laura llega antes que nadie…' }] },
    { corto: 'Al leerla', t: 'Léela como si fuera de otra persona', campos: [{ k: 'siente', l: '¿Cómo te has sentido al escribirla?' }, { k: 'repite', l: '¿Qué se repite en la vida de este personaje?' }] }
  ],
  finT: 'El siguiente capítulo',
  fin: [{ k: 'dif', l: '¿Cómo podría actuar de forma diferente el personaje?' }, { k: 'paso', l: 'Un cambio pequeño que quieres probar' }]
},
{
  id: 'maslow', c: 'Autoconocimiento', n: 'Pirámide de Maslow', d: 'Qué necesidad hay detrás de lo que buscas', titulo: 'Mi pirámide de necesidades', sub: ['Mi objetivo o situación', 'obj'],
  intro: ['Cinco niveles de necesidades: cuerpo, seguridad, afecto, reconocimiento y realización', 'Sitúas tu objetivo en uno de ellos y descubres qué necesidad cubre', 'Y miras en qué nivel tienes más margen para cuidarte'],
  pasos: [
    { corto: 'Tu objetivo', t: '¿Qué quieres conseguir?', campos: [{ k: 'obj', l: 'Tu objetivo o la situación que te ocupa', t: 'linea' }] },
    { corto: 'Tus niveles', t: '¿Cómo de cubierto está cada nivel hoy?', d: 'Valora cada nivel de 0 (nada cubierto) a 10 (totalmente cubierto).', campos: [{ k: 'niv', t: 'escalas', l: 'Mis necesidades hoy', filas: ['5 · Realización: crecer, dar sentido, desarrollar mi potencial', '4 · Reconocimiento: confianza, logro, respeto', '3 · Afecto: pertenencia, amistad, relación', '2 · Seguridad: estabilidad de trabajo, ingresos, familia', '1 · Cuerpo: descanso, alimentación, salud'], ext: ['nada cubierto', 'totalmente cubierto'] }] },
    { corto: 'La necesidad', t: '¿Qué necesidad cubre tu objetivo?', campos: [{ k: 'nivel', t: 'elige', l: 'Mi objetivo está sobre todo en el nivel de…', op: ['Cuerpo', 'Seguridad', 'Afecto', 'Reconocimiento', 'Realización'], maxsel: 2 }, { k: 'otra', l: '¿De qué otras formas podrías cubrir esa necesidad?' }] }
  ],
  finT: 'Tu margen de mejora',
  fin: [{ k: 'margen', l: '¿En qué nivel tienes más margen para cuidarte?', t: 'linea' }, { k: 'paso', l: '¿Qué paso quieres dar?' }]
},
{
  id: 'equilibrio', c: 'Autoconocimiento', n: 'Equilibrio en el trabajo', d: 'Cinco niveles para ver dónde está la clave de tu cambio', titulo: 'Mi equilibrio en el trabajo', sub: ['Mi estado deseado', 'deseo'],
  intro: ['Imaginas cómo te gustaría estar en tu trabajo', 'Lo recorres en cinco niveles: entorno, lo que haces, cómo lo haces, lo que crees y quién eres', 'Y descubres en qué nivel está la clave del cambio'],
  pasos: [
    { corto: 'Tu deseo', t: 'Imagina que ya lo has conseguido', d: 'Cierra los ojos un momento. ¿Qué ves, qué oyes, qué sientes?', campos: [{ k: 'deseo', l: '¿Cómo es tu trabajo cuando estás como quieres estar?' }] },
    { corto: 'Los niveles', t: 'Recorre los cinco niveles', campos: [{ k: 'n1', l: 'Ambiente · ¿Dónde, cuándo y con quién trabajas?' }, { k: 'n2', l: 'Comportamiento · ¿Qué haces cada día?' }, { k: 'n3', l: 'Capacidades · ¿Cómo lo haces? ¿Qué sabes hacer?' }, { k: 'n4', l: 'Valores y creencias · ¿Qué es importante para ti? ¿Qué crees de ti?' }, { k: 'n5', l: 'Identidad · ¿Quién eres en tu trabajo? ¿Quién quieres ser?' }] },
    { corto: 'La clave', t: '¿Cuánto te acercan a tu estado deseado?', campos: [{ k: 'val', t: 'escalas', l: 'Cuánto te acerca cada nivel hoy', filas: ['Ambiente', 'Comportamiento', 'Capacidades', 'Valores y creencias', 'Identidad'], ext: ['me aleja', 'me acerca mucho'] }, { k: 'clave', t: 'elige', l: '¿En qué nivel sientes que está la clave?', op: ['Ambiente', 'Comportamiento', 'Capacidades', 'Valores y creencias', 'Identidad'], maxsel: 1 }] }
  ],
  finT: 'Tu cambio',
  fin: [{ k: 'fuerza', l: '¿Qué tienes ya a tu favor?' }, { k: 'cambio', l: '¿Qué cambio quieres hacer en ese nivel?' }]
},
{
  id: 'autoestima', c: 'Autoconocimiento', n: 'La escalera de la autoestima', d: 'Siete peldaños para cuidar tu relación contigo', titulo: 'Mi escalera de la autoestima',
  intro: ['Siete peldaños, desde prestarte atención hasta valorarte y tratarte con cariño', 'Valoras cómo de firme sientes cada uno hoy', 'Y eliges uno para cuidarlo con una práctica pequeña y diaria'],
  nota: 'Los peldaños se apoyan unos en otros: a menudo, reforzar uno de abajo es lo que permite subir. Ve a tu ritmo y celebra cada avance.',
  pasos: [
    { corto: 'Los peldaños', t: '¿Cómo de firme sientes cada peldaño hoy?', d: 'Del 1 (muy poco firme) al 5 (muy firme).', campos: [{ k: 'pel', t: 'escalas', l: 'Mi escalera', min: 1, max: 5, ext: ['muy poco firme', 'muy firme'], filas: ['7 · Autoestima: me valoro, me elijo y me trato con cariño', '6 · Autoevaluación: reconozco mis logros y aprendo de mis errores', '5 · Autoconcepto: conozco mis cualidades y lo que puedo mejorar', '4 · Autoaceptación: me acepto con mis luces y mis sombras', '3 · Autorrespeto: me trato con amabilidad y pongo límites', '2 · Autoconocimiento: entiendo mis emociones, necesidades y valores', '1 · Conciencia de mí: presto atención a lo que pienso, siento y hago'] }] },
    { corto: 'Un peldaño', t: 'Elige un peldaño', d: 'El menos firme o el que, si lo reforzaras, sostendría a los demás.', campos: [{ k: 'elegido', t: 'elige', l: 'El peldaño que quiero cuidar', op: ['Conciencia de mí', 'Autoconocimiento', 'Autorrespeto', 'Autoaceptación', 'Autoconcepto', 'Autoevaluación', 'Autoestima'], maxsel: 1 }, { k: 'porque', l: '¿Qué te hace darle esa puntuación?' }] }
  ],
  finT: 'Una práctica para cada día',
  fin: [{ k: 'practica', l: '¿Qué harás cada día, aunque sea pequeño, para cuidar ese peldaño?' }]
},
{
  id: 'coherencia', c: 'Autoconocimiento', n: 'Los 5 pilares de la coherencia', d: 'Autoconocimiento, aceptación, propósito, responsabilidad y acción', titulo: 'Mis 5 pilares de la coherencia', sub: ['La situación', 'sit'],
  intro: ['Una herramienta creada por Marcos Tomaino', 'Cinco pilares para vivir alineada o alineado con lo que piensas, sientes y haces', 'Valoras cada pilar, buscas dónde está la incoherencia y eliges un paso'],
  pasos: [
    { corto: 'La situación', t: '¿Dónde no te sientes coherente?', campos: [{ k: 'sit', l: 'Una situación de tu vida', t: 'linea' }, { k: 'psh', l: '¿Qué piensas, qué sientes y qué haces en esta situación?' }] },
    { corto: 'Los pilares', t: 'Valora cada pilar', d: 'De 0 (nada presente) a 10 (muy presente).', campos: [{ k: 'pil', t: 'escalas', l: 'Mis pilares hoy', filas: ['1 · Autoconocimiento: me conozco en profundidad', '2 · Aceptación: acepto quién soy, mi historia y lo que no puedo cambiar', '3 · Propósito: sé lo que es importante para mí y pongo ahí mi energía', '4 · Responsabilidad consciente: elijo y asumo mis resultados', '5 · Acción: actúo alineada o alineado con mis valores, paso a paso'] }] },
    { corto: 'La incoherencia', t: '¿Dónde se rompe la coherencia?', campos: [{ k: 'debil', l: '¿En qué pilar está la grieta y qué la provoca?' }, { k: 'sabes', l: '¿Qué sabes hoy de ti que hace un año no sabías?', opc: 1 }] }
  ],
  finT: 'Elige y actúa',
  fin: [{ k: 'paso', l: '¿Qué pequeño paso, con intención, darás esta semana?' }]
},
{
  id: 'circulos', c: 'Autoconocimiento', n: 'Círculos de influencia y preocupación', d: 'Pon tu energía en lo que sí depende de ti', titulo: 'Mis círculos de influencia',
  intro: ['Vuelcas todo lo que hoy ocupa tu mente', 'Lo repartes en tres círculos: lo que depende de ti, en lo que puedes influir y lo que no depende de ti', 'Y decides dónde poner tu energía y qué soltar'],
  pasos: [
    { corto: 'Lo que te ocupa', t: '¿Qué ocupa hoy tu mente?', d: 'Escríbelo todo, sin filtrar. Después marca en qué círculo está cada cosa.', campos: [{ k: 'temas', t: 'lista', l: 'Lo que me ocupa', ph: 'La salud de mi padre', maxi: 12, nota: { l: 'Círculo', op: ['Depende de mí', 'Puedo influir', 'No depende de mí'] } }] },
    { corto: 'Lo que ves', t: '¿Dónde está tu energía?', q: ['¿En qué círculo pasas más tiempo?', '¿Hay alguna parte de lo que no depende de ti que sí dependa un poco?'], campos: [{ k: 've', l: 'Lo que descubro' }] },
    { corto: 'Enfoca', t: 'Elige y enfoca', d: 'Elige de uno a tres temas que dependan de ti o en los que puedas influir.', campos: [{ k: 'acciones', l: 'Mis temas y una acción concreta para cada uno' }] }
  ],
  finT: 'Acepta y suelta',
  fin: [{ k: 'soltar', l: '¿Qué necesitas soltar?' }, { k: 'actitud', l: '¿Con qué actitud eliges vivir lo que no depende de ti?' }]
},
{
  id: 'zonas', c: 'Autoconocimiento', n: 'Zonas de confort, aprendizaje y pánico', d: 'Encuentra el reto justo para crecer', titulo: 'Mis zonas de aprendizaje', sub: ['Mi reto', 'reto'],
  intro: ['Confort: lo conocido. Aprendizaje: un reto con algo de incomodidad, donde se crece. Pánico: lo que desborda y bloquea', 'Colocas tus pasos en cada zona y les pones un número de reto', 'Y eliges el siguiente paso, en la zona de aprendizaje'],
  pasos: [
    { corto: 'Tu reto', t: '¿Qué quieres abordar?', campos: [{ k: 'reto', l: 'Un reto, un hábito o un cambio', t: 'linea' }] },
    { corto: 'Las zonas', t: 'Coloca cada paso en su zona', d: 'Escribe pasos posibles hacia tu reto y marca cuánto reto supone cada uno, del 1 al 10.', campos: [{ k: 'pasos', t: 'lista', l: 'Pasos posibles', ph: 'Pedir información sobre el curso', maxi: 10, nota: { l: 'Reto', op: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] } }, { k: 'comodo', l: '¿Qué te resulta cómodo? ¿Qué te bloquea?', opc: 1 }] }
  ],
  finT: 'Tu siguiente paso',
  fin: [{ k: 'paso', l: '¿Cuál sería un paso un poco más grande que lo cómodo, sin llegar al pánico?' }, { k: 'apoyo', l: '¿Qué te ayudaría a sostenerlo?' }]
}
);
const HF2={"quiensoy": "e0c8eb3eaac241f9d52f524710234c2777651905c10b4b4baaf236d6ab15563c", "valores": "d8036657b53b9a930aca0614a3b015922e9a2d7f12d1104c297c69ed28f22ab1", "fortalezas": "5f7503c27b5c79747c4e6df3c24e0a9e0ef4d3300271396a454b99edb7f9984f", "lineatiempo": "507d7d7270fa14a5e88125b3bd67190e5dda121287a24769314dfd20f714748a", "novela": "35dcb9a0f48fe664007552e471f05016e041475b92fe76af2d15464fe96269c9", "maslow": "10b0378f0bec3d7bc09c31bd265dd600b7ca3c4b939b15231aed8bb2ef48a0bb", "equilibrio": "16a1ee8ac155a49e3b62ba3e7468d435eea65e1a663ce52a7e52fdb9dfbbc0ac", "autoestima": "dd4c9aaf384526dcba6f0552150076b221bda062f3e09ac6011617e068d20e6f", "coherencia": "1fe625a535c877f720d42a1f5b96441f87b11cebb0682d1197470f3394b5d0d4", "circulos": "a5de7ff53d692cfeb19b749976bdd59db30e06e9451b90aeaef24b6a714ae3c0", "zonas": "3c4ee6b17835af5907ebacff31ea006b3d6d51c35bb8bf6494df6f4e5a2fb54a"};
FICHAS.forEach(f=>{if(HF2[f.id])f.h=HF2[f.id]});
