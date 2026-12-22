/* Herramientas del Maletín · tanda 1: Emociones y energía, Relaciones y comunicación */
const EMOCIONES = ['Serenidad', 'Alegría', 'Éxtasis', 'Aceptación', 'Confianza', 'Admiración', 'Aprensión', 'Miedo', 'Terror', 'Distracción', 'Sorpresa', 'Asombro', 'Melancolía', 'Tristeza', 'Pena', 'Aburrimiento', 'Aversión', 'Asco', 'Enfado', 'Ira', 'Furia', 'Interés', 'Anticipación', 'Vigilancia'];
const TEMP = n => n >= 9 ? 'Desbordamiento: primero parar y calmarte' : n >= 7 ? 'Alerta: haz una pausa antes de actuar' : n >= 4 ? 'Activación: lo sientes, pero puedes elegir cómo responder' : 'Calma: buen momento para decidir y hablar';
FICHAS.push(
{
  id: 'emociones', c: 'Emociones', n: 'Rueda de las emociones', d: 'Ponle nombre a lo que sientes y escucha qué te pide', titulo: 'Mi rueda de las emociones', sos: 1, sub: ['La situación', 'sit'],
  intro: ['Pasar de «estoy mal» a saber exactamente qué sientes', 'Cada emoción trae un mensaje: algo que necesitas o que te importa', 'Al final eliges cómo quieres responder'],
  pasos: [
    { corto: 'La situación', t: '¿Qué ha pasado?', d: 'Piensa en una situación reciente que te haya removido.', campos: [{ k: 'sit', l: 'Cuéntala en pocas líneas', ph: 'Lo que pasó, con quién, cuándo' }] },
    { corto: 'Nómbrala', t: '¿Qué sientes?', d: 'Las emociones van de menos a más intensas: por ejemplo, aprensión, miedo y terror. Elige las palabras que más se acercan a lo que sientes.', campos: [{ k: 'emo', t: 'elige', l: 'Lo que siento', op: EMOCIONES, maxsel: 4, otra: 'Otra emoción con tus palabras' }, { k: 'int', t: 'escala', l: '¿Con qué intensidad lo sientes ahora?', min: 1, max: 10, ext: ['muy poca', 'muchísima'] }, { k: 'cuerpo', l: '¿Dónde lo notas en el cuerpo?', t: 'linea', opc: 1, ph: 'Pecho, estómago, garganta, hombros…' }] },
    { corto: 'Su mensaje', t: '¿Qué te dice esta emoción?', d: 'Las emociones no son buenas ni malas: informan. La tristeza suele hablar de algo que importa y se ha perdido; la ira, de un límite que se ha cruzado; el miedo, de una necesidad de seguridad.', q: ['¿Qué te importa en esta situación?', '¿Qué necesitas?'], campos: [{ k: 'msj', l: 'Lo que me está diciendo' }, { k: 'nec', l: 'Lo que necesito', t: 'linea' }] }
  ],
  finT: '¿Cómo quieres responder?',
  fin: [{ k: 'reac', l: '¿Qué harías si te dejaras llevar por la emoción?', opc: 1 }, { k: 'resp', l: '¿Cómo eliges responder ahora?' }, { k: 'paso', l: 'Un primer paso para cuidar lo que necesitas' }]
},
{
  id: 'termometro', c: 'Emociones', n: 'Termómetro emocional', d: 'Mide tu temperatura emocional y descubre qué te calma', titulo: 'Mi termómetro emocional', sos: 1, sub: ['La situación', 'sit'],
  intro: ['Una escala del 1 al 10 para saber cuándo eliges tú y cuándo te arrastra la emoción', 'Reconoces tus señales de alerta', 'Y apuntas lo que a ti te ayuda a bajar la temperatura'],
  nota: '1 a 3 · Calma: buen momento para decidir y hablar. 4 a 6 · Activación: sientes la emoción y puedes elegir. 7 a 8 · Alerta: reaccionas rápido; haz una pausa. 9 a 10 · Desbordamiento: primero para y cálmate.',
  pasos: [
    { corto: 'Mide', t: '¿A qué temperatura estás?', campos: [{ k: 'sit', l: '¿En qué situación piensas?', t: 'linea', ph: 'Una discusión, una noticia, un día difícil…' }, { k: 'emo', l: '¿Qué emoción aparece?', t: 'linea' }, { k: 't1', t: 'escala', l: 'Del 1 al 10, ¿con qué intensidad la sientes?', min: 1, max: 10, ext: ['calma', 'desbordamiento'], lee: TEMP }] },
    { corto: 'Tus señales', t: '¿Cómo sabes que estás subiendo?', d: 'Cada persona tiene sus propias señales. Reconocerlas a tiempo te da margen para elegir.', campos: [{ k: 'cuerpo', l: 'Lo que noto en el cuerpo', t: 'lista', ph: 'Calor en la cara, nudo en el estómago…' }, { k: 'mente', l: 'Lo que pienso o me digo', t: 'linea', opc: 1 }, { k: 'impulso', l: 'Lo que me dan ganas de hacer', t: 'linea', opc: 1 }] },
    { corto: 'Lo que te calma', t: '¿Qué te ayuda a bajar la temperatura?', d: 'Respirar, hacer una pausa, moverte, hablar con alguien… Apunta lo que a ti te funciona de verdad.', campos: [{ k: 'calma', l: 'Lo que me ayuda', t: 'lista', ph: 'Salir a caminar diez minutos' }, { k: 't2', t: 'escala', l: 'Después de usarlo, ¿a qué temperatura estarías?', min: 1, max: 10, ext: ['calma', 'desbordamiento'], lee: TEMP, opc: 1 }] }
  ],
  finT: 'Tu plan para la próxima vez',
  fin: [{ k: 'aviso', l: '¿A partir de qué número quieres parar antes de actuar?', t: 'linea', ph: 'Por ejemplo: a partir del 7' }, { k: 'plan', l: '¿Qué harás cuando notes tus señales?' }]
},
{
  id: 'energia', c: 'Emociones', n: 'Mi semana energética', d: 'Lo que te da energía y lo que te la quita, en una semana', titulo: 'Mi semana energética',
  intro: ['Durante una semana, apunta en qué empleas tu tiempo', 'Marca si cada actividad te llena de energía o te la quita', 'Al final decides qué quieres cambiar'],
  nota: 'Puedes ir rellenándola durante la semana: lo que escribes se queda guardado en este dispositivo.',
  pasos: [
    { corto: 'Lo que hago', t: 'Mis actividades de la semana', d: 'Apunta las actividades que más tiempo te ocupan: trabajo, casa, cuidados, pantallas, ocio, personas…', campos: [{ k: 'act', t: 'lista', l: 'Actividad y horas aproximadas', ph: 'Reuniones del trabajo · 8 h', maxi: 12, nota: { l: 'Energía', op: ['Me da', 'Neutra', 'Me quita'] } }] },
    { corto: 'Lo que veo', t: '¿Qué descubres?', q: ['¿Hacia dónde se inclina tu semana?', '¿Hay algo que te sorprenda?'], campos: [{ k: 've', l: 'Lo que me llama la atención' }, { k: 'da', l: '¿Qué te da más energía de todo?', t: 'linea' }, { k: 'quita', l: '¿Qué te quita más energía?', t: 'linea' }] },
    { corto: 'Lo que cambio', t: 'Prescindir, delegar, reducir o aumentar', campos: [{ k: 'menos', l: '¿Qué puedes dejar, delegar o reducir?' }, { k: 'mas', l: '¿Qué quieres que ocupe más espacio?' }] }
  ],
  finT: 'Tu próxima semana',
  fin: [{ k: 'paso', l: 'Un cambio concreto para la semana que viene' }]
},
{
  id: 'tengoque', c: 'Emociones', n: 'Tengo que… / Sueños', d: 'Tus obligaciones y tus deseos, frente a frente', titulo: 'Tengo que… / Sueños',
  intro: ['Dos listas: lo que sientes que «tienes que» hacer y lo que te gustaría hacer o vivir', 'Te ayuda a ver qué te resta energía y qué te la da', 'Y qué necesidad hay detrás de cada sueño'],
  pasos: [
    { corto: 'Tengo que', t: 'Mis «tengo que…»', d: 'Escribe las obligaciones que te pesan, tal como te las dices.', campos: [{ k: 'tq', t: 'lista', l: 'Tengo que…', ph: 'Tengo que estar siempre disponible', maxi: 10 }] },
    { corto: 'Sueños', t: 'Mis sueños', d: 'Lo que te gustaría hacer, tener o vivir, grande o pequeño.', campos: [{ k: 'su', t: 'lista', l: 'Me gustaría…', ph: 'Me gustaría aprender cerámica', maxi: 10 }] },
    { corto: 'Lo que hay detrás', t: 'Mira las dos listas', q: ['¿Qué «tengo que» es realmente obligatorio? ¿Cuál podría ser «elijo»?', '¿Qué necesidad cubre tu sueño más importante?'], campos: [{ k: 'elijo', l: 'Un «tengo que» que podría convertirse en «elijo» o soltarse' }, { k: 'nec', l: 'Mi sueño más importante y lo que necesito con él' }] }
  ],
  finT: '¿Cómo te acercas a lo que te da energía?',
  fin: [{ k: 'alt', l: '¿Cómo puedes atender esa necesidad, yendo a por el sueño o de otra manera?' }, { k: 'paso', l: 'Un primer paso pequeño' }]
},
{
  id: 'autocompasion', c: 'Emociones', n: 'Autocompasión', d: 'Háblate como le hablarías a alguien a quien quieres', titulo: 'Mi diálogo con amabilidad', sos: 1, sub: ['La situación', 'sit'],
  intro: ['Observas cómo te hablas cuando algo sale mal', 'Lo comparas con lo que le dirías a alguien a quien quieres', 'Y creas una frase y un gesto de apoyo para ti'],
  nota: 'Tratarte con amabilidad no es justificarlo todo ni bajar el listón: es sostenerte mientras aprendes, como haría un buen entrenador.',
  pasos: [
    { corto: 'Tu voz crítica', t: '¿Qué te dijiste?', d: 'Recuerda un error o algo que salió mal hace poco.', campos: [{ k: 'sit', l: '¿Qué pasó?', t: 'linea' }, { k: 'dijo', l: '¿Qué te dijiste, con tus palabras exactas?' }, { k: 'tono', l: '¿Con qué tono?', t: 'linea', ph: 'Duro, burlón, frío…', opc: 1 }] },
    { corto: 'Tu amiga o amigo', t: 'Si le pasara a alguien a quien quieres', campos: [{ k: 'amigo', l: '¿Qué le dirías?' }, { k: 'dif', l: '¿Qué diferencia notas entre las dos voces?' }] },
    { corto: 'Tres miradas', t: 'Mira la situación de otra manera', campos: [{ k: 'amab', l: 'Con amabilidad: ¿qué te dirías para apoyarte, sin dureza?' }, { k: 'hum', l: 'Con humanidad compartida: ¿a cuánta gente le pasa algo parecido?' }, { k: 'aten', l: 'Con atención plena: ¿qué sientes, sin exagerarlo ni negarlo?' }] }
  ],
  finT: 'Tu frase y tu gesto',
  fin: [{ k: 'frase', l: 'La frase que quieres decirte cuando aparezca la voz crítica', t: 'linea' }, { k: 'gesto', l: 'Un gesto de cuidado para ese momento', t: 'linea', ph: 'Una mano en el pecho, respirar, salir a caminar…' }]
},
{
  id: 'actores', c: 'Relaciones', n: 'Mapa de actores', d: 'Mira una situación desde el lugar de cada persona', titulo: 'Mi mapa de actores', sub: ['La situación', 'sit'],
  intro: ['Pones en un mapa a las personas que forman parte de una situación, tú incluida', 'Te pones en el lugar de cada una', 'Y vuelves al tuyo con lo que has descubierto'],
  nota: 'Si puedes, hazlo también en el suelo: escribe cada nombre en un papel y colócalos donde los sientas, más cerca o más lejos de ti.',
  pasos: [
    { corto: 'La situación', t: '¿Qué está pasando?', campos: [{ k: 'sit', l: 'Cuéntala brevemente' }] },
    { corto: 'Las personas', t: '¿Quién forma parte?', d: 'Escribe a cada persona o grupo implicado. Después marca a qué distancia de ti la sientes.', campos: [{ k: 'act', t: 'lista', l: 'Persona o grupo', ph: 'Mi jefa', maxi: 8, nota: { l: 'Distancia', op: ['Muy cerca', 'Cerca', 'Lejos', 'Muy lejos'] } }, { k: 've', l: 'Al ver el mapa, ¿qué te llama la atención?', opc: 1 }] },
    { corto: 'Desde cada lugar', t: 'Ponte en su lugar', d: 'Imagina por un momento que eres cada una de estas personas. Respira y mira la situación desde ahí.', q: ['Desde aquí, ¿qué ves?', '¿Qué siente y qué necesita esta persona?'], campos: [{ k: 'otros', l: 'Lo que descubro desde el lugar de cada persona', filas: 6, max: 1200 }] }
  ],
  finT: 'De vuelta a tu lugar',
  fin: [{ k: 'cambio', l: '¿Qué ha cambiado en tu forma de ver la situación?' }, { k: 'paso', l: '¿Qué quieres hacer ahora?' }]
},
{
  id: 'posiciones', c: 'Relaciones', n: 'Posiciones perceptivas', d: 'Una relación vista desde ti, desde el otro y desde fuera', titulo: 'Mis posiciones perceptivas', sub: ['La relación o situación', 'sit'],
  intro: ['Miras una situación desde cuatro lugares: el tuyo, el de la otra persona, el de alguien que observa y el de la relación', 'Si puedes, pon una silla para cada lugar y cámbiate de sitio', 'Al final vuelves a tu lugar y decides qué hacer'],
  pasos: [
    { corto: 'Yo', t: '1 · Desde mis ojos', campos: [{ k: 'sit', l: '¿Qué relación o situación quieres explorar?', t: 'linea' }, { k: 'p1', l: 'Lo que veo, pienso, siento y necesito' }] },
    { corto: 'El otro', t: '2 · Desde el lugar de la otra persona', d: 'Siéntate como se sentaría y habla en primera persona, como si fueras ella o él.', campos: [{ k: 'p2', l: 'Lo que veo, pienso, siento y necesito (como la otra persona)' }] },
    { corto: 'Desde fuera', t: '3 y 4 · Desde fuera y desde la relación', campos: [{ k: 'p3', l: 'Como observador o observadora: ¿qué veo entre estas dos personas?' }, { k: 'p4', l: 'Desde la relación, la familia o el equipo: ¿qué necesita el conjunto?' }] }
  ],
  finT: 'De vuelta a tu lugar',
  fin: [{ k: 'apr', l: '¿Qué te llevas de este recorrido?' }, { k: 'paso', l: '¿Qué acción quieres dar?' }]
},
{
  id: 'desc', c: 'Relaciones', n: 'Comunicación consciente DESC', d: 'Di lo que necesitas con claridad y respeto', titulo: 'Mi mensaje DESC', sub: ['Con quién y sobre qué', 'sit'],
  intro: ['Un mensaje en cuatro pasos: Describir, Expresar, eSpecificar y Consecuencias', 'Te ayuda a no callarte ni imponerte', 'Al final tienes tu mensaje listo para decirlo'],
  pasos: [
    { corto: 'La situación', t: '¿Qué quieres que cambie?', campos: [{ k: 'sit', l: '¿Con quién y sobre qué?', t: 'linea' }, { k: 'quiero', l: '¿Qué necesitas de esta persona?' }] },
    { corto: 'D y E', t: 'Describir y expresar', campos: [{ k: 'd', l: 'D · Describe los hechos, sin juicios ni «siempre» o «nunca»', ph: 'Esta semana has llegado tarde a tres reuniones' }, { k: 'e', l: 'E · Expresa lo que sientes o piensas, en primera persona', ph: 'Me preocupa porque…' }] },
    { corto: 'S y C', t: 'Especificar y consecuencias', campos: [{ k: 's', l: 'S · Especifica tu petición: qué, cuándo y cómo', ph: 'Te pido que…' }, { k: 'c', l: 'C · Lo positivo que traerá el cambio para los dos', ph: 'Así…' }] }
  ],
  finT: 'Tu mensaje, listo',
  fin: [{ k: 'msj', l: 'Escribe tu mensaje completo, tal como lo dirías', filas: 5 }, { k: 'cuando', l: '¿Cuándo y dónde lo dirás?', t: 'linea' }]
},
{
  id: 'limites', c: 'Relaciones', n: 'Límites personales', d: 'Lo que aceptas, lo que negocias y lo que no aceptas', titulo: 'Mi semáforo de límites', sos: 'violencia',
  intro: ['Un semáforo para tus límites: verde (lo acepto con gusto), ámbar (lo puedo negociar) y rojo (no lo acepto)', 'Lo aplicas al tiempo, la energía, el espacio, las emociones, la intimidad o las tareas', 'Al final eliges un límite y cómo decirlo'],
  pasos: [
    { corto: 'Dónde me cuesta', t: '¿En qué áreas sientes malestar o desgaste?', campos: [{ k: 'areas', t: 'elige', l: 'Áreas', op: ['Tiempo', 'Energía y descanso', 'Espacio físico y personal', 'Emocional', 'Información y privacidad', 'Responsabilidades y tareas'], otra: 'Otra área' }, { k: 'si', l: '¿Dónde dices «sí» cuando quieres decir «no»?' }] },
    { corto: 'El semáforo', t: 'Tu semáforo', campos: [{ k: 'verde', t: 'lista', l: 'Verde · Lo acepto con gusto', ph: 'Ayudar a mi hermana los fines de semana' }, { k: 'ambar', t: 'lista', l: 'Ámbar · Lo puedo negociar', ph: 'Responder mensajes del trabajo por la tarde' }, { k: 'rojo', t: 'lista', l: 'Rojo · No lo acepto', ph: 'Que me griten' }] },
    { corto: 'Lo que cuesta', t: '¿Qué te cuesta mantener el límite?', campos: [{ k: 'pasa', l: '¿Qué pasa cuando no lo pones?' }, { k: 'teme', l: '¿Qué temes que pase si lo pones?' }] }
  ],
  finT: 'Un límite para empezar',
  fin: [{ k: 'uno', l: '¿Qué límite eliges trabajar primero?', t: 'linea' }, { k: 'como', l: '¿Cómo lo vas a comunicar? (con la herramienta DESC te será más fácil)' }]
},
{
  id: 'conversacion', c: 'Relaciones', n: 'Preparar una conversación difícil', d: 'De la conversación que evitas a la que eliges tener', titulo: 'Mi conversación difícil', sos: 'violencia', sub: ['Con quién y sobre qué', 'sit'],
  intro: ['Toda conversación difícil tiene tres conversaciones dentro: lo que pasó, lo que sentimos y lo que dice de nosotros', 'Las miras una a una', 'Y preparas cómo empezar y qué pedir'],
  pasos: [
    { corto: 'Lo que pasó', t: 'La conversación de los hechos', d: 'Separa lo que pasó de tus interpretaciones. Cada persona tiene su versión: busca qué aportó cada una, no quién tiene la culpa.', campos: [{ k: 'sit', l: '¿Con quién necesitas hablar y sobre qué?', t: 'linea' }, { k: 'hechos', l: '¿Qué pasó, solo los hechos?' }, { k: 'suya', l: '¿Cómo crees que lo cuenta la otra persona?', opc: 1 }] },
    { corto: 'Lo que siento', t: 'La conversación de las emociones', campos: [{ k: 'yo', l: '¿Qué sientes tú?' }, { k: 'otro', l: '¿Qué crees que siente la otra persona?', opc: 1 }] },
    { corto: 'Lo que dice de mí', t: 'La conversación de la identidad', d: 'A veces lo que más duele es lo que la conversación pone en juego sobre ti: si eres buena persona, si lo haces bien, si mereces algo.', campos: [{ k: 'iden', l: '¿Qué pone en juego esta conversación sobre cómo te ves?' }, { k: 'inten', l: '¿Qué quieres para ti, para la otra persona y para la relación?' }] }
  ],
  finT: 'Tu conversación',
  fin: [{ k: 'abre', l: '¿Cómo vas a empezar?', ph: 'Me gustaría que habláramos de… y entender cómo lo ves tú' }, { k: 'pide', l: '¿Qué vas a pedir, en concreto?' }, { k: 'cuando', l: '¿Cuándo y dónde? ¿Cómo te vas a cuidar después?' }]
}
);
const HF1={"emociones": "20e3ffc52f040c10b6cd197c3f95688f6a1ac218cd840dc763d0683ddcdc4ffc", "termometro": "7bc193cf136ac9d594fe7560994ad1d1ab098774828d55523e789df30da92fca", "energia": "2b8a7d7fb7fb5406e32362b9843f7f44c04fec73778d3204f42478259df3e363", "tengoque": "f4c49781d5d126c3fb2ce4b844c1911464c3bcdf04383fec337dddcb4d85ad2f", "autocompasion": "c0cf8779dcfc7b92570c8407a8aa1841eb7ba7de3146aab91b730a00039c1bab", "actores": "1b6c5e49647d8d419560c46c8c092942942c855c2e372787ebf97aa8af8e1e95", "posiciones": "34c34a5e65c4934b0b1c3618bb9e1a92bca6ca8163ef13480c822a394b2dbf55", "desc": "298922f37d97f48d0c1e6ac36df243655699e093408a4958d90a31e556df6958", "limites": "2e6c04b3349ec2443cb6d9b74c8f8be8a77671c510a00847cfc3938ff08b1698", "conversacion": "9038d27c3f259a4ea4d23eeff7948d5546a2f5711192e2a68c6c57a47b3cbf9d"};
FICHAS.forEach(f=>{if(HF1[f.id])f.h=HF1[f.id]});
