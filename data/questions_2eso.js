/**
 * EXAM-WORK · Banco completo de preguntas de 2º ESO (Comunidad de Madrid · LOMLOE)
 *
 * 400 preguntas rigurosas repartidas en las 8 asignaturas de 2º ESO (50 por materia):
 * Lengua Castellana y Literatura, Matemáticas, Geografía, Historia, Física y Química,
 * Primera Lengua Extranjera: Inglés, Tecnología y Digitalización y Educación en Valores Cívicos y Éticos.
 */
window.EXAM_WORK_QUESTIONS = window.EXAM_WORK_QUESTIONS || [];

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · LENGUA CASTELLANA Y LITERATURA (50 preguntas)
  // =========================================================================
  {
    id: "2eso_len_001",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "En un relato, el narrador cuenta en primera persona lo que le ocurre a su mejor amigo sin poder leer los pensamientos ajenos. ¿Qué tipo de narrador es?",
    options: [
      "Narrador testigo",
      "Narrador omnisciente",
      "Narrador protagonista",
      "Narrador en segunda persona"
    ],
    correctIndex: 0,
    explanation: "El narrador testigo participa en la historia como personaje secundario o espectador y relata desde su perspectiva (frecuentemente en primera persona) lo que observa de otro personaje, sin acceso total a la mente ajena."
  },
  {
    id: "2eso_len_002",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Cómo se denomina la estructura narrativa que comienza directamente en mitad de la acción, sin planteamiento previo?",
    options: [
      "Estructura lineal",
      "Estructura in medias res",
      "Estructura in extrema res",
      "Estructura circular"
    ],
    correctIndex: 1,
    explanation: "La técnica «in medias res» (en latín, 'en medio de las cosas') arranca el relato en un punto avanzado de la trama y posteriormente recupera los antecedentes."
  },
  {
    id: "2eso_len_003",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "Si una descripción se centra exclusivamente en el carácter, las costumbres y los rasgos psicológicos de un personaje, se trata de una:",
    options: ["Prosopografía", "Topografía", "Etopeya", "Caricatura"],
    correctIndex: 2,
    explanation: "La etopeya describe los rasgos morales y psicológicos de una persona, mientras que la prosopografía describe su aspecto físico y el retrato combina ambos."
  },
  {
    id: "2eso_len_004",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Cuál de los siguientes enunciados reproduce las palabras de un personaje en estilo indirecto?",
    options: [
      "«Mañana presentaré el trabajo», anunció Clara.",
      "Clara anunció: «Mañana presentaré el trabajo».",
      "—Mañana presentaré el trabajo —anunció Clara.",
      "Clara anunció que al día siguiente presentaría el trabajo."
    ],
    correctIndex: 3,
    explanation: "En el estilo indirecto el narrador integra el discurso del personaje mediante un verbo de lengua seguido de la conjunción «que», adaptando los tiempos verbales y las referencias temporales."
  },
  {
    id: "2eso_len_005",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Qué rasgo caracteriza a un texto expositivo divulgativo frente a uno especializado?",
    options: [
      "Presenta un tema de interés general con vocabulario accesible y ejemplos aclaratorios.",
      "Abunda en tecnicismos sin aclarar y se dirige únicamente a investigadores.",
      "Emplea exclusivamente la primera persona y juicios emocionales.",
      "Carece de organización en introducción, desarrollo y conclusión."
    ],
    correctIndex: 0,
    explanation: "El texto expositivo divulgativo está destinado a un público amplio que no posee formación previa sobre el tema, por lo que prima la claridad, el orden y las explicaciones sencillas."
  },
  {
    id: "2eso_len_006",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "En un texto expositivo, ¿en qué consiste la estructura deductiva o analizante?",
    options: [
      "Se parte de ejemplos concretos para llegar a la idea general solo al final.",
      "Se expone la idea principal al comienzo y después se desarrolla con datos y ejemplos.",
      "Se intercalan diálogos entre varios personajes para entretener al lector.",
      "Se cuentan hechos ordenados cronológicamente sin tesis ni idea central."
    ],
    correctIndex: 1,
    explanation: "La estructura deductiva (o analizante) enuncia la idea general al inicio del texto y a continuación la explica y ejemplifica; la estructura inversa es la inductiva o sintetizante."
  },
  {
    id: "2eso_len_007",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "short",
    question: "¿Cómo se llama la descripción centrada únicamente en los rasgos físicos y el aspecto exterior de una persona?",
    placeholder: "Escribe una palabra...",
    answer: "prosopografía",
    acceptedAnswers: ["prosopografía", "prosopografia"],
    explanation: "La prosopografía describe el físico y la indumentaria de un personaje; cuando se une a la etopeya forma un retrato."
  },
  {
    id: "2eso_len_008",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "short",
    question: "¿Qué nombre recibe el recurso narrativo consistente en dar un salto temporal hacia el pasado para recordar un hecho anterior?",
    placeholder: "Ej.: término narratológico o cinematográfico...",
    answer: "analepsis",
    acceptedAnswers: ["analepsis", "flashback", "flash-back", "retrospección", "retrospeccion"],
    explanation: "La analepsis (también conocida como flashback o retrospección) interrumpe el presente del relato para evocar acontecimientos pasados."
  },
  {
    id: "2eso_len_009",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "short",
    question: "¿Cómo se llama el signo ortográfico más largo que el guion que introduce las intervenciones de los personajes en un diálogo narrativo?",
    placeholder: "Escribe el nombre del signo...",
    answer: "raya",
    acceptedAnswers: ["raya", "la raya", "guion largo", "guión largo"],
    explanation: "En español, los diálogos narrativos en estilo directo se introducen con raya (—), un trazo más largo que el guion (-)."
  },
  {
    id: "2eso_len_010",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "¿Cuál es el núcleo del sintagma nominal «Aquellos tres libros antiguos de historia medieval»?",
    options: ["Aquellos", "antiguos", "libros", "historia"],
    correctIndex: 2,
    explanation: "El sustantivo «libros» es el núcleo del sintagma nominal; «aquellos» y «tres» son determinantes, y «antiguos» y «de historia medieval» funcionan como complementos del nombre."
  },
  {
    id: "2eso_len_011",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "¿Cuál de los siguientes grupos de palabras es un sintagma adjetival (SAdj)?",
    options: [
      "Bastante cerca de la plaza",
      "Desde la ventana abierta",
      "Los viejos árboles del parque",
      "Muy orgulloso de su equipo"
    ],
    correctIndex: 3,
    explanation: "En «Muy orgulloso de su equipo», el núcleo es el adjetivo «orgulloso», modificado por el adverbio cuantificador «muy» y complementado por «de su equipo» (CAdj)."
  },
  {
    id: "2eso_len_012",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "Según la gramática escolar tradicional y la estructura del sintagma preposicional (SPrep), ¿de qué dos elementos consta?",
    options: [
      "Enlace (preposición) y término",
      "Determinante y núcleo",
      "Cuantificador y adyacente",
      "Sujeto y predicado"
    ],
    correctIndex: 0,
    explanation: "Un sintagma preposicional está formado por un enlace (la preposición o locución preposicional) seguido de un término (habitualmente un SN, aunque también puede ser un SAdj o un SAdv)."
  },
  {
    id: "2eso_len_013",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "En el sintagma nominal «La bicicleta roja de mi prima», ¿qué función desempeña el sintagma preposicional «de mi prima»?",
    options: [
      "Complemento directo (CD)",
      "Complemento del nombre (CN)",
      "Complemento del adjetivo (CAdj)",
      "Complemento indirecto (CI)"
    ],
    correctIndex: 1,
    explanation: "«De mi prima» acompaña y especifica al sustantivo núcleo «bicicleta», por lo que ejerce la función de Complemento del Nombre (CN)."
  },
  {
    id: "2eso_len_014",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "En la oración «El río Manzanares atraviesa Madrid, capital de España», ¿qué tipo de complemento nominal es «capital de España»?",
    options: [
      "Aposición especificativa",
      "Complemento preposicional del nombre",
      "Aposición explicativa",
      "Determinante posesivo"
    ],
    correctIndex: 2,
    explanation: "«Capital de España» es un SN que aclara o aporta información adicional sobre el núcleo «Madrid» y aparece entre comas, por lo que es una aposición explicativa."
  },
  {
    id: "2eso_len_015",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "¿Qué clase de sintagma es «bastante lejos de tu casa» y cuál es su núcleo?",
    options: [
      "Sintagma preposicional con núcleo «casa»",
      "Sintagma adjetival con núcleo «bastante»",
      "Sintagma nominal con núcleo «tu casa»",
      "Sintagma adverbial con núcleo «lejos»"
    ],
    correctIndex: 3,
    explanation: "El núcleo es el adverbio de lugar «lejos», precedido por el modificador «bastante» y complementado por «de tu casa» (CAdv), por lo que el conjunto es un sintagma adverbial (SAdv)."
  },
  {
    id: "2eso_len_016",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "short",
    question: "¿Qué tipo de sintagma es «muy rápidamente»?",
    placeholder: "Ej.: sintagma ... o siglas",
    answer: "sintagma adverbial",
    acceptedAnswers: ["sintagma adverbial", "sadv", "s.adv", "s.adv.", "adverbial"],
    explanation: "El núcleo «rápidamente» es un adverbio de modo modificado por el cuantificador «muy», formando un sintagma adverbial (SAdv)."
  },
  {
    id: "2eso_len_017",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "short",
    question: "Escribe la palabra que funciona como núcleo en el sintagma «demasiado cansada por el largo viaje».",
    placeholder: "Escribe una sola palabra...",
    answer: "cansada",
    acceptedAnswers: ["cansada"],
    explanation: "Se trata de un sintagma adjetival cuyo núcleo es el adjetivo «cansada»; «demasiado» es modificador y «por el largo viaje» es complemento del adjetivo."
  },
  {
    id: "2eso_len_018",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "short",
    question: "¿Cómo se denomina la función que desempeña el adverbio «muy» dentro del sintagma «muy inteligente»?",
    placeholder: "Escribe el nombre de la función...",
    answer: "modificador",
    acceptedAnswers: ["modificador", "cuantificador", "mod", "cuant", "intensificador"],
    explanation: "Los adverbios de grado como «muy», «tan» o «bastante» que preceden a un adjetivo o a otro adverbio desempeñan la función de modificador o cuantificador."
  },
  {
    id: "2eso_len_019",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "En la oración «Elena leyó la novela histórica durante las vacaciones», ¿qué función sintáctica cumple «la novela histórica»?",
    options: [
      "Complemento directo (CD)",
      "Sujeto",
      "Complemento de régimen verbal (CRV)",
      "Atributo"
    ],
    correctIndex: 0,
    explanation: "«La novela histórica» es Complemento Directo: se sustituye por el pronombre «la» («Elena la leyó») y pasa a ser sujeto paciente en pasiva («La novela histórica fue leída por Elena»)."
  },
  {
    id: "2eso_len_020",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "¿Qué función desempeña el sintagma «a su hermano pequeño» en «Laura entregó los apuntes a su hermano pequeño»?",
    options: [
      "Complemento directo (CD)",
      "Complemento indirecto (CI)",
      "Complemento circunstancial de lugar (CCL)",
      "Complemento de régimen verbal (CRV)"
    ],
    correctIndex: 1,
    explanation: "«A su hermano pequeño» designa al destinatario de la acción y puede sustituirse por el pronombre átono «le» («Laura le entregó los apuntes»), por lo que es Complemento Indirecto."
  },
  {
    id: "2eso_len_021",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "¿Cuál de las siguientes oraciones contiene un Complemento de Régimen Verbal (CRV)?",
    options: [
      "Llovió muchísimo en el norte peninsular.",
      "Regalaron flores a la directora del coro.",
      "Confío plenamente en tus palabras.",
      "Los excursionistas caminaron por el sendero."
    ],
    correctIndex: 2,
    explanation: "El verbo «confiar» exige obligatoriamente la preposición «en» («confiar en algo/alguien»), de modo que «en tus palabras» es un Complemento de Régimen Verbal."
  },
  {
    id: "2eso_len_022",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "En «Los atletas llegaron exhaustos a la meta», ¿qué función sintáctica desempeña «exhaustos»?",
    options: [
      "Atributo",
      "Complemento circunstancial de modo (CCM)",
      "Complemento directo (CD)",
      "Complemento predicativo (CPvo)"
    ],
    correctIndex: 3,
    explanation: "«Exhaustos» es un adjetivo que acompaña a un verbo predicativo («llegar») y concuerda en género y número con el sujeto («los atletas»), rasgos propios del Complemento Predicativo."
  },
  {
    id: "2eso_len_023",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "En la oración «El carpintero cortó el tablón con una sierra eléctrica», ¿qué tipo de complemento circunstancial es «con una sierra eléctrica»?",
    options: ["CC de instrumento", "CC de causa", "CC de compañía", "CC de finalidad"],
    correctIndex: 0,
    explanation: "Indica el objeto o herramienta empleada para realizar la acción de cortar, por lo tanto es un Complemento Circunstancial de Instrumento."
  },
  {
    id: "2eso_len_024",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "¿Qué prueba gramatical confirma que «arquitecta» es el Atributo en «Mi tía es arquitecta»?",
    options: [
      "Puede sustituirse por el pronombre «le».",
      "Puede sustituirse por el pronombre invariable «lo» («Mi tía lo es»).",
      "Puede eliminarse sin alterar el sentido de la oración.",
      "Funciona como sujeto paciente al pasar la oración a voz pasiva."
    ],
    correctIndex: 1,
    explanation: "El Atributo que acompaña a los verbos copulativos («ser», «estar», «parecer») siempre admite la sustitución por el pronombre neutro e invariable «lo»."
  },
  {
    id: "2eso_len_025",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "short",
    question: "Escribe el pronombre átono que sustituye al Complemento Directo en «Contemplamos las constelaciones desde el mirador».",
    placeholder: "Escribe un pronombre...",
    answer: "las",
    acceptedAnswers: ["las"],
    explanation: "«Las constelaciones» es femenino plural y cumple la función de CD, por lo que se pronominaliza con «las»: «Las contemplamos desde el mirador»."
  },
  {
    id: "2eso_len_026",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "short",
    question: "¿Qué función sintáctica desempeña «muy entusiasmada» en la oración «Marta parece muy entusiasmada»?",
    placeholder: "Escribe el nombre de la función...",
    answer: "atributo",
    acceptedAnswers: ["atributo", "atr", "atr."],
    explanation: "El verbo «parecer» es copulativo y «muy entusiasmada» expresa una cualidad del sujeto sustituible por «lo» («Marta lo parece»), luego es Atributo."
  },
  {
    id: "2eso_len_027",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "short",
    question: "En la oración pasiva «El incendio forestal fue sofocado por los bomberos», ¿qué función desempeña «por los bomberos»?",
    placeholder: "Escribe la función sintáctica...",
    answer: "complemento agente",
    acceptedAnswers: ["complemento agente", "cag", "c.ag", "c. ag.", "agente"],
    explanation: "En las oraciones pasivas perifrásticas, el sintagma introducido por «por» que señala quién ejecuta la acción es el Complemento Agente."
  },
  {
    id: "2eso_len_028",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "En un texto teatral, ¿qué son las acotaciones?",
    options: [
      "Los diálogos más extensos pronunciados por el protagonista.",
      "Las estrofas en verso con las que termina cada acto.",
      "Las indicaciones del dramaturgo sobre gestos, movimientos, vestuario, luces o decorado.",
      "Los comentarios que el público hace durante el entreacto."
    ],
    correctIndex: 2,
    explanation: "Las acotaciones suelen aparecer entre paréntesis y en cursiva; no están pensadas para ser recitadas, sino para guiar la puesta en escena y la interpretación."
  },
  {
    id: "2eso_len_029",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué subgénero teatral mayor se caracteriza por presentar personajes enfrentados a conflictos graves o a un destino adverso y concluir con un desenlace desdichado?",
    options: ["La comedia", "El entremés", "La farsa", "La tragedia"],
    correctIndex: 3,
    explanation: "La tragedia desarrolla conflictos de gran intensidad moral o vital, a menudo dominados por el destino o las pasiones, y desemboca en un final funesto."
  },
  {
    id: "2eso_len_030",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué diferencia a un «aparte» de un «monólogo» en el género dramático?",
    options: [
      "En el aparte, un personaje dice algo al público o a sí mismo que, por convención, los demás personajes presentes en escena no oyen.",
      "El aparte siempre está escrito en verso y el monólogo en prosa.",
      "El monólogo solo puede aparecer al final de la obra.",
      "El aparte requiere que el escenario quede completamente vacío."
    ],
    correctIndex: 0,
    explanation: "Mientras en el monólogo el personaje suele estar solo reflexionando en voz alta, en el aparte hay otros personajes en escena que fingen no escuchar ese comentario dirigido al público."
  },
  {
    id: "2eso_len_031",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "Al medir un verso en español, ¿cuándo debemos sumar una sílaba métrica al recuento final?",
    options: [
      "Cuando el verso termina en palabra esdrújula.",
      "Cuando el verso termina en palabra aguda o monosílaba tónica.",
      "Cuando el verso termina en palabra llana.",
      "Cuando aparece una sinalefa en el interior del verso."
    ],
    correctIndex: 1,
    explanation: "Si la última palabra del verso es aguda (o monosílaba tónica), se suma una sílaba (+1); si es esdrújula, se resta una (−1); y si es llana, se mantiene el número."
  },
  {
    id: "2eso_len_032",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Cuál es la estructura métrica clásica de un soneto?",
    options: [
      "Una serie indefinida de versos octosílabos con rima asonante en los pares.",
      "Cuatro redondillas de versos heptasílabos con rima libre.",
      "Dos cuartetos y dos tercetos de versos endecasílabos con rima consonante.",
      "Tres liras de cinco versos que combinan heptasílabos y alejandrinos."
    ],
    correctIndex: 2,
    explanation: "El soneto clásico consta de catorce versos endecasílabos (11 sílabas) distribuidos en dos cuartetos (ABBA ABBA) y dos tercetos (CDE CDE u otras combinaciones) con rima consonante."
  },
  {
    id: "2eso_len_033",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué recurso literario predomina en el verso «Nuestras vidas son los ríos que van a dar en la mar»?",
    options: ["Anáfora", "Onomatopeya", "Hipérbaton", "Metáfora"],
    correctIndex: 3,
    explanation: "Jorge Manrique identifica directamente dos realidades («vidas» y «ríos») sin nexo comparativo, creando una metáfora (en este caso impura o in praesentia)."
  },
  {
    id: "2eso_len_034",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "short",
    question: "¿Cómo se llama la licencia métrica por la cual la vocal final de una palabra se une en una sola sílaba con la vocal inicial de la siguiente?",
    placeholder: "Escribe una palabra...",
    answer: "sinalefa",
    acceptedAnswers: ["sinalefa", "la sinalefa"],
    explanation: "La sinalefa fusiona en una única sílaba métrica la última vocal de una palabra y la primera de la siguiente (incluso si media una «h» muda)."
  },
  {
    id: "2eso_len_035",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "short",
    question: "¿Cómo se denominan los versos de arte mayor que tienen once sílabas métricas?",
    placeholder: "Escribe el nombre en plural o singular...",
    answer: "endecasílabos",
    acceptedAnswers: ["endecasílabos", "endecasilabos", "endecasílabo", "endecasilabo"],
    explanation: "Los versos de 11 sílabas se llaman endecasílabos; son la base de composiciones clásicas como el soneto o el terceto encadenado."
  },
  {
    id: "2eso_len_036",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Cuál de las siguientes oraciones es impersonal (carece de sujeto léxico y omitido)?",
    options: [
      "Ayer granizó con fuerza en la sierra de Guadarrama.",
      "Llegaron tarde a la función de teatro.",
      "Mi vecino compró el periódico temprano.",
      "Se vendieron todas las entradas en diez minutos."
    ],
    correctIndex: 0,
    explanation: "Los verbos referidos a fenómenos meteorológicos («granizar», «llover», «nevar») forman oraciones impersonales naturales, conjugadas exclusivamente en tercera persona del singular."
  },
  {
    id: "2eso_len_037",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Cuál de estas oraciones predicativas activas es intransitiva?",
    options: [
      "La científica descubrió una vacuna eficaz.",
      "El tren de cercanías llegó puntual a la estación.",
      "Nosotros preparamos una tortilla de patatas.",
      "El escultor talló el mármol blanco."
    ],
    correctIndex: 1,
    explanation: "«El tren de cercanías llegó puntual a la estación» no lleva ni admite Complemento Directo, por lo que es una oración intransitiva."
  },
  {
    id: "2eso_len_038",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Cuál es la transformación correcta a voz pasiva perifrástica de «El jurado premió el relato breve»?",
    options: [
      "El relato breve premió al jurado.",
      "El jurado fue premiado por el relato breve.",
      "El relato breve fue premiado por el jurado.",
      "El relato breve había premiado al jurado."
    ],
    correctIndex: 2,
    explanation: "Al pasar a pasiva perifrástica, el CD («el relato breve») pasa a sujeto paciente, el verbo adopta la forma «ser + participio» («fue premiado») y el sujeto activo se convierte en complemento agente («por el jurado»)."
  },
  {
    id: "2eso_len_039",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Qué oración está construida en voz pasiva refleja?",
    options: [
      "Se peina el cabello antes de salir.",
      "Se arrepintió de su decisión inmediatamente.",
      "Se ayudan mutuamente con las matemáticas.",
      "Se alquilan pisos luminosos cerca del metro."
    ],
    correctIndex: 3,
    explanation: "En «Se alquilan pisos luminosos», la marca «se» acompaña a un verbo en voz activa que concuerda en plural con el sujeto paciente «pisos luminosos» (equivale a «Pisos luminosos son alquilados»)."
  },
  {
    id: "2eso_len_040",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Cómo se clasifica la oración «Sofía y Mateo se saludaron efusivamente en el pasillo»?",
    options: [
      "Oración recíproca",
      "Oración reflexiva",
      "Oración impersonal refleja",
      "Oración pasiva perifrástica"
    ],
    correctIndex: 0,
    explanation: "Es recíproca porque dos sujetos («Sofía y Mateo») realizan y reciben mutuamente la acción de saludarse (admite el refuerzo «mutuamente» o «el uno al otro»)."
  },
  {
    id: "2eso_len_041",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "Según la actitud del hablante (modalidad), ¿cómo se clasifica la oración «¡Ojalá nieve este fin de semana!»?",
    options: [
      "Dubitativa",
      "Desiderativa",
      "Enunciativa afirmativa",
      "Interrogativa indirecta"
    ],
    correctIndex: 1,
    explanation: "Las oraciones desiderativas expresan un deseo del hablante y suelen construirse en modo subjuntivo con expresiones como «ojalá» o «que»."
  },
  {
    id: "2eso_len_042",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "short",
    question: "Según la naturaleza del predicado, ¿qué tipo de oración es «El cielo madrileño está despejado hoy»?",
    placeholder: "Escribe el adjetivo clasificatorio...",
    answer: "copulativa",
    acceptedAnswers: ["copulativa", "atributiva", "oración copulativa", "oracion copulativa", "oración atributiva", "oracion atributiva"],
    explanation: "Presenta el verbo copulativo «estar» y un atributo («despejado»), por lo que forma un predicado nominal y se clasifica como oración copulativa o atributiva."
  },
  {
    id: "2eso_len_043",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "short",
    question: "¿Qué nombre recibe la modalidad oracional de «Recoge tus libros antes de cenar», cuyo verbo en imperativo expresa un mandato o una petición?",
    placeholder: "Ej.: enunciativa, dubitativa...",
    answer: "exhortativa",
    acceptedAnswers: ["exhortativa", "imperativa", "oración exhortativa", "oracion exhortativa", "oración imperativa", "oracion imperativa"],
    explanation: "Expresa una orden, mandato o ruego mediante el modo imperativo («recoge»), lo que define a las oraciones exhortativas o imperativas."
  },
  {
    id: "2eso_len_044",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "El seseo propio de amplias zonas de Andalucía, Canarias e Hispanoamérica es un ejemplo de variedad lingüística:",
    options: [
      "Diafásica (situacional)",
      "Diastrática (sociocultural)",
      "Diatópica (geográfica)",
      "Jergal profesional"
    ],
    correctIndex: 2,
    explanation: "Las variedades diatópicas o dialectales dependen del origen geográfico de los hablantes, como ocurre con el seseo o el voseo."
  },
  {
    id: "2eso_len_045",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "Cuando un mismo hablante usa un registro coloquial con sus amigos y un registro formal en una entrevista de trabajo, está adaptando la variedad:",
    options: [
      "Histórica o diacrónica",
      "Dialectal",
      "Geográfica o diatópica",
      "Diafásica o de registro"
    ],
    correctIndex: 3,
    explanation: "Las variedades diafásicas (registros formal, coloquial, etc.) dependen de la situación comunicativa, el interlocutor, el tema y el canal."
  },
  {
    id: "2eso_len_046",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿En qué oración está escrita correctamente la secuencia destacada?",
    options: [
      "Todavía ignoro el porqué de su enfado.",
      "Todavía ignoro el porque de su enfado.",
      "Todavía ignoro el por que de su enfado.",
      "Todavía ignoro el por qué de su enfado."
    ],
    correctIndex: 0,
    explanation: "«Porqué» (junto y con tilde) es un sustantivo masculino sinónimo de 'causa' o 'motivo', por eso admite el determinante artículo «el» y puede ponerse en plural («los porqués»)."
  },
  {
    id: "2eso_len_047",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿Cuál de las siguientes oraciones emplea correctamente «sino» o «si no»?",
    options: [
      "No estudia biología, si no física.",
      "No compró naranjas, sino mandarinas.",
      "Sino sales ahora, perderás el autobús.",
      "Avísame sino puedes venir a la reunión."
    ],
    correctIndex: 1,
    explanation: "«Sino» (junto) es una conjunción adversativa que contrapone un elemento a otro negado previamente; «si no» (separado) introduce una condición negativa."
  },
  {
    id: "2eso_len_048",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "En los medios de comunicación escritos, ¿qué género periodístico expone la postura oficial del periódico sobre un tema de actualidad y suele publicarse sin firma?",
    options: ["La noticia", "La entrevista", "El editorial", "El reportaje objetivo"],
    correctIndex: 2,
    explanation: "El editorial es un género de opinión que refleja la línea ideológica del medio de comunicación y por ello aparece sin firma individual."
  },
  {
    id: "2eso_len_049",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "short",
    question: "Completa el hueco con la forma ortográfica correcta («a ver» o «haber»): «Voy ___ si ya han publicado las notas del examen».",
    placeholder: "Escribe la forma correcta...",
    answer: "a ver",
    acceptedAnswers: ["a ver"],
    explanation: "Se escribe «a ver» (preposición «a» + verbo «ver») cuando equivale a mirar, comprobar o expresar expectativa; «haber» es un verbo auxiliar o sustantivo."
  },
  {
    id: "2eso_len_050",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "short",
    question: "¿Cómo se denomina la variedad de la lengua determinada por el nivel sociocultural y educativo de los hablantes (niveles culto, estándar y vulgar)?",
    placeholder: "Escribe una palabra (diatópica, diastrática o diafásica)...",
    answer: "diastrática",
    acceptedAnswers: ["diastrática", "diastratica", "variedad diastrática", "variedad diastratica"],
    explanation: "La variedad diastrática (o sociolecto) agrupa los rasgos lingüísticos relacionados con factores sociales, culturales o generacionales de los hablantes."
  },
  // =========================================================================
  // 2º ESO · MATEMÁTICAS (50 preguntas)
  // =========================================================================
  {
    id: "2eso_mat_001",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "¿Cuál es el mínimo común múltiplo (m.c.m.) de 18, 24 y 30?",
    options: ["360", "180", "120", "720"],
    correctIndex: 0,
    explanation: "Descomponiendo en factores primos: 18 = 2 · 3², 24 = 2³ · 3 y 30 = 2 · 3 · 5. Tomamos factores comunes y no comunes con mayor exponente: 2³ · 3² · 5 = 8 · 9 · 5 = 360."
  },
  {
    id: "2eso_mat_002",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "¿Cuál es el resultado de la operación combinada: −3² + (−2)³ · (−4) − 12 : (−3)?",
    options: ["45", "27", "−37", "19"],
    correctIndex: 1,
    explanation: "Observa que −3² = −9 (el signo no está dentro del paréntesis), (−2)³ = −8, (−8) · (−4) = +32 y −12 : (−3) = +4. Sumando: −9 + 32 + 4 = 27."
  },
  {
    id: "2eso_mat_003",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "Simplificando la expresión con potencias (2⁻³ · 2⁵)², ¿qué resultado se obtiene?",
    options: ["4", "8", "16", "64"],
    correctIndex: 2,
    explanation: "Dentro del paréntesis sumamos exponentes: 2⁻³⁺⁵ = 2². Luego multiplicamos exponentes en la potencia de potencia: (2²)² = 2⁴ = 16."
  },
  {
    id: "2eso_mat_004",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "¿A qué fracción equivale la potencia de exponente negativo (3/2)⁻²?",
    options: ["−9/4", "−4/9", "9/4", "4/9"],
    correctIndex: 3,
    explanation: "Elevar una fracción a un exponente negativo equivale a invertir la fracción y cambiar el signo del exponente: (3/2)⁻² = (2/3)² = 4/9."
  },
  {
    id: "2eso_mat_005",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "¿Cuáles son la raíz cuadrada entera y el resto del número 150?",
    options: [
      "Raíz entera 12 y resto 6",
      "Raíz entera 11 y resto 29",
      "Raíz entera 13 y resto 19",
      "Raíz entera 12 y resto 12"
    ],
    correctIndex: 0,
    explanation: "Como 12² = 144 y 13² = 169, la raíz cuadrada entera de 150 es 12 y el resto es 150 − 144 = 6."
  },
  {
    id: "2eso_mat_006",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "Expresando todo en base 3, ¿cuál es el valor de (9² · 3⁴) : 27²?",
    options: ["3", "9", "27", "81"],
    correctIndex: 1,
    explanation: "Como 9 = 3² y 27 = 3³, tenemos 9² = 3⁴ y 27² = 3⁶. Por tanto: (3⁴ · 3⁴) : 3⁶ = 3⁸ : 3⁶ = 3² = 9."
  },
  {
    id: "2eso_mat_007",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "short",
    question: "Calcula el máximo común divisor (m.c.d.) de 48 y 72.",
    placeholder: "Escribe un número entero...",
    answer: "24",
    acceptedAnswers: ["24"],
    explanation: "48 = 2⁴ · 3 y 72 = 2³ · 3². Tomando los factores comunes con menor exponente: 2³ · 3 = 8 · 3 = 24."
  },
  {
    id: "2eso_mat_008",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "short",
    question: "Calcula el resultado de: 24 : (−6) + (−5)² − 3 · (−2).",
    placeholder: "Escribe el número...",
    answer: "27",
    acceptedAnswers: ["27", "+27"],
    explanation: "24 : (−6) = −4; (−5)² = 25; −3 · (−2) = +6. Sumando: −4 + 25 + 6 = 27."
  },
  {
    id: "2eso_mat_009",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "short",
    question: "Calcula la raíz cuadrada positiva de la fracción 49/81 y escríbela como fracción (a/b).",
    placeholder: "Ej.: 3/5",
    answer: "7/9",
    acceptedAnswers: ["7/9", "7 / 9"],
    explanation: "La raíz de una fracción es el cociente de las raíces del numerador y del denominador: √49 / √81 = 7/9."
  },
  {
    id: "2eso_mat_010",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "¿Cuál es el resultado simplificado de la operación 3/4 − 2/3 · (1/2 + 1/4)?",
    options: ["5/12", "1/16", "1/4", "1/2"],
    correctIndex: 2,
    explanation: "Primero resolvemos el paréntesis: 1/2 + 1/4 = 3/4. Luego multiplicamos: 2/3 · 3/4 = 6/12 = 1/2. Finalmente restamos: 3/4 − 1/2 = 1/4."
  },
  {
    id: "2eso_mat_011",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "¿Cuál es la fracción generatriz irreducible del número decimal periódico puro 0,454545…?",
    options: ["9/20", "4/9", "45/100", "5/11"],
    correctIndex: 3,
    explanation: "Como el periodo tiene 2 cifras (45), la fracción generatriz es 45/99. Dividiendo numerador y denominador entre 9 se obtiene 5/11."
  },
  {
    id: "2eso_mat_012",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "¿Cuál es la fracción generatriz irreducible del decimal periódico mixto 1,2666…?",
    options: ["19/15", "63/50", "14/11", "38/33"],
    correctIndex: 0,
    explanation: "Restamos la parte entera y el anteperiodo (12) al número completo hasta el periodo (126) y dividimos entre 90 (un 9 por el periodo y un 0 por el anteperiodo): (126 − 12)/90 = 114/90 = 19/15."
  },
  {
    id: "2eso_mat_013",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "Seis obreros levantan un muro en 10 días trabajando al mismo ritmo. ¿Cuántos días tardarán 15 obreros en levantar ese mismo muro?",
    options: ["25 días", "4 días", "6 días", "3 días"],
    correctIndex: 1,
    explanation: "Son magnitudes inversamente proporcionales (a más obreros, menos días): 6 · 10 = 15 · x, de donde x = 60 / 15 = 4 días."
  },
  {
    id: "2eso_mat_014",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "Una chaqueta cuesta 80 €. Primero sube su precio un 10 % y, en rebajas, sobre ese nuevo precio se aplica un descuento del 20 %. ¿Cuál es el precio final?",
    options: ["72,00 €", "68,00 €", "70,40 €", "74,20 €"],
    correctIndex: 2,
    explanation: "Aplicamos los índices de variación encadenados: 80 · 1,10 · 0,80 = 88 · 0,80 = 70,40 €."
  },
  {
    id: "2eso_mat_015",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "Se reparten 240 € entre dos hermanos de forma directamente proporcional a sus edades, 5 y 7 años. ¿Cuánto recibe el mayor?",
    options: ["100 €", "120 €", "168 €", "140 €"],
    correctIndex: 3,
    explanation: "La suma de las edades es 5 + 7 = 12 partes. Cada parte vale 240 / 12 = 20 €. Al mayor (7 años) le corresponden 7 · 20 = 140 €."
  },
  {
    id: "2eso_mat_016",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "short",
    question: "Calcula la división de fracciones 2/5 : 4/15 y escribe el resultado como fracción irreducible (a/b).",
    placeholder: "Ej.: 5/3",
    answer: "3/2",
    acceptedAnswers: ["3/2", "3 / 2"],
    explanation: "Multiplicamos por la inversa de la segunda fracción: (2/5) · (15/4) = 30/20. Simplificando entre 10 obtenemos 3/2."
  },
  {
    id: "2eso_mat_017",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "short",
    question: "Un coche realiza un viaje en 4 horas circulando a una velocidad constante de 90 km/h. ¿Cuántas horas tardará en hacer el mismo viaje a 120 km/h?",
    placeholder: "Escribe el número de horas...",
    answer: "3",
    acceptedAnswers: ["3", "3 horas", "3 h", "3h"],
    explanation: "Velocidad y tiempo son inversamente proporcionales: 4 · 90 = 360 km de recorrido; a 120 km/h tardará 360 / 120 = 3 horas."
  },
  {
    id: "2eso_mat_018",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "short",
    question: "Tras aplicar un descuento del 10 %, unas zapatillas cuestan 54 €. ¿Cuál era su precio original en euros antes de la rebaja?",
    placeholder: "Escribe solo el número...",
    answer: "60",
    acceptedAnswers: ["60", "60 €", "60€", "60 euros"],
    explanation: "Si se rebaja un 10 %, se paga el 90 % del precio original: 0,90 · x = 54, por lo que x = 54 / 0,90 = 60 €."
  },
  {
    id: "2eso_mat_019",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "En el polinomio P(x) = 4x² − 7x⁵ + 3x − 9, ¿cuáles son su grado y su coeficiente principal?",
    options: [
      "Grado 5 y coeficiente principal −7",
      "Grado 2 y coeficiente principal 4",
      "Grado 5 y coeficiente principal 7",
      "Grado 8 y coeficiente principal −9"
    ],
    correctIndex: 0,
    explanation: "El grado de un polinomio es el mayor exponente de la variable (5, en el término −7x⁵) y su coeficiente principal es el número que multiplica a ese término (−7)."
  },
  {
    id: "2eso_mat_020",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "¿Cuál es el valor numérico del polinomio P(x) = 2x³ − 3x² + x − 5 para x = −2?",
    options: ["−11", "−35", "−7", "15"],
    correctIndex: 1,
    explanation: "Sustituimos x = −2: P(−2) = 2(−2)³ − 3(−2)² + (−2) − 5 = 2(−8) − 3(4) − 2 − 5 = −16 − 12 − 2 − 5 = −35."
  },
  {
    id: "2eso_mat_021",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "Dados los polinomios P(x) = 5x² − 3x + 4 y Q(x) = 2x² − 7x − 1, ¿cuál es el resultado de P(x) − Q(x)?",
    options: ["3x² − 10x + 3", "3x² + 4x + 3", "3x² + 4x + 5", "7x² − 10x + 3"],
    correctIndex: 2,
    explanation: "Al restar Q(x) cambiamos todos sus signos: (5x² − 3x + 4) + (−2x² + 7x + 1) = 3x² + 4x + 5."
  },
  {
    id: "2eso_mat_022",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "¿Qué polinomio resulta al multiplicar (2x − 3)(x + 4)?",
    options: ["2x² − 12", "2x² − 5x − 12", "2x² + 11x − 12", "2x² + 5x − 12"],
    correctIndex: 3,
    explanation: "Aplicando la propiedad distributiva: 2x · x + 2x · 4 − 3 · x − 3 · 4 = 2x² + 8x − 3x − 12 = 2x² + 5x − 12."
  },
  {
    id: "2eso_mat_023",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "Desarrollando la identidad notable (3x − 2)², ¿qué expresión se obtiene?",
    options: ["9x² − 12x + 4", "9x² + 4", "9x² − 6x + 4", "9x² − 4"],
    correctIndex: 0,
    explanation: "El cuadrado de una diferencia es (a − b)² = a² − 2ab + b²: (3x)² − 2 · 3x · 2 + 2² = 9x² − 12x + 4."
  },
  {
    id: "2eso_mat_024",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "¿Cuál es el resultado de extraer el máximo factor común en 12x³y² − 18x²y³ + 6x²y?",
    options: [
      "6x²y(2xy − 3y²)",
      "6x²y(2xy − 3y² + 1)",
      "3x²y(4xy − 6y² + 2)",
      "6xy(2x²y − 3xy² + x)"
    ],
    correctIndex: 1,
    explanation: "El m.c.d. de 12, 18 y 6 es 6, y las menores potencias comunes son x² e y. Dividiendo cada término entre 6x²y obtenemos 6x²y(2xy − 3y² + 1)."
  },
  {
    id: "2eso_mat_025",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "short",
    question: "Desarrolla el producto notable (x + 5)(x − 5).",
    placeholder: "Ej.: x^2 - 9",
    answer: "x² − 25",
    acceptedAnswers: ["x² − 25", "x² - 25", "x²-25", "x^2 - 25", "x^2-25", "x2 - 25", "x2-25"],
    explanation: "Suma por diferencia equivale a diferencia de cuadrados: (a + b)(a − b) = a² − b² = x² − 25."
  },
  {
    id: "2eso_mat_026",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "short",
    question: "Calcula el valor numérico del monomio −4x²y cuando x = 3 e y = −2.",
    placeholder: "Escribe el número...",
    answer: "72",
    acceptedAnswers: ["72", "+72"],
    explanation: "Sustituyendo: −4 · 3² · (−2) = −4 · 9 · (−2) = −36 · (−2) = 72."
  },
  {
    id: "2eso_mat_027",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "short",
    question: "¿Cuál es el grado total del monomio −5x³y⁴z?",
    placeholder: "Escribe un número entero...",
    answer: "8",
    acceptedAnswers: ["8"],
    explanation: "El grado de un monomio con varias variables es la suma de todos sus exponentes: 3 + 4 + 1 = 8 (el exponente de z es 1)."
  },
  {
    id: "2eso_mat_028",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuál es la solución de la ecuación 3(2x − 1) − 2(x + 4) = 5?",
    options: ["x = 2", "x = 3", "x = 4", "x = −4"],
    correctIndex: 2,
    explanation: "Quitando paréntesis: 6x − 3 − 2x − 8 = 5 ⇒ 4x − 11 = 5 ⇒ 4x = 16 ⇒ x = 4."
  },
  {
    id: "2eso_mat_029",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuál es la solución de la ecuación con denominadores (x + 1)/2 + (x − 2)/3 = 4?",
    options: ["x = 3", "x = 7", "x = 6", "x = 5"],
    correctIndex: 3,
    explanation: "Multiplicamos toda la ecuación por m.c.m.(2, 3) = 6: 3(x + 1) + 2(x − 2) = 24 ⇒ 3x + 3 + 2x − 4 = 24 ⇒ 5x = 25 ⇒ x = 5."
  },
  {
    id: "2eso_mat_030",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuáles son las soluciones de la ecuación de segundo grado x² − 5x + 6 = 0?",
    options: ["x = 2 y x = 3", "x = 1 y x = 6", "x = −2 y x = −3", "x = −1 y x = 6"],
    correctIndex: 0,
    explanation: "Aplicando la fórmula cuadrática: x = [5 ± √(25 − 24)] / 2 = (5 ± 1) / 2, de donde x₁ = 3 y x₂ = 2."
  },
  {
    id: "2eso_mat_031",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuáles son las dos soluciones de la ecuación incompleta 3x² − 12x = 0?",
    options: ["x = 2 y x = −2", "x = 0 y x = 4", "x = 0 y x = −4", "x = 3 y x = 4"],
    correctIndex: 1,
    explanation: "Sacamos factor común 3x: 3x(x − 4) = 0. Un producto es cero si alguno de sus factores lo es: 3x = 0 ⇒ x = 0, o bien x − 4 = 0 ⇒ x = 4."
  },
  {
    id: "2eso_mat_032",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "Analizando su discriminante (Δ = b² − 4ac), ¿cuántas soluciones reales tiene la ecuación 2x² − 4x + 5 = 0?",
    options: [
      "Dos soluciones reales distintas",
      "Una única solución real doble",
      "Ninguna solución real",
      "Infinitas soluciones reales"
    ],
    correctIndex: 2,
    explanation: "Calculamos Δ = (−4)² − 4 · 2 · 5 = 16 − 40 = −24. Como el discriminante es negativo, no existe la raíz cuadrada real y la ecuación no tiene soluciones reales."
  },
  {
    id: "2eso_mat_033",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuál es la solución del sistema de ecuaciones { 2x + y = 11 ; x − y = 1 }?",
    options: ["x = 3, y = 5", "x = 4, y = 5", "x = 5, y = 4", "x = 4, y = 3"],
    correctIndex: 3,
    explanation: "Por el método de reducción sumamos ambas ecuaciones: (2x + x) + (y − y) = 11 + 1 ⇒ 3x = 12 ⇒ x = 4. Sustituyendo en x − y = 1 obtenemos y = 3."
  },
  {
    id: "2eso_mat_034",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "short",
    question: "Resuelve la ecuación 5x − 7 = 2x + 11 y escribe el valor numérico de x.",
    placeholder: "Escribe solo el número...",
    answer: "6",
    acceptedAnswers: ["6", "x=6", "x = 6"],
    explanation: "Agrupamos términos con x a la izquierda y números a la derecha: 5x − 2x = 11 + 7 ⇒ 3x = 18 ⇒ x = 6."
  },
  {
    id: "2eso_mat_035",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "short",
    question: "Resuelve la ecuación 2x² − 50 = 0 y escribe únicamente su solución positiva.",
    placeholder: "Escribe un número positivo...",
    answer: "5",
    acceptedAnswers: ["5", "+5", "x=5", "x = 5"],
    explanation: "Despejamos x²: 2x² = 50 ⇒ x² = 25 ⇒ x = ±√25 = ±5. La solución positiva es 5."
  },
  {
    id: "2eso_mat_036",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Los catetos de un triángulo rectángulo miden 6 cm y 8 cm. ¿Cuánto mide su hipotenusa?",
    options: ["10 cm", "9 cm", "12 cm", "14 cm"],
    correctIndex: 0,
    explanation: "Por el teorema de Pitágoras: h² = 6² + 8² = 36 + 64 = 100, por tanto h = √100 = 10 cm."
  },
  {
    id: "2eso_mat_037",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Una escalera de 13 m de longitud se apoya en una pared vertical con su pie a 5 m de la pared. ¿A qué altura alcanza sobre la pared?",
    options: ["8 m", "12 m", "10 m", "11 m"],
    correctIndex: 1,
    explanation: "Aplicando Pitágoras con hipotenusa 13 m y un cateto de 5 m: a = √(13² − 5²) = √(169 − 25) = √144 = 12 m."
  },
  {
    id: "2eso_mat_038",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "A la misma hora del día, un poste vertical de 2 m proyecta una sombra de 1,5 m y un árbol proyecta una sombra de 12 m. ¿Cuál es la altura del árbol?",
    options: ["9 m", "14 m", "16 m", "18 m"],
    correctIndex: 2,
    explanation: "Por el teorema de Tales, los triángulos formados son semejantes: h / 12 = 2 / 1,5 ⇒ h = (12 · 2) / 1,5 = 24 / 1,5 = 16 m."
  },
  {
    id: "2eso_mat_039",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Dos polígonos semejantes tienen una razón de semejanza k = 3. Si el área del polígono pequeño es 10 cm², ¿cuál es el área del grande?",
    options: ["30 cm²", "60 cm²", "270 cm²", "90 cm²"],
    correctIndex: 3,
    explanation: "La razón entre las áreas de dos figuras semejantes es el cuadrado de la razón de semejanza (k²): A_grande = 3² · 10 = 9 · 10 = 90 cm²."
  },
  {
    id: "2eso_mat_040",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "¿Cuál es el volumen de un ortoedro (prisma rectangular) cuyas aristas miden 5 cm, 4 cm y 8 cm?",
    options: ["160 cm³", "80 cm³", "17 cm³", "184 cm³"],
    correctIndex: 0,
    explanation: "El volumen de un ortoedro es el producto de sus tres dimensiones: V = 5 · 4 · 8 = 160 cm³."
  },
  {
    id: "2eso_mat_041",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "¿Cuál es el volumen exacto de un cono de radio 3 cm y altura 10 cm?",
    options: ["10π cm³", "30π cm³", "60π cm³", "90π cm³"],
    correctIndex: 1,
    explanation: "El volumen de un cono es un tercio del área de la base por la altura: V = (1/3) · π · r² · h = (1/3) · π · 3² · 10 = 30π cm³."
  },
  {
    id: "2eso_mat_042",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "short",
    question: "Un triángulo rectángulo tiene hipotenusa de 15 cm y uno de sus catetos mide 9 cm. ¿Cuántos centímetros mide el otro cateto?",
    placeholder: "Escribe solo el número...",
    answer: "12",
    acceptedAnswers: ["12", "12 cm", "12cm"],
    explanation: "Aplicando Pitágoras: c = √(15² − 9²) = √(225 − 81) = √144 = 12 cm."
  },
  {
    id: "2eso_mat_043",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "short",
    question: "En un mapa a escala 1 : 50 000, dos localidades están separadas 4 cm. ¿Cuál es la distancia real entre ellas en kilómetros?",
    placeholder: "Escribe el número en km...",
    answer: "2",
    acceptedAnswers: ["2", "2 km", "2km"],
    explanation: "4 cm · 50 000 = 200 000 cm. Como 1 km = 100 000 cm, la distancia real es 200 000 / 100 000 = 2 km."
  },
  {
    id: "2eso_mat_044",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "Dada la función lineal y = −3x + 5, ¿cuáles son su pendiente (m) y su ordenada en el origen (n)?",
    options: [
      "m = 5 y n = −3 (función creciente)",
      "m = 3 y n = 5 (función creciente)",
      "m = −3 y n = 5 (función decreciente)",
      "m = −3 y n = −5 (función decreciente)"
    ],
    correctIndex: 2,
    explanation: "En la forma explícita y = mx + n, la pendiente es m = −3 (negativa, luego la recta es decreciente) y la ordenada en el origen es n = 5 (corta al eje Y en (0, 5))."
  },
  {
    id: "2eso_mat_045",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿En qué punto corta al eje de abscisas (eje X) la recta de ecuación y = 2x − 8?",
    options: ["(0, −8)", "(8, 0)", "(−4, 0)", "(4, 0)"],
    correctIndex: 3,
    explanation: "Para hallar el corte con el eje X igualamos y = 0: 2x − 8 = 0 ⇒ 2x = 8 ⇒ x = 4. El punto de corte es (4, 0)."
  },
  {
    id: "2eso_mat_046",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿Cuál es la ecuación de la recta que pasa por los puntos A(0, 2) y B(3, 8)?",
    options: ["y = 2x + 2", "y = 3x + 2", "y = 2x + 8", "y = 6x + 2"],
    correctIndex: 0,
    explanation: "La pendiente es m = (8 − 2) / (3 − 0) = 6 / 3 = 2. Como pasa por (0, 2), la ordenada en el origen es n = 2, resultando y = 2x + 2."
  },
  {
    id: "2eso_mat_047",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿Cuál de las siguientes rectas es paralela a y = 4x − 1?",
    options: ["y = −4x − 1", "y = 4x + 7", "y = (1/4)x − 1", "y = x − 4"],
    correctIndex: 1,
    explanation: "Dos rectas no coincidentes son paralelas si y solo si tienen exactamente la misma pendiente. Ambas tienen pendiente m = 4 y distinta ordenada en el origen."
  },
  {
    id: "2eso_mat_048",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "En la muestra de datos { 4, 7, 5, 7, 9, 4, 7, 5 }, ¿cuáles son la moda y el rango (recorrido)?",
    options: [
      "Moda = 5 y rango = 7",
      "Moda = 7 y rango = 9",
      "Moda = 7 y rango = 5",
      "Moda = 6 y rango = 5"
    ],
    correctIndex: 2,
    explanation: "El valor con mayor frecuencia absoluta es el 7 (aparece 3 veces, por lo que es la moda) y el rango es la diferencia entre el máximo y el mínimo: 9 − 4 = 5."
  },
  {
    id: "2eso_mat_049",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "short",
    question: "Calcula la media aritmética de las calificaciones: 6, 8, 5, 9 y 7.",
    placeholder: "Escribe el número...",
    answer: "7",
    acceptedAnswers: ["7", "7,0", "7.0"],
    explanation: "Sumamos los 5 datos (6 + 8 + 5 + 9 + 7 = 35) y dividimos entre el número total de valores: 35 / 5 = 7."
  },
  {
    id: "2eso_mat_050",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "short",
    question: "Halla la mediana del conjunto de datos: 12, 5, 9, 18, 7, 14, 9.",
    placeholder: "Escribe el número...",
    answer: "9",
    acceptedAnswers: ["9"],
    explanation: "Ordenando los 7 datos de menor a mayor obtenemos: 5, 7, 9, 9, 12, 14, 18. El valor que ocupa exactamente la posición central (4.ª) es 9."
  },
  // =========================================================================
  // 2º ESO · GEOGRAFÍA (50 preguntas)
  // =========================================================================
  {
    id: "2eso_geo_001",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Cómo se calcula la tasa bruta de natalidad (TN) de un territorio en un año determinado?",
    options: [
      "(Nacimientos / Población total) × 1 000",
      "(Nacimientos / Defunciones) × 100",
      "(Población total / Nacimientos) × 1 000",
      "(Nacimientos − Defunciones) / Superficie"
    ],
    correctIndex: 0,
    explanation: "La tasa de natalidad relaciona el número de nacidos vivos en un año con la población total y se multiplica por 1 000 para expresarla en tantos por mil (‰)."
  },
  {
    id: "2eso_geo_002",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Cuándo se produce un crecimiento natural o vegetativo negativo en un país?",
    options: [
      "Cuando llegan más inmigrantes que emigrantes.",
      "Cuando el número de defunciones supera al de nacimientos.",
      "Cuando la población urbana supera a la rural.",
      "Cuando aumenta la esperanza de vida al nacer."
    ],
    correctIndex: 1,
    explanation: "El crecimiento natural es la diferencia entre nacimientos y defunciones (CN = N − D). Si fallecen más personas de las que nacen, el resultado es negativo."
  },
  {
    id: "2eso_geo_003",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Cuál es el valor mínimo aproximado del índice sintético de fecundidad (número medio de hijos por mujer) necesario para garantizar el reemplazo generacional?",
    options: [
      "1,0 hijos por mujer",
      "3,5 hijos por mujer",
      "2,1 hijos por mujer",
      "4,0 hijos por mujer"
    ],
    correctIndex: 2,
    explanation: "Para sustituir a los dos progenitores y compensar la mortalidad antes de la edad fértil se requiere un promedio aproximado de 2,1 hijos por mujer."
  },
  {
    id: "2eso_geo_004",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "Una pirámide de población con base muy ancha y cúspide muy estrecha (forma triangular o de pagoda) refleja:",
    options: [
      "Una población muy envejecida con baja natalidad.",
      "Una fuerte inmigración exclusivamente de personas mayores.",
      "Un país europeo con crecimiento demográfico nulo.",
      "Una población joven con alta natalidad y menor esperanza de vida."
    ],
    correctIndex: 3,
    explanation: "La pirámide progresiva (de pagoda) es característica de países con altas tasas de natalidad (base ancha) y mortalidad elevada o esperanza de vida moderada (cúspide estrecha)."
  },
  {
    id: "2eso_geo_005",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Qué tipo de pirámide de población tienen actualmente países envejecidos como España, Japón o Alemania?",
    options: [
      "Pirámide regresiva o en forma de urna/bulbo",
      "Pirámide progresiva o en pagoda",
      "Pirámide escalonada de base ancha",
      "Pirámide simétrica de natalidad explosiva"
    ],
    correctIndex: 0,
    explanation: "La pirámide regresiva (en urna o bulbo) presenta una base estrecha por la baja natalidad, un abultamiento en las edades adultas y una cúspide ancha por la alta esperanza de vida."
  },
  {
    id: "2eso_geo_006",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Qué rasgos definen al régimen demográfico moderno o actual de los países desarrollados?",
    options: [
      "Natalidad muy alta y mortalidad muy alta, con crecimiento escaso.",
      "Natalidad muy baja, mortalidad baja y crecimiento natural muy reducido o negativo.",
      "Natalidad muy alta y descenso brusco de la mortalidad, con explosión demográfica.",
      "Mortalidad infantil elevada y esperanza de vida inferior a 45 años."
    ],
    correctIndex: 1,
    explanation: "En el régimen demográfico moderno tanto la natalidad como la mortalidad son bajas, la esperanza de vida supera los 80 años y el crecimiento natural es casi nulo o negativo."
  },
  {
    id: "2eso_geo_007",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Qué mide exactamente el indicador demográfico llamado «esperanza de vida al nacer»?",
    options: [
      "La edad máxima alcanzada por la persona más longeva de un país.",
      "El porcentaje de personas mayores de 65 años respecto al total.",
      "El número medio de años que se espera que viva un recién nacido si se mantienen las condiciones actuales de mortalidad.",
      "La edad media a la que las mujeres tienen su primer hijo."
    ],
    correctIndex: 2,
    explanation: "La esperanza de vida al nacer es un promedio estadístico que refleja el grado de desarrollo sanitario, nutricional y socioeconómico de una población."
  },
  {
    id: "2eso_geo_008",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "short",
    question: "Una localidad de 20 000 habitantes registra 240 nacimientos en un año. ¿Cuál es su tasa de natalidad expresada en tantos por mil (‰)?",
    placeholder: "Escribe el número (ej.: 15)...",
    answer: "12",
    acceptedAnswers: ["12", "12 ‰", "12‰", "12 por mil"],
    explanation: "Aplicando la fórmula TN = (240 / 20 000) × 1 000 = 0,012 × 1 000 = 12 ‰."
  },
  {
    id: "2eso_geo_009",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "short",
    question: "¿Cómo se llama el gráfico de barras horizontales dobles que representa la estructura de una población clasificada por sexo y grupos de edad?",
    placeholder: "Escribe el nombre del gráfico...",
    answer: "pirámide de población",
    acceptedAnswers: ["pirámide de población", "piramide de poblacion", "pirámide demográfica", "piramide demografica", "pirámide poblacional", "piramide poblacional"],
    explanation: "La pirámide de población sitúa a los hombres a la izquierda, a las mujeres a la derecha y los grupos de edad (generalmente quinquenales) en el eje vertical."
  },
  {
    id: "2eso_geo_010",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "short",
    question: "Durante un año nacen 500 personas y fallecen 620 en un municipio. ¿Cuál es su crecimiento natural (o vegetativo) en número de habitantes?",
    placeholder: "Incluye el signo si es negativo...",
    answer: "-120",
    acceptedAnswers: ["-120", "−120", "-120 habitantes", "−120 habitantes"],
    explanation: "Crecimiento natural = Nacimientos − Defunciones = 500 − 620 = −120 habitantes."
  },
  {
    id: "2eso_geo_011",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "Desde el punto de vista de un país receptor, una persona que llega procedente del extranjero para establecer su residencia en él es un:",
    options: ["Emigrante", "Poblador rural", "Turista estacional", "Inmigrante"],
    correctIndex: 3,
    explanation: "Emigrar es salir del lugar de origen e inmigrar es llegar al lugar de destino; por tanto, para el país que acoge a la persona se trata de un inmigrante."
  },
  {
    id: "2eso_geo_012",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Cómo se obtiene el crecimiento real (o total) de la población de un país?",
    options: [
      "Sumando el crecimiento natural y el saldo migratorio.",
      "Sumando la tasa de natalidad y la tasa de mortalidad.",
      "Dividiendo el número de inmigrantes entre la superficie del país.",
      "Restando los emigrantes a la población activa."
    ],
    correctIndex: 0,
    explanation: "El crecimiento real integra tanto el movimiento natural como el migratorio: Crecimiento real = Crecimiento natural + Saldo migratorio (Inmigrantes − Emigrantes)."
  },
  {
    id: "2eso_geo_013",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Cuál fue la causa principal del éxodo rural que transformó a los países europeos a lo largo de los siglos XIX y XX?",
    options: [
      "La búsqueda de tierras agrícolas vírgenes en las ciudades.",
      "La mecanización del campo y la mayor oferta de empleo industrial y de servicios en las ciudades.",
      "La prohibición legal de vivir en municipios pequeños.",
      "El descenso de las temperaturas en las llanuras costeras."
    ],
    correctIndex: 1,
    explanation: "La modernización agraria redujo la mano de obra necesaria en el campo, mientras la industrialización urbana atrajo masivamente a trabajadores rurales."
  },
  {
    id: "2eso_geo_014",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Qué indica la densidad de población de un territorio?",
    options: [
      "El número de hijos por mujer en edad fértil.",
      "El porcentaje de población que vive en grandes capitales.",
      "La relación entre el número de habitantes y la superficie que ocupan (hab./km²).",
      "La diferencia entre población joven y anciana."
    ],
    correctIndex: 2,
    explanation: "La densidad de población se calcula dividiendo la población total entre la superficie en kilómetros cuadrados (hab./km²) y permite comparar el grado de concentración humana."
  },
  {
    id: "2eso_geo_015",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Cuál de los siguientes conjuntos reúne algunos de los mayores focos de concentración demográfica del planeta?",
    options: [
      "Siberia, el desierto del Sahara y el interior de Australia",
      "La cuenca del Amazonas, el Tíbet y la Antártida",
      "Groenlandia, la Patagonia y el norte de Canadá",
      "Asia Oriental, Asia Meridional y Europa Occidental"
    ],
    correctIndex: 3,
    explanation: "Más de la mitad de la humanidad se concentra en Asia Oriental (China, Japón, Corea), Asia Meridional (India, Bangladés, Pakistán) y Europa Occidental, además del noreste de EE. UU."
  },
  {
    id: "2eso_geo_016",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Qué factor físico explica principalmente los grandes vacíos demográficos en el Sahara, la Antártida o las cumbres del Himalaya?",
    options: [
      "Las condiciones climáticas y de relieve extremas que dificultan el poblamiento y la agricultura.",
      "La escasez de aeropuertos internacionales.",
      "La sobreexplotación pesquera de sus costas.",
      "La excesiva densidad industrial en el siglo XIX."
    ],
    correctIndex: 0,
    explanation: "La aridez extrema, el frío polar y las grandes altitudes limitan severamente la disponibilidad de agua, los cultivos y las comunicaciones, formando vacíos demográficos."
  },
  {
    id: "2eso_geo_017",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Qué caracteriza a las migraciones forzadas frente a las migraciones voluntarias?",
    options: [
      "Son siempre desplazamientos diarios de ida y vuelta al trabajo.",
      "Las personas se ven obligadas a abandonar su hogar por conflictos bélicos, persecuciones o desastres graves.",
      "Se realizan únicamente durante las vacaciones de verano.",
      "Afectan exclusivamente a profesionales altamente cualificados."
    ],
    correctIndex: 1,
    explanation: "En las migraciones forzadas (como los refugiados o desplazados internos) la salida no responde a una elección libre, sino a la necesidad de proteger la vida y la integridad."
  },
  {
    id: "2eso_geo_018",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "short",
    question: "Un territorio de 1 500 km² cuenta con 450 000 habitantes. ¿Cuál es su densidad de población en hab./km²?",
    placeholder: "Escribe solo el número...",
    answer: "300",
    acceptedAnswers: ["300", "300 hab/km2", "300 hab./km²", "300 hab/km²"],
    explanation: "Densidad = Población / Superficie = 450 000 / 1 500 = 300 habitantes por km²."
  },
  {
    id: "2eso_geo_019",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "short",
    question: "¿Cómo se denomina la diferencia entre el número de inmigrantes que llegan a un territorio y el de emigrantes que se marchan de él?",
    placeholder: "Escribe dos palabras...",
    answer: "saldo migratorio",
    acceptedAnswers: ["saldo migratorio", "el saldo migratorio"],
    explanation: "El saldo migratorio (SM = Inmigrantes − Emigrantes) es positivo cuando predominan las llegadas y negativo cuando salen más personas de las que entran."
  },
  {
    id: "2eso_geo_020",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "short",
    question: "¿Qué nombre recibe el movimiento migratorio masivo de población que abandona el campo para trasladarse a vivir y trabajar en las ciudades?",
    placeholder: "Escribe dos palabras...",
    answer: "éxodo rural",
    acceptedAnswers: ["éxodo rural", "exodo rural", "el éxodo rural", "el exodo rural"],
    explanation: "El éxodo rural es la migración interior del medio rural al urbano que aceleró la urbanización mundial a partir de la Revolución Industrial."
  },
  {
    id: "2eso_geo_021",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿En qué se diferencia el poblamiento rural disperso del poblamiento rural concentrado?",
    options: [
      "En el disperso no existe actividad agrícola ni ganadera.",
      "El disperso solo existe en grandes metrópolis y el concentrado en montañas.",
      "En el disperso las viviendas se hallan aisladas entre las tierras de cultivo, mientras en el concentrado se agrupan en pueblos.",
      "El concentrado carece de calles y plazas públicas."
    ],
    correctIndex: 2,
    explanation: "El hábitat rural disperso (típico de la España húmeda atlántica, como caseríos o aldeas diseminadas) separa las casas entre las explotaciones, frente a los pueblos apiñados del hábitat concentrado."
  },
  {
    id: "2eso_geo_022",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué tipo de plano urbano presenta calles estrechas, sinuosas, a veces sin salida (adarves), sin una planificación geométrica previa?",
    options: [
      "Plano ortogonal o en damero",
      "Plano radiocéntrico",
      "Plano lineal",
      "Plano irregular"
    ],
    correctIndex: 3,
    explanation: "El plano irregular responde a un crecimiento espontáneo sin trazado previo y es característico de los cascos históricos de origen medieval, tanto cristianos como islámicos (Toledo, Córdoba)."
  },
  {
    id: "2eso_geo_023",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué ventaja principal impulsó el uso del plano ortogonal (o en cuadrícula) en los ensanches burgueses del siglo XIX?",
    options: [
      "Facilitar la parcelación ordenada, la ventilación, la higiene y la circulación rectilínea.",
      "Impedir la circulación de carruajes y vehículos.",
      "Ocultar las viviendas detrás de murallas medievales.",
      "Reducir al mínimo el espacio destinado a avenidas."
    ],
    correctIndex: 0,
    explanation: "Los ensanches del siglo XIX adoptaron el plano ortogonal para crear barrios salubres, amplios y bien comunicados fuera de los antiguos recintos amurallados."
  },
  {
    id: "2eso_geo_024",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "Un plano urbano formado por avenidas que parten desde una plaza o núcleo central como radios, cortadas por vías circulares concéntricas, se llama:",
    options: [
      "Plano irregular",
      "Plano radiocéntrico",
      "Plano en damero",
      "Plano en espina de pez"
    ],
    correctIndex: 1,
    explanation: "El plano radiocéntrico facilita la conexión rápida entre la periferia y el centro mediante ejes radiales, enlazados entre sí por rondas o anillos de circunvalación (como París, Moscú o Vitoria)."
  },
  {
    id: "2eso_geo_025",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "En la estructura de una ciudad europea tradicional, ¿qué zona suele concentrar los monumentos más antiguos, la catedral o el ayuntamiento y una gran función turística y comercial?",
    options: [
      "El polígono industrial periférico",
      "La ciudad dormitorio exterior",
      "El casco antiguo o centro histórico",
      "El parque logístico intermodal"
    ],
    correctIndex: 2,
    explanation: "El casco antiguo constituye el núcleo originario de la ciudad, conserva su patrimonio histórico-artístico y suele acoger servicios, comercios y actividad turística."
  },
  {
    id: "2eso_geo_026",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué es una megalópolis en geografía urbana?",
    options: [
      "Un pueblo pequeño rodeado de campos de cultivo.",
      "Una ciudad histórica rodeada todavía por una muralla romana.",
      "El barrio financiero del centro de una ciudad media.",
      "Una gran región urbana continua formada por el encadenamiento de varias áreas metropolitanas y conurbaciones."
    ],
    correctIndex: 3,
    explanation: "Una megalópolis agrupa decenas de millones de habitantes a lo largo de cientos de kilómetros, como el corredor BosWash (Boston-Washington) en EE. UU. o Tokaido en Japón."
  },
  {
    id: "2eso_geo_027",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "En la jerarquía urbana mundial, ¿por qué destacan las metrópolis globales como Nueva York, Londres, Tokio o París?",
    options: [
      "Porque concentran centros financieros, sedes de multinacionales, instituciones internacionales e innovación con influencia planetaria.",
      "Porque en ellas predominan las actividades agrícolas y ganaderas.",
      "Porque son las únicas ciudades del mundo con plano irregular.",
      "Porque carecen de áreas metropolitanas a su alrededor."
    ],
    correctIndex: 0,
    explanation: "Las metrópolis globales ejercen funciones de dirección económica, financiera, cultural y política a escala mundial."
  },
  {
    id: "2eso_geo_028",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "short",
    question: "¿Cómo se llama el tipo de plano urbano con calles rectas que se cruzan en ángulo recto formando manzanas cuadradas o rectangulares?",
    placeholder: "Ej.: ortogonal, irregular...",
    answer: "ortogonal",
    acceptedAnswers: ["ortogonal", "plano ortogonal", "en damero", "damero", "en cuadrícula", "en cuadricula", "cuadrícula", "cuadricula", "hipodámico", "hipodamico"],
    explanation: "El plano ortogonal (también llamado en damero, en cuadrícula o hipodámico) organiza el espacio urbano mediante calles perpendiculares."
  },
  {
    id: "2eso_geo_029",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "short",
    question: "¿Qué nombre recibe la aglomeración formada por una gran ciudad central y los municipios vecinos que dependen funcionalmente de ella en empleo y transporte?",
    placeholder: "Escribe dos palabras...",
    answer: "área metropolitana",
    acceptedAnswers: ["área metropolitana", "area metropolitana", "el área metropolitana", "el area metropolitana"],
    explanation: "El área metropolitana integra una metrópoli central y una corona de municipios satélites unidos por desplazamientos diarios (movimientos pendulares)."
  },
  {
    id: "2eso_geo_030",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "short",
    question: "¿Qué término geográfico designa la unión física de dos o más ciudades inicialmente independientes al crecer sus periferias?",
    placeholder: "Escribe una palabra...",
    answer: "conurbación",
    acceptedAnswers: ["conurbación", "conurbacion", "la conurbación", "la conurbacion"],
    explanation: "La conurbación surge cuando dos o más núcleos urbanos próximos se expanden hasta fusionar su tejido urbano (por ejemplo, la cuenca del Ruhr en Alemania o la Costa del Sol)."
  },
  {
    id: "2eso_geo_031",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Cuál es el principal reto demográfico que afrontan hoy tanto España como la mayoría de los países de la Unión Europea?",
    options: [
      "Una explosión demográfica por natalidad descontrolada.",
      "El envejecimiento acelerado de la población debido a la baja natalidad y la alta esperanza de vida.",
      "La desaparición total de las áreas metropolitanas.",
      "Un descenso drástico de la esperanza de vida por debajo de los 60 años."
    ],
    correctIndex: 1,
    explanation: "La caída de la fecundidad por debajo del nivel de reemplazo junto con una de las esperanzas de vida más altas del mundo provoca un intenso envejecimiento demográfico."
  },
  {
    id: "2eso_geo_032",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Cómo se distribuye actualmente la densidad de población en el territorio español?",
    options: [
      "De manera completamente uniforme entre la costa y el interior.",
      "Con las densidades más altas en las cordilleras y las mesetas interiores.",
      "Con fuertes concentraciones en Madrid, el litoral y los archipiélagos, frente a un interior peninsular muy poco poblado.",
      "Con mayor población en los pueblos rurales que en las áreas metropolitanas."
    ],
    correctIndex: 2,
    explanation: "España muestra un marcado contraste territorial: elevadas densidades en la Comunidad de Madrid, las costas (sobre todo mediterránea) e islas, y amplias zonas interiores escasamente pobladas."
  },
  {
    id: "2eso_geo_033",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "En la red urbana española, ¿qué dos metrópolis ocupan la cúspide jerárquica como grandes metrópolis nacionales con proyección internacional?",
    options: [
      "Sevilla y Zaragoza",
      "Málaga y Valladolid",
      "Valencia y Bilbao",
      "Madrid y Barcelona"
    ],
    correctIndex: 3,
    explanation: "Madrid y Barcelona encabezan el sistema urbano español por volumen demográfico, concentración económica, conexiones internacionales y área de influencia sobre todo el país."
  },
  {
    id: "2eso_geo_034",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Qué fenómeno demográfico explica que la población total de España haya seguido creciendo en las últimas décadas pese a tener un crecimiento natural negativo o casi nulo?",
    options: [
      "Un saldo migratorio positivo gracias a la llegada de población inmigrante.",
      "El retorno al régimen demográfico antiguo.",
      "La duplicación de la tasa de natalidad rural.",
      "La ampliación territorial de sus provincias."
    ],
    correctIndex: 0,
    explanation: "Desde finales de los años noventa España pasó de ser país de emigración a receptor de inmigración, lo que compensó el déficit vegetativo y sostuvo el crecimiento demográfico."
  },
  {
    id: "2eso_geo_035",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Qué es la llamada «Banana Azul» o dorsal europea?",
    options: [
      "Una cordillera volcánica que recorre Escandinavia.",
      "El corredor urbano, demográfico e industrial más denso de Europa, desde el sur de Inglaterra hasta el norte de Italia pasando por el valle del Rin.",
      "La zona costera menos poblada del océano Ártico.",
      "Un tratado comercial agrícola entre España y Portugal."
    ],
    correctIndex: 1,
    explanation: "La dorsal europea concentra grandes áreas metropolitanas (Londres, Randstad, Ruhr, Fráncfort, Zúrich, Milán) con elevadas densidades de población y potencia económica."
  },
  {
    id: "2eso_geo_036",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿En qué periodo histórico alcanzó su mayor intensidad el éxodo rural en España, desplazando a millones de personas hacia Madrid, Cataluña, el País Vasco y la costa mediterránea?",
    options: [
      "Entre 1810 y 1830",
      "Entre 1995 y 2015",
      "Entre 1950 y 1975",
      "Entre 1750 y 1780"
    ],
    correctIndex: 2,
    explanation: "Durante las décadas de 1950 a 1970 la rápida industrialización urbana y la mecanización agraria provocaron un intenso traslado de población del interior rural hacia los polos industriales."
  },
  {
    id: "2eso_geo_037",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Qué tipo de plano caracteriza al Ensanche de Madrid proyectado por Carlos María de Castro en 1860 (barrios como Salamanca o Chamberí)?",
    options: [
      "Plano irregular medieval",
      "Plano totalmente radial sin cruces rectos",
      "Plano lineal costero",
      "Plano ortogonal o en cuadrícula"
    ],
    correctIndex: 3,
    explanation: "El Plan Castro (1860) ordenó el crecimiento burgués de Madrid al norte y este de la antigua cerca con manzanas regulares y calles amplias que se cortan en ángulo recto."
  },
  {
    id: "2eso_geo_038",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "short",
    question: "¿Cuál es el municipio más poblado de España y el centro de su mayor área metropolitana?",
    placeholder: "Escribe el nombre de la ciudad...",
    answer: "Madrid",
    acceptedAnswers: ["madrid"],
    explanation: "Madrid supera los 3,3 millones de habitantes en su término municipal y más de 6 millones en su área metropolitana, la mayor de España."
  },
  {
    id: "2eso_geo_039",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "short",
    question: "¿Cómo se llama el célebre ensanche de plano ortogonal con manzanas en chaflán diseñado por Ildefonso Cerdà en Barcelona?",
    placeholder: "Escribe su nombre...",
    answer: "Eixample",
    acceptedAnswers: ["eixample", "el eixample", "ensanche", "ensanche de barcelona", "l'eixample"],
    explanation: "El Plan Cerdà (1859) creó el Eixample (Ensanche) de Barcelona, un referente mundial del urbanismo ortogonal moderno."
  },
  {
    id: "2eso_geo_040",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "short",
    question: "Según el criterio estadístico habitual del Instituto Nacional de Estadística (INE) en España, ¿a partir de cuántos habitantes se considera urbano un municipio?",
    placeholder: "Escribe el número...",
    answer: "10 000",
    acceptedAnswers: ["10000", "10 000", "10.000", "10000 habitantes", "10 000 habitantes", "10.000 habitantes"],
    explanation: "En España, el INE clasifica los municipios con más de 10 000 habitantes como urbanos, entre 2 001 y 10 000 como intermedios y hasta 2 000 como rurales."
  },
  {
    id: "2eso_geo_041",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué diferencia a una frontera natural de una frontera artificial o geométrica en un mapa político?",
    options: [
      "La frontera natural coincide con un accidente geográfico (cordillera, río, mar) y la artificial se traza por líneas rectas, paralelos o acuerdos políticos sin seguir el relieve.",
      "La frontera natural nunca puede separarse entre dos Estados soberanos.",
      "La frontera artificial solo existe en islas deshabitadas.",
      "Las fronteras naturales cambian de lugar cada diez años."
    ],
    correctIndex: 0,
    explanation: "Ejemplos de fronteras naturales son los Pirineos o el río Rin, mientras que las fronteras rectilíneas de muchos países africanos o entre EE. UU. y Canadá (paralelo 49° N) son artificiales."
  },
  {
    id: "2eso_geo_042",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué regiones del mundo conectaba la histórica Ruta de la Seda desde la Antigüedad y durante la Edad Media?",
    options: [
      "América del Norte con Oceanía",
      "China y Asia Oriental con Asia Central, Oriente Próximo y el Mediterráneo",
      "El norte de Europa con la Antártida",
      "África Austral con la península Escandinava"
    ],
    correctIndex: 1,
    explanation: "La Ruta de la Seda fue una vasta red de caminos caravaneros y rutas marítimas que enlazó China con el mundo islámico y el Mediterráneo, facilitando el intercambio comercial y cultural."
  },
  {
    id: "2eso_geo_043",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué gran importancia geopolítica y marítima tuvo el estrecho del Bósforo en la ubicación de Constantinopla (actual Estambul)?",
    options: [
      "Conectaba el mar Báltico con el océano Atlántico.",
      "Separaba la península ibérica de las islas Británicas.",
      "Controlaba el paso marítimo entre el mar Negro y el Mediterráneo y el cruce terrestre entre Europa y Asia.",
      "Comunicaba el mar Rojo con el océano Pacífico."
    ],
    correctIndex: 2,
    explanation: "Asentada junto al Bósforo, Constantinopla dominaba el tráfico marítimo hacia el mar Negro y el puente natural entre Europa y Asia Menor, clave para su prosperidad."
  },
  {
    id: "2eso_geo_044",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Cuál fue el papel geográfico y cultural del Camino de Santiago en la Europa medieval?",
    options: [
      "Una ruta exclusivamente marítima que rodeaba África.",
      "Una vía comercial destinada solo al transporte de especias desde la India.",
      "Una frontera militar cerrada que impedía todo paso desde Francia.",
      "Un eje de peregrinación, comercio, intercambio artístico y crecimiento de ciudades a lo largo del norte peninsular."
    ],
    correctIndex: 3,
    explanation: "El Camino de Santiago conectó los reinos cristianos hispánicos con el resto de Europa, difundiendo el arte románico y gótico e impulsando burgos y hospederías."
  },
  {
    id: "2eso_geo_045",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué accidente geográfico africano tuvieron que doblar los navegantes portugueses a finales del siglo XV para abrir la ruta marítima directa hacia la India?",
    options: [
      "El cabo de Buena Esperanza",
      "El cabo de Hornos",
      "El cabo de Finisterre",
      "El estrecho de Bering"
    ],
    correctIndex: 0,
    explanation: "Bartolomé Díaz alcanzó el cabo de Buena Esperanza en 1488 y Vasco da Gama lo rodeó en 1497-1498 para llegar a Calicut (India) por el océano Índico."
  },
  {
    id: "2eso_geo_046",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué paso marítimo en el extremo sur de América atravesó en 1520 la expedición de Magallanes-Elcano para pasar del Atlántico al Pacífico?",
    options: [
      "El canal de Panamá",
      "El estrecho de Magallanes",
      "El estrecho de Ormuz",
      "El canal de Suez"
    ],
    correctIndex: 1,
    explanation: "El estrecho de Magallanes, entre la Patagonia y Tierra del Fuego, permitió a la expedición cruzar al océano Pacífico y completar después la primera vuelta al mundo."
  },
  {
    id: "2eso_geo_047",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "En la organización territorial actual de España, ¿cómo se estructura el Estado?",
    options: [
      "En 15 comunidades autónomas y 40 provincias.",
      "En 19 comunidades autónomas sin división provincial.",
      "En 17 comunidades autónomas, 2 ciudades autónomas (Ceuta y Melilla) y 50 provincias.",
      "En 12 regiones históricas y 60 departamentos."
    ],
    correctIndex: 2,
    explanation: "España está organizada territorialmente en municipios, 50 provincias, 17 comunidades autónomas y 2 ciudades autónomas (Ceuta y Melilla)."
  },
  {
    id: "2eso_geo_048",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "short",
    question: "¿Qué gran cordillera forma la frontera natural terrestre entre España y Francia?",
    placeholder: "Escribe el nombre de la cordillera...",
    answer: "Pirineos",
    acceptedAnswers: ["pirineos", "los pirineos", "cordillera de los pirineos"],
    explanation: "Los Pirineos se extienden desde el mar Cantábrico hasta el Mediterráneo, constituyendo la frontera natural hispano-francesa (con Andorra en su interior)."
  },
  {
    id: "2eso_geo_049",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "short",
    question: "¿Cómo se llama el estrecho que separa Europa de África y une el océano Atlántico con el mar Mediterráneo?",
    placeholder: "Escribe el nombre del estrecho...",
    answer: "Estrecho de Gibraltar",
    acceptedAnswers: ["estrecho de gibraltar", "gibraltar", "el estrecho de gibraltar"],
    explanation: "El estrecho de Gibraltar, de unos 14 km en su punto más angosto, es una de las vías marítimas más transitadas del mundo."
  },
  {
    id: "2eso_geo_050",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "short",
    question: "¿Cuántas comunidades autónomas forman España (sin contar las ciudades autónomas de Ceuta y Melilla)?",
    placeholder: "Escribe un número entero...",
    answer: "17",
    acceptedAnswers: ["17", "diecisiete"],
    explanation: "El mapa autonómico español cuenta con 17 comunidades autónomas, además de las ciudades autónomas de Ceuta y Melilla."
  },
  // =========================================================================
  // 2º ESO · HISTORIA (50 preguntas)
  // =========================================================================
  {
    id: "2eso_his_001",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué emperador bizantino del siglo VI recopiló el derecho romano en el «Corpus Iuris Civilis», mandó edificar la basílica de Santa Sofía e intentó reconstruir la unidad del antiguo Imperio romano?",
    options: ["Justiniano I", "Constantino I", "Teodosio I", "Heraclio"],
    correctIndex: 0,
    explanation: "Durante el reinado de Justiniano I (527-565), el Imperio bizantino alcanzó su mayor esplendor político, jurídico y artístico, reconquistando Italia, el norte de África y el sureste hispano."
  },
  {
    id: "2eso_his_002",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué acontecimiento de 1054 supuso la separación definitiva entre la Iglesia católica romana y la Iglesia ortodoxa bizantina?",
    options: [
      "El Edicto de Milán",
      "El Cisma de Oriente",
      "El Concilio de Trento",
      "La Paz de Augsburgo"
    ],
    correctIndex: 1,
    explanation: "El Cisma de Oriente de 1054 rompió la comunión entre el Papa de Roma y el Patriarca de Constantinopla por diferencias litúrgicas, doctrinales y de autoridad eclesiástica."
  },
  {
    id: "2eso_his_003",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué hecho histórico ocurrido en el año 622 se conoce como la Hégira y señala el inicio del calendario musulmán?",
    options: [
      "La conquista islámica de la península ibérica.",
      "La muerte de Mahoma y la elección del primer califa.",
      "La huida de Mahoma y sus seguidores desde La Meca hasta Medina.",
      "La construcción de la Mezquita de Córdoba."
    ],
    correctIndex: 2,
    explanation: "Perseguido en La Meca, Mahoma emigró a Yatrib (Medina) en el año 622; este acontecimiento (la Hégira) fundó la comunidad musulmana y marcó el año 1 del calendario islámico."
  },
  {
    id: "2eso_his_004",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Cuál de los siguientes preceptos NO forma parte de los cinco pilares del Islam?",
    options: [
      "La profesión de fe en un único Dios (Alá) y en Mahoma como su profeta.",
      "El ayuno diurno durante el mes de Ramadán.",
      "La peregrinación a La Meca al menos una vez en la vida si es posible.",
      "La veneración de imágenes y esculturas sagradas en las mezquitas."
    ],
    correctIndex: 3,
    explanation: "El Islam es estrictamente anicónico en el arte religioso (evita representaciones figurativas en mezquitas). Sus cinco pilares son: profesión de fe, oración, limosna, ayuno en Ramadán y peregrinación a La Meca."
  },
  {
    id: "2eso_his_005",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Cómo organizó Carlomagno el gobierno territorial de su Imperio tras ser coronado emperador en Roma en el año 800?",
    options: [
      "Dividiéndolo en condados interiores y marcas fronterizas defensivas (como la Marca Hispánica).",
      "Creando repúblicas parlamentarias elegidas por sufragio universal.",
      "Entregando todas las tierras al califa abasí de Bagdad.",
      "Suprimiendo la nobleza y gobernando únicamente desde Roma."
    ],
    correctIndex: 0,
    explanation: "Carlomagno fijó su corte en Aquisgrán y administró el imperio mediante condados gobernados por condes y marcas fronterizas militarizadas bajo marqueses, supervisados por inspectores (missi dominici)."
  },
  {
    id: "2eso_his_006",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué estableció el Tratado de Verdún del año 843?",
    options: [
      "La conquista de Constantinopla por los cruzados.",
      "El reparto del Imperio carolingio en tres reinos entre los nietos de Carlomagno.",
      "La expulsión de los vikingos de las islas Británicas.",
      "La unión del Imperio bizantino y el Reino franco."
    ],
    correctIndex: 1,
    explanation: "Tras la muerte de Luis el Piadoso, sus hijos Lotario, Luis el Germánico y Carlos el Calvo se dividieron el Imperio carolingio en Verdún (843), germen de las futuras Francia y Alemania."
  },
  {
    id: "2eso_his_007",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "short",
    question: "¿En qué año cayó Constantinopla en poder del Imperio otomano, fecha tomada habitualmente por los historiadores como final de la Edad Media?",
    placeholder: "Escribe el año (4 cifras)...",
    answer: "1453",
    acceptedAnswers: ["1453"],
    explanation: "El 29 de mayo de 1453 los turcos otomanos, encabezados por Mehmed II, conquistaron Constantinopla, poniendo fin al milenario Imperio bizantino."
  },
  {
    id: "2eso_his_008",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "short",
    question: "¿Cómo se llama el libro sagrado del Islam que recoge la palabra revelada por Alá al profeta Mahoma?",
    placeholder: "Escribe el nombre del libro...",
    answer: "Corán",
    acceptedAnswers: ["corán", "coran", "el corán", "el coran"],
    explanation: "El Corán está redactado en árabe, consta de 114 suras (capítulos) y constituye la guía religiosa, moral y jurídica de los musulmanes."
  },
  {
    id: "2eso_his_009",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "short",
    question: "¿Qué gran ciudad junto al estrecho del Bósforo fue la capital del Imperio bizantino?",
    placeholder: "Escribe el nombre histórico de la ciudad...",
    answer: "Constantinopla",
    acceptedAnswers: ["constantinopla"],
    explanation: "Fundada por el emperador Constantino sobre la antigua Bizancio (330 d. C.), Constantinopla fue la capital del Imperio romano de Oriente durante más de mil años."
  },
  {
    id: "2eso_his_010",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "En la Europa feudal, ¿en qué consistía el pacto de vasallaje (ceremonias de homenaje e investidura)?",
    options: [
      "Un contrato mercantil entre gremios urbanos para fijar salarios.",
      "Una elección democrática del señor por parte de los campesinos.",
      "Un juramento por el que un noble (vasallo) prometía fidelidad y ayuda militar a un rey o gran señor a cambio de protección y un feudo.",
      "Un tratado de paz entre los reinos cristianos y el califato de Bagdad."
    ],
    correctIndex: 2,
    explanation: "El vasallaje vinculaba a hombres libres de la nobleza: el vasallo prestaba auxilio militar y consejo, y el señor le otorgaba defensa y el usufructo de un feudo."
  },
  {
    id: "2eso_his_011",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "En la sociedad estamental feudal, ¿qué dos estamentos constituían el grupo de los privilegiados (exentos de pagar impuestos directos y con leyes propias)?",
    options: [
      "La burguesía y los artesanos",
      "Los banqueros y los mercaderes",
      "Los campesinos libres y los siervos",
      "La nobleza y el clero"
    ],
    correctIndex: 3,
    explanation: "La sociedad medieval se dividía en tres estamentos cerrados: nobleza (bellatores) y clero (oratores), ambos privilegiados, y el estado llano (laboratores), que sostenía con impuestos y trabajo al conjunto."
  },
  {
    id: "2eso_his_012",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "Dentro de la organización económica de un feudo, ¿qué eran los «mansos»?",
    options: [
      "Las parcelas de tierra que el señor cedía a familias campesinas para su sustento a cambio de rentas en especie y jornadas de trabajo gratuito.",
      "Las tierras más fértiles reservadas para el castillo del señor.",
      "Los impuestos que cobraba el rey en las ferias comerciales.",
      "Las murallas defensivas que rodeaban las catedrales."
    ],
    correctIndex: 0,
    explanation: "El feudo se dividía en la reserva señorial (explotada directamente para el señor) y los mansos, lotes entregados a campesinos a cambio de censos, parte de la cosecha y corveas."
  },
  {
    id: "2eso_his_013",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Qué diferenciaba a los siervos de la gleba de los campesinos libres (villanos) durante la Edad Media?",
    options: [
      "Los siervos formaban parte de la baja nobleza y combatían a caballo.",
      "Los siervos estaban adscritos a la tierra, no podían abandonar el feudo ni casarse sin autorización del señor y su condición era hereditaria.",
      "Los campesinos libres no tenían que pagar ningún impuesto ni trabajar la tierra.",
      "Los siervos vivían exclusivamente en los palacios urbanos."
    ],
    correctIndex: 1,
    explanation: "A diferencia de los villanos (que podían marcharse del feudo), los siervos carecían de libertad personal y permanecían ligados de por vida a la tierra del señor."
  },
  {
    id: "2eso_his_014",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Qué conjunto de elementos constructivos caracteriza a la arquitectura románica de los siglos XI y XII?",
    options: [
      "Arco apuntado, grandes vidrieras de colores y arbotantes exteriores.",
      "Cúpulas metálicas de acero y cristal con fachadas diáfanas.",
      "Arco de medio punto, bóveda de cañón, muros muy gruesos de piedra, contrafuertes y ventanas pequeñas.",
      "Frontones triangulares sobre columnas griegas sin bóvedas."
    ],
    correctIndex: 2,
    explanation: "Para soportar el peso de las pesadas bóvedas de cañón de piedra, las iglesias románicas requerían muros espesos, contrafuertes macizos, arcos de medio punto y pocos vanos."
  },
  {
    id: "2eso_his_015",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Cuál era la finalidad primordial de la escultura en portadas y capiteles y de la pintura mural románica?",
    options: [
      "Imitar con realismo fotográfico la anatomía humana.",
      "Decorar exclusivamente las casas particulares de los campesinos.",
      "Representar escenas profanas de la vida diaria de los comerciantes.",
      "Enseñar las historias bíblicas y los valores cristianos a una población mayoritariamente analfabeta."
    ],
    correctIndex: 3,
    explanation: "El arte románico tenía una función didáctica y religiosa («Biblia en piedra y pintura»), priorizando la expresividad simbólica sobre el naturalismo."
  },
  {
    id: "2eso_his_016",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "short",
    question: "¿Cómo se llamaba el tributo equivalente a la décima parte de las cosechas y el ganado que los campesinos debían entregar a la Iglesia?",
    placeholder: "Escribe una palabra...",
    answer: "diezmo",
    acceptedAnswers: ["diezmo", "el diezmo"],
    explanation: "El diezmo (un 10 % de la producción agraria) era una renta obligatoria destinada al sostenimiento del clero y las parroquias."
  },
  {
    id: "2eso_his_017",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "short",
    question: "¿Qué nombre recibe el arco semicircular característico de las iglesias y claustros del arte románico?",
    placeholder: "Escribe el nombre del arco...",
    answer: "arco de medio punto",
    acceptedAnswers: ["arco de medio punto", "de medio punto", "medio punto"],
    explanation: "El arco de medio punto (semicircular, heredado de Roma) es uno de los signos distintivos del estilo románico frente al arco apuntado gótico."
  },
  {
    id: "2eso_his_018",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "short",
    question: "¿Cómo se denomina la representación románica de Cristo en majestad, bendiciendo, rodeado por una mandorla y los símbolos de los cuatro evangelistas (como en San Clemente de Taüll)?",
    placeholder: "Escribe una palabra...",
    answer: "Pantocrátor",
    acceptedAnswers: ["pantocrátor", "pantocrator", "el pantocrátor", "el pantocrator"],
    explanation: "El Pantocrátor ('Todopoderoso' en griego) presidía los ábsides y tímpanos románicos simbolizando a Cristo como juez supremo."
  },
  {
    id: "2eso_his_019",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué innovaciones agrícolas impulsaron el crecimiento demográfico y el resurgimiento de las ciudades europeas a partir del siglo XI?",
    options: [
      "El arado de vertedera (normando), la rotación trienal de cultivos y la difusión de molinos hidráulicos y de viento.",
      "El uso de tractores de vapor y fertilizantes químicos sintéticos.",
      "La sustitución total del cereal por cultivos tropicales americanos.",
      "El abandono del hierro en favor de herramientas de piedra pulimentada."
    ],
    correctIndex: 0,
    explanation: "La rotación trienal, el arado pesado con ruedas y vertedera y las colleras para caballos elevaron los rendimientos agrarios, generando excedentes que reactivaron el comercio y los burgos."
  },
  {
    id: "2eso_his_020",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué gravísima catástrofe demográfica asoló Europa a partir de 1348, causando la muerte de aproximadamente un tercio de su población?",
    options: [
      "La gripe española",
      "La peste negra",
      "El terremoto de Lisboa",
      "La invasión de los hunos"
    ],
    correctIndex: 1,
    explanation: "La peste negra (peste bubónica) llegó a Europa en 1347-1348 por las rutas comerciales desde Asia, desencadenando una severa crisis demográfica, económica y social en el siglo XIV."
  },
  {
    id: "2eso_his_021",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué gobernante omeya proclamó en el año 929 el Califato de Córdoba, rompiendo también la dependencia religiosa respecto a Bagdad e inaugurando la etapa de mayor esplendor de Al-Ándalus?",
    options: ["Táriq ibn Ziyad", "Abderramán I", "Abderramán III", "Boabdil"],
    correctIndex: 2,
    explanation: "Abderramán III asumió el título de califa (autoridad política y religiosa suprema) en 929, convirtiendo a Córdoba en una de las ciudades más pobladas y cultas de Europa."
  },
  {
    id: "2eso_his_022",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Por qué fue decisiva la batalla de Las Navas de Tolosa (1212) en la historia de los reinos cristianos peninsulares?",
    options: [
      "Permitió la unión de España con el Sacro Imperio Romano Germánico.",
      "Detuvo la expansión francesa al norte de los Pirineos.",
      "Supuso la conquista inmediata del Reino nazarí de Granada.",
      "Una coalición de Castilla, Aragón y Navarra derrotó a los almohades y abrió el avance cristiano hacia el valle del Guadalquivir y Levante."
    ],
    correctIndex: 3,
    explanation: "La victoria cristiana de 1212 quebró el poder almohade en Al-Ándalus, facilitando en el siglo XIII la conquista de Córdoba, Sevilla, Valencia y Murcia."
  },
  {
    id: "2eso_his_023",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué fue el Honrado Concejo de la Mesta, reconocido por el rey Alfonso X el Sabio en 1273?",
    options: [
      "La poderosa asociación de propietarios de ganado ovino trashumante (oveja merina) en la Corona de Castilla.",
      "El tribunal militar que juzgaba a los piratas del Mediterráneo.",
      "La primera universidad fundada en la Corona de Aragón.",
      "El gremio de constructores de catedrales góticas en Navarra."
    ],
    correctIndex: 0,
    explanation: "La Mesta defendía los privilegios de paso y pasto (cañadas reales) de los grandes ganaderos castellanos, cuya lana merina se exportaba a Flandes e Inglaterra."
  },
  {
    id: "2eso_his_024",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué innovaciones arquitectónicas del arte gótico permitieron elevar enormemente las catedrales y abrir amplios ventanales con vidrieras?",
    options: [
      "La bóveda de cañón y la ausencia de contrafuertes.",
      "El arco apuntado (ojival), la bóveda de crucería y los arbotantes exteriores.",
      "El hormigón armado y las columnas dóricas.",
      "El arco de herradura y los tejados planos de madera."
    ],
    correctIndex: 1,
    explanation: "El arco apuntado y la bóveda de crucería concentraban los empujes en puntos concretos, trasladados al exterior mediante arbotantes y contrafuertes, liberando los muros para colocar vidrieras y rosetones."
  },
  {
    id: "2eso_his_025",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "short",
    question: "¿En qué año tuvo lugar la batalla de Guadalete, con la que comenzó la conquista musulmana de la península ibérica?",
    placeholder: "Escribe el año...",
    answer: "711",
    acceptedAnswers: ["711"],
    explanation: "En el año 711 las fuerzas de Táriq ibn Ziyad derrotaron al rey visigodo don Rodrigo en Guadalete, iniciando la rápida expansión islámica que dio origen a Al-Ándalus."
  },
  {
    id: "2eso_his_026",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "short",
    question: "¿Cómo se denominaban en las ciudades bajomedievales las asociaciones de artesanos de un mismo oficio (divididos en maestros, oficiales y aprendices)?",
    placeholder: "Escribe una palabra...",
    answer: "gremios",
    acceptedAnswers: ["gremios", "los gremios", "gremio"],
    explanation: "Los gremios controlaban la producción, la calidad, los precios y el acceso al oficio en cada ciudad medieval, además de ofrecer ayuda mutua a sus miembros."
  },
  {
    id: "2eso_his_027",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "short",
    question: "¿Qué célebre conjunto palaciego y fortaleza de Granada es la obra maestra de la arquitectura nazarí?",
    placeholder: "Escribe su nombre...",
    answer: "Alhambra",
    acceptedAnswers: ["alhambra", "la alhambra"],
    explanation: "La Alhambra de Granada (siglos XIII-XIV) combina una sobria fortificación exterior con delicados patios interiores como el de los Leones y el de los Arrayanes."
  },
  {
    id: "2eso_his_028",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué rasgo fundamental distingue al Humanismo renacentista de la mentalidad medieval?",
    options: [
      "El abandono total de las letras clásicas griegas y latinas.",
      "El rechazo a la invención de la imprenta y a la lectura individual.",
      "El antropocentrismo, la confianza en la razón humana y la recuperación de los autores de la Antigüedad clásica.",
      "La prohibición de traducir obras a lenguas vernáculas."
    ],
    correctIndex: 2,
    explanation: "El Humanismo situó al ser humano como centro de la reflexión (antropocentrismo), revalorizó la cultura grecorromana y se difundió velozmente gracias a la imprenta de Gutenberg."
  },
  {
    id: "2eso_his_029",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué técnica pictórica perfeccionaron los artistas del Quattrocento italiano (como Masaccio o Piero della Francesca) para crear la ilusión de profundidad tridimensional sobre una superficie plana?",
    options: [
      "El tenebrismo barroco",
      "La pintura al óleo abstracta",
      "El mosaico de teselas doradas",
      "La perspectiva lineal o geométrica"
    ],
    correctIndex: 3,
    explanation: "La perspectiva lineal, basada en reglas matemáticas y un punto de fuga, permitió representar espacios realistas y proporcionados desde el siglo XV."
  },
  {
    id: "2eso_his_030",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Cuál fue el detonante inmediato de la Reforma protestante iniciada en Alemania en 1517?",
    options: [
      "La protesta de Martín Lutero contra la venta de indulgencias mediante sus 95 tesis en Wittenberg.",
      "La invasión otomana de Inglaterra.",
      "El cierre de todas las universidades italianas.",
      "La abolición de la monarquía en Francia."
    ],
    correctIndex: 0,
    explanation: "Lutero denunció la venta de indulgencias papales, defendió la salvación únicamente por la fe, rechazó la autoridad del Papa y promovió la traducción de la Biblia a las lenguas vulgares."
  },
  {
    id: "2eso_his_031",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué gran asamblea eclesiástica convocada entre 1545 y 1563 definió la respuesta de la Iglesia católica (Contrarreforma) frente al protestantismo?",
    options: [
      "El Concilio de Nicea",
      "El Concilio de Trento",
      "La Dieta de Worms",
      "El Tratado de Utrecht"
    ],
    correctIndex: 1,
    explanation: "El Concilio de Trento reafirmó los siete sacramentos, el valor de la fe y las buenas obras, el culto a la Virgen y los santos y la autoridad papal, a la vez que mejoró la formación del clero en seminarios."
  },
  {
    id: "2eso_his_032",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Cómo funcionó políticamente la unión entre la Corona de Castilla y la Corona de Aragón bajo los Reyes Católicos?",
    options: [
      "Se suprimieron de inmediato todas las leyes e instituciones aragonesas.",
      "Castilla pasó a depender administrativamente de Nápoles.",
      "Fue una unión dinástica en la que compartían monarcas y política exterior, pero cada reino conservó sus propias leyes, cortes, moneda e instituciones.",
      "Se creó una república federal gobernada por las ciudades."
    ],
    correctIndex: 2,
    explanation: "Isabel I de Castilla y Fernando II de Aragón establecieron una unión dinástica (Monarquía Hispánica) manteniendo la pluralidad institucional de sus reinos."
  },
  {
    id: "2eso_his_033",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué tres hechos trascendentales coincidieron en el año 1492 durante el reinado de los Reyes Católicos?",
    options: [
      "La batalla de Lepanto, la conquista de Navarra y la construcción de El Escorial.",
      "La batalla de Las Navas de Tolosa, la creación de la Mesta y la imprenta.",
      "La firma de la Paz de Westfalia, la anexión de Portugal y la reforma de Lutero.",
      "La conquista del Reino de Granada, la expulsión de los judíos y la llegada de Cristóbal Colón a América."
    ],
    correctIndex: 3,
    explanation: "En 1492 concluyeron la conquista de Granada (enero), decretaron la expulsión de los judíos no conversos (marzo) y patrocinaron el primer viaje de Colón (octubre)."
  },
  {
    id: "2eso_his_034",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "short",
    question: "¿Qué teólogo y fraile agustino alemán encabezó la Reforma protestante a partir de 1517?",
    placeholder: "Escribe su nombre...",
    answer: "Martín Lutero",
    acceptedAnswers: ["martín lutero", "martin lutero", "lutero"],
    explanation: "Martín Lutero publicó en 1517 sus 95 tesis en Wittenberg, originando la doctrina luterana y la división religiosa de la Europa occidental."
  },
  {
    id: "2eso_his_035",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "short",
    question: "¿Qué maestro del Cinquecento italiano pintó la bóveda de la Capilla Sixtina en el Vaticano y esculpió el David y la Piedad?",
    placeholder: "Escribe su nombre...",
    answer: "Miguel Ángel",
    acceptedAnswers: ["miguel ángel", "miguel angel", "miguel ángel buonarroti", "miguel angel buonarroti", "michelangelo"],
    explanation: "Miguel Ángel Buonarroti (1475-1564) fue escultor, pintor y arquitecto cumbre del Alto Renacimiento italiano."
  },
  {
    id: "2eso_his_036",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué acordaron Castilla y Portugal en el Tratado de Tordesillas (1494)?",
    options: [
      "Repartirse las zonas de exploración y conquista mediante un meridiano situado a 370 leguas al oeste de Cabo Verde.",
      "Prohibir cualquier navegación europea hacia el continente asiático.",
      "Ceder todas las islas del Caribe a Inglaterra y Francia.",
      "Establecer una moneda única europea en Sevilla y Lisboa."
    ],
    correctIndex: 0,
    explanation: "El Tratado de Tordesillas otorgó a Portugal las tierras al este de la línea (África, Asia y el futuro Brasil) y a Castilla las tierras situadas al oeste (la mayor parte de América)."
  },
  {
    id: "2eso_his_037",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué dos grandes imperios precolombinos fueron conquistados respectivamente por Hernán Cortés (1519-1521) y Francisco Pizarro (1532-1533)?",
    options: [
      "El Imperio maya y el Imperio olmeca",
      "El Imperio azteca (Tenochtitlán) y el Imperio inca (Cuzco)",
      "El Imperio chibcha y el Imperio guaraní",
      "El Imperio tolteca y el Imperio mapuche"
    ],
    correctIndex: 1,
    explanation: "Hernán Cortés conquistó el Imperio azteca en México (capital en Tenochtitlán) y Francisco Pizarro el Imperio inca en la región andina (capital en Cuzco)."
  },
  {
    id: "2eso_his_038",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué organismo fundado en Sevilla en 1503 controlaba el monopolio comercial, los barcos, los pasajeros y los metales preciosos llegados de América?",
    options: [
      "La Santa Hermandad",
      "Las Cortes de Aragón",
      "La Casa de Contratación",
      "El Tribunal del Santo Oficio"
    ],
    correctIndex: 2,
    explanation: "La Casa de Contratación de Sevilla regulaba todo el tráfico marítimo y comercial con las Indias y albergaba también una prestigiosa escuela de navegación y cartografía."
  },
  {
    id: "2eso_his_039",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué conflicto interno estalló en Castilla entre 1520 y 1521 contra el joven rey Carlos I por los impuestos para su elección imperial y la presencia de consejeros extranjeros?",
    options: [
      "La sublevación de Cataluña",
      "El Motín de Esquilache",
      "La Guerra de Sucesión",
      "La revuelta de las Comunidades de Castilla"
    ],
    correctIndex: 3,
    explanation: "Las ciudades castellanas (Toledo, Segovia, Salamanca, entre otras) se alzaron en la revuelta comunera, que fue derrotada por el ejército real en la batalla de Villalar (1521)."
  },
  {
    id: "2eso_his_040",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué medidas y hechos destacaron durante el reinado de Felipe II (1556-1598)?",
    options: [
      "Estableció la corte fija en Madrid (1561), venció a los turcos en Lepanto (1571) e incorporó Portugal en 1580.",
      "Trasladó la capital del imperio a Viena y renunció a las posesiones americanas.",
      "Firmó la Paz de Westfalia y cedió el Rosellón a Francia.",
      "Expulsó a los moriscos en 1609 y nombró valido al conde-duque de Olivares."
    ],
    correctIndex: 0,
    explanation: "Felipe II gobernó el primer imperio global desde Madrid y El Escorial, frenó el avance otomano en el Mediterráneo en Lepanto (1571) y logró la unión ibérica con Portugal (1580)."
  },
  {
    id: "2eso_his_041",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué fenómeno económico europeo del siglo XVI, conocido como la «revolución de los precios», estuvo directamente relacionado con la llegada masiva de plata y oro de América?",
    options: [
      "Una caída brusca del coste de los alimentos básicos.",
      "Un fuerte y continuado aumento generalizado de los precios (inflación).",
      "La desaparición total del uso de la moneda metálica.",
      "La supresión de todos los aranceles comerciales en Europa."
    ],
    correctIndex: 1,
    explanation: "La abundancia de metales preciosos (especialmente plata de Potosí y Zacatecas) aumentó la cantidad de moneda en circulación mucho más rápido que la producción de bienes, disparando los precios."
  },
  {
    id: "2eso_his_042",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "short",
    question: "¿En qué año arribó la primera expedición de Cristóbal Colón a las costas de América (12 de octubre)?",
    placeholder: "Escribe el año...",
    answer: "1492",
    acceptedAnswers: ["1492"],
    explanation: "El 12 de octubre de 1492 las naves de Colón alcanzaron la isla de Guanahaní (en las actuales Bahamas), iniciando el contacto permanente entre Europa y América."
  },
  {
    id: "2eso_his_043",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "short",
    question: "¿Qué marino español completó en 1522 al mando de la nao Victoria la primera vuelta al mundo iniciada por Fernando de Magallanes?",
    placeholder: "Escribe su nombre o apellido...",
    answer: "Juan Sebastián Elcano",
    acceptedAnswers: ["juan sebastián elcano", "juan sebastian elcano", "elcano", "sebastián elcano", "sebastian elcano"],
    explanation: "Tras la muerte de Magallanes en Filipinas (1521), el guipuzcoano Juan Sebastián Elcano condujo la nao Victoria por el Índico y África hasta regresar a Sanlúcar de Barrameda en septiembre de 1522."
  },
  {
    id: "2eso_his_044",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué consecuencias fundamentales tuvo la Paz de Westfalia (1648), que puso fin a la Guerra de los Treinta Años?",
    options: [
      "Consolidó la hegemonía absoluta de la Monarquía Hispánica sobre toda Europa.",
      "Unificó Alemania e Italia bajo un único emperador católico.",
      "Certificó el fin de la supremacía española en Europa, reconoció la independencia de las Provincias Unidas (Holanda) e impulsó el ascenso de Francia.",
      "Expulsó a Inglaterra de todas sus colonias norteamericanas."
    ],
    correctIndex: 2,
    explanation: "Westfalia inauguró un orden europeo de Estados soberanos, consagró la independencia holandesa y marcó el declive de los Austrias españoles frente a la Francia de Luis XIV."
  },
  {
    id: "2eso_his_045",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué principio político define a la monarquía absoluta consolidada en la Francia de Luis XIV («el Rey Sol»)?",
    options: [
      "La separación estricta entre los poderes legislativo, ejecutivo y judicial.",
      "La elección periódica del rey por las ciudades burguesas.",
      "La supremacía permanente del Parlamento sobre las decisiones del monarca.",
      "La concentración de todos los poderes del Estado en la persona del rey, cuya autoridad se justifica por derecho divino."
    ],
    correctIndex: 3,
    explanation: "En el absolutismo, el monarca concentra la facultad de dictar leyes, gobernar y administrar justicia sin límites parlamentarios, simbolizado en el Palacio de Versalles."
  },
  {
    id: "2eso_his_046",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué rasgos visuales distinguen al arte Barroco del siglo XVII frente al equilibrio sereno del Renacimiento?",
    options: [
      "El dinamismo, las formas curvas, el dramatismo expresivo, la ornamentación abundante y el contraste de luces y sombras (claroscuro/tenebrismo).",
      "La ausencia absoluta de movimiento, las líneas rectas puras y el rechazo a la emoción.",
      "El retorno exclusivo al arco de medio punto sin decoración.",
      "La desaparición total de la pintura al óleo y la escultura en mármol."
    ],
    correctIndex: 0,
    explanation: "El Barroco buscó conmover e impresionar al espectador mediante composiciones dinámicas, teatralidad, riqueza decorativa y potentes efectos de luz (Caravaggio, Bernini, Rubens, Velázquez)."
  },
  {
    id: "2eso_his_047",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué conflicto interno sacudió a la Monarquía Hispánica en 1640 como reacción al proyecto centralizador de la Unión de Armas del conde-duque de Olivares?",
    options: [
      "La rebelión de los comuneros en Toledo y Segovia.",
      "Las revueltas simultáneas de Cataluña y Portugal, que acabó separándose de la Corona española.",
      "La independencia de las islas Canarias.",
      "La guerra civil entre Navarra y Galicia."
    ],
    correctIndex: 1,
    explanation: "En 1640 la presión fiscal y militar para sostener las guerras europeas desencadenó la sublevación de Cataluña (Corpus de Sangre) y la secesión definitiva de Portugal."
  },
  {
    id: "2eso_his_048",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué gran transformación intelectual del siglo XVII impulsaron científicos como Galileo Galilei, Johannes Kepler e Isaac Newton?",
    options: [
      "La prohibición de los telescopios y de la física mecánica.",
      "La vuelta al modelo geocéntrico medieval sin observaciones astronómicas.",
      "La Revolución científica, basada en el método experimental, la observación empírica y la formulación matemática de las leyes naturales.",
      "La sustitución de las matemáticas por la astrología cortesana."
    ],
    correctIndex: 2,
    explanation: "La Revolución científica sentó las bases de la ciencia moderna: Galileo defendió el heliocentrismo y la experimentación, y Newton formuló las leyes del movimiento y la gravitación universal."
  },
  {
    id: "2eso_his_049",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "short",
    question: "¿Qué genial pintor español del Barroco, pintor de cámara de Felipe IV en Madrid, es autor de «Las Meninas», «Las hilanderas» y «La rendición de Breda»?",
    placeholder: "Escribe su nombre o apellido...",
    answer: "Diego Velázquez",
    acceptedAnswers: ["diego velázquez", "diego velazquez", "velázquez", "velazquez"],
    explanation: "Diego Rodríguez de Silva y Velázquez (1599-1660) revolucionó la pintura barroca europea por su dominio de la luz, la perspectiva aérea y el realismo psicológico."
  },
  {
    id: "2eso_his_050",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "short",
    question: "¿Cómo se llamaban en la España de los Austrias menores (siglo XVII) los nobles de confianza en quienes los reyes delegaban el gobierno efectivo, como el duque de Lerma o el conde-duque de Olivares?",
    placeholder: "Escribe una palabra...",
    answer: "validos",
    acceptedAnswers: ["validos", "valido", "los validos", "el valido"],
    explanation: "Los validos ejercieron el poder político real en nombre de Felipe III, Felipe IV y Carlos II durante el siglo XVII."
  },
  // =========================================================================
  // 2º ESO · FÍSICA Y QUÍMICA (50 preguntas)
  // =========================================================================
  {
    id: "2eso_fq_001",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "En el método científico, ¿qué es una hipótesis?",
    options: [
      "Una explicación o suposición provisional sobre un fenómeno que debe comprobarse mediante experimentación.",
      "Una ley matemática definitiva que nunca puede ponerse a prueba.",
      "El instrumento digital que mide una magnitud física en el laboratorio.",
      "El resumen bibliográfico de un libro de texto."
    ],
    correctIndex: 0,
    explanation: "Tras observar un problema, el científico formula una hipótesis razonada y comprobable; los experimentos posteriores permiten confirmarla o refutarla."
  },
  {
    id: "2eso_fq_002",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "¿Cuál de las siguientes parejas muestra una magnitud fundamental del Sistema Internacional (SI) junto con su unidad oficial?",
    options: [
      "Velocidad — metro por segundo (m/s)",
      "Masa — kilogramo (kg)",
      "Densidad — kilogramo por metro cúbico (kg/m³)",
      "Fuerza — newton (N)"
    ],
    correctIndex: 1,
    explanation: "La masa (kilogramo, kg) es una de las siete magnitudes fundamentales del SI; velocidad, densidad y fuerza son magnitudes derivadas."
  },
  {
    id: "2eso_fq_003",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "¿Cómo se expresa correctamente el número decimal 0,00045 en notación científica?",
    options: ["45 × 10⁻⁵", "4,5 × 10⁴", "4,5 × 10⁻⁴", "0,45 × 10⁻³"],
    correctIndex: 2,
    explanation: "En notación científica la mantisa debe ser mayor o igual que 1 y menor que 10: desplazamos la coma 4 posiciones a la derecha, por lo que resulta 4,5 × 10⁻⁴."
  },
  {
    id: "2eso_fq_004",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "Utilizando factores de conversión, ¿a cuántos metros por segundo (m/s) equivale una velocidad de 72 km/h?",
    options: ["15 m/s", "36 m/s", "25 m/s", "20 m/s"],
    correctIndex: 3,
    explanation: "72 km/h × (1 000 m / 1 km) × (1 h / 3 600 s) = 72 000 / 3 600 = 20 m/s (equivale a dividir entre 3,6)."
  },
  {
    id: "2eso_fq_005",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "¿Qué indica la sensibilidad (o resolución) de un instrumento de medida como una balanza o una probeta?",
    options: [
      "La variación más pequeña de la magnitud que el instrumento es capaz de apreciar.",
      "El valor máximo que el aparato puede medir sin estropearse.",
      "El peso total del instrumento en vacío.",
      "La temperatura a la que debe guardarse en el laboratorio."
    ],
    correctIndex: 0,
    explanation: "La sensibilidad corresponde a la menor división de la escala o el menor cambio medible (por ejemplo, 0,1 g en una balanza o 1 mm en una regla)."
  },
  {
    id: "2eso_fq_006",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "Sabiendo que 1 m³ equivale a 1 000 dm³ y que 1 dm³ equivale a 1 litro, ¿cuántos litros de agua caben en un depósito de 2,5 m³?",
    options: ["25 L", "2 500 L", "250 L", "25 000 L"],
    correctIndex: 1,
    explanation: "Como 1 m³ = 1 000 L, multiplicamos 2,5 × 1 000 = 2 500 litros."
  },
  {
    id: "2eso_fq_007",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "short",
    question: "¿Cuál es la unidad oficial de temperatura en el Sistema Internacional de Unidades (SI)?",
    placeholder: "Escribe su nombre o símbolo...",
    answer: "kelvin",
    acceptedAnswers: ["kelvin", "k", "grados kelvin"],
    explanation: "La unidad fundamental de temperatura en el SI es el kelvin (símbolo K), aunque en la vida cotidiana se emplee el grado Celsius (°C)."
  },
  {
    id: "2eso_fq_008",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "short",
    question: "Convierte una velocidad de 108 km/h a metros por segundo (m/s).",
    placeholder: "Escribe solo el número...",
    answer: "30",
    acceptedAnswers: ["30", "30 m/s", "30m/s"],
    explanation: "Dividiendo entre 3,6 (o multiplicando por 1 000 / 3 600): 108 / 3,6 = 30 m/s."
  },
  {
    id: "2eso_fq_009",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "short",
    question: "Al escribir el número 640 000 en notación científica como 6,4 × 10ⁿ, ¿cuál es el valor del exponente n?",
    placeholder: "Escribe un número entero...",
    answer: "5",
    acceptedAnswers: ["5", "+5"],
    explanation: "640 000 = 6,4 × 100 000 = 6,4 × 10⁵, por lo que el exponente n es 5."
  },
  {
    id: "2eso_fq_010",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "¿Cuál de las siguientes propiedades es una propiedad característica (o específica) que permite identificar una sustancia pura?",
    options: ["La masa", "El volumen", "La densidad", "La longitud"],
    correctIndex: 2,
    explanation: "La densidad (al igual que el punto de fusión o de ebullición) no depende de la cantidad de muestra y tiene un valor característico para cada sustancia pura a una temperatura dada."
  },
  {
    id: "2eso_fq_011",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Un bloque metálico tiene una masa de 540 g y ocupa un volumen de 200 cm³. ¿Cuál es su densidad?",
    options: ["0,37 g/cm³", "3,4 g/cm³", "7,4 g/cm³", "2,7 g/cm³"],
    correctIndex: 3,
    explanation: "La densidad es el cociente entre la masa y el volumen: d = m / V = 540 g / 200 cm³ = 2,7 g/cm³ (valor típico del aluminio)."
  },
  {
    id: "2eso_fq_012",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Según la teoría cinético-molecular (TCM), ¿por qué los sólidos poseen forma y volumen propios?",
    options: [
      "Porque las fuerzas de atracción entre sus partículas son muy intensas y estas solo vibran alrededor de posiciones fijas.",
      "Porque sus partículas están completamente inmóviles a cualquier temperatura.",
      "Porque no existen espacios entre los átomos y carecen de energía cinética.",
      "Porque sus partículas se mueven libremente chocando contra las paredes del recipiente."
    ],
    correctIndex: 0,
    explanation: "En el estado sólido, las intensas fuerzas de cohesión mantienen las partículas ordenadas y muy próximas, permitiéndoles únicamente vibrar sin desplazarse de su sitio."
  },
  {
    id: "2eso_fq_013",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "¿Cómo se denomina el cambio de estado por el cual una sustancia pasa directamente de estado sólido a gas sin pasar por el estado líquido (como ocurre con el hielo seco o la naftalina)?",
    options: ["Vaporización", "Sublimación", "Fusión", "Solidificación"],
    correctIndex: 1,
    explanation: "La sublimación (o sublimación progresiva) es el paso directo de sólido a gas; el proceso inverso (de gas a sólido) se llama sublimación regresiva o deposición."
  },
  {
    id: "2eso_fq_014",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "En la gráfica de calentamiento de una sustancia pura, ¿qué sucede con su temperatura mientras está fundiéndose o hirviendo?",
    options: [
      "Aumenta el doble de rápido que antes.",
      "Desciende bruscamente hasta 0 °C.",
      "Permanece constante porque toda la energía térmica absorbida se emplea en debilitar las fuerzas entre partículas.",
      "Oscila al azar sin seguir ninguna pauta."
    ],
    correctIndex: 2,
    explanation: "Durante un cambio de estado de una sustancia pura la temperatura no cambia (aparece un tramo horizontal en la gráfica) hasta que toda la sustancia completa la transición."
  },
  {
    id: "2eso_fq_015",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Un gas encerrado en un émbolo ocupa 6 L a una presión de 2 atm. Si aumentamos la presión hasta 4 atm manteniendo constante la temperatura (ley de Boyle-Mariotte), ¿qué volumen ocupará?",
    options: ["12 L", "4 L", "1,5 L", "3 L"],
    correctIndex: 3,
    explanation: "A temperatura constante, presión y volumen son inversamente proporcionales (P₁ · V₁ = P₂ · V₂): 2 · 6 = 4 · V₂ ⇒ V₂ = 12 / 4 = 3 L."
  },
  {
    id: "2eso_fq_016",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "short",
    question: "Un objeto compacto tiene una masa de 150 g y un volumen de 30 cm³. Calcula su densidad en g/cm³.",
    placeholder: "Escribe solo el número...",
    answer: "5",
    acceptedAnswers: ["5", "5 g/cm3", "5 g/cm³", "5g/cm3", "5g/cm³"],
    explanation: "Aplicamos d = m / V = 150 g / 30 cm³ = 5 g/cm³."
  },
  {
    id: "2eso_fq_017",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "short",
    question: "¿Cómo se llama el cambio de estado por el que el vapor de agua (gas) se transforma en gotas de agua líquida al entrar en contacto con una superficie fría?",
    placeholder: "Escribe una palabra...",
    answer: "condensación",
    acceptedAnswers: ["condensación", "condensacion", "licuación", "licuacion"],
    explanation: "La condensación es el paso del estado gaseoso al estado líquido al perder energía térmica."
  },
  {
    id: "2eso_fq_018",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "short",
    question: "Convierte una temperatura de 27 °C a kelvin (toma 0 °C = 273 K).",
    placeholder: "Escribe el número en K...",
    answer: "300",
    acceptedAnswers: ["300", "300 k", "300k", "300,15", "300.15", "300,15 k", "300.15 k"],
    explanation: "La relación entre las escalas Celsius y kelvin es T(K) = t(°C) + 273, por lo que 27 + 273 = 300 K."
  },
  {
    id: "2eso_fq_019",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿Cuál de los siguientes ejemplos corresponde a una sustancia pura compuesta (compuesto químico)?",
    options: [
      "Dióxido de carbono (CO₂)",
      "Oxígeno molecular (O₂)",
      "Hierro puro (Fe)",
      "Aire atmosférico filtrado"
    ],
    correctIndex: 0,
    explanation: "El dióxido de carbono (CO₂) es un compuesto porque está formado por átomos de dos elementos distintos (carbono y oxígeno) en proporción fija; O₂ y Fe son sustancias simples y el aire es una mezcla homogénea."
  },
  {
    id: "2eso_fq_020",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿Cuál de estas muestras es una mezcla homogénea (disolución)?",
    options: [
      "Granito (cuarzo, feldespato y mica)",
      "Bronce (aleación de cobre y estaño)",
      "Agua con aceite de oliva",
      "Agua con arena en suspensión"
    ],
    correctIndex: 1,
    explanation: "Las aleaciones metálicas como el bronce o el acero son mezclas homogéneas en estado sólido: presentan una única fase uniforme y propiedades iguales en toda la muestra."
  },
  {
    id: "2eso_fq_021",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "Si disolvemos 20 g de azúcar en 180 g de agua, ¿cuál es el porcentaje en masa de azúcar en la disolución?",
    options: ["11,1 %", "20 %", "10 %", "9 %"],
    correctIndex: 2,
    explanation: "La masa total de la disolución es m_soluto + m_disolvente = 20 + 180 = 200 g. Por tanto, % masa = (20 / 200) × 100 = 10 %."
  },
  {
    id: "2eso_fq_022",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "Se disuelven 15 g de sal en agua hasta completar un volumen total de 0,5 L de disolución. ¿Cuál es la concentración en masa expresada en g/L?",
    options: ["7,5 g/L", "15 g/L", "45 g/L", "30 g/L"],
    correctIndex: 3,
    explanation: "La concentración en masa es C = m_soluto / V_disolución = 15 g / 0,5 L = 30 g/L."
  },
  {
    id: "2eso_fq_023",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿Qué técnica de laboratorio es la más adecuada para separar dos líquidos inmiscibles de distinta densidad, como agua y aceite?",
    options: ["Decantación", "Destilación", "Imantación", "Tamizado"],
    correctIndex: 0,
    explanation: "Con un embudo de decantación se deja reposar la mezcla hasta que el líquido más denso (agua) queda abajo y se abre la llave para recogerlo por separado."
  },
  {
    id: "2eso_fq_024",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿En qué propiedad física se basa la destilación para separar dos líquidos miscibles como el agua y el etanol (alcohol)?",
    options: [
      "En sus diferentes tamaños de partícula.",
      "En sus diferentes temperaturas o puntos de ebullición.",
      "En sus propiedades magnéticas.",
      "En su distinto color."
    ],
    correctIndex: 1,
    explanation: "En la destilación se calienta la mezcla para que hierva primero el componente con menor punto de ebullición (el etanol a ~78 °C frente al agua a 100 °C) y luego se condensa su vapor en un refrigerante."
  },
  {
    id: "2eso_fq_025",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "short",
    question: "¿Qué técnica de separación utiliza un filtro poroso para separar un sólido insoluble (como arena) de un líquido (como agua)?",
    placeholder: "Escribe una palabra...",
    answer: "filtración",
    acceptedAnswers: ["filtración", "filtracion", "la filtración", "la filtracion"],
    explanation: "En la filtración el líquido atraviesa los poros del papel de filtro (filtrado) mientras las partículas sólidas de mayor tamaño quedan retenidas."
  },
  {
    id: "2eso_fq_026",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "short",
    question: "En una disolución de sal en agua, ¿cómo se denomina el componente que se disuelve y suele encontrarse en menor proporción?",
    placeholder: "Escribe una palabra...",
    answer: "soluto",
    acceptedAnswers: ["soluto", "el soluto"],
    explanation: "Toda disolución consta de un disolvente (componente mayoritario o medio que disuelve) y uno o más solutos (componentes disueltos)."
  },
  {
    id: "2eso_fq_027",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "short",
    question: "¿Cómo se denomina una disolución que, a una temperatura determinada, contiene la máxima cantidad de soluto que el disolvente es capaz de disolver?",
    placeholder: "Escribe un adjetivo...",
    answer: "saturada",
    acceptedAnswers: ["saturada", "disolución saturada", "disolucion saturada"],
    explanation: "Una disolución saturada alcanza el límite de solubilidad a esa temperatura; si añadimos más soluto, este ya no se disuelve y precipita al fondo."
  },
  {
    id: "2eso_fq_028",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "¿Cuál de los siguientes procesos es un cambio químico (reacción química) y no un cambio físico?",
    options: [
      "Derretir un cubito de hielo al sol.",
      "Disolver una cucharada de sal en agua tibia.",
      "La oxidación de una verja de hierro a la intemperie.",
      "Cortar una hoja de papel en trozos pequeños."
    ],
    correctIndex: 2,
    explanation: "En la oxidación del hierro, este reacciona con el oxígeno del aire formando óxido de hierro, una sustancia química nueva con propiedades diferentes a las originales."
  },
  {
    id: "2eso_fq_029",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "¿Qué partículas subatómicas se encuentran en el núcleo del átomo y qué carga eléctrica tienen?",
    options: [
      "Electrones (carga negativa) y protones (carga positiva)",
      "Únicamente electrones girando en capas",
      "Neutrones (carga negativa) y electrones (carga positiva)",
      "Protones (carga positiva) y neutrones (sin carga)"
    ],
    correctIndex: 3,
    explanation: "El núcleo atómico concentra casi toda la masa del átomo y alberga protones (+) y neutrones (0), mientras que los electrones (−) se distribuyen en la corteza."
  },
  {
    id: "2eso_fq_030",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "¿Qué determina el número atómico (Z) de un elemento químico?",
    options: [
      "El número de protones que posee en su núcleo, que identifica inequívocamente al elemento.",
      "La suma de neutrones y electrones del átomo.",
      "La masa del átomo expresada en gramos.",
      "El número de moléculas que puede formar con el agua."
    ],
    correctIndex: 0,
    explanation: "El número atómico Z es el número de protones del núcleo; todos los átomos de un mismo elemento tienen idéntico Z (y si el átomo es neutro, también tiene Z electrones)."
  },
  {
    id: "2eso_fq_031",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "Según la fórmula química del ácido sulfúrico, H₂SO₄, ¿qué átomos componen una de sus moléculas?",
    options: [
      "2 átomos de hidrógeno, 4 de azufre y 1 de oxígeno",
      "2 átomos de hidrógeno, 1 de azufre y 4 de oxígeno",
      "1 átomo de hidrógeno, 2 de azufre y 4 de oxígeno",
      "2 átomos de helio, 1 de sodio y 4 de oxígeno"
    ],
    correctIndex: 1,
    explanation: "Cada subíndice indica la cantidad de átomos del elemento situado a su izquierda (el 1 se omite): 2 de H, 1 de S y 4 de O (7 átomos en total)."
  },
  {
    id: "2eso_fq_032",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "En un recipiente cerrado reaccionan completamente 12 g de carbono con 32 g de oxígeno formando únicamente dióxido de carbono. Según la ley de conservación de la masa, ¿qué masa de CO₂ se obtiene?",
    options: ["20 g", "32 g", "44 g", "56 g"],
    correctIndex: 2,
    explanation: "Por la ley de Lavoisier, la masa total de los productos iguala a la de los reactivos: 12 g + 32 g = 44 g de dióxido de carbono."
  },
  {
    id: "2eso_fq_033",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "¿Por qué una pastilla efervescente triturada en polvo reacciona mucho más deprisa con el agua que una pastilla entera?",
    options: [
      "Porque al triturarla aumenta su masa total.",
      "Porque disminuye la temperatura de la reacción.",
      "Porque cambia la fórmula química del agua.",
      "Porque aumenta la superficie de contacto entre los reactivos y se producen más choques eficaces por segundo."
    ],
    correctIndex: 3,
    explanation: "Dividir un reactivo sólido incrementa su área superficial expuesta al otro reactivo, acelerando la velocidad de la reacción química."
  },
  {
    id: "2eso_fq_034",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "short",
    question: "¿Qué químico francés del siglo XVIII enunció la ley de conservación de la masa en las reacciones químicas?",
    placeholder: "Escribe su apellido...",
    answer: "Lavoisier",
    acceptedAnswers: ["lavoisier", "antoine lavoisier", "antoine-laurent de lavoisier", "antoine de lavoisier"],
    explanation: "Antoine Lavoisier demostró experimentalmente que en toda reacción química en un sistema cerrado la masa total permanece constante."
  },
  {
    id: "2eso_fq_035",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "short",
    question: "Escribe el símbolo químico del elemento sodio en la tabla periódica.",
    placeholder: "Ej.: Fe, Cl...",
    answer: "Na",
    acceptedAnswers: ["na"],
    explanation: "El símbolo del sodio es Na, procedente de su nombre en latín moderno, «natrium»."
  },
  {
    id: "2eso_fq_036",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Un atleta da exactamente una vuelta completa a una pista de atletismo de 400 m y se detiene en el mismo punto de salida. ¿Cuáles son la distancia recorrida y el desplazamiento?",
    options: [
      "Distancia recorrida = 400 m y desplazamiento = 0 m",
      "Distancia recorrida = 400 m y desplazamiento = 400 m",
      "Distancia recorrida = 0 m y desplazamiento = 400 m",
      "Distancia recorrida = 200 m y desplazamiento = 200 m"
    ],
    correctIndex: 0,
    explanation: "La distancia recorrida mide la longitud de toda la trayectoria (400 m), mientras que el desplazamiento es la distancia en línea recta entre la posición inicial y la final (0 m porque coinciden)."
  },
  {
    id: "2eso_fq_037",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Un ciclista avanza con movimiento rectilíneo uniforme (MRU) a una velocidad constante de 12 m/s durante 5 minutos. ¿Qué distancia recorre?",
    options: ["60 m", "3 600 m", "600 m", "7 200 m"],
    correctIndex: 1,
    explanation: "Convertimos el tiempo a segundos: 5 min × 60 s/min = 300 s. Aplicando e = v · t = 12 m/s · 300 s = 3 600 m (3,6 km)."
  },
  {
    id: "2eso_fq_038",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "En una gráfica posición-tiempo (x frente a t), ¿qué significa un tramo representado por una línea recta completamente horizontal?",
    options: [
      "El móvil avanza con aceleración constante.",
      "El móvil regresa a gran velocidad al origen.",
      "El móvil está en reposo (su posición no cambia con el tiempo).",
      "El móvil se desplaza en línea curva."
    ],
    correctIndex: 2,
    explanation: "Si la coordenada de posición x permanece constante mientras avanza el tiempo t, la velocidad es cero y el cuerpo está parado."
  },
  {
    id: "2eso_fq_039",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Si un astronauta viaja desde la Tierra hasta la Luna (donde la gravedad es aproximadamente una sexta parte de la terrestre), ¿qué ocurre con su masa y con su peso?",
    options: [
      "Su masa y su peso disminuyen por igual.",
      "Tanto su masa como su peso se hacen exactamente cero.",
      "Su peso permanece igual, pero su masa disminuye.",
      "Su masa permanece invariable, pero su peso se reduce aproximadamente a la sexta parte."
    ],
    correctIndex: 3,
    explanation: "La masa mide la cantidad de materia (en kg) y no cambia de un astro a otro; el peso es la fuerza gravitatoria (P = m · g, en N) y depende de la gravedad del lugar."
  },
  {
    id: "2eso_fq_040",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Según la ley de Hooke (F = k · Δx), ¿qué fuerza hay que ejercer para estirar 0,15 m un muelle cuya constante elástica es k = 200 N/m?",
    options: ["30 N", "15 N", "133,3 N", "300 N"],
    correctIndex: 0,
    explanation: "Sustituyendo en la ley de Hooke: F = 200 N/m × 0,15 m = 30 N."
  },
  {
    id: "2eso_fq_041",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Sobre una caja actúan dos fuerzas en la misma dirección horizontal y sentidos opuestos: 60 N hacia la derecha y 25 N hacia la izquierda. ¿Cuál es la fuerza resultante?",
    options: [
      "85 N hacia la derecha",
      "35 N hacia la derecha",
      "35 N hacia la izquierda",
      "0 N (equilibrio)"
    ],
    correctIndex: 1,
    explanation: "Cuando dos fuerzas tienen la misma dirección y sentidos contrarios, sus módulos se restan y prevalece el sentido de la mayor: 60 N − 25 N = 35 N hacia la derecha."
  },
  {
    id: "2eso_fq_042",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "short",
    question: "Un corredor recorre una recta de 200 m en 25 s a velocidad constante. ¿Cuál es su velocidad en m/s?",
    placeholder: "Escribe solo el número...",
    answer: "8",
    acceptedAnswers: ["8", "8 m/s", "8m/s"],
    explanation: "v = espacio / tiempo = 200 m / 25 s = 8 m/s."
  },
  {
    id: "2eso_fq_043",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "short",
    question: "Calcula el peso en newtons (N) de una mochila de 6 kg de masa en la superficie de la Tierra (usa g = 9,8 m/s²).",
    placeholder: "Ej.: 49",
    answer: "58,8",
    acceptedAnswers: ["58,8", "58.8", "58,8 n", "58.8 n", "58,8n", "58.8n"],
    explanation: "Aplicamos P = m · g = 6 kg × 9,8 m/s² = 58,8 N."
  },
  {
    id: "2eso_fq_044",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Qué afirma el principio de conservación de la energía?",
    options: [
      "La energía desaparece por completo cuando un objeto se detiene por rozamiento.",
      "Solo las fuentes de energía no renovables conservan su valor total.",
      "La energía ni se crea ni se destruye; solo se transforma de unas formas en otras o se transfiere de un cuerpo a otro.",
      "La energía cinética de cualquier cuerpo permanece siempre constante."
    ],
    correctIndex: 2,
    explanation: "La cantidad total de energía de un sistema aislado permanece constante, aunque parte se degrade en forma de energía térmica (calor) menos aprovechable."
  },
  {
    id: "2eso_fq_045",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Cuál es la energía cinética (Ec = ½ · m · v²) de un cuerpo de 4 kg que se desplaza a una velocidad de 5 m/s?",
    options: ["10 J", "20 J", "100 J", "50 J"],
    correctIndex: 3,
    explanation: "Ec = 0,5 × 4 kg × (5 m/s)² = 2 × 25 = 50 julios (J)."
  },
  {
    id: "2eso_fq_046",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "Calcula la energía potencial gravitatoria (Ep = m · g · h) de una maceta de 2 kg situada en un balcón a 10 m de altura sobre el suelo (usa g = 9,8 m/s²).",
    options: ["196 J", "98 J", "19,6 J", "392 J"],
    correctIndex: 0,
    explanation: "Ep = 2 kg × 9,8 m/s² × 10 m = 196 J."
  },
  {
    id: "2eso_fq_047",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Mediante qué mecanismo de transferencia de calor llega hasta la Tierra la energía emitida por el Sol a través del vacío del espacio?",
    options: ["Conducción", "Radiación", "Convección", "Dilatación térmica"],
    correctIndex: 1,
    explanation: "La radiación térmica se propaga por ondas electromagnéticas y es el único mecanismo de transferencia de calor que no necesita un medio material."
  },
  {
    id: "2eso_fq_048",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Cuál es la diferencia física correcta entre calor y temperatura?",
    options: [
      "Son exactamente la misma magnitud y ambos se miden en grados Celsius.",
      "El calor es una propiedad que posee un cuerpo en reposo y la temperatura solo aparece al moverlo.",
      "La temperatura mide el grado de agitación térmica media de las partículas de un cuerpo, mientras que el calor es la energía térmica transferida del cuerpo más caliente al más frío.",
      "La temperatura se transfiere siempre del cuerpo frío al caliente."
    ],
    correctIndex: 2,
    explanation: "Los cuerpos tienen temperatura (y energía interna), no «tienen calor»; el calor es energía en tránsito motivada por una diferencia de temperatura hasta alcanzar el equilibrio térmico."
  },
  {
    id: "2eso_fq_049",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "short",
    question: "¿Cuál es la unidad de energía (y también de calor y trabajo) en el Sistema Internacional (SI)?",
    placeholder: "Escribe el nombre de la unidad...",
    answer: "julio",
    acceptedAnswers: ["julio", "julios", "j", "joule", "joules"],
    explanation: "En el Sistema Internacional toda forma de energía se mide en julios (símbolo J)."
  },
  {
    id: "2eso_fq_050",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "short",
    question: "Por una bombilla conectada a una pila de 12 V circula una corriente de 2 A. Aplicando la ley de Ohm (R = V / I), ¿cuál es su resistencia eléctrica en ohmios (Ω)?",
    placeholder: "Escribe solo el número...",
    answer: "6",
    acceptedAnswers: ["6", "6 ω", "6ω", "6 ohmios", "6 ohm"],
    explanation: "Dividiendo el voltaje entre la intensidad: R = 12 V / 2 A = 6 Ω."
  },
  // =========================================================================
  // 2º ESO · PRIMERA LENGUA EXTRANJERA: INGLÉS (50 preguntas)
  // =========================================================================
  {
    id: "2eso_en_001",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Choose the correct option: \"Look out of the window! It ___ heavily, so take your umbrella.\"",
    options: ["is raining", "rains", "rained", "was rain"],
    correctIndex: 0,
    explanation: "Usamos Present Continuous (is raining) porque la acción está ocurriendo en el momento preciso de hablar («Look out of the window!»)."
  },
  {
    id: "2eso_en_002",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Choose the correct option with a stative verb: \"Wait a second! I ___ the solution to this puzzle now.\"",
    options: ["am knowing", "know", "knowing", "am know"],
    correctIndex: 1,
    explanation: "«Know» es un verbo de estado (stative verb) y no se usa normalmente en forma continua, incluso cuando aparece el adverbio «now»."
  },
  {
    id: "2eso_en_003",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Complete the question: \"___ your older brother usually play basketball on Saturday mornings?\"",
    options: ["Do", "Is", "Does", "Has"],
    correctIndex: 2,
    explanation: "En Present Simple, para preguntas con sujeto en tercera persona del singular («your older brother» = he) y un verbo principal («play»), usamos el auxiliar «Does»."
  },
  {
    id: "2eso_en_004",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Choose the correct Past Simple negative: \"We ___ to the science museum yesterday because it was closed.\"",
    options: ["didn't went", "don't went", "wasn't go", "didn't go"],
    correctIndex: 3,
    explanation: "En las negativas de Past Simple el auxiliar «didn't» va siempre seguido del verbo principal en infinitivo sin «to» («didn't go», nunca «didn't went»)."
  },
  {
    id: "2eso_en_005",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Choose the correct Past Simple irregular verb: \"Last summer, my parents ___ a second-hand camper van for our trip.\"",
    options: ["bought", "buyed", "brought", "buying"],
    correctIndex: 0,
    explanation: "El pasado simple del verbo irregular «buy» (comprar) es «bought» («brought» es el pasado de «bring», traer)."
  },
  {
    id: "2eso_en_006",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Complete the Past Simple question: \"Where ___ your grandparents born?\"",
    options: ["did", "were", "was", "are"],
    correctIndex: 1,
    explanation: "La expresión «be born» (nacer) utiliza el verbo «to be» en pasado; con el sujeto plural «your grandparents» corresponde «were»."
  },
  {
    id: "2eso_en_007",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "short",
    question: "Write the Past Simple form of the verb \"write\" to complete: \"Nuria ___ an awesome short story for the school contest.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "wrote",
    acceptedAnswers: ["wrote"],
    explanation: "«Write» es un verbo irregular: write – wrote – written. Para una acción acabada en el pasado usamos «wrote»."
  },
  {
    id: "2eso_en_008",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "short",
    question: "Complete with the Present Continuous of \"study\" (2 words): \"Be quiet, please! Marcos ___ for his physics exam right now.\"",
    placeholder: "Ej.: is reading",
    answer: "is studying",
    acceptedAnswers: ["is studying", "'s studying"],
    explanation: "En Present Continuous formamos «is + verbo-ing»; en «study» conservamos la «y» antes de añadir «-ing»: «is studying»."
  },
  {
    id: "2eso_en_009",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "short",
    question: "Write the Past Simple form of the irregular verb \"teach\" to complete: \"Ms. Carter ___ us geography two years ago.\"",
    placeholder: "Escribe una palabra...",
    answer: "taught",
    acceptedAnswers: ["taught"],
    explanation: "El pasado simple (y participio) del verbo irregular «teach» (enseñar) es «taught»."
  },
  {
    id: "2eso_en_010",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Choose the correct form: \"I was walking home from school when it suddenly ___ to hail.\"",
    options: ["was starting", "starts", "started", "has started"],
    correctIndex: 2,
    explanation: "La acción breve que interrumpe una acción en progreso en el pasado («was walking») va en Past Simple («started»)."
  },
  {
    id: "2eso_en_011",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Choose the correct option for two simultaneous actions in the past: \"While Carla was reading her book, her brother ___ the guitar.\"",
    options: ["is practising", "practises", "practised", "was practising"],
    correctIndex: 3,
    explanation: "Cuando dos acciones prolongadas se desarrollaban en paralelo en el pasado, ambas se expresan en Past Continuous («was reading» / «was practising»)."
  },
  {
    id: "2eso_en_012",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Complete the question: \"What ___ at eight o'clock yesterday evening?\"",
    options: ["were you doing", "did you doing", "was you doing", "you were doing"],
    correctIndex: 0,
    explanation: "Para preguntar qué estaba ocurriendo en un momento exacto del pasado usamos Past Continuous con inversión sujeto-verbo: «were you doing»."
  },
  {
    id: "2eso_en_013",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Choose the best conjunction: \"___ I was waiting at the bus stop, I bumped into my primary school teacher.\"",
    options: ["During", "While", "Until", "Before"],
    correctIndex: 1,
    explanation: "«While» introduce una cláusula con verbo en Past Continuous («was waiting»); «during» solo precede a un sustantivo (p. ej., «during the summer»)."
  },
  {
    id: "2eso_en_014",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Choose the right structure for a past habit that is no longer true: \"When we were little, we ___ spend every August in the mountains.\"",
    options: ["use to", "were used", "used to", "using to"],
    correctIndex: 2,
    explanation: "«Used to + infinitive» expresa hábitos o estados del pasado que ya no suceden en el presente."
  },
  {
    id: "2eso_en_015",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Choose the correct negative sentence with \"used to\": \"My grandfather ___ have a smartphone when he was a teenager.\"",
    options: ["didn't used to", "doesn't used to", "wasn't use to", "didn't use to"],
    correctIndex: 3,
    explanation: "Al incluir el auxiliar de pasado «didn't», el verbo pierde la «-d» final: la forma correcta es «didn't use to»."
  },
  {
    id: "2eso_en_016",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "short",
    question: "Complete with the Past Continuous of \"watch\" (2 words): \"At 9 p.m. last night, we ___ a documentary about marine life.\"",
    placeholder: "Ej.: were playing",
    answer: "were watching",
    acceptedAnswers: ["were watching"],
    explanation: "Con el sujeto «we» en Past Continuous usamos «were» + gerundio: «were watching»."
  },
  {
    id: "2eso_en_017",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "short",
    question: "Complete with the negative form of \"used to\" (3 words, including \"to\"): \"I ___ like olives when I was a child, but now I love them.\"",
    placeholder: "Ej.: didn't ... to",
    answer: "didn't use to",
    acceptedAnswers: ["didn't use to", "did not use to"],
    explanation: "La negativa de «used to» es «didn't use to» (o «did not use to»), sin la «-d» porque el tiempo pasado ya está marcado en «didn't»."
  },
  {
    id: "2eso_en_018",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "short",
    question: "Write the Past Simple of the irregular verb \"break\" to complete: \"While Leo was skateboarding in the park, he fell and ___ his wrist.\"",
    placeholder: "Escribe una palabra...",
    answer: "broke",
    acceptedAnswers: ["broke"],
    explanation: "La acción que ocurre de golpe mientras patinaba va en Past Simple; el pasado de «break» es «broke» (break – broke – broken)."
  },
  {
    id: "2eso_en_019",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Choose the correct Present Perfect option: \"Laura ___ never ___ to Edinburgh, but she hopes to visit Scotland next year.\"",
    options: ["has / been", "have / been", "has / was", "is / been"],
    correctIndex: 0,
    explanation: "Con tercera persona del singular («Laura») usamos «has» + participio pasado («been») para hablar de experiencias vitales hasta el presente."
  },
  {
    id: "2eso_en_020",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Complete the Present Perfect question about life experience: \"Have you ___ swum in the Atlantic Ocean?\"",
    options: ["never", "ever", "yet", "since"],
    correctIndex: 1,
    explanation: "«Ever» ('alguna vez') se coloca entre el sujeto y el participio pasado en preguntas en Present Perfect."
  },
  {
    id: "2eso_en_021",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Choose the right adverb for an action completed a very short time ago: \"Be careful! The kitchen floor is still wet because Dad has ___ mopped it.\"",
    options: ["yet", "ever", "just", "for"],
    correctIndex: 2,
    explanation: "«Just» equivale a 'acabar de' y se coloca entre «have/has» y el participio pasado en oraciones afirmativas."
  },
  {
    id: "2eso_en_022",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Complete the negative sentence: \"I haven't handed in my biology report ___.\"",
    options: ["already", "just", "never", "yet"],
    correctIndex: 3,
    explanation: "«Yet» ('todavía / aún') se coloca al final de oraciones negativas e interrogativas en Present Perfect."
  },
  {
    id: "2eso_en_023",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Choose \"for\" or \"since\": \"Our family has lived in this neighbourhood ___ 2018.\"",
    options: ["since", "for", "ago", "during"],
    correctIndex: 0,
    explanation: "Usamos «since» delante de un punto concreto de inicio en el tiempo (2018, Monday, last May), mientras que «for» se usa con periodos de duración."
  },
  {
    id: "2eso_en_024",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Present Perfect or Past Simple? \"David ___ his piano exam last Tuesday.\"",
    options: ["has passed", "passed", "has been passing", "was pass"],
    correctIndex: 1,
    explanation: "Cuando aparece una expresión de tiempo pasado totalmente acabado («last Tuesday», «yesterday», «in 2020»), debemos usar Past Simple («passed»), nunca Present Perfect."
  },
  {
    id: "2eso_en_025",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "short",
    question: "Complete with \"for\" or \"since\": \"Elena has played the violin ___ six years.\"",
    placeholder: "Escribe for o since...",
    answer: "for",
    acceptedAnswers: ["for"],
    explanation: "«Six years» expresa una duración o periodo de tiempo, por lo que corresponde la preposición «for»."
  },
  {
    id: "2eso_en_026",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "short",
    question: "Write the Past Participle of the verb \"eat\" to complete: \"Have you ever ___ spicy Thai curry?\"",
    placeholder: "Escribe una palabra...",
    answer: "eaten",
    acceptedAnswers: ["eaten"],
    explanation: "El participio pasado (3.ª columna) del verbo irregular «eat» es «eaten» (eat – ate – eaten)."
  },
  {
    id: "2eso_en_027",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "short",
    question: "Complete with the Present Perfect of \"lose\" (2 words): \"Oh no! I ___ my house keys and I can't open the door.\"",
    placeholder: "Ej.: have seen",
    answer: "have lost",
    acceptedAnswers: ["have lost", "'ve lost"],
    explanation: "Se usa Present Perfect porque una acción pasada tiene un resultado visible en el presente (no puedo abrir la puerta). El participio de «lose» es «lost»."
  },
  {
    id: "2eso_en_028",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Choose the best modal verb to give advice: \"You have a high temperature and a sore throat. You ___ see a doctor today.\"",
    options: ["couldn't", "mustn't", "should", "don't have to"],
    correctIndex: 2,
    explanation: "«Should» se emplea para dar consejos o recomendaciones («deberías ir al médico»)."
  },
  {
    id: "2eso_en_029",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Choose the correct modal for prohibition: \"Students ___ use mobile phones during the exam; it is strictly forbidden.\"",
    options: ["don't have to", "might", "should", "mustn't"],
    correctIndex: 3,
    explanation: "«Mustn't» expresa prohibición absoluta, mientras que «don't have to» significa únicamente que algo no es obligatorio."
  },
  {
    id: "2eso_en_030",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Choose the option expressing lack of obligation: \"Tomorrow is a public holiday, so we ___ wake up early for school.\"",
    options: ["don't have to", "mustn't", "can't", "shouldn't"],
    correctIndex: 0,
    explanation: "«Don't have to» indica que no hay necesidad ni obligación de hacer algo («no tenemos que madrugar»)."
  },
  {
    id: "2eso_en_031",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Choose the modal verb for general ability in the past: \"When Mozart was only five years old, he ___ already play the harpsichord brilliantly.\"",
    options: ["must", "could", "may", "should"],
    correctIndex: 1,
    explanation: "«Could» es el pasado de «can» y expresa habilidad o capacidad general en el pasado."
  },
  {
    id: "2eso_en_032",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Choose the modal verb expressing possibility: \"Take a warm jumper with you; it ___ get chilly later tonight.\"",
    options: ["mustn't", "has to", "might", "couldn't"],
    correctIndex: 2,
    explanation: "«May» y «might» indican que algo es posible en el presente o el futuro («puede que refresque esta noche»)."
  },
  {
    id: "2eso_en_033",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Complete the sentence expressing external obligation: \"My older sister ___ wear a lab coat at the university laboratory.\"",
    options: ["have to", "should to", "must to", "has to"],
    correctIndex: 3,
    explanation: "El semimodal «have to» se conjuga como un verbo normal: con «my older sister» (she) adopta la forma «has to». Además, «must» y «should» nunca llevan «to»."
  },
  {
    id: "2eso_en_034",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "short",
    question: "Complete with \"mustn't\" or \"don't have to\": \"You ___ cross the road when the pedestrian light is red.\"",
    placeholder: "Escribe mustn't o don't have to...",
    answer: "mustn't",
    acceptedAnswers: ["mustn't", "must not"],
    explanation: "Cruzar en rojo está prohibido por seguridad y por ley, por lo que debemos emplear «mustn't» (prohibición)."
  },
  {
    id: "2eso_en_035",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "short",
    question: "Complete with \"should\" or \"shouldn't\" to give sensible advice: \"You ___ stay up playing games until 2 a.m. before a maths exam.\"",
    placeholder: "Escribe should o shouldn't...",
    answer: "shouldn't",
    acceptedAnswers: ["shouldn't", "should not"],
    explanation: "«Shouldn't» se utiliza para desaconsejar una conducta poco conveniente («no deberías trasnochar»)."
  },
  {
    id: "2eso_en_036",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Choose the right future form for a spontaneous offer: \"Those suitcases look really heavy! Wait, I ___ carry one for you.\"",
    options: ["will", "am going to", "am carrying", "carried"],
    correctIndex: 0,
    explanation: "Usamos «will» ('ll) para decisiones tomadas en el momento de hablar, ofertas espontáneas y promesas."
  },
  {
    id: "2eso_en_037",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Choose the best future form for a prediction based on clear present evidence: \"Look at those dark storm clouds! It ___ rain any minute now.\"",
    options: ["will be", "is going to", "rained", "was going to"],
    correctIndex: 1,
    explanation: "Empleamos «be going to» cuando hacemos una predicción basada en una evidencia visible en el presente (las nubes negras de tormenta)."
  },
  {
    id: "2eso_en_038",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Choose the tense for a fixed personal arrangement with a set time: \"We ___ our cousins at Barajas airport at 6 p.m. tomorrow.\"",
    options: ["met", "meet", "are meeting", "have met"],
    correctIndex: 2,
    explanation: "El Present Continuous con referencia temporal futura («at 6 p.m. tomorrow») expresa citas y planes ya concertados y confirmados."
  },
  {
    id: "2eso_en_039",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Complete the First Conditional sentence: \"If it ___ tomorrow, we will postpone the cycling excursion.\"",
    options: ["will rain", "is going to rain", "rained", "rains"],
    correctIndex: 3,
    explanation: "En el First Conditional la proposición subordinada introducida por «if» va siempre en Present Simple («if it rains»), nunca con «will»."
  },
  {
    id: "2eso_en_040",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Complete the main clause of this First Conditional: \"If you practise a little every day, you ___ your English quickly.\"",
    options: ["will improve", "improve", "improved", "would improved"],
    correctIndex: 0,
    explanation: "La estructura estándar del First Conditional para situaciones futuras probables es: If + Present Simple, will + infinitivo («will improve»)."
  },
  {
    id: "2eso_en_041",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Choose the right conjunction (= \"if ... not\"): \"You will miss the 8:15 train ___ you leave home right now.\"",
    options: ["if", "unless", "when", "until"],
    correctIndex: 1,
    explanation: "«Unless» significa 'a menos que / si no' y siempre va seguido de un verbo en afirmativa («unless you leave» = «if you don't leave»)."
  },
  {
    id: "2eso_en_042",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "short",
    question: "Complete this First Conditional with the negative future of \"pass\" (2 words): \"If Sam doesn't revise his notes, he ___ the exam.\"",
    placeholder: "Ej.: won't win",
    answer: "won't pass",
    acceptedAnswers: ["won't pass", "will not pass"],
    explanation: "En la cláusula principal del First Conditional usamos «will not / won't + infinitivo»: «won't pass»."
  },
  {
    id: "2eso_en_043",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "short",
    question: "Complete with \"be going to\" + \"visit\" (4 words): \"Next July, my parents and I ___ Lisbon for five days.\"",
    placeholder: "Ej.: am going to travel",
    answer: "are going to visit",
    acceptedAnswers: ["are going to visit", "'re going to visit"],
    explanation: "El sujeto «my parents and I» equivale a «we», por lo que la intención futura se forma como «are going to visit»."
  },
  {
    id: "2eso_en_044",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Choose the correct relative pronoun: \"The Spanish architect ___ designed this cultural centre won an international award.\"",
    options: ["which", "where", "who", "whose"],
    correctIndex: 2,
    explanation: "Para referirnos a personas («the Spanish architect») empleamos el pronombre relativo «who» (o «that»)."
  },
  {
    id: "2eso_en_045",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Choose the correct relative adverb: \"That is the small seaside village ___ my grandparents first met.\"",
    options: ["who", "which", "when", "where"],
    correctIndex: 3,
    explanation: "Usamos «where» para referirnos a un lugar («seaside village») en el que ocurre la acción de la oración subordinada."
  },
  {
    id: "2eso_en_046",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Choose the right quantifier: \"We can't make pancakes because there isn't ___ flour left in the cupboard.\"",
    options: ["enough", "a few", "many", "too many"],
    correctIndex: 0,
    explanation: "«Flour» (harina) es incontable; «many», «a few» y «too many» solo se utilizan con sustantivos contables en plural, mientras que «enough» sirve tanto para contables como incontables."
  },
  {
    id: "2eso_en_047",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Complete with Present Simple Passive: \"Millions of litres of olive oil ___ in Spain every year.\"",
    options: ["produce", "are produced", "is produced", "produced"],
    correctIndex: 1,
    explanation: "La pasiva en presente se construye con «am/is/are + participio pasado». El sujeto paciente es plural («Millions of litres»), por tanto «are produced»."
  },
  {
    id: "2eso_en_048",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Complete with Past Simple Passive: \"The novel 'Don Quixote' ___ by Miguel de Cervantes in the early seventeenth century.\"",
    options: ["wrote", "was wrote", "was written", "were written"],
    correctIndex: 2,
    explanation: "La pasiva en pasado se forma con «was/were + participio pasado». Con sujeto singular («The novel») y el verbo «write» corresponde «was written»."
  },
  {
    id: "2eso_en_049",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "short",
    question: "Complete with the relative pronoun expressing possession: \"I have a classmate ___ mother works as an astrophysicist.\"",
    placeholder: "Escribe un pronombre relativo...",
    answer: "whose",
    acceptedAnswers: ["whose"],
    explanation: "«Whose» ('cuyo/a') indica posesión y precede siempre directamente al sustantivo poseído («whose mother»)."
  },
  {
    id: "2eso_en_050",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "short",
    question: "Complete the question with \"much\" or \"many\": \"How ___ luggage are you allowed to take on the flight?\"",
    placeholder: "Escribe much o many...",
    answer: "much",
    acceptedAnswers: ["much"],
    explanation: "En inglés «luggage» (equipaje) es un sustantivo incontable, por lo que preguntamos «How much luggage...?»."
  },
  // =========================================================================
  // 2º ESO · TECNOLOGÍA Y DIGITALIZACIÓN (50 preguntas)
  // =========================================================================
  {
    id: "2eso_td_001",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "En el proceso tecnológico (método de proyectos), ¿qué fase debe realizarse inmediatamente antes de construir el prototipo en el taller?",
    options: [
      "La planificación (hoja de procesos, materiales, herramientas, reparto de tareas y presupuesto)",
      "La divulgación del informe final",
      "El reciclaje del producto terminado",
      "La evaluación comercial tras la venta"
    ],
    correctIndex: 0,
    explanation: "Una vez diseñada la solución elegida, la planificación organiza los pasos de fabricación, las herramientas, los tiempos y el presupuesto antes de iniciar la construcción."
  },
  {
    id: "2eso_td_002",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "¿Qué diferencia a un boceto de un croquis en la expresión gráfica tecnológica?",
    options: [
      "El boceto se dibuja con escuadra y cartabón y el croquis con programas 3D.",
      "Ambos se hacen a mano alzada, pero el croquis es más detallado e incluye proporciones, cotas (medidas) e indicaciones de materiales.",
      "El boceto siempre está a escala 1:1 y el croquis nunca lleva medidas.",
      "El croquis solo sirve para circuitos eléctricos."
    ],
    correctIndex: 1,
    explanation: "El boceto recoge las primeras ideas rápidas sin medidas; el croquis, también a mano alzada, concreta las formas, proporciones y dimensiones reales de la pieza."
  },
  {
    id: "2eso_td_003",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "En el plano de un pequeño tornillo de relojería aparece indicada la escala 5 : 1. ¿Qué tipo de escala es y qué significa?",
    options: [
      "Escala de reducción: el dibujo es 5 veces más pequeño que el tornillo real.",
      "Escala natural: el dibujo mide exactamente igual que la pieza real.",
      "Escala de ampliación: el dibujo es 5 veces más grande que el tornillo real.",
      "Escala de precisión: el tornillo mide 5 metros."
    ],
    correctIndex: 2,
    explanation: "La escala se expresa como (medida en el dibujo : medida en la realidad). En 5 : 1, 5 unidades del papel equivalen a 1 unidad real, por lo que es una escala de ampliación."
  },
  {
    id: "2eso_td_004",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "Una pieza mecánica mide realmente 60 mm de longitud. Si la dibujamos en un plano a escala 1 : 3, ¿qué longitud tendrá en el papel?",
    options: ["180 mm", "30 mm", "15 mm", "20 mm"],
    correctIndex: 3,
    explanation: "En una escala de reducción 1 : 3 dividimos la medida real entre 3: 60 mm / 3 = 20 mm."
  },
  {
    id: "2eso_td_005",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "En el sistema europeo de representación de vistas diédricas, ¿dónde se coloca el perfil izquierdo de una pieza respecto al alzado?",
    options: [
      "A la derecha del alzado",
      "Encima del alzado",
      "A la izquierda del alzado",
      "Debajo de la planta"
    ],
    correctIndex: 0,
    explanation: "En el sistema europeo el objeto se sitúa entre el observador y el plano de proyección: por ello la planta va debajo del alzado y el perfil izquierdo se dibuja a la derecha del alzado."
  },
  {
    id: "2eso_td_006",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "Según las normas de acotación en dibujo técnico, ¿qué valor numérico debe escribirse siempre sobre la línea de cota?",
    options: [
      "La medida que tiene la línea sobre el papel tras aplicar la escala.",
      "La medida real del objeto (normalmente en milímetros), independientemente de la escala del plano.",
      "El doble de la medida real para evitar errores de corte.",
      "La suma de los dos lados adyacentes."
    ],
    correctIndex: 1,
    explanation: "Las cotas indican siempre las dimensiones reales de la pieza para que pueda fabricarse con exactitud aunque el dibujo esté ampliado o reducido."
  },
  {
    id: "2eso_td_007",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "short",
    question: "En el sistema europeo de vistas diédricas, ¿cómo se llama la vista obtenida al mirar una pieza desde arriba y que se sitúa debajo del alzado?",
    placeholder: "Escribe una palabra...",
    answer: "planta",
    acceptedAnswers: ["planta", "la planta", "vista de planta"],
    explanation: "Las tres vistas principales son alzado (frontal), planta (desde arriba, dibujada debajo del alzado) y perfil (lateral)."
  },
  {
    id: "2eso_td_008",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "short",
    question: "En un plano a escala 1 : 20, la pared de una habitación mide 15 cm en el dibujo. ¿Cuál es su longitud real en metros?",
    placeholder: "Escribe solo el número en metros...",
    answer: "3",
    acceptedAnswers: ["3", "3 m", "3m", "3 metros"],
    explanation: "Multiplicamos por 20: 15 cm × 20 = 300 cm. Pasando a metros (1 m = 100 cm): 300 / 100 = 3 m."
  },
  {
    id: "2eso_td_009",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "short",
    question: "¿Cómo se denomina el dibujo técnico realizado a mano alzada que, a diferencia del boceto, incluye proporciones ajustadas, cotas y detalles constructivos?",
    placeholder: "Escribe una palabra...",
    answer: "croquis",
    acceptedAnswers: ["croquis", "el croquis"],
    explanation: "El croquis concreta gráficamente el diseño con sus medidas y anotaciones antes de pasar al plano delineado a escala."
  },
  {
    id: "2eso_td_010",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Qué propiedad mecánica permite a un metal extenderse en láminas o planchas delgadas al ser golpeado o laminado sin romperse?",
    options: ["Fragilidad", "Porosidad", "Maleabilidad", "Aislamiento térmico"],
    correctIndex: 2,
    explanation: "La maleabilidad es la capacidad de deformarse en láminas finas (como el papel de aluminio), mientras que la ductilidad es la capacidad de estirarse en hilos."
  },
  {
    id: "2eso_td_011",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "En la sección transversal del tronco de un árbol, ¿qué capa interna de madera madura es la más dura, oscura, resistente y aprovechada en carpintería?",
    options: ["La corteza exterior", "El cambium", "La savia bruta", "El duramen"],
    correctIndex: 3,
    explanation: "El duramen forma el núcleo resistente del tronco (madera madura y seca), rodeado por la albura (más joven y clara), el cambium y la corteza."
  },
  {
    id: "2eso_td_012",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Cómo se fabrica un tablero artificial de contrachapado?",
    options: [
      "Encolando un número impar de láminas finas de madera con las direcciones de sus fibras dispuestas perpendicularmente entre sí.",
      "Prensando serrín fino con resinas sintéticas sin orientación concreta.",
      "Fundiendo virutas de madera con aluminio reciclado.",
      "Dejando secar el tronco entero sin cortarlo."
    ],
    correctIndex: 0,
    explanation: "Alternar la dirección de la veta en capas impares proporciona al contrachapado gran estabilidad dimensional y resistencia uniforme en todas las direcciones."
  },
  {
    id: "2eso_td_013",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Cuál de los siguientes materiales metálicos pertenece al grupo de los metales NO ferrosos?",
    options: ["Acero inoxidable", "Aluminio", "Fundición gris", "Hierro dulce"],
    correctIndex: 1,
    explanation: "Los materiales ferrosos tienen el hierro como componente principal (hierro puro, aceros y fundiciones). El aluminio, el cobre, el zinc o el estaño son metales no ferrosos."
  },
  {
    id: "2eso_td_014",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿De qué dos elementos principales está compuesto el latón, una aleación dorada muy usada en grifería, cerraduras e instrumentos musicales?",
    options: [
      "Hierro y carbono",
      "Aluminio y plomo",
      "Cobre y zinc",
      "Estaño y mercurio"
    ],
    correctIndex: 2,
    explanation: "El latón es una aleación de cobre y zinc resistente a la corrosión y fácil de mecanizar; en cambio, el bronce es una aleación de cobre y estaño."
  },
  {
    id: "2eso_td_015",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Por qué el cobre es el metal preferido para fabricar los cables eléctricos de las instalaciones domésticas?",
    options: [
      "Porque es el metal más ligero de la tabla periódica.",
      "Porque tiene una densidad superior a la del oro.",
      "Porque es un aislante térmico y eléctrico perfecto.",
      "Por su altísima conductividad eléctrica, gran ductilidad y buena resistencia a la corrosión."
    ],
    correctIndex: 3,
    explanation: "Solo la plata supera ligeramente al cobre en conductividad eléctrica, pero el cobre es mucho más económico y fácilmente deformable en hilos."
  },
  {
    id: "2eso_td_016",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "short",
    question: "¿Cómo se llama la aleación metálica no ferrosa formada principalmente por cobre y estaño?",
    placeholder: "Escribe una palabra...",
    answer: "bronce",
    acceptedAnswers: ["bronce", "el bronce"],
    explanation: "El bronce (cobre + estaño) fue una de las primeras aleaciones de la historia y sigue utilizándose en cojinetes, campanas y piezas resistentes al desgaste."
  },
  {
    id: "2eso_td_017",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "short",
    question: "¿Qué propiedad mecánica de los metales les permite estirarse para formar hilos o cables finos sin romperse?",
    placeholder: "Escribe una palabra...",
    answer: "ductilidad",
    acceptedAnswers: ["ductilidad", "la ductilidad"],
    explanation: "La ductilidad permite obtener alambres y cables (como los conductores de cobre), a diferencia de la maleabilidad, que produce láminas."
  },
  {
    id: "2eso_td_018",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "short",
    question: "¿Qué aleación ferrosa esencial en construcción e industria se obtiene combinando hierro con menos de un 2 % de carbono?",
    placeholder: "Escribe una palabra...",
    answer: "acero",
    acceptedAnswers: ["acero", "el acero"],
    explanation: "El acero combina hierro con entre un 0,1 % y un 2 % de carbono aproximadamente, logrando gran tenacidad, dureza y elasticidad."
  },
  {
    id: "2eso_td_019",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿Qué tipo de esfuerzo soportan principalmente los cables tensados que sujetan el tablero de un puente colgante o la cuerda de una grúa cuando eleva una carga?",
    options: ["Tracción", "Compresión", "Torsión", "Cortadura"],
    correctIndex: 0,
    explanation: "La tracción aparece cuando dos fuerzas de sentidos opuestos actúan sobre un elemento intentando estirarlo o alargarlo."
  },
  {
    id: "2eso_td_020",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "Cuando colocamos numerosos libros pesados en el centro de la balda horizontal de una estantería y esta tiende a curvarse hacia abajo, ¿a qué esfuerzo principal está sometida?",
    options: ["Torsión", "Flexión", "Tracción pura", "Compresión simple"],
    correctIndex: 1,
    explanation: "Una fuerza aplicada perpendicularmente al eje de una viga o balda apoyada en sus extremos genera esfuerzo de flexión, que tiende a doblarla."
  },
  {
    id: "2eso_td_021",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿Cuál de las siguientes medidas mejora directamente la estabilidad de una estructura para evitar que vuelque?",
    options: [
      "Elevar al máximo su centro de gravedad y estrechar la base.",
      "Eliminar todos los arriostramientos diagonales.",
      "Ensanchar la base de apoyo, bajar el centro de gravedad y anclarla firmemente al suelo.",
      "Colocar la mayor parte del peso en la parte más alta."
    ],
    correctIndex: 2,
    explanation: "Una estructura es más estable cuanto más baja se halla su vertical del centro de gravedad y más amplia es la superficie de apoyo en la que cae."
  },
  {
    id: "2eso_td_022",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿Qué esfuerzo se produce en el eje de un destornillador cuando giramos el mango para apretar un tornillo resistente?",
    options: ["Tracción", "Compresión", "Pandeo", "Torsión"],
    correctIndex: 3,
    explanation: "La torsión aparece cuando actúan fuerzas que tienden a retorcer un elemento alrededor de su eje longitudinal."
  },
  {
    id: "2eso_td_023",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "Aplicando la ley de la palanca (F · bf = R · br), queremos levantar una carga de R = 200 N situada a 0,5 m del fulcro aplicando fuerza a 2 m del fulcro. ¿Qué fuerza F necesitamos?",
    options: ["50 N", "25 N", "100 N", "400 N"],
    correctIndex: 0,
    explanation: "Despejamos F: F · 2 = 200 · 0,5 ⇒ 2F = 100 ⇒ F = 50 N. Al ser el brazo de potencia 4 veces mayor que el de resistencia, reducimos la fuerza a la cuarta parte."
  },
  {
    id: "2eso_td_024",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "Un engranaje motriz de 15 dientes gira a 400 rpm y engrana con una rueda conducida de 60 dientes. Según la relación de transmisión (Z₁ · N₁ = Z₂ · N₂), ¿a qué velocidad gira la rueda conducida?",
    options: ["160 rpm", "100 rpm", "800 rpm", "1 600 rpm"],
    correctIndex: 1,
    explanation: "Sustituyendo: 15 · 400 = 60 · N₂ ⇒ 6 000 = 60 · N₂ ⇒ N₂ = 100 rpm. Es un mecanismo reductor de velocidad (y multiplicador de par)."
  },
  {
    id: "2eso_td_025",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "short",
    question: "¿Qué esfuerzo soportan las columnas y pilares verticales de un edificio cuando el peso de las plantas superiores tiende a aplastarlos?",
    placeholder: "Escribe una palabra...",
    answer: "compresión",
    acceptedAnswers: ["compresión", "compresion", "esfuerzo de compresión", "esfuerzo de compresion"],
    explanation: "La compresión se produce cuando fuerzas opuestas presionan un cuerpo hacia su interior intentando acortarlo o aplastarlo."
  },
  {
    id: "2eso_td_026",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "short",
    question: "¿Cuál es el único polígono geométrico rígido e indeformable, base estructural de torres de alta tensión, grúas y puentes en celosía?",
    placeholder: "Escribe el nombre de la figura...",
    answer: "triángulo",
    acceptedAnswers: ["triángulo", "triangulo", "el triángulo", "el triangulo"],
    explanation: "El triángulo no puede deformarse sin alterar la longitud de alguno de sus lados; añadir barras diagonales a otros polígonos se llama triangulación."
  },
  {
    id: "2eso_td_027",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "short",
    question: "En una palanca de primer grado, una resistencia de 120 N se sitúa a 0,5 m del fulcro. Si empujamos desde el otro lado a 1,5 m del fulcro, ¿qué fuerza en newtons (N) equilibra la palanca?",
    placeholder: "Escribe solo el número...",
    answer: "40",
    acceptedAnswers: ["40", "40 n", "40n"],
    explanation: "Por la ley de la palanca: F · 1,5 = 120 · 0,5 ⇒ 1,5 · F = 60 ⇒ F = 60 / 1,5 = 40 N."
  },
  {
    id: "2eso_td_028",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Qué función cumple un fusible o un interruptor magnetotérmico en una instalación eléctrica?",
    options: [
      "Generar voltaje adicional cuando cae la corriente.",
      "Transformar energía eléctrica en energía luminosa.",
      "Proteger el circuito y los aparatos interrumpiendo el paso de corriente ante sobrecargas o cortocircuitos.",
      "Medir el consumo mensual en kilovatios-hora."
    ],
    correctIndex: 2,
    explanation: "Los elementos de protección cortan automáticamente el circuito si la intensidad supera un límite peligroso, evitando sobrecalentamientos e incendios."
  },
  {
    id: "2eso_td_029",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Cómo deben conectarse respectivamente un amperímetro (mide intensidad) y un voltímetro (mide tensión) en un circuito eléctrico?",
    options: [
      "El amperímetro en paralelo y el voltímetro en serie.",
      "Ambos desconectados de los conductores.",
      "Ambos en serie junto a la pila.",
      "El amperímetro en serie y el voltímetro en paralelo con el componente a medir."
    ],
    correctIndex: 3,
    explanation: "Para medir la corriente que circula por una rama el amperímetro debe intercalarse en serie; para medir la diferencia de potencial entre dos puntos, el voltímetro se conecta en paralelo."
  },
  {
    id: "2eso_td_030",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "Según la ley de Ohm (I = V / R), ¿qué intensidad de corriente circula por una resistencia de 30 Ω conectada a una pila de 9 V?",
    options: ["0,3 A", "3,33 A", "270 A", "0,03 A"],
    correctIndex: 0,
    explanation: "Dividiendo tensión entre resistencia: I = 9 V / 30 Ω = 0,3 amperios (300 mA)."
  },
  {
    id: "2eso_td_031",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "En un circuito con dos bombillas conectadas en serie, ¿qué ocurre si una de las bombillas se funde (se abre su filamento)?",
    options: [
      "La otra bombilla brilla con el doble de intensidad.",
      "La otra bombilla también se apaga porque se interrumpe el único camino de la corriente.",
      "La pila aumenta automáticamente su tensión al doble.",
      "La otra bombilla sigue luciendo exactamente igual."
    ],
    correctIndex: 1,
    explanation: "En una conexión en serie solo existe un recorrido para los electrones; si un componente abre el circuito, la corriente se detiene en toda la rama."
  },
  {
    id: "2eso_td_032",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Cuál es la resistencia equivalente de tres resistencias de 10 Ω, 15 Ω y 25 Ω conectadas en serie?",
    options: ["5 Ω", "16,7 Ω", "50 Ω", "3 750 Ω"],
    correctIndex: 2,
    explanation: "En una asociación en serie la resistencia total es la suma directa de todas las resistencias: R_eq = 10 + 15 + 25 = 50 Ω."
  },
  {
    id: "2eso_td_033",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "Un pequeño electrodoméstico conectado a una tensión de 230 V absorbe una intensidad de 2 A. ¿Cuál es su potencia eléctrica (P = V · I)?",
    options: ["115 W", "232 W", "920 W", "460 W"],
    correctIndex: 3,
    explanation: "La potencia eléctrica es el producto de tensión por intensidad: P = 230 V × 2 A = 460 vatios (W)."
  },
  {
    id: "2eso_td_034",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "short",
    question: "¿Cuál es la unidad de medida de la intensidad de corriente eléctrica en el Sistema Internacional?",
    placeholder: "Escribe el nombre de la unidad...",
    answer: "amperio",
    acceptedAnswers: ["amperio", "amperios", "a", "ampere"],
    explanation: "La intensidad de corriente eléctrica mide la carga que pasa por una sección del conductor cada segundo y se expresa en amperios (A)."
  },
  {
    id: "2eso_td_035",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "short",
    question: "Dos resistencias de 4 Ω y 6 Ω están conectadas en serie a una pila de 20 V. ¿Cuántos amperios (A) de corriente circulan por el circuito?",
    placeholder: "Escribe solo el número...",
    answer: "2",
    acceptedAnswers: ["2", "2 a", "2a", "2 amperios"],
    explanation: "Primero sumamos las resistencias en serie: R_eq = 4 + 6 = 10 Ω. Luego aplicamos la ley de Ohm: I = 20 V / 10 Ω = 2 A."
  },
  {
    id: "2eso_td_036",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "En el pensamiento computacional, ¿en qué consiste la estrategia de «descomposición»?",
    options: [
      "En dividir un problema grande y complejo en subproblemas más pequeños y manejables.",
      "En eliminar los comentarios de un programa antes de ejecutarlo.",
      "En repetir indefinidamente el mismo bloque sin condición de parada.",
      "En traducir un programa directamente a código binario."
    ],
    correctIndex: 0,
    explanation: "Los cuatro pilares del pensamiento computacional son descomposición (dividir el problema), reconocimiento de patrones, abstracción y diseño de algoritmos."
  },
  {
    id: "2eso_td_037",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "¿Qué definición describe con mayor precisión qué es un algoritmo?",
    options: [
      "Un componente físico situado dentro de la placa base.",
      "Una secuencia finita, ordenada y precisa de instrucciones que permite resolver un problema o realizar una tarea.",
      "Un archivo de imagen comprimido en formato PNG.",
      "Una contraseña cifrada de ocho caracteres."
    ],
    correctIndex: 1,
    explanation: "Un algoritmo especifica paso a paso, sin ambigüedad y en un número finito de pasos, cómo pasar de unos datos de entrada al resultado buscado."
  },
  {
    id: "2eso_td_038",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "En programación por bloques (como Scratch), ¿qué estructura de control nos permite ejecutar unas instrucciones solo cuando se cumple una condición (por ejemplo, «si tocando borde, rebotar»)?",
    options: [
      "Una estructura secuencial",
      "Un operador aritmético de suma",
      "Una estructura condicional (selectiva)",
      "Un bloque de sonido constante"
    ],
    correctIndex: 2,
    explanation: "Las estructuras condicionales («si ... entonces» / «si ... entonces ... si no») evalúan una expresión booleana (verdadera o falsa) para decidir qué rama ejecutar."
  },
  {
    id: "2eso_td_039",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "¿Qué ventaja principal aporta utilizar un bucle (estructura repetitiva) como «repetir 4 veces: mover 100 pasos y girar 90 grados» para dibujar un cuadrado?",
    options: [
      "Hace que el programa sea mucho más largo y difícil de leer.",
      "Impide que el programa pueda detenerse.",
      "Elimina la necesidad de tener un escenario o coordenadas.",
      "Evita duplicar código innecesariamente, hace el programa más conciso y facilita modificarlo."
    ],
    correctIndex: 3,
    explanation: "Los bucles automatizan la repetición de patrones de instrucciones, reduciendo errores y simplificando el mantenimiento del algoritmo."
  },
  {
    id: "2eso_td_040",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "En programación, ¿para qué sirve declarar una variable como «vidas» o «puntuacion»?",
    options: [
      "Para guardar en memoria un dato identificado por un nombre cuyo valor puede consultarse y modificarse durante la ejecución.",
      "Para cambiar el color del monitor desde el cable HDMI.",
      "Para impedir que el usuario pulse el teclado.",
      "Para apagar la memoria RAM cuando finaliza el bucle."
    ],
    correctIndex: 0,
    explanation: "Una variable actúa como un contenedor con etiqueta donde el programa almacena y actualiza valores dinámicos mientras se ejecuta."
  },
  {
    id: "2eso_td_041",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "Analiza este breve algoritmo: «x = 2; repetir 3 veces: x = x + 4». ¿Qué valor tendrá la variable x al terminar el bucle?",
    options: ["6", "14", "10", "18"],
    correctIndex: 1,
    explanation: "Partiendo de x = 2, tras la 1.ª iteración vale 6, tras la 2.ª vale 10 y tras la 3.ª iteración vale 14 (2 + 3 × 4 = 14)."
  },
  {
    id: "2eso_td_042",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "short",
    question: "En un diagrama de flujo estándar, ¿qué figura geométrica (rombo, rectángulo u óvalo) se emplea para representar una decisión o condición lógica (Sí/No)?",
    placeholder: "Escribe el nombre de la figura...",
    answer: "rombo",
    acceptedAnswers: ["rombo", "el rombo"],
    explanation: "En los diagramas de flujo el óvalo indica inicio/fin, el rectángulo representa un proceso u operación y el rombo expresa una condición con bifurcaciones."
  },
  {
    id: "2eso_td_043",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "short",
    question: "Una variable «puntos» comienza con valor 10 y un bucle repite 4 veces la orden «sumar 5 a puntos». ¿Cuál será el valor final de «puntos»?",
    placeholder: "Escribe un número entero...",
    answer: "30",
    acceptedAnswers: ["30"],
    explanation: "Sumamos 5 cuatro veces al valor inicial: 10 + (4 × 5) = 10 + 20 = 30."
  },
  {
    id: "2eso_td_044",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Cuál de los siguientes pares distingue correctamente un elemento de hardware de un elemento de software?",
    options: [
      "Hardware: sistema operativo Linux — Software: placa base",
      "Hardware: procesador de textos — Software: tarjeta gráfica",
      "Hardware: microprocesador (CPU) — Software: navegador web",
      "Hardware: archivo PDF — Software: memoria SSD"
    ],
    correctIndex: 2,
    explanation: "El hardware comprende todos los componentes físicos y tangibles (CPU, placa base, SSD, periféricos), mientras que el software son los programas y datos intangibles."
  },
  {
    id: "2eso_td_045",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Qué diferencia esencial existe entre la memoria RAM y una unidad de almacenamiento SSD?",
    options: [
      "No existe ninguna diferencia técnica entre ambas.",
      "El SSD se borra cada vez que reiniciamos el ordenador y la RAM conserva las fotos durante años.",
      "La RAM solo sirve para imprimir documentos y el SSD solo para conectarse al wifi.",
      "La RAM es volátil (pierde su contenido al apagar el equipo) y muy rápida para datos en ejecución, mientras que el SSD es no volátil y guarda los archivos de forma permanente."
    ],
    correctIndex: 3,
    explanation: "La RAM aloja temporalmente los programas y datos que la CPU procesa en cada instante; el SSD conserva el sistema operativo y los archivos sin necesidad de corriente."
  },
  {
    id: "2eso_td_046",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "En una red informática (como la red de casa o Internet), ¿qué función cumple una dirección IP?",
    options: [
      "Identificar de manera única a un dispositivo conectado a una red para poder enviar y recibir paquetes de datos.",
      "Refrigerar la fuente de alimentación del ordenador.",
      "Aumentar la resolución en píxeles de la pantalla.",
      "Sustituir al antivirus frente a ataques físicos."
    ],
    correctIndex: 0,
    explanation: "La dirección IP (Protocolo de Internet) actúa como la dirección postal lógica que permite a los routers entregar los datos al dispositivo correcto."
  },
  {
    id: "2eso_td_047",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Cuál de estas prácticas protege MEJOR la seguridad de tus cuentas digitales?",
    options: [
      "Usar tu fecha de nacimiento como contraseña única en todos los servicios.",
      "Utilizar contraseñas largas y distintas en cada servicio combinadas con la verificación en dos pasos (2FA).",
      "Compartir tus claves por correo electrónico con tus amigos para no olvidarlas.",
      "Desactivar las actualizaciones de seguridad del sistema operativo."
    ],
    correctIndex: 1,
    explanation: "Contraseñas robustas y únicas junto a la autenticación en dos factores (2FA) reducen drásticamente el riesgo de acceso no autorizado incluso si se filtra una clave."
  },
  {
    id: "2eso_td_048",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "Si una fotografía publicada en Internet tiene una licencia Creative Commons «CC BY-NC», ¿qué condiciones debemos respetar al utilizarla?",
    options: [
      "Podemos venderla libremente sin citar a nadie.",
      "Está prohibido verla o descargarla incluso para trabajos escolares.",
      "Debemos reconocer (citar) la autoría original (BY) y solo podemos utilizarla sin fines comerciales (NC).",
      "Significa que el autor ha renunciado a su derecho de ser reconocido."
    ],
    correctIndex: 2,
    explanation: "En Creative Commons, BY exige atribución/reconocimiento al autor y NC (Non-Commercial) restringe el uso a fines no comerciales."
  },
  {
    id: "2eso_td_049",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "short",
    question: "¿Con qué siglas de tres letras se conoce la memoria volátil de acceso aleatorio en la que se cargan los programas mientras están ejecutándose?",
    placeholder: "Escribe 3 letras...",
    answer: "RAM",
    acceptedAnswers: ["ram", "memoria ram"],
    explanation: "RAM proviene del inglés Random Access Memory (memoria de acceso aleatorio), rápida y volátil."
  },
  {
    id: "2eso_td_050",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "short",
    question: "¿Qué término inglés usado en ciberseguridad designa la suplantación de entidades legítimas (bancos, servicios, tiendas) mediante correos o mensajes fraudulentos para robar contraseñas o datos?",
    placeholder: "Escribe el término...",
    answer: "phishing",
    acceptedAnswers: ["phishing", "el phishing"],
    explanation: "El phishing emplea ingeniería social y enlaces falsos para engañar a la víctima y obtener credenciales o datos bancarios."
  },
  // =========================================================================
  // 2º ESO · EDUCACIÓN EN VALORES CÍVICOS Y ÉTICOS (50 preguntas)
  // =========================================================================
  {
    id: "2eso_val_001",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿En qué se diferencian el «autoconcepto» y la «autoestima» en el desarrollo personal?",
    options: [
      "El autoconcepto es la imagen descriptiva que tenemos de cómo somos, mientras que la autoestima es la valoración afectiva (positiva o negativa) que hacemos de esa imagen.",
      "El autoconcepto solo depende de los demás y la autoestima es una nota académica.",
      "La autoestima consiste en creerse superior a los demás y el autoconcepto en evitar relacionarse.",
      "Son palabras opuestas sin ninguna relación entre sí."
    ],
    correctIndex: 0,
    explanation: "Conocerse de forma realista (autoconcepto) y aceptarse con aprecio equilibrado reconociendo virtudes y límites (autoestima sana) es la base de la madurez personal."
  },
  {
    id: "2eso_val_002",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Qué situación ejemplifica una conducta basada en la autonomía moral y no en la heteronomía?",
    options: [
      "Devolver una cartera perdida solo porque hay una cámara grabando y temes un castigo.",
      "Ayudar a un compañero recién llegado porque consideras justo tratar a los demás con respeto aunque nadie te observe.",
      "Hacer un trabajo escolar únicamente para que no te quiten el móvil.",
      "Seguir una broma cruel del grupo por miedo a que se burlen de ti."
    ],
    correctIndex: 1,
    explanation: "En la autonomía moral la persona actúa guiada por principios éticos propios y reflexionados; en la heteronomía la conducta depende únicamente de premios, castigos o presión externa."
  },
  {
    id: "2eso_val_003",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "Un amigo te insiste en copiar tu examen y tú respondes: «Valoro nuestra amistad, pero no voy a pasarte mis respuestas; si quieres, esta tarde te ayudo a repasar». ¿Qué estilo de comunicación estás aplicando?",
    options: [
      "Estilo pasivo o sumiso",
      "Estilo agresivo",
      "Estilo asertivo",
      "Estilo evasivo silencioso"
    ],
    correctIndex: 2,
    explanation: "La comunicación asertiva defiende los propios límites y convicciones con firmeza y claridad, manteniendo el respeto hacia la otra persona sin insultar ni ceder a presiones."
  },
  {
    id: "2eso_val_004",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Cuál de las siguientes actitudes es esencial para practicar la escucha activa en una conversación?",
    options: [
      "Mirar continuamente el teléfono mientras la otra persona habla.",
      "Interrumpir para contar inmediatamente una anécdota propia más importante.",
      "Juzgar y criticar cada frase antes de que termine de explicarse.",
      "Prestar atención plena, observar el lenguaje no verbal y confirmar que hemos comprendido lo que siente y dice el interlocutor."
    ],
    correctIndex: 3,
    explanation: "La escucha activa implica interés genuino, ausencia de prejuicios inmediatos, atención verbal y gestual, y reformulación para asegurar una comprensión mutua."
  },
  {
    id: "2eso_val_005",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "En la resolución pacífica de conflictos escolares mediante la mediación, ¿qué papel desempeña la persona mediadora?",
    options: [
      "Actúa de forma imparcial facilitando el diálogo respetuoso para que las partes implicadas alcancen por sí mismas un acuerdo justo.",
      "Toma partido por su amigo más cercano para zanjar rápido la discusión.",
      "Impone una sanción disciplinaria al culpable sin escuchar a las partes.",
      "Evita que las partes vuelvan a hablarse nunca más."
    ],
    correctIndex: 0,
    explanation: "La mediación es un procedimiento voluntario y confidencial en el que un tercero neutral ayuda a los implicados a escucharse y construir una solución consensuada."
  },
  {
    id: "2eso_val_006",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿En qué consiste ejercer el pensamiento crítico ante una opinión muy extendida en tu entorno?",
    options: [
      "En llevar siempre la contraria a todo por sistema.",
      "En analizar los argumentos, contrastar los hechos con fuentes fiables y detectar posibles sesgos antes de formar tu propio juicio.",
      "En aceptar sin cuestionar cualquier afirmación repetida muchas veces.",
      "En despreciar a quienes piensan diferente."
    ],
    correctIndex: 1,
    explanation: "El pensamiento crítico evalúa razones y evidencias con rigor e independencia intelectual, evitando tanto la credulidad acrítica como el rechazo irreflexivo."
  },
  {
    id: "2eso_val_007",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Qué estrategia corresponde a una adecuada regulación emocional cuando sentimos enfado intenso en una discusión?",
    options: [
      "Gritar e insultar de inmediato para desahogarse.",
      "Negar que sentimos enfado y fingir que nunca tenemos emociones.",
      "Identificar lo que sentimos, hacer una pausa para calmarnos y expresar después nuestro malestar de manera constructiva.",
      "Romper un objeto cercano para intimidar a los demás."
    ],
    correctIndex: 2,
    explanation: "Regular las emociones no significa reprimirlas, sino reconocerlas, gestionar el impulso inicial y canalizarlas hacia conductas equilibradas y respetuosas."
  },
  {
    id: "2eso_val_008",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "short",
    question: "¿Cómo se llama la capacidad afectiva y cognitiva de ponerse en el lugar de otra persona para comprender cómo se siente y percibe una situación?",
    placeholder: "Escribe una palabra...",
    answer: "empatía",
    acceptedAnswers: ["empatía", "empatia", "la empatía", "la empatia"],
    explanation: "La empatía nos permite sintonizar con las emociones y perspectivas ajenas, siendo un pilar de la convivencia, la compasión y la solidaridad."
  },
  {
    id: "2eso_val_009",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "short",
    question: "¿Cómo se denomina la habilidad social que consiste en expresar tus opiniones, sentimientos y derechos con claridad y respeto, sin agresividad ni sumisión?",
    placeholder: "Escribe una palabra...",
    answer: "asertividad",
    acceptedAnswers: ["asertividad", "la asertividad", "comunicación asertiva", "comunicacion asertiva"],
    explanation: "La asertividad sitúa la comunicación en el punto equilibrado entre la pasividad (callar tus derechos) y la agresividad (vulnerar los derechos ajenos)."
  },
  {
    id: "2eso_val_010",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "short",
    question: "¿Qué término opuesto a «heteronomía» designa la capacidad de una persona para gobernarse a sí misma tomando decisiones morales libres y responsables?",
    placeholder: "Escribe una palabra...",
    answer: "autonomía",
    acceptedAnswers: ["autonomía", "autonomia", "autonomía moral", "autonomia moral", "la autonomía", "la autonomia"],
    explanation: "La autonomía (del griego autos 'uno mismo' y nomos 'ley') consiste en darse criterios morales propios basados en la razón y la responsabilidad."
  },
  {
    id: "2eso_val_011",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Qué distinción fundamental establece la filosofía entre «moral» y «ética»?",
    options: [
      "No existe diferencia alguna y nunca se distinguen en filosofía.",
      "La ética solo se aplica a los jueces y la moral únicamente a los niños.",
      "La moral se basa exclusivamente en leyes científicas y la ética en supersticiones.",
      "La moral es el conjunto de normas, costumbres y valores vigentes en una comunidad, mientras que la ética es la reflexión racional y filosófica sobre esas normas y su justificación."
    ],
    correctIndex: 3,
    explanation: "Mientras la moral indica las pautas concretas de conducta heredadas o aceptadas en la vida cotidiana, la ética investiga racionalmente por qué debemos actuar de determinado modo."
  },
  {
    id: "2eso_val_012",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Por qué afirmamos en ética que libertad y responsabilidad son inseparables?",
    options: [
      "Porque poder elegir conscientemente entre varias opciones implica responder y asumir las consecuencias de nuestros actos.",
      "Porque ser libre significa hacer cualquier capricho sin tener en cuenta a los demás.",
      "Porque las personas responsables no pueden tomar decisiones propias.",
      "Porque la libertad solo existe cuando no hay normas de convivencia."
    ],
    correctIndex: 0,
    explanation: "La libertad moral se diferencia del libertinaje precisamente en la responsabilidad: elegir con conciencia de que nuestras acciones afectan a otros y a nosotros mismos."
  },
  {
    id: "2eso_val_013",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Qué caracteriza a un verdadero dilema moral?",
    options: [
      "Una elección trivial entre dos sabores de helado.",
      "Un conflicto entre dos valores o deberes éticos importantes en el que cumplir plenamente uno dificulta cumplir el otro, exigiendo deliberación razonada.",
      "Un problema aritmético con una única operación.",
      "Una situación donde una opción es claramente malvada y la otra perfecta sin coste alguno."
    ],
    correctIndex: 1,
    explanation: "En un dilema moral chocan bienes o principios valiosos (por ejemplo, lealtad a un amigo frente a honestidad y justicia), obligándonos a argumentar éticamente nuestra decisión."
  },
  {
    id: "2eso_val_014",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "Según la ética de la virtud de Aristóteles, ¿cómo se define la virtud moral (como la valentía o la generosidad)?",
    options: [
      "Como un rasgo genético imposible de aprender mediante el hábito.",
      "Como la obediencia ciega a cualquier placer inmediato.",
      "Como un hábito adquirido mediante la práctica que consiste en el «término medio» racional entre dos extremos viciosos (exceso y defecto).",
      "Como la acumulación máxima de riqueza material."
    ],
    correctIndex: 2,
    explanation: "Para Aristóteles, la virtud se forja con el hábito y la prudencia (por ejemplo, la valentía es el término medio entre la cobardía por defecto y la temeridad por exceso)."
  },
  {
    id: "2eso_val_015",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Qué exige la fórmula de la humanidad del imperativo categórico propuesta por Immanuel Kant?",
    options: [
      "Mentir siempre que nos reporte una ventaja económica personal.",
      "Buscar exclusivamente el propio interés sin pensar en reglas universales.",
      "Adaptar nuestros principios morales a lo que opine la mayoría en cada momento.",
      "Tratar a toda persona (tanto a uno mismo como a cualquier otro ser humano) siempre como un fin en sí mismo y nunca únicamente como un medio."
    ],
    correctIndex: 3,
    explanation: "Kant fundamenta el respeto incondicional a la dignidad humana: las cosas tienen precio y pueden usarse como simples instrumentos, pero las personas tienen dignidad y son fines en sí mismas."
  },
  {
    id: "2eso_val_016",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Cuál es el criterio moral fundamental del utilitarismo formulado por Jeremy Bentham y John Stuart Mill?",
    options: [
      "Una acción es moralmente buena si produce la mayor felicidad o bienestar para el mayor número de personas.",
      "Las consecuencias de un acto nunca deben tenerse en cuenta al juzgarlo.",
      "Solo las tradiciones antiguas determinan lo que está bien.",
      "El bienestar de una sola persona poderosa prevalece sobre el de toda la comunidad."
    ],
    correctIndex: 0,
    explanation: "El utilitarismo es una ética consecuencialista que evalúa normas y decisiones en función de su capacidad para maximizar el bienestar general y minimizar el sufrimiento."
  },
  {
    id: "2eso_val_017",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "En una sociedad pluralista, ¿qué propone la «ética de mínimos» defendida por filósofos como Adela Cortina?",
    options: [
      "Que cada persona ignore las leyes y haga lo que desee sin límites.",
      "Que personas con distintos proyectos personales de felicidad compartan unos mínimos universales de justicia y derechos humanos que hagan posible la convivencia.",
      "Que todos los ciudadanos piensen exactamente igual en religión, arte y aficiones.",
      "Que se reduzcan al mínimo las normas de respeto hacia las minorías."
    ],
    correctIndex: 1,
    explanation: "La ética de mínimos establece exigencias básicas de justicia compartidas por toda la ciudadanía (dignidad, igualdad, libertad), respetando a la vez diversas «éticas de máximos» sobre cómo ser feliz."
  },
  {
    id: "2eso_val_018",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "short",
    question: "¿Qué filósofo griego antiguo escribió la «Ética a Nicómaco» y propuso que la felicidad (eudaimonía) se alcanza cultivando la virtud y el término medio?",
    placeholder: "Escribe su nombre...",
    answer: "Aristóteles",
    acceptedAnswers: ["aristóteles", "aristoteles"],
    explanation: "Aristóteles (384-322 a. C.) es el principal referente clásico de la ética de la virtud o eudemonismo."
  },
  {
    id: "2eso_val_019",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "short",
    question: "¿Qué filósofo ilustrado alemán formuló la ética del deber y el «imperativo categórico»?",
    placeholder: "Escribe su nombre o apellido...",
    answer: "Immanuel Kant",
    acceptedAnswers: ["immanuel kant", "kant", "emmanuel kant"],
    explanation: "Immanuel Kant (1724-1804) desarrolló la ética deontológica, basada en la autonomía racional, el deber y la dignidad de cada persona como fin en sí misma."
  },
  {
    id: "2eso_val_020",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "short",
    question: "¿Cómo se llama la corriente ética, asociada a Jeremy Bentham y John Stuart Mill, que juzga los actos por sus consecuencias buscando el mayor bienestar para el mayor número de personas?",
    placeholder: "Escribe una palabra...",
    answer: "utilitarismo",
    acceptedAnswers: ["utilitarismo", "el utilitarismo"],
    explanation: "El utilitarismo aplica el «principio de utilidad» o de mayor felicidad para valorar decisiones individuales y políticas públicas."
  },
  {
    id: "2eso_val_021",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Qué significa que los Derechos Humanos sean «universales» e «inalienables»?",
    options: [
      "Que solo se aplican en Europa y pueden comprarse o venderse.",
      "Que dependen del nivel económico y de los méritos académicos de cada ciudadano.",
      "Que pertenecen a todos los seres humanos sin excepción y que nadie puede ser privado arbitrariamente de ellos ni renunciar a su dignidad.",
      "Que los gobiernos pueden suspenderlos indefinidamente a voluntad."
    ],
    correctIndex: 2,
    explanation: "La universalidad garantiza que abarcan a toda persona en cualquier lugar del planeta, y la inalienabilidad impide arrebatarlos o comerciar con ellos."
  },
  {
    id: "2eso_val_022",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Cuál es la relación correcta entre estereotipo, prejuicio y discriminación?",
    options: [
      "Los tres términos describen actos positivos de inclusión social.",
      "La discriminación es solo un pensamiento interno y el estereotipo es siempre una ley escrita.",
      "Los prejuicios son siempre objetivos y verificados científicamente.",
      "El estereotipo es una idea simplificada sobre un grupo, el prejuicio es una valoración negativa anticipada sin conocer a la persona y la discriminación es el trato desigual o exclusión efectiva."
    ],
    correctIndex: 3,
    explanation: "Los estereotipos simplifican la realidad, alimentan prejuicios (actitudes previas negativas) y pueden desembocar en conductas discriminatorias que vulneran la igualdad."
  },
  {
    id: "2eso_val_023",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Qué diferencia a la «igualdad» de la «equidad» en la defensa de la justicia social?",
    options: [
      "La igualdad garantiza los mismos derechos y trato ante la ley, mientras que la equidad atiende a las distintas necesidades y puntos de partida para lograr oportunidades reales y justas.",
      "La igualdad prohíbe adaptar ayudas a personas con discapacidad.",
      "La equidad consiste en privilegiar siempre a quienes tienen más recursos.",
      "Son conceptos contradictorios que no pueden combinarse en democracia."
    ],
    correctIndex: 0,
    explanation: "Por ejemplo, poner una rampa de acceso o dar becas a estudiantes con menos recursos son medidas de equidad que hacen efectiva la igualdad real de derechos."
  },
  {
    id: "2eso_val_024",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Cuáles de los siguientes derechos pertenecen a los derechos económicos, sociales y culturales (segunda generación de Derechos Humanos)?",
    options: [
      "Únicamente el derecho a participar en torneos deportivos.",
      "El derecho a la educación, a la protección de la salud y a un trabajo en condiciones dignas.",
      "La exención total de deberes cívicos.",
      "El derecho exclusivo de los monarcas absolutos a legislar."
    ],
    correctIndex: 1,
    explanation: "Junto a los derechos civiles y políticos (vida, libertad, expresión, sufragio), los derechos sociales, económicos y culturales garantizan condiciones materiales dignas de existencia."
  },
  {
    id: "2eso_val_025",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Qué principio rector establece la Convención sobre los Derechos del Niño (ONU, 1989) para todas las decisiones judiciales, educativas o administrativas que afecten a menores?",
    options: [
      "El silencio obligatorio del menor en asuntos familiares.",
      "La incorporación obligatoria al trabajo infantil a partir de los 10 años.",
      "El interés superior del menor, garantizando su protección, educación, salud y derecho a ser escuchado.",
      "La igualdad absoluta de sanciones penales respecto a los adultos."
    ],
    correctIndex: 2,
    explanation: "La Convención reconoce a niños y adolescentes como sujetos plenos de derechos y obliga a anteponer siempre su bienestar y desarrollo integral."
  },
  {
    id: "2eso_val_026",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "Ante una situación de acoso escolar (bullying) hacia un compañero en el patio, ¿por qué resulta decisiva la reacción de quienes presencian el hecho?",
    options: [
      "Porque intervenir en favor de la víctima nunca sirve de nada.",
      "Porque grabar el acoso en vídeo y difundirlo resuelve el problema.",
      "Porque el acoso escolar solo desaparece si nadie informa al profesorado.",
      "Porque reírse o callar refuerza al acosador y aísla a la víctima, mientras que mostrar rechazo al acoso, acompañar a la víctima y avisar a un adulto responsable ayuda a frenarlo."
    ],
    correctIndex: 3,
    explanation: "El acoso se sostiene a menudo en la pasividad del grupo espectador; pedir ayuda no es «chivarse», sino ejercer responsabilidad cívica para proteger la dignidad de otra persona."
  },
  {
    id: "2eso_val_027",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Qué principio recoge el artículo 14 de la Constitución española respecto a la igualdad ciudadana?",
    options: [
      "Los españoles son iguales ante la ley, sin que pueda prevalecer discriminación alguna por razón de nacimiento, raza, sexo, religión, opinión o cualquier otra condición personal o social.",
      "Solo los mayores de 30 años gozan de igualdad jurídica.",
      "Las diferencias de opinión política permiten restringir la libertad personal.",
      "La igualdad ante la ley solo rige en las capitales de provincia."
    ],
    correctIndex: 0,
    explanation: "El artículo 14 consagra la igualdad jurídica y prohíbe expresamente cualquier discriminación por motivos personales, culturales, ideológicos o sociales."
  },
  {
    id: "2eso_val_028",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "short",
    question: "¿En qué año aprobó la Asamblea General de las Naciones Unidas la Declaración Universal de los Derechos Humanos (10 de diciembre)?",
    placeholder: "Escribe el año (4 cifras)...",
    answer: "1948",
    acceptedAnswers: ["1948"],
    explanation: "Tras el horror de la Segunda Guerra Mundial, la ONU proclamó la Declaración Universal de los Derechos Humanos el 10 de diciembre de 1948 en París."
  },
  {
    id: "2eso_val_029",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "short",
    question: "¿Qué valor intrínseco e inviolable posee todo ser humano por el mero hecho de serlo y constituye el cimiento de todos los Derechos Humanos?",
    placeholder: "Escribe una palabra...",
    answer: "dignidad",
    acceptedAnswers: ["dignidad", "la dignidad", "dignidad humana", "la dignidad humana"],
    explanation: "El artículo 1 de la Declaración Universal afirma que «todos los seres humanos nacen libres e iguales en dignidad y derechos»."
  },
  {
    id: "2eso_val_030",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "short",
    question: "¿Cómo se denomina el juicio previo, normalmente negativo y sin base objetiva, que emitimos sobre una persona por el mero hecho de pertenecer a un determinado grupo?",
    placeholder: "Escribe una palabra...",
    answer: "prejuicio",
    acceptedAnswers: ["prejuicio", "prejuicios", "un prejuicio", "el prejuicio"],
    explanation: "Un prejuicio ('juzgar antes de conocer') condiciona injustamente nuestra actitud hacia personas concretas y favorece conductas discriminatorias."
  },
  {
    id: "2eso_val_031",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "Según el artículo 1.1 de la Constitución española de 1978, ¿cuáles son los cuatro valores superiores del ordenamiento jurídico español?",
    options: [
      "Autoridad, obediencia, uniformidad y tradición",
      "Libertad, justicia, igualdad y pluralismo político",
      "Riqueza, competencia, jerarquía y silencio",
      "Seguridad, monopolio, censura y privilegio"
    ],
    correctIndex: 1,
    explanation: "España se constituye en un Estado social y democrático de Derecho que propugna como valores superiores la libertad, la justicia, la igualdad y el pluralismo político."
  },
  {
    id: "2eso_val_032",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Dónde reside la soberanía nacional según el artículo 1.2 de la Constitución española?",
    options: [
      "Exclusivamente en el Consejo de Ministros.",
      "Únicamente en los tribunales de justicia.",
      "En el pueblo español, del que emanan los poderes del Estado.",
      "En los partidos políticos con mayor presupuesto."
    ],
    correctIndex: 2,
    explanation: "En una democracia constitucional la soberanía pertenece al conjunto de la ciudadanía (el pueblo español), que delega el ejercicio del poder a través de elecciones libres."
  },
  {
    id: "2eso_val_033",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "En la división de poderes en España, ¿qué institución ejerce el poder legislativo (elaborar y aprobar leyes estatales, aprobar los Presupuestos y controlar al Gobierno)?",
    options: [
      "El Tribunal Supremo",
      "El Defensor del Pueblo",
      "El Consejo de Ministros",
      "Las Cortes Generales (Congreso de los Diputados y Senado)"
    ],
    correctIndex: 3,
    explanation: "Las Cortes Generales, compuestas por el Congreso de los Diputados y el Senado, representan al pueblo español y ostentan la potestad legislativa del Estado."
  },
  {
    id: "2eso_val_034",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Qué garantiza fundamentalmente un «Estado de Derecho»?",
    options: [
      "Que tanto la ciudadanía como todos los poderes públicos están sometidos al imperio de la ley y la Constitución, con tribunales independientes que protegen los derechos.",
      "Que los gobernantes están por encima de la ley cuando lo consideren oportuno.",
      "Que las leyes se cambian en secreto sin debate parlamentario.",
      "Que solo existen derechos pero ningún deber ciudadano."
    ],
    correctIndex: 0,
    explanation: "El principio de legalidad y la separación de poderes impiden la arbitrariedad y aseguran que ninguna autoridad pueda vulnerar los derechos fundamentales."
  },
  {
    id: "2eso_val_035",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Cuál es la finalidad cívica y solidaria de los impuestos en un Estado social y democrático (artículo 31 de la Constitución)?",
    options: [
      "Impedir que existan empresas privadas o iniciativa económica.",
      "Sostener los gastos públicos según la capacidad económica de cada cual para financiar servicios comunes como sanidad, educación, infraestructuras, justicia y protección social.",
      "Cobrar exactamente la misma cantidad fija a todas las personas sin tener en cuenta sus ingresos.",
      "Financiar exclusivamente actos festivos locales."
    ],
    correctIndex: 1,
    explanation: "El sistema tributario justo se inspira en los principios de igualdad y progresividad (quien más tiene contribuye proporcionalmente más) para garantizar derechos y servicios públicos para todos."
  },
  {
    id: "2eso_val_036",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Cómo pueden participar activamente los estudiantes de ESO en la vida democrática de su instituto?",
    options: [
      "Exclusivamente esperando a cumplir los 18 años sin opinar sobre nada.",
      "Ignorando las normas del centro porque son menores de edad.",
      "Eligiendo delegados de clase, participando en la junta de delegados, en el Consejo Escolar y proponiendo iniciativas de mejora de la convivencia.",
      "Imponiendo decisiones a sus compañeros sin votaciones ni diálogo."
    ],
    correctIndex: 2,
    explanation: "Los centros educativos son espacios de práctica democrática donde el alumnado participa mediante representantes elegidos, asambleas y proyectos cívicos."
  },
  {
    id: "2eso_val_037",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Qué diferencia existe entre democracia representativa y mecanismos de democracia directa como el referéndum?",
    options: [
      "En la democracia directa solo votan los ministros.",
      "En la democracia representativa no hay elecciones periódicas.",
      "El referéndum está prohibido por todas las constituciones democráticas.",
      "En la representativa la ciudadanía vota a representantes que legislan y gobiernan en su nombre; en el referéndum la ciudadanía vota directamente sobre una decisión política o legal concreta."
    ],
    correctIndex: 3,
    explanation: "Las democracias actuales son principalmente representativas, pero incorporan cauces de participación directa como el referéndum o la iniciativa legislativa popular."
  },
  {
    id: "2eso_val_038",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "short",
    question: "¿En qué año fue aprobada por referéndum y promulgada la actual Constitución española?",
    placeholder: "Escribe el año (4 cifras)...",
    answer: "1978",
    acceptedAnswers: ["1978"],
    explanation: "La Constitución española fue ratificada por la ciudadanía en referéndum el 6 de diciembre de 1978, consolidando la democracia en España."
  },
  {
    id: "2eso_val_039",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "short",
    question: "¿Qué pensador ilustrado francés formuló en «El espíritu de las leyes» la teoría moderna de la división de poderes (legislativo, ejecutivo y judicial)?",
    placeholder: "Escribe su nombre...",
    answer: "Montesquieu",
    acceptedAnswers: ["montesquieu", "barón de montesquieu", "baron de montesquieu", "charles de montesquieu"],
    explanation: "Montesquieu propuso separar los tres poderes del Estado para que se equilibren y limiten mutuamente, protegiendo la libertad ciudadana."
  },
  {
    id: "2eso_val_040",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "short",
    question: "Dentro de la división de poderes del Estado, ¿cuál de los tres poderes ejercen de forma independiente los jueces y tribunales?",
    placeholder: "Ej.: poder ...",
    answer: "poder judicial",
    acceptedAnswers: ["poder judicial", "judicial", "el poder judicial"],
    explanation: "El poder judicial aplica las leyes y juzga con independencia, garantizando la tutela judicial efectiva y la igualdad ante la ley."
  },
  {
    id: "2eso_val_041",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "Según la definición clásica del Informe Brundtland (1987), ¿qué es el «desarrollo sostenible»?",
    options: [
      "Satisfacer las necesidades de las generaciones presentes sin comprometer la capacidad de las generaciones futuras para satisfacer las suyas.",
      "Aumentar la producción industrial sin tener en cuenta el agotamiento de los recursos.",
      "Detener toda actividad económica y educativa en el planeta.",
      "Sustituir la solidaridad intergeneracional por el consumo rápido."
    ],
    correctIndex: 0,
    explanation: "El desarrollo sostenible armoniza el bienestar social, la viabilidad económica y el cuidado de los ecosistemas a largo plazo."
  },
  {
    id: "2eso_val_042",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué diferencia a la economía circular del modelo tradicional de economía lineal?",
    options: [
      "La economía lineal fabrica productos eternos y la circular busca que se rompan pronto.",
      "Frente al esquema lineal de «extraer, fabricar, usar y tirar», la economía circular busca alargar la vida útil reduciendo residuos mediante diseño duradero, reparación, reutilización y reciclaje.",
      "La economía circular consiste únicamente en vender productos por Internet.",
      "No existen diferencias ambientales entre ambos modelos."
    ],
    correctIndex: 1,
    explanation: "La economía circular reincorpora materiales y componentes al ciclo productivo, reduciendo la extracción de materias primas vírgenes y la contaminación."
  },
  {
    id: "2eso_val_043",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué mide el indicador ambiental denominado «huella ecológica»?",
    options: [
      "El número de parques nacionales que visita un turista al año.",
      "La profundidad media de los océanos del hemisferio norte.",
      "La superficie biológicamente productiva necesaria para generar los recursos que consumimos y absorber los residuos que producimos.",
      "El precio en euros del transporte público urbano."
    ],
    correctIndex: 2,
    explanation: "La huella ecológica compara la demanda humana sobre la naturaleza con la biocapacidad de la Tierra para regenerar recursos y absorber emisiones."
  },
  {
    id: "2eso_val_044",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué es la «obsolescencia programada» y por qué supone un problema ético y ecológico?",
    options: [
      "La actualización gratuita de programas informáticos durante diez años.",
      "La garantía legal que protege a los compradores frente a defectos.",
      "El reciclaje obligatorio de aparatos eléctricos al final de su uso.",
      "El diseño deliberado de productos con una vida útil artificialmente corta para obligar al consumidor a sustituirlos antes, generando más residuos electrónicos y sobreconsumo."
    ],
    correctIndex: 3,
    explanation: "Acortar artificialmente la duración de los bienes perjudica a los consumidores y dispara la extracción de recursos y la basura tecnológica (RAEE)."
  },
  {
    id: "2eso_val_045",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Cuál de estas decisiones refleja un consumo responsable y ético?",
    options: [
      "Reflexionar sobre la necesidad real antes de comprar, priorizar productos duraderos, reparables, de proximidad o de comercio justo y evitar el desperdicio alimentario.",
      "Comprar compulsivamente ropa barata cada semana aunque no se necesite.",
      "Elegir siempre el artículo con más capas de envoltorio plástico desechable.",
      "Tirar a la basura orgánica los dispositivos electrónicos estropeados."
    ],
    correctIndex: 0,
    explanation: "El consumidor responsable valora no solo el precio, sino también la necesidad real, las condiciones laborales de fabricación y la huella ambiental del producto."
  },
  {
    id: "2eso_val_046",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "En el ejercicio de la ciudadanía digital, ¿por qué es grave reenviar una fotografía comprometedora o un rumor humillante de un compañero por un grupo de mensajería?",
    options: [
      "Porque ocupa demasiado espacio en la memoria del teléfono.",
      "Porque vulnera su derecho a la intimidad, al honor y a la propia imagen, y convierte a quien reenvía el contenido en cómplice de ciberacoso.",
      "Porque solo es ilegal si la persona vive en otra ciudad.",
      "No tiene consecuencias éticas si el mensaje ya lo había enviado otra persona primero."
    ],
    correctIndex: 1,
    explanation: "Difundir imágenes sin consentimiento o participar en burlas digitales amplifica enormemente el daño a la víctima y puede constituir además una infracción grave o delito."
  },
  {
    id: "2eso_val_047",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "Te llega por redes sociales una noticia muy alarmante con un titular sensacionalista que pide reenviarla con urgencia. ¿Cuál es la actuación más responsable como ciudadano digital?",
    options: [
      "Reenviarla de inmediato a todos tus contactos antes de leerla entera.",
      "Creerla automáticamente si tiene muchos «me gusta» y comentarios.",
      "Comprobar la fuente, la fecha y el autor, y contrastar la información en medios fiables o verificadores antes de compartirla.",
      "Añadirle datos inventados para que llame más la atención."
    ],
    correctIndex: 2,
    explanation: "La verificación de fuentes y el escepticismo sano ante titulares emocionales frenan la propagación de bulos (desinformación) que dañan el debate democrático."
  },
  {
    id: "2eso_val_048",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "short",
    question: "¿Cuántos Objetivos de Desarrollo Sostenible (ODS) componen la Agenda 2030 aprobada por las Naciones Unidas?",
    placeholder: "Escribe un número entero...",
    answer: "17",
    acceptedAnswers: ["17", "diecisiete"],
    explanation: "La Agenda 2030 reúne 17 Objetivos de Desarrollo Sostenible (desde el fin de la pobreza y la educación de calidad hasta la acción por el clima y la paz)."
  },
  {
    id: "2eso_val_049",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "short",
    question: "Dentro de la regla clásica de las «3R» ecológicas (reducir, reutilizar y reciclar), ¿cuál es la acción prioritaria y de mayor eficacia ambiental?",
    placeholder: "Escribe un verbo...",
    answer: "reducir",
    acceptedAnswers: ["reducir"],
    explanation: "Reducir el consumo innecesario y la generación de residuos en origen es siempre más eficaz que reutilizar o reciclar materiales ya fabricados."
  },
  {
    id: "2eso_val_050",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "short",
    question: "¿Cómo se llama el conjunto de normas básicas de respeto, cortesía y buena convivencia al comunicarse en Internet y las redes sociales?",
    placeholder: "Escribe una palabra...",
    answer: "netiqueta",
    acceptedAnswers: ["netiqueta", "la netiqueta", "netiquette"],
    explanation: "La netiqueta adapta las reglas de cortesía y respeto personal al entorno digital (cuidar el tono, no gritar en mayúsculas, respetar la privacidad y no acosar)."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · LENGUA CASTELLANA Y LITERATURA (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_len_051",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "Un relato está escrito en tercera persona y cuenta únicamente los gestos, acciones y palabras observables de los personajes, sin acceder jamás a sus pensamientos. ¿Qué tipo de narrador utiliza?",
    options: [
      "Narrador protagonista",
      "Narrador externo u observador",
      "Narrador omnisciente",
      "Narrador autobiográfico"
    ],
    correctIndex: 1,
    explanation: "El narrador externo u observador (también llamado objetivista o cámara) relata en tercera persona solo lo que puede verse u oírse desde fuera, sin revelar la interioridad de los personajes."
  },
  {
    id: "2eso_len_052",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "En una novela se lee: «Cerró la maleta en abril y, tres años después, volvió a pisar el andén de la estación». ¿Qué recurso temporal se emplea al omitir esos tres años?",
    options: [
      "Elipsis narrativa",
      "Pausa descriptiva",
      "Monólogo interior",
      "Cronografía"
    ],
    correctIndex: 0,
    explanation: "La elipsis narrativa suprime periodos de tiempo de la historia que carecen de interés para el argumento, acelerando el ritmo del relato."
  },
  {
    id: "2eso_len_053",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Qué caracteriza a una caricatura como tipo de descripción literaria?",
    options: [
      "Enumera con rigor científico las medidas exactas de un objeto",
      "Describe de manera neutra las costumbres de una época histórica",
      "Exagera o deforma rasgos físicos o morales de una persona con intención humorística o crítica",
      "Presenta exclusivamente el paisaje natural que rodea a los protagonistas"
    ],
    correctIndex: 2,
    explanation: "La caricatura distorsiona o abulta ciertos rasgos físicos o de carácter para provocar risa, ironía o crítica social."
  },
  {
    id: "2eso_len_054",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Qué rasgos lingüísticos son propios de una descripción objetiva o técnica, como la de un manual de biología?",
    options: [
      "Abundancia de metáforas, hipérboles y adjetivos valorativos",
      "Uso de diminutivos afectivos y oraciones exclamativas",
      "Predominio de la primera persona y verbos en imperativo",
      "Léxico preciso con tecnicismos, adjetivos especificativos y ausencia de opiniones personales"
    ],
    correctIndex: 3,
    explanation: "La descripción técnica busca informar con rigor y claridad; por ello emplea tecnicismos, adjetivos especificativos y un tono objetivo sin valoraciones subjetivas."
  },
  {
    id: "2eso_len_055",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Cómo se organiza la información en un texto expositivo con estructura inductiva o sintetizante?",
    options: [
      "Se parte de ejemplos, datos o casos particulares y se formula la idea principal al final a modo de conclusión",
      "Se enuncia la tesis en el primer párrafo y después solo se repiten sinónimos",
      "Se alternan intervenciones de dos hablantes con acotaciones escénicas",
      "Se presentan hechos inventados ordenados desde el desenlace hacia el inicio"
    ],
    correctIndex: 0,
    explanation: "En la estructura inductiva o sintetizante, los datos particulares y el análisis conducen progresivamente hasta la idea general o conclusión final."
  },
  {
    id: "2eso_len_056",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "test",
    question: "¿Cuál de los siguientes textos pertenece al grupo de los diálogos planificados y no al diálogo espontáneo?",
    options: [
      "Una charla improvisada entre amigos en el recreo",
      "Un debate moderado en televisión con turnos de palabra establecidos",
      "Un saludo casual entre vecinos en el ascensor",
      "Una conversación informal por teléfono sobre los planes del sábado"
    ],
    correctIndex: 1,
    explanation: "El debate, la entrevista y la tertulia son diálogos planificados: cuentan con un tema previo, normas de intervención y, con frecuencia, un moderador."
  },
  {
    id: "2eso_len_057",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "short",
    question: "¿Cómo se denomina la descripción literaria de un lugar o de un paisaje?",
    placeholder: "Escribe una palabra...",
    answer: "topografía",
    acceptedAnswers: ["topografía", "topografia", "la topografia"],
    explanation: "La topografía es la descripción detallada de un espacio, entorno o paisaje (natural o urbano)."
  },
  {
    id: "2eso_len_058",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_textos",
    type: "short",
    question: "¿Qué nombre recibe la descripción de una persona que combina al mismo tiempo sus rasgos físicos y su personalidad?",
    placeholder: "Escribe una palabra...",
    answer: "retrato",
    acceptedAnswers: ["retrato", "el retrato"],
    explanation: "El retrato integra la prosopografía (aspecto físico) y la etopeya (carácter y cualidades morales) de un personaje."
  },
  {
    id: "2eso_len_059",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "En el sintagma nominal «Mi prima Lucía», ¿qué tipo de complemento nominal es «Lucía»?",
    options: [
      "Aposición explicativa",
      "Complemento del adjetivo",
      "Aposición especificativa",
      "Modificador cuantificador"
    ],
    correctIndex: 2,
    explanation: "Una aposición especificativa es un sustantivo que se une directamente a otro sin comas para identificarlo o precisar su referencia."
  },
  {
    id: "2eso_len_060",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "En la oración «Lo sencillo resulta más elegante», ¿qué elemento actúa como núcleo del sintagma nominal sujeto?",
    options: [
      "El artículo neutro «Lo»",
      "El adverbio «más»",
      "El verbo «resulta»",
      "El adjetivo sustantivado «sencillo»"
    ],
    correctIndex: 3,
    explanation: "El artículo neutro «lo» sustantiva al adjetivo «sencillo», que pasa a funcionar como núcleo del sintagma nominal «Lo sencillo»."
  },
  {
    id: "2eso_len_061",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "Dentro del sintagma adjetival «muy orgullosa de sus logros», ¿qué función desempeña el sintagma preposicional «de sus logros»?",
    options: [
      "Complemento del adjetivo (CAdj)",
      "Complemento del nombre (CN)",
      "Sujeto del adjetivo",
      "Enlace preposicional"
    ],
    correctIndex: 0,
    explanation: "«De sus logros» precisa el significado del adjetivo núcleo «orgullosa», por lo que funciona como complemento del adjetivo."
  },
  {
    id: "2eso_len_062",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "En el sintagma «cerca del instituto», ¿qué función cumple «del instituto» respecto al núcleo «cerca»?",
    options: [
      "Complemento directo",
      "Complemento del adverbio (CAdv)",
      "Aposición especificativa",
      "Determinante actualizador"
    ],
    correctIndex: 1,
    explanation: "«Cerca» es el adverbio núcleo del sintagma adverbial y el sintagma preposicional «del instituto» completa su sentido como complemento del adverbio."
  },
  {
    id: "2eso_len_063",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "En la oración «Debes revisar el borrador antes de enviarlo», ¿cuál es el núcleo del sintagma verbal?",
    options: [
      "Solo el infinitivo «revisar»",
      "Solo el verbo «Debes»",
      "La perífrasis verbal «Debes revisar»",
      "El conjunto «revisar el borrador»"
    ],
    correctIndex: 2,
    explanation: "«Deber + infinitivo» constituye una perífrasis verbal modal de obligación que funciona conjuntamente como un único núcleo del predicado."
  },
  {
    id: "2eso_len_064",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "test",
    question: "¿Cuál de las siguientes expresiones es una locución adverbial que funciona como un solo adverbio de modo?",
    options: [
      "Tres cuadernos azules",
      "Bajo la lluvia intensa",
      "Muy cansado de caminar",
      "A escondidas"
    ],
    correctIndex: 3,
    explanation: "«A escondidas» es una combinación fija de palabras con significado unitario equivalente al adverbio «ocultamente» o «secretamente»."
  },
  {
    id: "2eso_len_065",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "short",
    question: "Escribe la palabra que constituye el núcleo del sintagma verbal en «Compraremos fruta fresca en el mercado».",
    placeholder: "Escribe una palabra...",
    answer: "compraremos",
    acceptedAnswers: ["compraremos"],
    explanation: "El núcleo de un sintagma verbal es siempre el verbo conjugado (o una perífrasis verbal); en este caso, «compraremos»."
  },
  {
    id: "2eso_len_066",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_sintagmas",
    type: "short",
    question: "¿Qué clase de palabra funciona siempre como enlace al comienzo de un sintagma preposicional?",
    placeholder: "Escribe una palabra...",
    answer: "preposición",
    acceptedAnswers: ["preposición", "preposicion", "la preposicion"],
    explanation: "Todo sintagma preposicional consta de un enlace —que es una preposición o locución preposicional— seguido de un término."
  },
  {
    id: "2eso_len_067",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "En la oración «Saludamos a nuestra profesora en el patio», ¿por qué «a nuestra profesora» es Complemento Directo y no Complemento Indirecto?",
    options: [
      "Porque admite la sustitución por «la» («La saludamos») y pasa a sujeto paciente en voz pasiva («Nuestra profesora fue saludada por nosotros»)",
      "Porque lleva siempre la preposición «a» delante de cualquier sustantivo",
      "Porque puede sustituirse únicamente por el adverbio «allí»",
      "Porque concuerda en número con el verbo «saludamos»"
    ],
    correctIndex: 0,
    explanation: "El Complemento Directo de persona se introduce con «a», pero se reconoce porque se pronominaliza por «lo/la/los/las» y se transforma en sujeto paciente en pasiva."
  },
  {
    id: "2eso_len_068",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "En la oración «Dejaron la habitación impecable después del trabajo», ¿qué función sintáctica desempeña «impecable»?",
    options: [
      "Atributo",
      "Complemento Predicativo del Complemento Directo",
      "Complemento de Régimen Verbal",
      "Complemento Circunstancial de Modo"
    ],
    correctIndex: 1,
    explanation: "«Impecable» es un adjetivo que acompaña a un verbo predicativo («dejaron») y concuerda en género y número con el Complemento Directo («la habitación»), por lo que es Complemento Predicativo."
  },
  {
    id: "2eso_len_069",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "En «Aplazaron la excursión por la fuerte tormenta», ¿qué tipo de complemento circunstancial es «por la fuerte tormenta»?",
    options: [
      "Complemento Circunstancial de Instrumento",
      "Complemento Circunstancial de Compañía",
      "Complemento Circunstancial de Causa",
      "Complemento Circunstancial de Finalidad"
    ],
    correctIndex: 2,
    explanation: "«Por la fuerte tormenta» expresa el motivo o razón por la que se aplazó la excursión; responde a «¿por qué?» y es un CC de Causa."
  },
  {
    id: "2eso_len_070",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "¿Qué tipo de complemento circunstancial es «con sus compañeros de equipo» en «Daniel entrenó con sus compañeros de equipo»?",
    options: [
      "Complemento Circunstancial de Modo",
      "Complemento Circunstancial de Instrumento",
      "Complemento Circunstancial de Cantidad",
      "Complemento Circunstancial de Compañía"
    ],
    correctIndex: 3,
    explanation: "Indica con quién realizó el sujeto la acción verbal; responde a la pregunta «¿con quién?» y constituye un CC de Compañía."
  },
  {
    id: "2eso_len_071",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "test",
    question: "¿En cuál de estas oraciones el verbo «estar» funciona como copulativo acompañado de un Atributo y NO de un Complemento Circunstancial de Lugar?",
    options: [
      "Mis abuelos están muy ilusionados con el viaje",
      "Los cuadernos están encima del escritorio",
      "La biblioteca municipal está detrás del parque",
      "Tus primas están ahora en Zaragoza"
    ],
    correctIndex: 0,
    explanation: "En «están muy ilusionados», el adjetivo expresa una cualidad o estado del sujeto y se sustituye por «lo» («lo están»), confirmando que es Atributo; en las demás oraciones expresa localización espacial."
  },
  {
    id: "2eso_len_072",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "short",
    question: "Escribe el pronombre átono que sustituye al Complemento Indirecto en «Escribí una postal a mis abuelos».",
    placeholder: "Escribe un pronombre...",
    answer: "les",
    acceptedAnswers: ["les"],
    explanation: "El Complemento Indirecto plural «a mis abuelos» se sustituye por el pronombre átono «les» («Les escribí una postal»)."
  },
  {
    id: "2eso_len_073",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "short",
    question: "En «Confío plenamente en tus palabras», ¿qué función sintáctica desempeña «en tus palabras» (nombre completo o siglas)?",
    placeholder: "Escribe la función sintáctica...",
    answer: "complemento de régimen verbal",
    acceptedAnswers: ["complemento de régimen verbal", "complemento de regimen verbal", "complemento de regimen", "crv", "creg"],
    explanation: "El verbo «confiar» exige obligatoriamente la preposición «en» («confiar en algo»), de modo que «en tus palabras» es Complemento de Régimen Verbal (CRV)."
  },
  {
    id: "2eso_len_074",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_complementos",
    type: "short",
    question: "En «Practicamos a diario para mejorar la pronunciación», ¿qué circunstancia (tiempo, causa, modo, finalidad...) expresa el complemento «para mejorar la pronunciación»?",
    placeholder: "Escribe una palabra...",
    answer: "finalidad",
    acceptedAnswers: ["finalidad", "cc de finalidad", "complemento circunstancial de finalidad", "ccf"],
    explanation: "«Para mejorar la pronunciación» indica el propósito u objetivo de la acción verbal; es un Complemento Circunstancial de Finalidad."
  },
  {
    id: "2eso_len_075",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué rasgos definen a la comedia como subgénero teatral mayor?",
    options: [
      "Protagonistas heroicos sometidos a un destino trágico y muerte final",
      "Enredos o situaciones cotidianas tratados con humor y un desenlace feliz o conciliador",
      "Poemas breves recitados sin personajes ni diálogos",
      "Representaciones mudas carentes de conflicto escénico"
    ],
    correctIndex: 1,
    explanation: "La comedia refleja defectos humanos o equívocos cotidianos en tono humorístico y busca entretener y hacer reflexionar al público con un final feliz."
  },
  {
    id: "2eso_len_076",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "En la estructura externa de una obra dramática, ¿qué marca habitualmente el cambio de una escena a otra dentro del mismo acto?",
    options: [
      "El cambio obligatorio de siglo histórico",
      "La sustitución completa del género literario",
      "La entrada o la salida de uno o varios personajes en el escenario",
      "La aparición de rima consonante en las acotaciones"
    ],
    correctIndex: 2,
    explanation: "Los actos dividen la obra en grandes bloques (a menudo con bajada de telón), mientras que cada escena cambia cuando entra o sale un personaje."
  },
  {
    id: "2eso_len_077",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "Al realizar el cómputo silábico de un verso castellano, ¿qué ajuste debe aplicarse cuando la última palabra del verso es esdrújula?",
    options: [
      "Se suman dos sílabas métricas",
      "Se suma una sílaba métrica",
      "No se realiza ninguna modificación",
      "Se resta una sílaba métrica"
    ],
    correctIndex: 3,
    explanation: "Por la ley del acento final, si el verso termina en palabra aguda se suma una sílaba, si es llana queda igual y si es esdrújula se resta una sílaba."
  },
  {
    id: "2eso_len_078",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué tipo de rima comparten las palabras finales «viento» y «cielo» en un poema?",
    options: [
      "Rima asonante, porque solo coinciden las vocales a partir de la última vocal tónica (e - o)",
      "Rima consonante, porque coinciden todas las letras desde la primera sílaba",
      "Verso libre, porque no existe coincidencia vocálica alguna",
      "Rima interna, porque ambas palabras son esdrújulas"
    ],
    correctIndex: 0,
    explanation: "En «viento» y «cielo», a partir de la tónica solo coinciden las vocales «e» y «o», no las consonantes; eso define la rima asonante."
  },
  {
    id: "2eso_len_079",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué composición poética tradicional española consiste en una serie indefinida de versos octosílabos con rima asonante en los pares y los impares sueltos?",
    options: [
      "El terceto encadenado",
      "El romance",
      "La lira",
      "La décima espinela"
    ],
    correctIndex: 1,
    explanation: "El romance es una forma métrica emblemática de la tradición hispánica formada por tiradas ilimitadas de octosílabos (– a – a – a...)."
  },
  {
    id: "2eso_len_080",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "test",
    question: "¿Qué figura retórica destaca en los versos de Miguel Hernández «Temprano levantó la muerte el vuelo, / temprano madrugó la madrugada, / temprano estás rodando por el suelo»?",
    options: [
      "Antítesis",
      "Onomatopeya",
      "Anáfora",
      "Metonimia"
    ],
    correctIndex: 2,
    explanation: "La anáfora consiste en la repetición intencionada de una o varias palabras («temprano») al comienzo de varios versos o enunciados sucesivos."
  },
  {
    id: "2eso_len_081",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "short",
    question: "¿Cómo se llama el recurso literario que atribuye cualidades o acciones humanas a seres inanimados, animales o ideas (por ejemplo, «el río lloraba en silencio»)?",
    placeholder: "Escribe una palabra...",
    answer: "personificación",
    acceptedAnswers: ["personificación", "personificacion", "prosopopeya"],
    explanation: "La personificación (o prosopopeya) otorga rasgos, sentimientos o conductas humanas a realidades no humanas."
  },
  {
    id: "2eso_len_082",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_generos",
    type: "short",
    question: "¿Cómo se denominan en métrica española los versos que tienen ocho sílabas métricas o menos?",
    placeholder: "Escribe dos palabras...",
    answer: "arte menor",
    acceptedAnswers: ["arte menor", "versos de arte menor", "de arte menor"],
    explanation: "Los versos de hasta ocho sílabas se clasifican como de arte menor (su rima se señala con letras minúsculas), mientras que los de nueve o más son de arte mayor."
  },
  {
    id: "2eso_len_083",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Cuál de las siguientes oraciones es reflexiva (el sujeto ejecuta y recibe la acción sobre sí mismo)?",
    options: [
      "Los vecinos se quejaron del ruido nocturno",
      "Se inauguró la exposición ayer por la tarde",
      "Pablo y Sara se abrazaron al terminar el partido",
      "Andrea se peina despacio frente al espejo"
    ],
    correctIndex: 3,
    explanation: "En «Andrea se peina (a sí misma)», el pronombre «se» desempeña función de complemento directo y señala que la acción recae sobre el propio sujeto."
  },
  {
    id: "2eso_len_084",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "Según la actitud del hablante, ¿qué modalidad presenta la oración «Quizá lleguen antes de las ocho»?",
    options: [
      "Dubitativa",
      "Exhortativa",
      "Exclamativa",
      "Interrogativa directa"
    ],
    correctIndex: 0,
    explanation: "Las oraciones dubitativas expresan duda o posibilidad y suelen encabezarse por adverbios como «quizá», «tal vez» o «acaso» acompañados a menudo de subjuntivo."
  },
  {
    id: "2eso_len_085",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Cuál de los siguientes enunciados contiene una oración interrogativa indirecta?",
    options: [
      "¿A qué hora sale el autobús hacia Segovia?",
      "Dime dónde has guardado las llaves del trastero",
      "¡Qué rápido ha pasado el trimestre!",
      "Cierra la ventana porque hace corriente"
    ],
    correctIndex: 1,
    explanation: "Las interrogativas indirectas formulan una pregunta integrada dentro de otra oración, sin signos de interrogación, aunque conservan la tilde en el interrogativo («dónde»)."
  },
  {
    id: "2eso_len_086",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Qué diferencia sintáctica distingue la oración impersonal refleja «Se duerme bien en la montaña» de la pasiva refleja «Se venden bicicletas usadas»?",
    options: [
      "La impersonal refleja lleva siempre un complemento agente con «por»",
      "La pasiva refleja solo puede conjugarse en futuro simple",
      "La pasiva refleja posee un sujeto paciente concordado («bicicletas usadas»), mientras que la impersonal refleja carece de sujeto y va siempre en 3.ª persona singular",
      "Ambas construcciones son exactamente equivalentes y carecen de sujeto"
    ],
    correctIndex: 2,
    explanation: "En «Se venden bicicletas usadas», «bicicletas usadas» concuerda en plural con «venden» (sujeto paciente); en «Se duerme bien», no existe sujeto posible."
  },
  {
    id: "2eso_len_087",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "Identifica el enunciado cuyo verbo principal lleva Complemento Directo (constituyendo así una oración transitiva):",
    options: [
      "Los excursionistas caminaron durante cuatro horas",
      "El tren llegó puntualmente a la estación",
      "Aquella planta creció rápidamente en primavera",
      "El mecánico reparó el pinchazo en diez minutos"
    ],
    correctIndex: 3,
    explanation: "Una oración es transitiva cuando su verbo lleva Complemento Directo; en este caso, «el pinchazo» («Lo reparó en diez minutos»)."
  },
  {
    id: "2eso_len_088",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "test",
    question: "¿Por qué la oración «Llegaron muy pronto al auditorio» NO es una oración impersonal?",
    options: [
      "Porque posee un sujeto omitido o elíptico («ellos/ellas») reconocible por la desinencia verbal",
      "Porque contiene un verbo meteorológico en plural",
      "Porque lleva un complemento circunstancial de lugar",
      "Porque no tiene signo de interrogación"
    ],
    correctIndex: 0,
    explanation: "Las oraciones impersonales carecen por completo de sujeto gramatical; cuando el sujeto no está escrito pero se deduce de la persona y número del verbo, es un sujeto omitido."
  },
  {
    id: "2eso_len_089",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "short",
    question: "Según la actitud del hablante, ¿qué modalidad tiene la oración «Mañana se inaugura la feria del libro», que simplemente afirma un hecho?",
    placeholder: "Escribe una palabra...",
    answer: "enunciativa",
    acceptedAnswers: ["enunciativa", "enunciativa afirmativa", "declarativa", "aseverativa"],
    explanation: "Las oraciones enunciativas (afirmativas o negativas) informan objetivamente de un hecho o idea."
  },
  {
    id: "2eso_len_090",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "short",
    question: "En la oración pasiva refleja «Se reparan bicicletas», escribe la palabra que desempeña la función de sujeto paciente.",
    placeholder: "Escribe una palabra...",
    answer: "bicicletas",
    acceptedAnswers: ["bicicletas"],
    explanation: "«Bicicletas» concuerda en plural con el verbo «reparan» y recibe la acción verbal, por lo que es el sujeto paciente."
  },
  {
    id: "2eso_len_091",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_clasificacion_oracion",
    type: "short",
    question: "Según la naturaleza del predicado, ¿qué tipo de oración (opuesta a copulativa) es «Los estudiantes resolvieron el acertijo»?",
    placeholder: "Escribe una palabra...",
    answer: "predicativa",
    acceptedAnswers: ["predicativa", "oracion predicativa", "predicativa activa", "predicativa activa transitiva"],
    explanation: "El verbo «resolver» posee significado léxico pleno y forma un predicado verbal, lo que clasifica la oración como predicativa."
  },
  {
    id: "2eso_len_092",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿Qué caracteriza a una jerga profesional, como la utilizada por médicos, arquitectos o juristas?",
    options: [
      "El uso exclusivo de vulgarismos y faltas de concordancia",
      "El empleo de un léxico técnico y específico propio de una disciplina para comunicarse con precisión",
      "La pronunciación característica de una sola comarca rural",
      "La desaparición total de las normas ortográficas del idioma"
    ],
    correctIndex: 1,
    explanation: "Las jergas profesionales son variedades de grupo basadas en tecnicismos especializados que facilitan la exactitud comunicativa dentro de un oficio o ciencia."
  },
  {
    id: "2eso_len_093",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿En cuál de las siguientes oraciones están correctamente escritas las palabras homófonas «haya», «halla» o «allá»?",
    options: [
      "Espero que aya terminado su maqueta a tiempo",
      "El tesoro se haya escondido bajo aquel árbol",
      "Espero que haya llegado bien y se halle contento allá en Bilbao",
      "No creo que halla suficiente sitio para todos"
    ],
    correctIndex: 2,
    explanation: "«Haya» es forma del verbo haber, «halla/halle» procede del verbo hallar (encontrar) y «allá» es un adverbio de lugar."
  },
  {
    id: "2eso_len_094",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿Qué oración distingue correctamente las formas «hecho» y «echo»?",
    options: [
      "Todavía no he echo los deberes de geografía",
      "Cada mañana hecho un poco de aceite sobre la tostada",
      "Aquel echo histórico ocurrió en el siglo XVI",
      "Ya he hecho la maleta y ahora echo las llaves en la mochila"
    ],
    correctIndex: 3,
    explanation: "«Hecho» (con h) es el participio del verbo hacer y también un sustantivo; «echo» (sin h) corresponde al presente del verbo echar."
  },
  {
    id: "2eso_len_095",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿Cómo se organiza la información en la estructura de pirámide invertida característica de la noticia periodística?",
    options: [
      "Los datos más relevantes aparecen al principio (titular y entradilla) y los detalles secundarios se desarrollan progresivamente después",
      "El suceso principal se oculta hasta la última línea para mantener el suspense",
      "Se ordenan los hechos únicamente por orden alfabético de los protagonistas",
      "Se mezclan primero las opiniones personales del periodista y al final el titular"
    ],
    correctIndex: 0,
    explanation: "La pirámide invertida jerarquiza la noticia de mayor a menor interés informativo para que el lector comprenda lo esencial desde el primer momento."
  },
  {
    id: "2eso_len_096",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿Qué género periodístico mixto combina la narración cronológica de hechos de actualidad con la interpretación personal de un periodista testigo (por ejemplo, un corresponsal)?",
    options: [
      "El anuncio publicitario",
      "La crónica",
      "La nota breve de agencia",
      "La carta al director"
    ],
    correctIndex: 1,
    explanation: "La crónica es un género híbrido entre información y opinión: informa de un acontecimiento reciente desde el lugar de los hechos aportando el estilo y la valoración de su autor."
  },
  {
    id: "2eso_len_097",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "test",
    question: "¿Cuál de las siguientes oraciones aplica de forma totalmente correcta la tilde diacrítica en los monosílabos?",
    options: [
      "Tu sabes que el libro es para mi y no para el",
      "Si quieres, te preparo un te caliente para ti",
      "Sé que tú prefieres el té verde, mas él prefiere café",
      "Dile que me de más tiempo porque aun no se la respuesta"
    ],
    correctIndex: 2,
    explanation: "Llevan tilde diacrítica «sé» (verbo saber), «tú» y «él» (pronombres personales) y «té» (infusión); en cambio, «el» (artículo) y «mas» (conjunción equivalente a «pero») se escriben sin tilde."
  },
  {
    id: "2eso_len_098",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "short",
    question: "Completa el hueco con «echo» o «hecho»: «Siempre ___ el cartón en el contenedor azul».",
    placeholder: "Escribe una palabra...",
    answer: "echo",
    acceptedAnswers: ["echo"],
    explanation: "Se trata de la primera persona del presente de indicativo del verbo «echar», que se escribe sin «h»."
  },
  {
    id: "2eso_len_099",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "short",
    question: "¿Cómo se llama el párrafo inicial breve de una noticia que resume lo esencial respondiendo a quién, qué, cuándo, dónde y por qué?",
    placeholder: "Escribe una palabra...",
    answer: "entradilla",
    acceptedAnswers: ["entradilla", "la entradilla", "lead", "el lead"],
    explanation: "La entradilla (o lead) condensa los datos fundamentales de la noticia justo debajo del titular."
  },
  {
    id: "2eso_len_100",
    courseId: "2eso",
    subjectId: "lengua",
    topicId: "l2_variedades",
    type: "short",
    question: "Completa el hueco con «porque», «porqué», «por qué» o «por que»: «Explícame ___ decidiste cambiar el proyecto».",
    placeholder: "Escribe la forma correcta...",
    answer: "por qué",
    acceptedAnswers: ["por qué", "por que"],
    explanation: "«Por qué» (separado y con tilde) introduce preguntas directas e indirectas, como en este enunciado interrogativo indirecto."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · MATEMÁTICAS (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_mat_051",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "Dos semáforos coinciden en rojo a las 12:00. Uno se pone en rojo cada 45 segundos y el otro cada 60 segundos. ¿A qué hora volverán a coincidir por primera vez?",
    options: [
      "A las 12:02",
      "A las 12:03",
      "A las 12:04",
      "A las 12:15"
    ],
    correctIndex: 1,
    explanation: "Factorizando 45 = 3² · 5 y 60 = 2² · 3 · 5, su m.c.m. es 2² · 3² · 5 = 180 segundos, que equivalen exactamente a 3 minutos (12:03)."
  },
  {
    id: "2eso_mat_052",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "Queremos cortar dos listones de madera de 84 cm y 126 cm en trozos iguales de la mayor longitud posible sin desperdiciar nada. ¿Cuánto medirá cada trozo?",
    options: [
      "42 cm",
      "21 cm",
      "14 cm",
      "63 cm"
    ],
    correctIndex: 0,
    explanation: "Como 84 = 2² · 3 · 7 y 126 = 2 · 3² · 7, el máximo común divisor es 2 · 3 · 7 = 42 cm."
  },
  {
    id: "2eso_mat_053",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "¿Cuál es el valor numérico de la expresión (−7)⁰ − 5⁰ + (−1)¹⁵?",
    options: [
      "1",
      "−3",
      "−1",
      "−13"
    ],
    correctIndex: 2,
    explanation: "Todo número distinto de cero elevado a 0 vale 1: (−7)⁰ = 1 y 5⁰ = 1. Además (−1)¹⁵ = −1 por ser exponente impar. Así, 1 − 1 + (−1) = −1."
  },
  {
    id: "2eso_mat_054",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "Aplicando las propiedades de las potencias, ¿a qué número equivale (12⁴ : 4⁴) · 3⁻²?",
    options: [
      "27",
      "3",
      "1/9",
      "9"
    ],
    correctIndex: 3,
    explanation: "Dividiendo potencias del mismo exponente se obtiene (12 : 4)⁴ = 3⁴; al multiplicar por 3⁻² se suman exponentes: 3⁴⁻² = 3² = 9."
  },
  {
    id: "2eso_mat_055",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "¿Cuál es el resultado de calcular √(16 · 81) − √100?",
    options: [
      "26",
      "36",
      "18",
      "87"
    ],
    correctIndex: 0,
    explanation: "La raíz de un producto es el producto de las raíces: √16 · √81 = 4 · 9 = 36. Al restar √100 = 10 se obtiene 36 − 10 = 26."
  },
  {
    id: "2eso_mat_056",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "test",
    question: "Calcula respetando la jerarquía de operaciones: −2 · [5 − 3 · (2 − 6)] + (−4)².",
    options: [
      "−50",
      "−18",
      "30",
      "14"
    ],
    correctIndex: 1,
    explanation: "Primero el paréntesis: 2 − 6 = −4; después 5 − 3 · (−4) = 5 + 12 = 17; luego −2 · 17 = −34; finalmente (−4)² = 16 y −34 + 16 = −18."
  },
  {
    id: "2eso_mat_057",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "short",
    question: "Calcula el mínimo común múltiplo (m.c.m.) de 12 y 20.",
    placeholder: "Escribe un número...",
    answer: "60",
    acceptedAnswers: ["60"],
    explanation: "Como 12 = 2² · 3 y 20 = 2² · 5, tomamos factores comunes y no comunes con mayor exponente: 2² · 3 · 5 = 60."
  },
  {
    id: "2eso_mat_058",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_enteros_potencias",
    type: "short",
    question: "Calcula el resultado entero de: 2⁵ : 2³ + (−3)².",
    placeholder: "Escribe un número...",
    answer: "13",
    acceptedAnswers: ["13"],
    explanation: "Al dividir potencias de la misma base se restan exponentes: 2⁵⁻³ = 2² = 4; como (−3)² = 9, resulta 4 + 9 = 13."
  },
  {
    id: "2eso_mat_059",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "¿Cuál de las siguientes fracciones irreducibles corresponde a un número decimal exacto?",
    options: [
      "5/12",
      "4/15",
      "7/40",
      "2/7"
    ],
    correctIndex: 2,
    explanation: "Una fracción irreducible genera un decimal exacto cuando su denominador solo tiene factores primos 2 y/o 5. Como 40 = 2³ · 5, 7/40 = 0,175 es decimal exacto."
  },
  {
    id: "2eso_mat_060",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "Un aljibe contiene 360 litros de agua. Por la mañana se gastan 2/5 del total y por la tarde 1/3 de lo que quedaba. ¿Cuántos litros quedan al final del día?",
    options: [
      "96 litros",
      "216 litros",
      "120 litros",
      "144 litros"
    ],
    correctIndex: 3,
    explanation: "Por la mañana se gastan (2/5) · 360 = 144 L, quedando 216 L. Por la tarde se gasta (1/3) · 216 = 72 L, de modo que al final quedan 216 − 72 = 144 litros."
  },
  {
    id: "2eso_mat_061",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "Cuatro impresoras trabajando 3 horas al día producen 600 folletos. ¿Cuántos folletos producirán 6 impresoras trabajando 5 horas al día al mismo ritmo?",
    options: [
      "1 500 folletos",
      "1 000 folletos",
      "1 200 folletos",
      "900 folletos"
    ],
    correctIndex: 0,
    explanation: "Cada impresora produce 600 : (4 · 3) = 50 folletos por hora. Por tanto, 6 impresoras durante 5 horas producirán 6 · 5 · 50 = 1 500 folletos."
  },
  {
    id: "2eso_mat_062",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "Se reparte una subvención de 250 € entre dos grupos de forma inversamente proporcional a sus faltas de puntualidad: 2 faltas el grupo A y 3 faltas el grupo B. ¿Cuánto recibe el grupo A?",
    options: [
      "100 €",
      "150 €",
      "125 €",
      "175 €"
    ],
    correctIndex: 1,
    explanation: "Repartir inversamente a 2 y 3 equivale a repartir directamente a 1/2 y 1/3 (es decir, 3/6 y 2/6). La suma es 5 partes: cada parte son 50 €, por lo que el grupo A recibe 3 · 50 = 150 €."
  },
  {
    id: "2eso_mat_063",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "¿Qué interés simple producen 2 500 € colocados al 4 % de rédito anual durante 3 años?",
    options: [
      "100 €",
      "250 €",
      "300 €",
      "400 €"
    ],
    correctIndex: 2,
    explanation: "Mediante la fórmula del interés simple I = (C · r · t) / 100 = (2 500 · 4 · 3) / 100 = 300 €."
  },
  {
    id: "2eso_mat_064",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "test",
    question: "La cuota mensual de una actividad deportiva subió de 40 € a 46 €. ¿Qué porcentaje aumentó?",
    options: [
      "6 %",
      "12 %",
      "20 %",
      "15 %"
    ],
    correctIndex: 3,
    explanation: "La subida es de 6 € sobre un precio inicial de 40 €: (6 / 40) · 100 = 0,15 · 100 = 15 %."
  },
  {
    id: "2eso_mat_065",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "short",
    question: "Escribe la fracción irreducible equivalente al número decimal exacto 0,35 (en formato a/b).",
    placeholder: "Ejemplo: 3/4",
    answer: "7/20",
    acceptedAnswers: ["7/20"],
    explanation: "0,35 = 35/100; dividiendo numerador y denominador entre 5 se obtiene la fracción irreducible 7/20."
  },
  {
    id: "2eso_mat_066",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_racionales",
    type: "short",
    question: "Un grifo vierte 45 litros de agua en 3 minutos con caudal constante. ¿Cuántos litros verterá en 7 minutos?",
    placeholder: "Escribe un número...",
    answer: "105",
    acceptedAnswers: ["105", "105 litros", "105 l"],
    explanation: "Son magnitudes directamente proporcionales: en 1 minuto vierte 45 : 3 = 15 litros, así que en 7 minutos verterá 15 · 7 = 105 litros."
  },
  {
    id: "2eso_mat_067",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "¿Qué polinomio se obtiene al desarrollar la identidad notable (2x + 5)²?",
    options: [
      "4x² + 20x + 25",
      "4x² + 25",
      "2x² + 10x + 25",
      "4x² + 10x + 25"
    ],
    correctIndex: 0,
    explanation: "Aplicando (a + b)² = a² + 2ab + b²: (2x)² + 2 · (2x) · 5 + 5² = 4x² + 20x + 25."
  },
  {
    id: "2eso_mat_068",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "Utilizando las identidades notables a la inversa, ¿cómo se factoriza el binomio 9x² − 16?",
    options: [
      "(3x − 4)²",
      "(3x + 4)(3x − 4)",
      "(9x + 4)(x − 4)",
      "(3x + 8)(3x − 2)"
    ],
    correctIndex: 1,
    explanation: "9x² − 16 es una diferencia de cuadrados: (3x)² − 4² = (3x + 4)(3x − 4)."
  },
  {
    id: "2eso_mat_069",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "¿Cuál es el cociente al dividir el polinomio (15x⁴ − 10x³ + 5x²) entre el monomio 5x²?",
    options: [
      "3x² − 2x",
      "3x⁶ − 2x⁵ + x⁴",
      "3x² − 2x + 1",
      "10x² − 5x + 1"
    ],
    correctIndex: 2,
    explanation: "Dividiendo cada término entre 5x²: 15x⁴/(5x²) = 3x², −10x³/(5x²) = −2x y 5x²/(5x²) = +1."
  },
  {
    id: "2eso_mat_070",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "¿Qué expresión algebraica traduce correctamente «el cuadrado de la diferencia entre el triple de un número x y cuatro»?",
    options: [
      "3x² − 4",
      "3(x − 4)²",
      "3x² − 4²",
      "(3x − 4)²"
    ],
    correctIndex: 3,
    explanation: "Primero se forma la diferencia entre el triple del número (3x) y 4, es decir (3x − 4), y luego se eleva todo el binomio al cuadrado: (3x − 4)²."
  },
  {
    id: "2eso_mat_071",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "test",
    question: "Al operar y reducir términos semejantes en 4x(x − 2) − 2(x² − 3x + 1), ¿qué expresión resulta?",
    options: [
      "2x² − 2x − 2",
      "2x² − 14x − 2",
      "6x² − 2x + 2",
      "2x² − 5x − 2"
    ],
    correctIndex: 0,
    explanation: "Desarrollando los paréntesis: 4x² − 8x − 2x² + 6x − 2. Agrupando monomios semejantes resulta 2x² − 2x − 2."
  },
  {
    id: "2eso_mat_072",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "short",
    question: "¿Cuál es el término independiente del polinomio Q(x) = 3x⁴ − 5x² + 2x − 8?",
    placeholder: "Escribe un número entero...",
    answer: "-8",
    acceptedAnswers: ["-8", "−8"],
    explanation: "El término independiente es el monomio de grado cero (el que no va multiplicado por la variable x), conservando su signo: −8."
  },
  {
    id: "2eso_mat_073",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "short",
    question: "Al desarrollar la identidad notable (x + 6)², ¿cuál es el coeficiente que acompaña a x?",
    placeholder: "Escribe un número...",
    answer: "12",
    acceptedAnswers: ["12"],
    explanation: "Como (x + 6)² = x² + 2 · x · 6 + 6² = x² + 12x + 36, el coeficiente del término de grado 1 es 12."
  },
  {
    id: "2eso_mat_074",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_polinomios",
    type: "short",
    question: "Dado el polinomio P(x) = x² − 4x + 7, calcula su valor numérico para x = 3.",
    placeholder: "Escribe un número...",
    answer: "4",
    acceptedAnswers: ["4"],
    explanation: "Sustituyendo x = 3: P(3) = 3² − 4 · 3 + 7 = 9 − 12 + 7 = 4."
  },
  {
    id: "2eso_mat_075",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "Hoy un padre tiene 42 años y su hija tiene 12 años. ¿Dentro de cuántos años la edad del padre será exactamente el doble que la de su hija?",
    options: [
      "Dentro de 15 años",
      "Dentro de 18 años",
      "Dentro de 20 años",
      "Dentro de 12 años"
    ],
    correctIndex: 1,
    explanation: "Planteando 42 + x = 2(12 + x) resulta 42 + x = 24 + 2x, de donde x = 18 años (tendrán 60 y 30 años)."
  },
  {
    id: "2eso_mat_076",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuál es la solución de la ecuación de segundo grado x² − 8x + 16 = 0?",
    options: [
      "x = 4 y x = −4",
      "No tiene solución real",
      "Una única solución doble: x = 4",
      "x = 8 y x = 2"
    ],
    correctIndex: 2,
    explanation: "El discriminante es Δ = (−8)² − 4 · 1 · 16 = 64 − 64 = 0, por lo que existe una única solución doble: x = 8 / 2 = 4 (también visible como (x − 4)² = 0)."
  },
  {
    id: "2eso_mat_077",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuáles son las soluciones de la ecuación completa 2x² − 7x + 3 = 0?",
    options: [
      "x = −3 y x = −1/2",
      "x = 3 y x = 2",
      "x = 6 y x = 1",
      "x = 3 y x = 1/2"
    ],
    correctIndex: 3,
    explanation: "Aplicando la fórmula cuadrática: x = (7 ± √(49 − 24)) / 4 = (7 ± 5) / 4, que proporciona x₁ = 12/4 = 3 y x₂ = 2/4 = 1/2."
  },
  {
    id: "2eso_mat_078",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "¿Cuántas soluciones reales posee la ecuación de segundo grado incompleta x² + 9 = 0?",
    options: [
      "Ninguna solución real, porque x² = −9 no puede cumplirse con ningún número real",
      "Dos soluciones reales: x = 3 y x = −3",
      "Una única solución real: x = −3",
      "Infinitas soluciones reales"
    ],
    correctIndex: 0,
    explanation: "Al despejar se obtiene x² = −9; como el cuadrado de todo número real es mayor o igual que cero, la ecuación carece de soluciones reales."
  },
  {
    id: "2eso_mat_079",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "Aplicando el método de sustitución, halla los valores de x e y que satisfacen simultáneamente 3x + 2y = 16 e y = 2x − 6.",
    options: [
      "x = 2, y = 5",
      "x = 4, y = 2",
      "x = 6, y = −1",
      "x = 3, y = 0"
    ],
    correctIndex: 1,
    explanation: "Sustituyendo y = 2x − 6 en la primera ecuación: 3x + 2(2x − 6) = 16 → 7x − 12 = 16 → 7x = 28 → x = 4; entonces y = 2 · 4 − 6 = 2."
  },
  {
    id: "2eso_mat_080",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "test",
    question: "En un garaje hay 25 vehículos entre coches (4 ruedas) y motocicletas (2 ruedas). Si se cuentan 80 ruedas en total, ¿cuántos coches hay?",
    options: [
      "10 coches",
      "20 coches",
      "15 coches",
      "12 coches"
    ],
    correctIndex: 2,
    explanation: "Con el sistema c + m = 25 y 4c + 2m = 80 (es decir, 2c + m = 40), restando ambas ecuaciones resulta c = 15 coches y m = 10 motocicletas."
  },
  {
    id: "2eso_mat_081",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "short",
    question: "Despeja la incógnita x en la igualdad con paréntesis 4(x − 2) = 2x + 6.",
    placeholder: "Escribe un número...",
    answer: "7",
    acceptedAnswers: ["7", "x=7", "x = 7"],
    explanation: "Desarrollando el paréntesis: 4x − 8 = 2x + 6 → 2x = 14 → x = 7."
  },
  {
    id: "2eso_mat_082",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_ecuaciones",
    type: "short",
    question: "Calcula el valor del discriminante (Δ = b² − 4ac) de la ecuación x² + 5x + 4 = 0.",
    placeholder: "Escribe un número...",
    answer: "9",
    acceptedAnswers: ["9"],
    explanation: "Con a = 1, b = 5 y c = 4, el discriminante vale Δ = 5² − 4 · 1 · 4 = 25 − 16 = 9."
  },
  {
    id: "2eso_mat_083",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "¿Cuánto mide la diagonal de un rectángulo cuyos lados miden 8 cm y 15 cm?",
    options: [
      "23 cm",
      "16 cm",
      "19 cm",
      "17 cm"
    ],
    correctIndex: 3,
    explanation: "La diagonal es la hipotenusa de un triángulo rectángulo de catetos 8 cm y 15 cm: d = √(8² + 15²) = √(64 + 225) = √289 = 17 cm."
  },
  {
    id: "2eso_mat_084",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Un triángulo tiene lados de 7 cm, 24 cm y 25 cm. Comprobando la relación entre los cuadrados de sus lados, ¿qué tipo de triángulo es?",
    options: [
      "Triángulo rectángulo, porque 7² + 24² = 25²",
      "Triángulo obtusángulo, porque 7² + 24² < 25²",
      "Triángulo acutángulo, porque 7² + 24² > 25²",
      "Triángulo equilátero, porque todos sus ángulos son iguales"
    ],
    correctIndex: 0,
    explanation: "Como 7² + 24² = 49 + 576 = 625 y 25² = 625, se cumple el recíproco del teorema de Pitágoras: el triángulo es rectángulo."
  },
  {
    id: "2eso_mat_085",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Dos rectas secantes son cortadas por tres paralelas determinando segmentos de 4 cm y 6 cm en la primera recta. Si el segmento correspondiente al de 4 cm en la segunda mide 10 cm, ¿cuánto mide el correspondiente al de 6 cm?",
    options: [
      "12 cm",
      "15 cm",
      "18 cm",
      "16 cm"
    ],
    correctIndex: 1,
    explanation: "Por el teorema de Tales, los segmentos son proporcionales: 4 / 6 = 10 / x → x = (6 · 10) / 4 = 15 cm."
  },
  {
    id: "2eso_mat_086",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Dos cuerpos geométricos semejantes tienen razón de semejanza k = 2. Si el volumen del menor es 25 cm³, ¿cuál es el volumen del mayor?",
    options: [
      "50 cm³",
      "100 cm³",
      "200 cm³",
      "400 cm³"
    ],
    correctIndex: 2,
    explanation: "La razón entre volúmenes de cuerpos semejantes es el cubo de la razón de semejanza (k³): V' = 25 · 2³ = 25 · 8 = 200 cm³."
  },
  {
    id: "2eso_mat_087",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "¿Cuál es el volumen exacto de un cilindro circular recto de radio 4 cm y altura 7 cm?",
    options: [
      "28π cm³",
      "56π cm³",
      "196π cm³",
      "112π cm³"
    ],
    correctIndex: 3,
    explanation: "El volumen de un cilindro es V = π · r² · h = π · 4² · 7 = π · 16 · 7 = 112π cm³."
  },
  {
    id: "2eso_mat_088",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "test",
    question: "Una pirámide regular de base cuadrada tiene un lado de base de 6 cm y una altura de 10 cm. ¿Cuál es su volumen?",
    options: [
      "120 cm³",
      "360 cm³",
      "180 cm³",
      "60 cm³"
    ],
    correctIndex: 0,
    explanation: "El volumen de una pirámide es un tercio del área de la base por la altura: V = (1/3) · 6² · 10 = (1/3) · 36 · 10 = 120 cm³."
  },
  {
    id: "2eso_mat_089",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "short",
    question: "Calcula el área total en cm² de un cubo cuya arista mide 5 cm.",
    placeholder: "Escribe un número...",
    answer: "150",
    acceptedAnswers: ["150", "150 cm2", "150 cm²"],
    explanation: "Un cubo tiene 6 caras cuadradas iguales de área 5² = 25 cm² cada una, por lo que su área total es 6 · 25 = 150 cm²."
  },
  {
    id: "2eso_mat_090",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "short",
    question: "Calcula el volumen en cm³ de un prisma triangular cuya base tiene un área de 14 cm² y cuya altura mide 6 cm.",
    placeholder: "Escribe un número...",
    answer: "84",
    acceptedAnswers: ["84", "84 cm3", "84 cm³"],
    explanation: "El volumen de cualquier prisma se calcula multiplicando el área de su base por la altura: V = 14 · 6 = 84 cm³."
  },
  {
    id: "2eso_mat_091",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_semejanza",
    type: "short",
    question: "Dos triángulos son semejantes con razón de semejanza k = 2,5. Si el perímetro del menor es 16 cm, ¿cuántos centímetros mide el perímetro del mayor?",
    placeholder: "Escribe un número...",
    answer: "40",
    acceptedAnswers: ["40", "40 cm"],
    explanation: "La razón entre los perímetros de figuras semejantes coincide con la razón de semejanza k: 16 · 2,5 = 40 cm."
  },
  {
    id: "2eso_mat_092",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿Cuál de las siguientes ecuaciones corresponde a una función de proporcionalidad directa, cuya recta pasa necesariamente por el origen (0, 0)?",
    options: [
      "y = 5x + 2",
      "y = 5x",
      "y = −x + 5",
      "y = 5"
    ],
    correctIndex: 1,
    explanation: "Las funciones de proporcionalidad directa tienen la forma y = m · x (ordenada en el origen n = 0), por lo que pasan por el punto (0, 0)."
  },
  {
    id: "2eso_mat_093",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "Observando la función afín y = −0,5x + 4, ¿qué afirmación describe correctamente su comportamiento?",
    options: [
      "Es creciente porque su ordenada en el origen es positiva",
      "Es constante porque no tiene término cuadrático",
      "Es decreciente porque su pendiente m = −0,5 es negativa",
      "Pasa por el origen de coordenadas (0, 0)"
    ],
    correctIndex: 2,
    explanation: "El signo de la pendiente determina la monotonía de una recta: al ser m = −0,5 < 0, cuando aumenta x disminuye y, luego es decreciente."
  },
  {
    id: "2eso_mat_094",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿Cómo es la representación gráfica de la función constante y = 6?",
    options: [
      "Una recta vertical que pasa por x = 6",
      "Una parábola abierta hacia arriba con vértice en (0, 6)",
      "Una recta inclinada con pendiente 6 que pasa por el origen",
      "Una recta horizontal paralela al eje X con pendiente 0 que corta al eje Y en (0, 6)"
    ],
    correctIndex: 3,
    explanation: "Para cualquier valor de x la ordenada vale siempre 6, lo que produce una recta horizontal de pendiente nula a altura y = 6."
  },
  {
    id: "2eso_mat_095",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿Cuál es la pendiente (m) de la recta que pasa por los puntos P(1, 3) y Q(5, 11)?",
    options: [
      "m = 2",
      "m = 4",
      "m = 0,5",
      "m = −2"
    ],
    correctIndex: 0,
    explanation: "La pendiente entre dos puntos se obtiene como m = (y₂ − y₁) / (x₂ − x₁) = (11 − 3) / (5 − 1) = 8 / 4 = 2."
  },
  {
    id: "2eso_mat_096",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "¿Cuál de las siguientes variables estadísticas es cuantitativa discreta?",
    options: [
      "El color de ojos de los estudiantes del instituto",
      "El número de hermanos de cada alumno de la clase",
      "La estatura exacta de un deportista medida en centímetros",
      "La asignatura preferida por el alumnado de 2.º ESO"
    ],
    correctIndex: 1,
    explanation: "Una variable cuantitativa discreta toma valores numéricos aislados (generalmente números enteros contables), como el número de hermanos (0, 1, 2, 3...)."
  },
  {
    id: "2eso_mat_097",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "test",
    question: "En una encuesta realizada a 40 estudiantes, 10 eligen voleibol como deporte favorito. ¿Cuál es la frecuencia relativa de esa respuesta?",
    options: [
      "0,40",
      "0,10",
      "0,25",
      "4,00"
    ],
    correctIndex: 2,
    explanation: "La frecuencia relativa es el cociente entre la frecuencia absoluta y el número total de datos: hi = 10 / 40 = 0,25 (equivalente al 25 %)."
  },
  {
    id: "2eso_mat_098",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "short",
    question: "¿Cuál es la coordenada y del punto en el que la recta y = 3x − 7 corta al eje de ordenadas (eje Y)?",
    placeholder: "Escribe un número entero...",
    answer: "-7",
    acceptedAnswers: ["-7", "−7"],
    explanation: "El corte con el eje Y se produce cuando x = 0: y = 3 · 0 − 7 = −7 (la ordenada en el origen)."
  },
  {
    id: "2eso_mat_099",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "short",
    question: "Calcula la mediana del siguiente conjunto ordenado de seis datos: 4, 6, 8, 12, 15, 20.",
    placeholder: "Escribe un número...",
    answer: "10",
    acceptedAnswers: ["10"],
    explanation: "Cuando el número de datos es par, la mediana es la media aritmética de los dos valores centrales: (8 + 12) / 2 = 10."
  },
  {
    id: "2eso_mat_100",
    courseId: "2eso",
    subjectId: "matematicas",
    topicId: "m2_funciones",
    type: "short",
    question: "Las temperaturas máximas registradas una semana fueron 14 °C, 19 °C, 22 °C, 17 °C, 25 °C, 21 °C y 16 °C. ¿Cuál es el rango o recorrido de estos datos en °C?",
    placeholder: "Escribe un número...",
    answer: "11",
    acceptedAnswers: ["11", "11 c", "11 °c"],
    explanation: "El rango es la diferencia entre el valor máximo (25 °C) y el valor mínimo (14 °C): 25 − 14 = 11 °C."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · GEOGRAFÍA (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_geo_051",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Qué mide exactamente la tasa de mortalidad infantil (TMI) y por qué es un indicador clave del desarrollo de un país?",
    options: [
      "El número de fallecidos menores de un año por cada 1 000 nacidos vivos en un año, reflejando la calidad sanitaria y nutricional",
      "El porcentaje de personas mayores de 65 años respecto al total de la población",
      "El número total de niños escolarizados en educación primaria por cada 100 habitantes",
      "La diferencia entre los nacimientos de niños y los de niñas en un municipio"
    ],
    correctIndex: 0,
    explanation: "La tasa de mortalidad infantil relaciona las defunciones de bebés menores de un año con cada mil nacidos vivos; valores bajos indican buena atención médica, higiene y alimentación."
  },
  {
    id: "2eso_geo_052",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Qué características demográficas definen al régimen demográfico antiguo o tradicional, vigente en Europa hasta el siglo XVIII?",
    options: [
      "Natalidad muy baja, mortalidad muy baja y esperanza de vida superior a 80 años",
      "Natalidad muy elevada y mortalidad también muy elevada, con crisis de epidemias y hambrunas que provocaban un crecimiento lento",
      "Natalidad nula combinada con una fuerte inmigración masiva desde otros continentes",
      "Mortalidad casi inexistente y fecundidad por debajo de un hijo por mujer"
    ],
    correctIndex: 1,
    explanation: "En el régimen demográfico antiguo nacían muchos niños, pero la mortalidad ordinaria y las crisis periódicas (pestes, guerras, malas cosechas) mantenían el crecimiento natural muy bajo."
  },
  {
    id: "2eso_geo_053",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Por qué se produce una fuerte aceleración del crecimiento de la población durante la fase de transición demográfica?",
    options: [
      "Porque desaparecen por completo los desplazamientos entre el campo y la ciudad",
      "Porque aumenta la mortalidad mientras cae bruscamente la esperanza de vida",
      "Porque la mortalidad desciende rápidamente gracias a las mejoras médicas e higiénicas mientras la natalidad tarda más en bajar",
      "Porque se prohíbe legalmente la emigración hacia el extranjero"
    ],
    correctIndex: 2,
    explanation: "Al reducirse pronto la mortalidad (vacunas, agua potable, mejor alimentación) y mantenerse alta la natalidad durante varias décadas, la diferencia entre nacimientos y defunciones se dispara."
  },
  {
    id: "2eso_geo_054",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Qué revela una pirámide de población con forma de campana o estacionaria (base moderada y escalones centrales similares)?",
    options: [
      "Un país extremadamente joven con altísima mortalidad infantil",
      "Una población compuesta exclusivamente por menores de 15 años",
      "Un colapso demográfico inmediato con desaparición de los adultos",
      "Una población en fase madura o de crecimiento lento, con natalidad moderada y esperanza de vida creciente"
    ],
    correctIndex: 3,
    explanation: "La pirámide en campana corresponde a sociedades en las que la natalidad se ha moderado y la mortalidad ha descendido, manteniendo una base y un tronco equilibrados."
  },
  {
    id: "2eso_geo_055",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "Desde el punto de vista de la estructura económica de la población, ¿qué dos grupos integran la «población activa»?",
    options: [
      "La población ocupada (con empleo remunerado) y la población parada (en edad de trabajar que busca empleo)",
      "Únicamente los jubilados y los estudiantes menores de 16 años",
      "Solo los trabajadores del sector primario y los agricultores autónomos",
      "Todas las personas residentes en el país con independencia de su edad"
    ],
    correctIndex: 0,
    explanation: "La población activa abarca tanto a quienes desempeñan un trabajo remunerado (ocupados) como a quienes están en edad legal de trabajar y buscan empleo activamente (parados)."
  },
  {
    id: "2eso_geo_056",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "Al analizar una pirámide de población histórica, ¿qué suele explicar un entrante o muesca pronunciada en una franja concreta de edad?",
    options: [
      "Un periodo de prosperidad económica excepcional con gran aumento de nacimientos",
      "Una guerra, una gran epidemia o una crisis económica que redujo la natalidad o provocó sobremortalidad en esa generación",
      "Un error tipográfico habitual al dibujar el eje horizontal del gráfico",
      "El aumento simultáneo de la esperanza de vida en todos los grupos de edad"
    ],
    correctIndex: 1,
    explanation: "Las muescas en las pirámides reflejan generaciones vacías causadas por conflictos bélicos (como la Guerra Civil española), epidemias severas o crisis que frenaron los nacimientos."
  },
  {
    id: "2eso_geo_057",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "test",
    question: "¿Por qué en la cúspide de la mayoría de las pirámides de población (mayores de 80 años) las barras del lado femenino suelen ser más largas que las del masculino?",
    options: [
      "Porque nacen el doble de niñas que de niños cada año",
      "Porque los hombres emigran obligatoriamente al alcanzar los 75 años",
      "Porque la esperanza de vida media de las mujeres es superior a la de los hombres",
      "Porque los censos excluyen a los varones jubilados"
    ],
    correctIndex: 2,
    explanation: "Aunque nacen ligeramente más niños que niñas, la mayor esperanza de vida femenina hace que las mujeres sean mayoría en los tramos de edad más avanzados."
  },
  {
    id: "2eso_geo_058",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "short",
    question: "En una ciudad de 50 000 habitantes fallecen 450 personas en un año. ¿Cuál es su tasa bruta de mortalidad expresada en tantos por mil (‰)?",
    placeholder: "Escribe un número...",
    answer: "9",
    acceptedAnswers: ["9", "9‰", "9 ‰", "9 por mil"],
    explanation: "La tasa bruta de mortalidad se calcula como (450 / 50 000) · 1 000 = 9 ‰."
  },
  {
    id: "2eso_geo_059",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "short",
    question: "¿Cómo se llama el recuento estadístico oficial de toda la población de un país y de sus características que suele elaborarse cada diez años?",
    placeholder: "Escribe una palabra...",
    answer: "censo",
    acceptedAnswers: ["censo", "el censo", "censo de poblacion", "censo de población", "censo demografico"],
    explanation: "El censo de población es la gran operación estadística estatal periódica que recoge datos demográficos, sociales y de vivienda de todo el país."
  },
  {
    id: "2eso_geo_060",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_poblacion",
    type: "short",
    question: "¿En qué sector económico (primario, secundario o terciario) trabaja la gran mayoría de la población ocupada en los países desarrollados como España?",
    placeholder: "Escribe una palabra...",
    answer: "terciario",
    acceptedAnswers: ["terciario", "sector terciario", "servicios", "sector servicios"],
    explanation: "Las economías desarrolladas están altamente terciarizadas: más del 70 % de la población activa trabaja en comercio, sanidad, educación, transporte, turismo y otros servicios."
  },
  {
    id: "2eso_geo_061",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Qué tipo de desplazamiento de población constituyen los llamados «movimientos pendulares»?",
    options: [
      "Emigraciones definitivas de un continente a otro por motivos políticos",
      "Traslados estacionales de pastores con su ganado entre montañas y llanuras",
      "Viajes esporádicos de turismo internacional en vacaciones de verano",
      "Desplazamientos cotidianos de ida y vuelta entre el lugar de residencia y el centro de trabajo o de estudio"
    ],
    correctIndex: 3,
    explanation: "Los movimientos pendulares son traslados diarios habituales dentro de las áreas metropolitanas, sin cambio de domicilio, que generan horas punta en el transporte."
  },
  {
    id: "2eso_geo_062",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿A qué fenómeno migratorio contemporáneo hace referencia la expresión «fuga de cerebros»?",
    options: [
      "A la emigración de titulados, científicos y profesionales muy cualificados hacia países que ofrecen mejores condiciones laborales o de investigación",
      "Al traslado de población jubilada europea hacia zonas costeras soleadas",
      "Al abandono temporal de los pueblos durante las fiestas patronales",
      "Al descenso de la población escolar por baja natalidad"
    ],
    correctIndex: 0,
    explanation: "La fuga de cerebros supone la pérdida de capital humano cualificado formado en un país que emigra en busca de salarios más altos, estabilidad o recursos científicos."
  },
  {
    id: "2eso_geo_063",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Cuál suele ser uno de los principales efectos demográficos de la llegada de inmigrantes jóvenes en países receptores muy envejecidos?",
    options: [
      "El aumento inmediato de la mortalidad general por encima de la natalidad",
      "El rejuvenecimiento de la estructura demográfica, el repunte de la natalidad y la incorporación de mano de obra activa",
      "La desaparición completa de las ciudades medianas del interior",
      "La reducción drástica de la diversidad cultural en los barrios urbanos"
    ],
    correctIndex: 1,
    explanation: "Al estar integrada mayoritariamente por personas jóvenes en edad de trabajar y tener hijos, la inmigración atenúa el envejecimiento y refuerza la población activa."
  },
  {
    id: "2eso_geo_064",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "Además de factores físicos como el clima o el relieve, ¿qué factores humanos explican que ciertas regiones del mundo tengan densidades altísimas?",
    options: [
      "La presencia de desiertos cálidos y grandes altitudes superiores a 4 000 metros",
      "La ausencia total de comunicaciones ferroviarias y marítimas",
      "La antigüedad del poblamiento, el dinamismo económico-industrial y la concentración de servicios y transportes",
      "La cercanía exclusiva a los círculos polares Ártico y Antártico"
    ],
    correctIndex: 2,
    explanation: "La distribución de la población responde tanto a condiciones naturales favorables como a factores históricos y socioeconómicos (empleo, infraestructuras, servicios)."
  },
  {
    id: "2eso_geo_065",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "Según el derecho internacional y la Convención de Ginebra, ¿quién tiene la condición de persona refugiada?",
    options: [
      "Cualquier turista que prolonga su estancia vacacional en otro país",
      "Todo estudiante que participa durante un semestre en un programa universitario extranjero",
      "Un trabajador trasladado temporalmente por su empresa a otra sucursal",
      "Una persona que se ve obligada a huir de su país por temor fundado a persecución política, religiosa, étnica o por conflictos armados"
    ],
    correctIndex: 3,
    explanation: "Las personas refugiadas realizan una migración forzada para salvar su vida o su libertad y gozan de protección internacional frente a la devolución a su país de origen."
  },
  {
    id: "2eso_geo_066",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "¿Cuál de los siguientes ejemplos ilustra una migración temporal o estacional?",
    options: [
      "Trabajadores agrícolas que se desplazan dos meses cada otoño para recoger la vendimia y luego regresan a su residencia habitual",
      "Familias que venden todas sus propiedades para instalarse definitivamente en otro continente",
      "Un alumno que toma el metro cada mañana para asistir a su instituto",
      "Un grupo de excursionistas que pasa un domingo en la sierra"
    ],
    correctIndex: 0,
    explanation: "Las migraciones estacionales tienen una duración limitada y repetitiva ligada a campañas agrícolas (vendimia, aceituna, fresa) o temporadas turísticas."
  },
  {
    id: "2eso_geo_067",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "test",
    question: "En un país nacen 80 000 personas y mueren 95 000 en un año; además llegan 40 000 inmigrantes y se marchan 10 000 emigrantes. ¿Cuál es su crecimiento real?",
    options: [
      "−15 000 habitantes",
      "+15 000 habitantes",
      "+45 000 habitantes",
      "+30 000 habitantes"
    ],
    correctIndex: 1,
    explanation: "El crecimiento natural es 80 000 − 95 000 = −15 000 y el saldo migratorio es 40 000 − 10 000 = +30 000. Sumándolos, el crecimiento real es −15 000 + 30 000 = +15 000 habitantes."
  },
  {
    id: "2eso_geo_068",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "short",
    question: "Desde el punto de vista del país de origen del que sale, ¿cómo se llama la persona que abandona su país para establecerse en otro?",
    placeholder: "Escribe una palabra...",
    answer: "emigrante",
    acceptedAnswers: ["emigrante", "el emigrante", "un emigrante"],
    explanation: "La misma persona que migra es considerada emigrante en el lugar de salida e inmigrante en el lugar de llegada."
  },
  {
    id: "2eso_geo_069",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "short",
    question: "¿Qué continente alberga más de la mitad de la población total del planeta, con gigantes demográficos como India y China?",
    placeholder: "Escribe un continente...",
    answer: "Asia",
    acceptedAnswers: ["asia"],
    explanation: "Asia concentra alrededor del 59 % de la humanidad, especialmente en Asia meridional (India, Bangladés, Pakistán) y Asia oriental (China, Japón, Corea, Indonesia)."
  },
  {
    id: "2eso_geo_070",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_migraciones",
    type: "short",
    question: "Si en una región llegan 18 000 inmigrantes y se marchan 12 000 emigrantes durante un año, ¿cuál es su saldo migratorio?",
    placeholder: "Escribe un número...",
    answer: "6000",
    acceptedAnswers: ["6000", "6 000", "6.000", "+6000", "+6 000", "+6.000"],
    explanation: "El saldo migratorio es la diferencia entre inmigrantes y emigrantes: 18 000 − 12 000 = +6 000 personas."
  },
  {
    id: "2eso_geo_071",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué caracteriza a un plano urbano lineal, presente en numerosas localidades surgidas junto al Camino de Santiago o en la Ciudad Lineal de Arturo Soria?",
    options: [
      "Un trazado desordenado en laberinto rodeado de murallas circulares",
      "Una red de circunvalaciones concéntricas sin ninguna avenida principal",
      "Una forma alargada estructurada a lo largo de una vía de comunicación principal, carretera, río o costa",
      "Una cuadrícula perfecta dividida en cuatro sectores idénticos por murallas romanas"
    ],
    correctIndex: 2,
    explanation: "En el plano lineal las viviendas y edificios se disponen en hileras a ambos lados de un eje longitudinal de comunicación (camino, carretera, vía férrea o cauce fluvial)."
  },
  {
    id: "2eso_geo_072",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué rasgos definen al Distrito Central de Negocios (CBD) en las grandes metrópolis contemporáneas?",
    options: [
      "Predominio de huertas familiares y granjas ganaderas de baja densidad",
      "Viviendas unifamiliares dispersas rodeadas de bosques naturales",
      "Concentración de fábricas pesadas y refinerías petroquímicas",
      "Gran densidad de rascacielos, sedes financieras, oficinas y comercios, con alto precio del suelo y poca población residente nocturna"
    ],
    correctIndex: 3,
    explanation: "El CBD (como Manhattan en Nueva York o la City en Londres) concentra funciones terciarias de alto nivel y actividad diurna intensa, pero escasa residencia permanente."
  },
  {
    id: "2eso_geo_073",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué función cumplen las llamadas «ciudades dormitorio» en la periferia de una gran metrópoli?",
    options: [
      "Acogen principalmente función residencial para trabajadores que se desplazan cada día a la ciudad central donde se concentran los empleos",
      "Albergan únicamente museos históricos y sedes parlamentarias estatales",
      "Son núcleos deshabitados utilizados solo como almacenes agrícolas",
      "Prohíben la construcción de viviendas para destinar todo el suelo a parques industriales"
    ],
    correctIndex: 0,
    explanation: "Las ciudades dormitorio ofrecen suelo y vivienda más asequibles que el centro metropolitano, generando intensos desplazamientos pendulares diarios."
  },
  {
    id: "2eso_geo_074",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿En qué consiste el fenómeno ambiental conocido como «isla de calor urbana»?",
    options: [
      "En el enfriamiento extremo del centro de la ciudad por efecto de los edificios altos",
      "En que la temperatura en las áreas urbanas densas resulta varios grados superior a la del entorno rural cercano debido al asfalto, los edificios, el tráfico y las calefacciones",
      "En la formación de volcanes activos debajo de las metrópolis costeras",
      "En la desaparición completa de las precipitaciones en todos los continentes"
    ],
    correctIndex: 1,
    explanation: "Los materiales urbanos absorben y retienen calor solar y se suma el calor residual de vehículos, industrias y climatización, elevando las temperaturas urbanas sobre todo por la noche."
  },
  {
    id: "2eso_geo_075",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué proceso urbano se denomina «gentrificación»?",
    options: [
      "La construcción de nuevas granjas cooperativas en zonas montañosas",
      "El derribo de todos los parques urbanos para ampliar autopistas",
      "La rehabilitación y revalorización de un barrio tradicional que encarece la vivienda y acaba desplazando a sus habitantes originales de rentas más bajas",
      "La declaración de una ciudad como patrimonio natural protegido sin habitantes"
    ],
    correctIndex: 2,
    explanation: "La gentrificación transforma barrios céntricos populares en áreas de moda con alquileres altos y comercios orientados a rentas elevadas o turismo, sustituyendo al vecindario original."
  },
  {
    id: "2eso_geo_076",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "Según la función urbana predominante, ¿qué ciudad es un ejemplo clásico de ciudad diseñada principalmente con función político-administrativa?",
    options: [
      "Benidorm",
      "Venecia",
      "Detroit",
      "Brasilia"
    ],
    correctIndex: 3,
    explanation: "Brasilia fue planificada y construida ex novo (inaugurada en 1960) específicamente para ejercer como capital federal político-administrativa de Brasil, al igual que Washington D. C. o Canberra."
  },
  {
    id: "2eso_geo_077",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "test",
    question: "¿Qué contraste caracteriza el crecimiento urbano reciente en muchos países en desarrollo frente a los países desarrollados?",
    options: [
      "Un crecimiento urbano rapidísimo que a menudo supera la capacidad de las infraestructuras, generando extensos barrios informales (favelas o chabolas) en la periferia",
      "El descenso continuo de la población urbana hasta desaparecer por completo",
      "La inexistencia de ciudades que superen el millón de habitantes en Asia, África y América Latina",
      "La ausencia total de desigualdades entre el centro y la periferia urbana"
    ],
    correctIndex: 0,
    explanation: "En muchos países de África, Asia y América Latina el éxodo rural masivo y la alta natalidad producen megaciudades con grandes contrastes y barrios de autoconstrucción carentes de servicios básicos."
  },
  {
    id: "2eso_geo_078",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "short",
    question: "¿Con qué sigla de tres letras procedente del inglés se conoce el distrito central de negocios y finanzas de una gran metrópoli?",
    placeholder: "Escribe tres letras...",
    answer: "CBD",
    acceptedAnswers: ["cbd", "c.b.d.", "c.b.d"],
    explanation: "CBD corresponde a «Central Business District», el núcleo financiero y comercial de máxima accesibilidad en las grandes ciudades."
  },
  {
    id: "2eso_geo_079",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "short",
    question: "¿Cómo se llama el proceso por el cual aumenta progresivamente la proporción de habitantes de un territorio que vive en ciudades respecto al medio rural?",
    placeholder: "Escribe una palabra...",
    answer: "urbanización",
    acceptedAnswers: ["urbanización", "urbanizacion", "la urbanizacion"],
    explanation: "La urbanización mide la concentración creciente de población en núcleos urbanos; desde 2007 más de la mitad de la población mundial vive en ciudades."
  },
  {
    id: "2eso_geo_080",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_ciudades",
    type: "short",
    question: "¿Qué nombre reciben las aglomeraciones urbanas gigantescas que superan los diez millones de habitantes, como Tokio, Delhi o Ciudad de México?",
    placeholder: "Escribe una palabra...",
    answer: "megaciudades",
    acceptedAnswers: ["megaciudades", "megaciudad", "una megaciudad"],
    explanation: "La ONU define como megaciudad toda aglomeración urbana que sobrepasa los 10 millones de habitantes."
  },
  {
    id: "2eso_geo_081",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿A qué realidad territorial y demográfica alude la expresión «la España vaciada»?",
    options: [
      "Al abandono total de las islas Baleares y Canarias en verano",
      "A las amplias comarcas rurales del interior peninsular (como Soria, Teruel o Zamora) que sufren despoblación severa, densidades muy bajas y envejecimiento",
      "Al centro financiero de Madrid y Barcelona durante los días laborables",
      "A la franja costera mediterránea con mayor número de plazas hoteleras"
    ],
    correctIndex: 1,
    explanation: "Tras décadas de éxodo rural y baja natalidad, numerosas provincias del interior español presentan densidades inferiores a 15 hab./km² y pérdida continuada de servicios y población joven."
  },
  {
    id: "2eso_geo_082",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "Dentro de la red urbana española, ¿qué gran eje urbano se extiende desde Girona hasta Murcia-Cartagena destacando por su dinamismo industrial, turístico y agrícola?",
    options: [
      "El eje galaico-atlántico",
      "El eje cantábrico-asturiano",
      "El eje mediterráneo",
      "El eje pirenaico interior"
    ],
    correctIndex: 2,
    explanation: "El eje mediterráneo articula una densa cadena de ciudades y puertos (Barcelona, Tarragona, Castellón, Valencia, Alicante, Murcia) con gran peso económico y demográfico."
  },
  {
    id: "2eso_geo_083",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "Justo por debajo de Madrid y Barcelona en la jerarquía urbana española, ¿qué conjunto de ciudades actúa como grandes metrópolis regionales de segundo orden?",
    options: [
      "Soria, Teruel, Cuenca, Ávila y Segovia",
      "Ronda, Jaca, Astorga, Baeza y Trujillo",
      "Olot, Zafra, Ripoll, Tudela y Medina del Campo",
      "Valencia, Sevilla, Bilbao, Málaga y Zaragoza"
    ],
    correctIndex: 3,
    explanation: "Valencia, Sevilla, Bilbao, Málaga y Zaragoza cuentan con grandes áreas metropolitanas y funciones administrativas, industriales, universitarias y de servicios que vertebran amplias regiones."
  },
  {
    id: "2eso_geo_084",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Qué dos grandes destinos concentraron sucesivamente la emigración exterior española a finales del siglo XIX-inicios del XX y en la década de 1960?",
    options: [
      "Primero América Latina (Argentina, Cuba, México) y después Europa occidental industrializada (Alemania, Francia, Suiza)",
      "Primero Japón y Corea del Sur, y después Australia y Nueva Zelanda",
      "Primero Rusia y Finlandia, y después Sudáfrica y Egipto",
      "España nunca registró emigración exterior a lo largo de los siglos XIX y XX"
    ],
    correctIndex: 0,
    explanation: "La emigración transoceánica se dirigió principalmente a Iberoamérica hasta mediados del siglo XX, mientras que entre 1959 y 1973 predominó la emigración laboral hacia países prósperos de Europa occidental."
  },
  {
    id: "2eso_geo_085",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Cómo se reparte la densidad de población en el continente europeo?",
    options: [
      "Se concentra sobre todo en las regiones árticas de Islandia y el norte de Noruega",
      "Presenta máximas densidades en Europa central y occidental (Benelux, valle del Rin, norte de Italia, Inglaterra) y mínimos en las frías regiones septentrionales",
      "Es completamente uniforme en todos los países europeos con exactamente 100 hab./km²",
      "Se concentra exclusivamente en las cumbres de los Alpes y los Cárpatos"
    ],
    correctIndex: 1,
    explanation: "Las zonas templadas, llanas y fuertemente industrializadas y urbanizadas del eje central-occidental europeo superan los 300-400 hab./km², frente a las bajas densidades del norte nórdico."
  },
  {
    id: "2eso_geo_086",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿En qué se diferencia en España el padrón municipal respecto al censo de población?",
    options: [
      "El padrón solo registra a los turistas extranjeros y se publica cada cincuenta años",
      "El padrón es una encuesta anónima voluntaria sin validez administrativa",
      "El padrón es un registro administrativo gestionado por cada Ayuntamiento que se actualiza continuamente y acredita la residencia en el municipio",
      "No existe ninguna diferencia: ambos documentos los elabora la Unión Europea cada mes"
    ],
    correctIndex: 2,
    explanation: "Mientras el censo es una gran operación estadística estatal periódica del INE, el padrón municipal registra de forma continua a todos los vecinos residentes en cada municipio."
  },
  {
    id: "2eso_geo_087",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "test",
    question: "¿Qué rasgo caracteriza al área metropolitana de Madrid dentro del territorio español?",
    options: [
      "Es una pequeña localidad rural aislada sin conexión ferroviaria con el resto de la península",
      "Carece de municipios vecinos de más de 50 000 habitantes",
      "Se desarrolla exclusivamente a lo largo de la costa atlántica",
      "Articula una gran corona de municipios poblados (como Móstoles, Alcalá de Henares, Fuenlabrada, Leganés o Getafe) unidos a la capital por redes radiales de transporte"
    ],
    correctIndex: 3,
    explanation: "Madrid constituye la mayor área metropolitana de España (más de 6,5 millones de habitantes en su región funcional), con una intensa red radial de autovías, Metro y Cercanías."
  },
  {
    id: "2eso_geo_088",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "short",
    question: "¿Cuál es el segundo municipio más poblado de España y capital de la comunidad autónoma de Cataluña?",
    placeholder: "Escribe una ciudad...",
    answer: "Barcelona",
    acceptedAnswers: ["barcelona"],
    explanation: "Barcelona supera el millón seiscientos mil habitantes en su municipio y encabeza la segunda mayor área metropolitana de España."
  },
  {
    id: "2eso_geo_089",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "short",
    question: "¿Qué ciudad belga es considerada la capital política de la Unión Europea por albergar las sedes principales de la Comisión Europea y del Consejo?",
    placeholder: "Escribe una ciudad...",
    answer: "Bruselas",
    acceptedAnswers: ["bruselas"],
    explanation: "Bruselas acoge las principales instituciones ejecutivas y administrativas de la Unión Europea, así como parte de la actividad del Parlamento Europeo."
  },
  {
    id: "2eso_geo_090",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_europa_espana",
    type: "short",
    question: "¿Cómo se llama el registro administrativo gestionado por cada Ayuntamiento español donde constan todos los vecinos que residen habitualmente en ese municipio?",
    placeholder: "Escribe una palabra...",
    answer: "padrón",
    acceptedAnswers: ["padrón", "padron", "padron municipal", "padrón municipal", "el padron", "el padron municipal"],
    explanation: "El padrón municipal de habitantes se mantiene actualizado de forma permanente y permite el acceso a servicios públicos municipales y autonómicos."
  },
  {
    id: "2eso_geo_091",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué productos esenciales impulsaron durante la Edad Media las grandes rutas caravaneras transaharianas que unían ciudades como Tombuctú con el Mediterráneo?",
    options: [
      "El intercambio del oro del África subsahariana por la sal, tejidos y manufacturas procedentes del norte de África",
      "El transporte de carbón mineral y acero desde la Antártida",
      "El comercio exclusivo de patatas y cacao procedentes de Escandinavia",
      "El traslado por ferrocarril de petróleo entre Egipto y Sudáfrica"
    ],
    correctIndex: 0,
    explanation: "Las caravanas de dromedarios atravesaban el Sahara intercambiando la sal de las minas saharianas y manufacturas mediterráneas por oro, marfil y otros productos de imperios como Ghana y Malí."
  },
  {
    id: "2eso_geo_092",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué fue la Liga Hanseática (o Hansa) en la geografía económica de la Baja Edad Media europea?",
    options: [
      "Una alianza militar exclusivamente terrestre entre los reinos de Castilla y Portugal",
      "Una confederación comercial y marítima de ciudades del norte de Europa (como Lübeck y Hamburgo) que controló las rutas del mar del Norte y el mar Báltico",
      "Un tratado que prohibía la navegación comercial por el río Danubio",
      "Una ruta de peregrinación terrestre entre Roma y Jerusalén"
    ],
    correctIndex: 1,
    explanation: "La Hansa articuló el gran comercio marítimo septentrional europeo (maderas, pieles, arenque, cereales, paños), complementando las rutas mediterráneas."
  },
  {
    id: "2eso_geo_093",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué dos puntos transpacíficos enlazaba anualmente desde 1565 el célebre Galeón de Manila, creando la primera ruta comercial global permanente?",
    options: [
      "Lisboa y Calcuta bordeando África",
      "Sevilla y Venecia a través del Mediterráneo",
      "Manila (Filipinas) y Acapulco (Nueva España, actual México), intercambiando plata americana por sedas y porcelanas asiáticas",
      "Londres y Nueva York cruzando el Atlántico norte"
    ],
    correctIndex: 2,
    explanation: "El Galeón de Manila (Nao de China) conectó Asia y América a través del Pacífico, completando junto a la Carrera de Indias el primer circuito comercial verdaderamente mundial."
  },
  {
    id: "2eso_geo_094",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué gran ventaja marítima aportó la apertura del Canal de Suez (Egipto, 1869) a las rutas comerciales entre Europa y Asia?",
    options: [
      "Unió directamente el océano Atlántico con el océano Pacífico a través de Centroamérica",
      "Conectó el mar Báltico con el océano Glacial Ártico",
      "Aisló el mar Mediterráneo impidiendo el tráfico de buques mercantes",
      "Enlazó el mar Mediterráneo con el mar Rojo, evitando tener que rodear todo el continente africano por el cabo de Buena Esperanza"
    ],
    correctIndex: 3,
    explanation: "El Canal de Suez redujo en miles de kilómetros y semanas de navegación el trayecto marítimo entre los puertos europeos y el océano Índico y Asia."
  },
  {
    id: "2eso_geo_095",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "En geografía política, ¿qué tres elementos fundamentales definen la existencia de un Estado?",
    options: [
      "Un territorio delimitado por fronteras, una población y un poder soberano ejercido por instituciones de gobierno",
      "Una única lengua oficial, un solo clima y una cordillera montañosa central",
      "Una superficie mínima de un millón de kilómetros cuadrados y salida a dos océanos",
      "Un ejército colonial, una moneda de oro y fronteras exclusivamente rectilíneas"
    ],
    correctIndex: 0,
    explanation: "Todo Estado soberano se compone esencialmente de territorio (tierra, espacio aéreo y aguas territoriales), población y gobierno/instituciones soberanas."
  },
  {
    id: "2eso_geo_096",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "¿Qué conjunto de ríos ibéricos sirve en algunos de sus tramos como frontera natural («La Raya») entre España y Portugal?",
    options: [
      "Ebro, Júcar, Segura y Llobregat",
      "Miño, Duero, Tajo y Guadiana",
      "Nervión, Nalón, Bidasoa y Besòs",
      "Guadalquivir, Genil, Ter y Turia"
    ],
    correctIndex: 1,
    explanation: "Los cuatro grandes ríos de la vertiente atlántica (Miño en el norte, tramos del Duero y el Tajo, y el Guadiana al sur) marcan importantes sectores fronterizos entre España y Portugal."
  },
  {
    id: "2eso_geo_097",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "test",
    question: "Durante la Baja Edad Media, ¿qué potencias marítimas dominaron las principales rutas comerciales del mar Mediterráneo hacia Oriente Próximo?",
    options: [
      "Los reinos vikingos de Noruega e Islandia",
      "El Imperio inca y la Confederación azteca",
      "Las repúblicas italianas de Venecia y Génova, junto con los puertos de la Corona de Aragón (Barcelona, Valencia y Mallorca)",
      "Las colonias británicas de Australia y Nueva Zelanda"
    ],
    correctIndex: 2,
    explanation: "Venecia, Génova y la Corona de Aragón tejieron una intensa red de puertos, consulados y rutas mediterráneas que traían especias, sedas y manufacturas orientales hacia Europa."
  },
  {
    id: "2eso_geo_098",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "short",
    question: "¿Qué célebre canal artificial inaugurado en 1914 atraviesa Centroamérica para comunicar el océano Atlántico con el océano Pacífico?",
    placeholder: "Escribe el nombre del canal...",
    answer: "Canal de Panamá",
    acceptedAnswers: ["canal de panamá", "canal de panama", "panama", "panamá", "el canal de panama"],
    explanation: "El Canal de Panamá evita tener que rodear el extremo sur de Sudamérica, siendo uno de los pasos estratégicos más importantes del comercio marítimo mundial."
  },
  {
    id: "2eso_geo_099",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "short",
    question: "¿Cuántas provincias integran actualmente la organización territorial de España?",
    placeholder: "Escribe un número...",
    answer: "50",
    acceptedAnswers: ["50", "cincuenta"],
    explanation: "España se organiza en 17 comunidades autónomas (y 2 ciudades autónomas) y en 50 provincias, división heredada en gran medida de la reforma de Javier de Burgos de 1833."
  },
  {
    id: "2eso_geo_100",
    courseId: "2eso",
    subjectId: "geografia",
    topicId: "geo2_territorio_rutas",
    type: "short",
    question: "¿Qué océano cruzó la expedición de Cristóbal Colón en 1492 desde las islas Canarias hasta alcanzar tierras americanas?",
    placeholder: "Escribe el nombre del océano...",
    answer: "Atlántico",
    acceptedAnswers: ["atlántico", "atlantico", "oceano atlantico", "océano atlántico", "el atlantico", "el oceano atlantico"],
    explanation: "Colón aprovechó los vientos alisios para atravesar el océano Atlántico rumbo oeste desde el puerto de Palos y las islas Canarias hasta el Caribe."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · HISTORIA (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_his_051",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué conjunto de elementos define de forma más característica el arte del Imperio bizantino?",
    options: [
      "Muros de ladrillo sin decoración, arcos ojivales y vidrieras de colores",
      "Cúpulas sobre pechinas, plantas centralizadas y ricos mosaicos de teselas con fondos dorados",
      "Pirámides escalonadas de piedra caliza y relieves jeroglíficos",
      "Fachadas barrocas onduladas con columnas salomónicas y esculturas en madera"
    ],
    correctIndex: 1,
    explanation: "La arquitectura bizantina destacó por las grandes cúpulas sobre pechinas (como en Santa Sofía) y el revestimiento interior con mosaicos de teselas doradas, como los de San Vital de Rávena."
  },
  {
    id: "2eso_his_052",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué diferencia histórica principal distingue al Califato Omeya (661-750) del Califato Abasí (750-1258) en la expansión del Islam?",
    options: [
      "Los omeyas fijaron la capital en Damasco y llevaron la expansión hasta la península ibérica y el Indo; los abasíes trasladaron la capital a Bagdad y vivieron un gran esplendor científico y cultural",
      "Los omeyas gobernaron exclusivamente en Europa occidental y los abasíes solo en América",
      "Los omeyas abolieron el Corán y los abasíes se convirtieron al cristianismo ortodoxo",
      "Los omeyas tenían su sede en Bagdad y los abasíes en Constantinopla"
    ],
    correctIndex: 0,
    explanation: "Bajo la dinastía omeya (capital Damasco) el imperio alcanzó su mayor extensión geográfica; tras ser derrocada en 750, los abasíes convirtieron Bagdad en un gran foco comercial, científico y filosófico."
  },
  {
    id: "2eso_his_053",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "Dentro de una mezquita musulmana, ¿qué función cumple el muro de la «quibla» y el nicho central llamado «mihrab»?",
    options: [
      "Sirven como prisión municipal y almacén de cereales",
      "Sostienen las campanas que anuncian las fiestas agrícolas",
      "Señalan la dirección hacia La Meca, hacia la cual deben orientarse los fieles al rezar",
      "Contienen el altar donde se celebra la misa católica"
    ],
    correctIndex: 2,
    explanation: "En la sala de oración (haram), el muro de la quibla y su hornacina ricamente decorada (mihrab) indican la orientación hacia La Meca."
  },
  {
    id: "2eso_his_054",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué trascendencia histórica tuvo la batalla de Poitiers en el año 732?",
    options: [
      "Supuso la conquista definitiva de Constantinopla por los vikingos",
      "Inició la invasión de Roma por los ejércitos bizantinos",
      "Dividió el Imperio carolingio entre los tres nietos de Carlomagno",
      "El líder franco Carlos Martel frenó el avance musulmán hacia el interior de Europa occidental y cimentó el prestigio de la futura dinastía carolingia"
    ],
    correctIndex: 3,
    explanation: "La victoria de Carlos Martel en Poitiers detuvo las incursiones andalusíes al norte de los Pirineos y reforzó el poder de su familia, cuyo hijo Pipino el Breve fundaría la dinastía carolingia."
  },
  {
    id: "2eso_his_055",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿En qué consistió el llamado «Renacimiento carolingio» impulsado por Carlomagno con ayuda de sabios como Alcuino de York?",
    options: [
      "En el fomento de escuelas palatinas y monásticas, la copia de textos clásicos y la creación de la escritura minúscula carolina para unificar la cultura del Imperio",
      "En la invención de la imprenta de tipos móviles y la máquina de vapor",
      "En el descubrimiento de la ruta marítima hacia América desde Aquisgrán",
      "En la sustitución del latín por el griego en todos los mercados europeos"
    ],
    correctIndex: 0,
    explanation: "Carlomagno promovió la formación del clero y los funcionarios en la Escuela Palatina de Aquisgrán y difundió una escritura clara y homogénea (minúscula carolina) para conservar el saber clásico."
  },
  {
    id: "2eso_his_056",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "test",
    question: "¿Qué cuestión sucesoria originó la división histórica del Islam entre suníes y chiíes en el siglo VII?",
    options: [
      "El idioma en el que debía traducirse el Corán en la península ibérica",
      "Si el califa debía elegirse entre los miembros más aptos de la comunidad siguiendo la tradición (suníes) o si el liderazgo correspondía exclusivamente a los descendientes de Alí, yerno de Mahoma (chiíes)",
      "La prohibición o autorización del comercio marítimo por el océano Índico",
      "La aceptación o rechazo del calendario solar juliano"
    ],
    correctIndex: 1,
    explanation: "Tras los primeros califas ortodoxos, el conflicto sobre la legitimidad de Alí y sus descendientes dio lugar a la gran escisión entre la mayoría suní y la rama chií."
  },
  {
    id: "2eso_his_057",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "short",
    question: "¿En qué ciudad de la actual Alemania estableció Carlomagno su residencia imperial y mandó erigir su célebre Capilla Palatina?",
    placeholder: "Escribe una ciudad...",
    answer: "Aquisgrán",
    acceptedAnswers: ["aquisgrán", "aquisgran", "aachen"],
    explanation: "Aquisgrán fue la capital predilecta de Carlomagno; su Capilla Palatina octogonal de inspiración bizantina forma hoy parte de su catedral."
  },
  {
    id: "2eso_his_058",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_alta_edad_media",
    type: "short",
    question: "¿Cómo se llama la torre elevada de una mezquita desde la cual el almuédano convoca a los fieles musulmanes a la oración?",
    placeholder: "Escribe una palabra...",
    answer: "alminar",
    acceptedAnswers: ["alminar", "minarete", "el alminar", "el minarete"],
    explanation: "El alminar o minarete (como la Giralda de Sevilla, antiguo alminar almohade) es la torre desde donde se efectúa la llamada a la oración."
  },
  {
    id: "2eso_his_059",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Qué situación histórica de los siglos IX y X impulsó decisivamente la consolidación del feudalismo en Europa occidental?",
    options: [
      "La paz absoluta y la desaparición de cualquier amenaza militar externa",
      "La abolición de la agricultura en favor de la industria textil mecanizada",
      "La debilidad de los reyes tras la división del Imperio carolingio y las segundas invasiones de vikingos, magiares y sarracenos, que obligaron a buscar protección en los señores locales",
      "La unificación de toda Europa bajo el mando directo del Imperio chino"
    ],
    correctIndex: 2,
    explanation: "Ante la inseguridad provocada por las incursiones de normandos (vikingos), húngaros y sarracenos, los monarcas cedieron tierras y poder a los nobles a cambio de defensa militar."
  },
  {
    id: "2eso_his_060",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "Dentro de las tierras de un feudo medieval, ¿qué era la «reserva señorial»?",
    options: [
      "El bosque público donde los campesinos podían cazar libremente sin permiso",
      "El mercado urbano controlado exclusivamente por los gremios de artesanos",
      "El tributo monetario que el rey cobraba a los comerciantes extranjeros",
      "Las mejores tierras del señorío explotadas directamente en beneficio del señor feudal, trabajadas por siervos y por prestaciones gratuitas (corveas) de los campesinos"
    ],
    correctIndex: 3,
    explanation: "El feudo se dividía en la reserva señorial (cuyas cosechas pertenecían íntegramente al señor, junto al castillo, el horno y el molino) y los mansos cedidos a familias campesinas."
  },
  {
    id: "2eso_his_061",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "En la organización de la Iglesia medieval, ¿qué distinguía al clero regular del clero secular?",
    options: [
      "El clero regular vivía en monasterios o conventos siguiendo una regla (como la benedictina), mientras que el clero secular (obispos y párrocos) vivía entre la población laica",
      "El clero regular estaba formado únicamente por caballeros armados y el secular por campesinos",
      "El clero regular dependía del rey de Francia y el secular del emperador bizantino",
      "El clero regular no sabía leer ni escribir, al contrario que todos los siervos"
    ],
    correctIndex: 0,
    explanation: "El término «regular» procede de «regula» (regla monástica, como la de san Benito: «ora et labora»), frente al clero «secular» que atiende las parroquias y diócesis en el mundo."
  },
  {
    id: "2eso_his_062",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Por qué desempeñaron los monasterios un papel cultural irreemplazable durante la Alta y Plena Edad Media?",
    options: [
      "Porque inventaron las grandes fábricas de acero y ferrocarriles",
      "Porque conservaron y copiaron a mano manuscritos clásicos y religiosos en sus bibliotecas y scriptoria, mantuvieron escuelas y acogieron a peregrinos y enfermos",
      "Porque prohibieron cualquier enseñanza de la escritura y del latín",
      "Porque sustituían a las asambleas parlamentarias en la votación de leyes civiles"
    ],
    correctIndex: 1,
    explanation: "En una sociedad mayoritariamente analfabeta, los monasterios fueron los grandes custodios del saber escrito, centros asistenciales y motores de roturación agrícola."
  },
  {
    id: "2eso_his_063",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Qué solución arquitectónica incorporaron grandes iglesias románicas de peregrinación, como la catedral de Santiago de Compostela, para que los fieles venerasen las reliquias sin interrumpir el culto?",
    options: [
      "La eliminación total de los muros laterales de piedra",
      "La construcción de rascacielos metálicos anexos al claustro",
      "La girola o deambulatorio, un pasillo semicircular que rodea el altar mayor por detrás y comunica con capillas radiales",
      "La apertura de un patio islámico con fuente central en lugar del ábside"
    ],
    correctIndex: 2,
    explanation: "La girola permitía circular fluidamente por las naves laterales hasta detrás de la cabecera para visitar la tumba o las reliquias del santo sin molestar la liturgia."
  },
  {
    id: "2eso_his_064",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "test",
    question: "¿Cuál era la función social asignada a la nobleza («bellatores») dentro del ideal estamental medieval?",
    options: [
      "Rezar diariamente por la salvación de toda la cristiandad",
      "Cultivar los campos y pagar todos los impuestos directos al rey",
      "Fabricar monedas y dirigir los bancos mercantiles",
      "Defender militarmente al resto de la sociedad con las armas a caballo"
    ],
    correctIndex: 3,
    explanation: "La teoría trifuncional medieval dividía la sociedad en «oratores» (clero que reza), «bellatores» (nobleza guerrera que defiende) y «laboratores» (campesinos y artesanos que trabajan)."
  },
  {
    id: "2eso_his_065",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "short",
    question: "¿Cómo se llamaba la sala de los monasterios medievales donde los monjes copiaban y miniaturizaban manuscritos sobre pergamino?",
    placeholder: "Escribe una palabra...",
    answer: "scriptorium",
    acceptedAnswers: ["scriptorium", "el scriptorium", "escritorio"],
    explanation: "En el scriptorium los monjes copistas transcribían e iluminaban códices manualmente, salvando gran parte del legado escrito antiguo y medieval."
  },
  {
    id: "2eso_his_066",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_feudalismo",
    type: "short",
    question: "¿Qué nombre recibieron las expediciones militares promovidas por el Papado entre los siglos XI y XIII para intentar recuperar Jerusalén y Tierra Santa?",
    placeholder: "Escribe una palabra...",
    answer: "Cruzadas",
    acceptedAnswers: ["cruzadas", "las cruzadas"],
    explanation: "Las Cruzadas movilizaron a reyes y caballeros europeos hacia Oriente Próximo y, aunque militarmente fracasaron a largo plazo, reactivaron el comercio mediterráneo y el contacto cultural."
  },
  {
    id: "2eso_his_067",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué gran novedad política representaron las Cortes medievales, como las Cortes de León convocadas por Alfonso IX en 1188?",
    options: [
      "La incorporación de representantes de las ciudades junto a la nobleza y el clero para aconsejar al rey y aprobar impuestos extraordinarios",
      "La elección por sufragio universal femenino y masculino del presidente de la República",
      "La supresión definitiva de todos los reinos cristianos peninsulares",
      "La creación del primer tribunal dedicado exclusivamente a juicios militares marítimos"
    ],
    correctIndex: 0,
    explanation: "Reconocidas por la UNESCO como testimonio más antiguo del parlamentarismo europeo, las Cortes de León de 1188 incluyeron por primera vez al estamento ciudadano (burguesía) junto a nobles y clérigos."
  },
  {
    id: "2eso_his_068",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "A partir de los siglos XII y XIII, ¿qué nuevas instituciones educativas surgieron en las ciudades europeas (como Bolonia, París, Oxford o Salamanca) independientes de los monasterios rurales?",
    options: [
      "Los castillos señoriales de frontera",
      "Las universidades, concebidas como gremios de profesores y estudiantes donde se enseñaban artes liberales, derecho, medicina y teología",
      "Las fábricas textiles de vapor",
      "Las escuelas navales oceánicas"
    ],
    correctIndex: 1,
    explanation: "El renacer urbano impulsó las universidades («universitas magistrorum et scholarium»), ampliando el conocimiento más allá de los monasterios; la de Salamanca se fundó en 1218."
  },
  {
    id: "2eso_his_069",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué sucedió en Al-Ándalus a partir del año 1031 tras la desaparición del Califato de Córdoba?",
    options: [
      "Se unificó toda la península ibérica bajo un único emperador visigodo",
      "Los reinos cristianos abandonaron definitivamente la península hacia Francia",
      "El territorio se fragmentó en numerosos pequeños estados independientes llamados reinos de taifas, políticamente débiles pero de gran brillo cultural",
      "La capital andalusí se trasladó de forma permanente a Santiago de Compostela"
    ],
    correctIndex: 2,
    explanation: "Las taifas (Sevilla, Toledo, Zaragoza, Granada, Badajoz...) rivalizaron entre sí y pagaron tributos (parias) a los reyes cristianos, lo que facilitó el avance cristiano y las posteriores llegadas de almorávides y almohades."
  },
  {
    id: "2eso_his_070",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Cuál fue la gran aportación cultural de la Escuela de Traductores de Toledo, especialmente impulsada en el siglo XIII por Alfonso X el Sabio?",
    options: [
      "Destruir todos los textos científicos escritos en árabe y hebreo",
      "Traducir únicamente poemas épicos ingleses al idioma vasco",
      "Prohibir el uso escrito de la lengua castellana en documentos oficiales",
      "Reunir a eruditos cristianos, judíos y musulmanes para verter al latín y al castellano obras científicas y filosóficas griegas y orientales, transmitiéndolas al resto de Europa"
    ],
    correctIndex: 3,
    explanation: "Toledo actuó como puente cultural decisivo entre el mundo islámico y la cristiandad europea, recuperando tratados de astronomía, matemáticas, medicina y filosofía clásica."
  },
  {
    id: "2eso_his_071",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "test",
    question: "¿Qué define al arte mudéjar, una manifestación artística única de la España medieval?",
    options: [
      "La fusión de técnicas, materiales (ladrillo, yeso, cerámica vidriada, techumbres de madera) y decoración hispanomusulmana en edificios construidos para clientes cristianos",
      "La copia exacta de templos griegos clásicos en mármol blanco sin ladrillo",
      "Un estilo exclusivamente escultórico nacido en la Inglaterra normanda",
      "La arquitectura en hierro y vidrio propia de las estaciones de tren"
    ],
    correctIndex: 0,
    explanation: "Realizado por alarifes musulmanes que permanecieron en territorio cristiano (mudéjares) o por maestros formados en esa tradición, dejó joyas en Aragón (Teruel), Toledo, Castilla y Andalucía."
  },
  {
    id: "2eso_his_072",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "short",
    question: "¿Cómo se llama el arco acabado en punta característico de la arquitectura gótica, capaz de canalizar mejor el peso de las bóvedas hacia abajo?",
    placeholder: "Escribe una palabra...",
    answer: "ojival",
    acceptedAnswers: ["ojival", "apuntado", "arco ojival", "arco apuntado"],
    explanation: "El arco apuntado u ojival, combinado con la bóveda de crucería y los arbotantes, permitió construir catedrales mucho más altas y luminosas."
  },
  {
    id: "2eso_his_073",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "short",
    question: "¿En qué ciudad andaluza se levanta la célebre Mezquita aljama de arcos bicolores de herradura y medio punto, iniciada por Abderramán I y ampliada durante el Califato omeya?",
    placeholder: "Escribe una ciudad...",
    answer: "Córdoba",
    acceptedAnswers: ["córdoba", "cordoba"],
    explanation: "La Mezquita-Catedral de Córdoba es el monumento cumbre del arte califal de Al-Ándalus, famosa por su bosque de columnas y dobles arquerías de piedra y ladrillo."
  },
  {
    id: "2eso_his_074",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_baja_edad_media",
    type: "short",
    question: "¿Con qué nombre se conoce el largo conflicto bélico que enfrentó a Francia e Inglaterra entre 1337 y 1453, en el que destacó Juana de Arco?",
    placeholder: "Escribe el nombre de la guerra...",
    answer: "Guerra de los Cien Años",
    acceptedAnswers: ["guerra de los cien años", "guerra de los cien anos", "guerra de los 100 años", "guerra de los 100 anos", "la guerra de los cien años", "la guerra de los cien anos"],
    explanation: "La Guerra de los Cien Años concluyó con la victoria francesa, fortaleciendo la autoridad de las monarquías y el sentimiento nacional en ambos reinos."
  },
  {
    id: "2eso_his_075",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Por qué resultó decisiva la invención de la imprenta de tipos móviles a mediados del siglo XV para el triunfo del Humanismo y la Reforma protestante?",
    options: [
      "Porque encareció tanto los libros que solo los reyes pudieron leer",
      "Porque permitió multiplicar rápidamente los ejemplares a bajo coste, acelerando la difusión de ideas humanistas, científicas y traducciones de la Biblia por toda Europa",
      "Porque eliminó la necesidad de traducir textos clásicos del latín o el griego",
      "Porque sustituyó los libros impresos por pinturas murales en las iglesias"
    ],
    correctIndex: 1,
    explanation: "Frente a la lenta copia manual medieval, la imprenta democratizó el acceso al libro impreso y difundió en semanas las obras de Erasmo, Lutero y los científicos renacentistas."
  },
  {
    id: "2eso_his_076",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué papel desempeñaron los «mecenas» —como la familia Médici en Florencia o los papas Julio II y León X en Roma— en el florecimiento del Renacimiento?",
    options: [
      "Prohibieron el arte clásico grecorromano por considerarlo pagano",
      "Eran gremios de agricultores encargados de fijar los precios del trigo",
      "Eran personas ricas y poderosas que financiaron, protegieron y encargaron obras a artistas, arquitectos y humanistas para ganar prestigio cultural",
      "Dirigían exclusivamente las expediciones militares en el océano Pacífico"
    ],
    correctIndex: 2,
    explanation: "El mecenazgo proporcionó recursos económicos y reconocimiento social a artistas como Brunelleschi, Botticelli, Leonardo, Rafael y Miguel Ángel."
  },
  {
    id: "2eso_his_077",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Por qué se considera a Leonardo da Vinci el máximo ejemplo del ideal humanista del «hombre universal» del Renacimiento?",
    options: [
      "Porque solo cultivó la arquitectura militar y rechazó la pintura",
      "Porque fue emperador del Sacro Imperio Romano Germánico",
      "Porque escribió exclusivamente tratados de derecho medieval",
      "Porque sobresalió simultáneamente en pintura (donde creó el sfumato en obras como «La Gioconda»), anatomía, ingeniería, botánica y diseño de máquinas"
    ],
    correctIndex: 3,
    explanation: "Leonardo combinó la observación empírica de la naturaleza, la ciencia y el arte, encarnando la curiosidad enciclopédica del Renacimiento."
  },
  {
    id: "2eso_his_078",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "Además del luteranismo alemán, ¿qué otras dos grandes ramas surgieron durante la Reforma protestante del siglo XVI?",
    options: [
      "El calvinismo (basado en la doctrina de la predestinación en Ginebra) y el anglicanismo (creado por Enrique VIII en Inglaterra mediante el Acta de Supremacía)",
      "El budismo tibetano y el sintoísmo japonés",
      "El islam chií y la Iglesia ortodoxa rusa",
      "El panteísmo egipcio y el politeísmo grecorromano"
    ],
    correctIndex: 0,
    explanation: "Juan Calvino expandió el calvinismo desde Suiza hacia Francia, Escocia y Países Bajos, mientras Enrique VIII rompió con Roma en 1534 poniéndose a la cabeza de la Iglesia de Inglaterra."
  },
  {
    id: "2eso_his_079",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué instrumentos crearon o reforzaron los Reyes Católicos para consolidar una monarquía autoritaria y limitar el poder de la alta nobleza y las ciudades?",
    options: [
      "La abolición completa de los impuestos reales y del ejército permanente",
      "La Santa Hermandad (policía rural), los corregidores en los municipios, los Consejos especializados y el Tribunal de la Inquisición",
      "El establecimiento de una república federal sin corona",
      "La concesión de plena independencia militar a cada señor feudal"
    ],
    correctIndex: 1,
    explanation: "Los Reyes Católicos modernizaron el Estado centralizando la justicia, la hacienda y el orden público mediante instituciones fieles a la Corona."
  },
  {
    id: "2eso_his_080",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "test",
    question: "¿Qué estilo arquitectónico renacentista español, caracterizado por su extrema sobriedad geométrica y ausencia de ornamentación superflua, tiene su obra cumbre en el Monasterio de El Escorial?",
    options: [
      "El estilo plateresco",
      "El estilo gótico flamígero",
      "El estilo herreriano, obra de Juan de Herrera",
      "El estilo mudéjar califal"
    ],
    correctIndex: 2,
    explanation: "Encargado por Felipe II y culminado por Juan de Herrera, el Monasterio de San Lorenzo de El Escorial inaugura el estilo herreriano: monumentalidad, líneas rectas, granito y cubiertas de pizarra con chapiteles."
  },
  {
    id: "2eso_his_081",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "short",
    question: "¿Qué orfebre e inventor alemán perfeccionó en Maguncia hacia 1450 la imprenta de tipos móviles metálicos?",
    placeholder: "Escribe el apellido o nombre...",
    answer: "Gutenberg",
    acceptedAnswers: ["gutenberg", "johannes gutenberg", "juan gutenberg"],
    explanation: "Johannes Gutenberg combinó tipos metálicos intercambiables, tinta oleosa y prensa de tornillo, imprimiendo la famosa Biblia de 42 líneas."
  },
  {
    id: "2eso_his_082",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_renacimiento",
    type: "short",
    question: "¿Qué orden religiosa fundada por san Ignacio de Loyola en 1540 destacó como principal impulsora educativa y misionera de la Contrarreforma católica?",
    placeholder: "Escribe el nombre de la orden...",
    answer: "Compañía de Jesús",
    acceptedAnswers: ["compañía de jesús", "compania de jesus", "jesuitas", "los jesuitas", "la compania de jesus", "la compañía de jesús"],
    explanation: "La Compañía de Jesús (los jesuitas) dependía directamente del papa y desplegó una extensa red de colegios y misiones en Europa, América y Asia."
  },
  {
    id: "2eso_his_083",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué conjunto de innovaciones técnicas del siglo XV permitió a portugueses y castellanos adentrarse con seguridad en mar abierto por el Atlántico?",
    options: [
      "El barco de vapor, el radar por satélite y el submarino nuclear",
      "Las galeras de remos sin velas y la ausencia de mapas náuticos",
      "Los trenes transcontinentales y el telégrafo eléctrico",
      "La carabela (combinando velas cuadradas y latinas), el timón de codaste, la brújula, el astrolabio y los portulanos"
    ],
    correctIndex: 3,
    explanation: "La carabela y la nao ofrecían mayor capacidad y maniobrabilidad frente a los vientos, mientras brújula, astrolabio y cartas portulanas permitían orientarse lejos de la costa."
  },
  {
    id: "2eso_his_084",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué rasgo distingue a la civilización precolombina maya frente a los imperios azteca e inca?",
    options: [
      "Se organizó en ciudades-estado independientes en la península de Yucatán y Centroamérica (como Tikal y Chichén Itzá) y desarrolló avanzados conocimientos astronómicos, matemáticos y de escritura glífica",
      "Construyó su capital Cuzco en la cordillera de los Andes sin conocer la escritura",
      "Habitó exclusivamente en las llanuras heladas de Alaska y Canadá",
      "Fundó la ciudad insular de Tenochtitlán en el centro del lago Texcoco en el siglo XIV"
    ],
    correctIndex: 0,
    explanation: "Los mayas nunca formaron un único imperio centralizado; destacaron por sus pirámides escalonadas, su calendario solar-ritual, el concepto de cero y su sistema de escritura."
  },
  {
    id: "2eso_his_085",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "Para gobernar y administrar los extensos territorios americanos en el siglo XVI, ¿en qué dos grandes virreinatos iniciales organizó la Corona española las Indias?",
    options: [
      "El Virreinato de Brasil y el Virreinato de Canadá",
      "El Virreinato de Nueva España (capital en Ciudad de México) y el Virreinato del Perú (capital en Lima)",
      "El Virreinato de California y el Virreinato de la Patagonia",
      "El Virreinato de Cuba y el Virreinato de Filipinas"
    ],
    correctIndex: 1,
    explanation: "En el siglo XVI se establecieron los virreinatos de Nueva España (1535) y Perú (1542), supervisados desde la península por el Consejo de Indias y apoyados judicialmente por las Audiencias."
  },
  {
    id: "2eso_his_086",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "Dentro del llamado «intercambio colombino» tras 1492, ¿qué grupo de alimentos vegetales procedía originariamente de América y revolucionó después la dieta europea?",
    options: [
      "El trigo, la cebada, la vid y el olivo",
      "El arroz, el té, la pimienta negra y la canela",
      "La patata, el tomate, el maíz, el cacao y el pimiento",
      "El plátano, la naranja, el limón y el café"
    ],
    correctIndex: 2,
    explanation: "Cultivos americanos como la patata y el maíz acabaron mitigando las hambrunas en Europa, mientras los europeos introdujeron en América el trigo, la vid, el caballo y el ganado vacuno."
  },
  {
    id: "2eso_his_087",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Qué objetivo persiguieron las Leyes Nuevas promulgadas por Carlos I en 1542 tras las denuncias de religiosos como fray Bartolomé de las Casas?",
    options: [
      "Legalizar la esclavitud perpetua de toda la población indígena americana",
      "Prohibir la enseñanza del español y la construcción de universidades en América",
      "Ceder todos los virreinatos americanos a la Corona de Portugal",
      "Proteger a los indígenas reconociéndolos como súbditos libres de la Corona, prohibir su esclavitud y limitar los abusos de las encomiendas"
    ],
    correctIndex: 3,
    explanation: "Las Leyes Nuevas (precedidas por las Leyes de Burgos de 1512) marcaron un hito en el debate ético-jurídico sobre los derechos de los pueblos indígenas, aunque su aplicación chocó con intereses de muchos colonos."
  },
  {
    id: "2eso_his_088",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "test",
    question: "¿Cuál fue el gran desafío religioso y político que impidió a Carlos I (V de Alemania) mantener la unidad religiosa del Sacro Imperio, culminando en la Paz de Augsburgo (1555)?",
    options: [
      "La rebelión de numerosos príncipes alemanes convertidos al luteranismo, que finalmente obtuvieron el derecho a elegir la religión de sus respectivos Estados",
      "La invasión directa del Sacro Imperio por el ejército del Imperio inca",
      "La conversión de España al anglicanismo tras la batalla de Pavía",
      "El abandono voluntario de toda Italia y Flandes en 1520"
    ],
    correctIndex: 0,
    explanation: "Pese a su victoria militar en Mühlberg (1547), Carlos V debió aceptar en la Paz de Augsburgo (1555) el principio «cuius regio, eius religio», reconociendo la libertad religiosa de los príncipes alemanes."
  },
  {
    id: "2eso_his_089",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "short",
    question: "¿En qué célebre batalla naval de 1571 derrotó la Liga Santa, dirigida por don Juan de Austria, a la flota del Imperio otomano en el mar Jónico?",
    placeholder: "Escribe el nombre de la batalla...",
    answer: "Lepanto",
    acceptedAnswers: ["lepanto", "batalla de lepanto", "la batalla de lepanto"],
    explanation: "La victoria cristiana en Lepanto (donde combatió y resultó herido Miguel de Cervantes) frenó el expansionismo naval otomano en el Mediterráneo occidental."
  },
  {
    id: "2eso_his_090",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "short",
    question: "¿En qué villa eligió el rey Felipe II establecer de manera permanente la capital y corte de la Monarquía Hispánica en el año 1561?",
    placeholder: "Escribe una ciudad...",
    answer: "Madrid",
    acceptedAnswers: ["madrid"],
    explanation: "Por su posición céntrica en la península y su abundancia de agua y bosques, Felipe II fijó la corte en Madrid en 1561, impulsando su rápido crecimiento."
  },
  {
    id: "2eso_his_091",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_america",
    type: "short",
    question: "¿Con qué apodo ha pasado a la historia la gran flota enviada por Felipe II contra Inglaterra en 1588 que fracasó por los temporales y la táctica inglesa?",
    placeholder: "Escribe dos palabras...",
    answer: "Armada Invencible",
    acceptedAnswers: ["armada invencible", "la armada invencible", "grande y felicisima armada", "grande y felicísima armada"],
    explanation: "Llamada oficialmente «Grande y Felicísima Armada», su desastre en el canal de la Mancha y las costas británicas frenó los planes de invasión de la Inglaterra de Isabel I."
  },
  {
    id: "2eso_his_092",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué conjunto de factores provocó la grave crisis demográfica y económica del siglo XVII en buena parte de Europa y especialmente en España?",
    options: [
      "El exceso de población joven y la desaparición de los impuestos de guerra",
      "Malas cosechas por enfriamiento climático, epidemias recurrentes de peste, guerras costosas y, en España, la expulsión de los moriscos y las bancarrotas de la Hacienda",
      "El cierre definitivo de todas las universidades y la prohibición de la agricultura",
      "La inundación completa de la península ibérica por el océano Atlántico"
    ],
    correctIndex: 1,
    explanation: "El siglo XVII estuvo marcado por el hambre, la peste, el desgaste bélico (Guerra de los Treinta Años) y, en la Monarquía Hispánica, la despoblación agravada por la expulsión de unos 300 000 moriscos."
  },
  {
    id: "2eso_his_093",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "Frente al absolutismo francés de Luis XIV, ¿qué sistema político se consolidó en Inglaterra tras la Revolución Gloriosa de 1688 y la «Bill of Rights» de 1689?",
    options: [
      "Una dictadura militar controlada por el Imperio otomano",
      "Una monarquía absoluta de derecho divino sin parlamento",
      "Una monarquía parlamentaria en la que el poder del rey quedó limitado por las leyes y el control del Parlamento",
      "Una confederación feudal sin rey ni leyes escritas"
    ],
    correctIndex: 2,
    explanation: "La Declaración de Derechos (Bill of Rights) de 1689 obligó al monarca británico a respetar las leyes y obtener aprobación del Parlamento para crear impuestos o mantener un ejército."
  },
  {
    id: "2eso_his_094",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué defendía el mercantilismo, doctrina económica predominante en las monarquías europeas del siglo XVII (impulsada por Jean-Baptiste Colbert en Francia)?",
    options: [
      "La eliminación absoluta del comercio internacional y de la moneda",
      "La abolición de todas las aduanas y la prohibición de tener colonias",
      "El reparto igualitario de todas las tierras entre los campesinos sin intervención estatal",
      "Que la riqueza de un Estado depende de acumular metales preciosos mediante el impulso a las exportaciones, la intervención estatal y fuertes aranceles a las importaciones"
    ],
    correctIndex: 3,
    explanation: "El mercantilismo promovía una balanza comercial favorable (vender más al exterior de lo que se compra), manufacturas reales protegidas y compañías comerciales coloniales."
  },
  {
    id: "2eso_his_095",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué célebre arquitecto y escultor italiano del Barroco diseñó la columnata elíptica y el baldaquino de San Pedro del Vaticano, además de esculpir «Apolo y Dafne»?",
    options: [
      "Gian Lorenzo Bernini",
      "Filippo Brunelleschi",
      "Sandro Botticelli",
      "Donatello"
    ],
    correctIndex: 0,
    explanation: "Bernini fue el gran genio del Barroco romano: dotó a la arquitectura de teatralidad urbana y a la escultura en mármol de un dinamismo y expresividad asombrosos."
  },
  {
    id: "2eso_his_096",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué rasgo caracterizó a la escuela holandesa de pintura barroca del siglo XVII, representada por maestros como Rembrandt y Johannes Vermeer?",
    options: [
      "El encargo exclusivo de frescos monumentales por los papas de Roma",
      "La preferencia de una clientela burguesa y protestante por retratos colectivos, paisajes, bodegones y escenas íntimas de la vida cotidiana con magistral dominio de la luz",
      "El rechazo completo del realismo y el regreso a los fondos dorados bizantinos",
      "La representación exclusiva de batallas mitológicas en piedra caliza"
    ],
    correctIndex: 1,
    explanation: "En las Provincias Unidas protestantes, al no decorar las iglesias con imágenes religiosas, la próspera burguesía encargó retratos (como «La ronda de noche»), interiores domésticos y naturalezas muertas."
  },
  {
    id: "2eso_his_097",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "test",
    question: "¿Qué acontecimiento dinástico del año 1700 puso fin al reinado de la Casa de Austria en España y desencadenó la Guerra de Sucesión Española?",
    options: [
      "La abdicación de Carlos I en el monasterio de Yuste",
      "El matrimonio de los Reyes Católicos en Valladolid",
      "La muerte sin descendencia de Carlos II, quien dejó como heredero al francés Felipe de Anjou (futuro Felipe V de Borbón)",
      "La proclamación de la primera Constitución española en Cádiz"
    ],
    correctIndex: 2,
    explanation: "El fallecimiento sin hijos de Carlos II en 1700 enfrentó a los partidarios del candidato borbónico (Felipe V) y del archiduque Carlos de Austria en una guerra civil y europea."
  },
  {
    id: "2eso_his_098",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "short",
    question: "¿Qué grandioso palacio mandó construir Luis XIV en las afueras de París como símbolo propagandístico de la monarquía absoluta francesa?",
    placeholder: "Escribe una palabra...",
    answer: "Versalles",
    acceptedAnswers: ["versalles", "palacio de versalles", "el palacio de versalles"],
    explanation: "En Versalles, Luis XIV centralizó la corte y mantuvo controlada y ocupada a la alta nobleza francesa rodeada de lujo, jardines geométricos y protocolo."
  },
  {
    id: "2eso_his_099",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "short",
    question: "¿En qué año decretó el rey Felipe III la expulsión de los moriscos de los reinos hispánicos?",
    placeholder: "Escribe un año...",
    answer: "1609",
    acceptedAnswers: ["1609"],
    explanation: "Iniciada en 1609, la expulsión de unos 300 000 moriscos causó un grave perjuicio agrícola y demográfico, sobre todo en Valencia y Aragón."
  },
  {
    id: "2eso_his_100",
    courseId: "2eso",
    subjectId: "historia",
    topicId: "his2_barroco",
    type: "short",
    question: "¿Cómo se denomina la técnica pictórica barroca, impulsada por Caravaggio y seguida por Ribera, basada en fuertes contrastes entre focos intensos de luz y fondos muy oscuros?",
    placeholder: "Escribe una palabra...",
    answer: "tenebrismo",
    acceptedAnswers: ["tenebrismo", "claroscuro", "el tenebrismo", "el claroscuro"],
    explanation: "El tenebrismo utiliza una iluminación teatral y dirigida que resalta figuras realistas sobre fondos en penumbra para intensificar el dramatismo emocional."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · FÍSICA Y QUÍMICA (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_fq_051",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "Un estudiante investiga cómo influye la temperatura del agua en el tiempo que tarda en disolverse un terrón de azúcar. En este experimento, ¿cuál es la variable independiente?",
    options: [
      "La temperatura del agua, porque es el factor que el investigador modifica deliberadamente",
      "El tiempo de disolución medido con el cronómetro",
      "La masa idéntica de cada terrón de azúcar",
      "El volumen constante de agua colocado en cada vaso"
    ],
    correctIndex: 0,
    explanation: "La variable independiente es aquella cuyo valor controla y varía el experimentador (la temperatura), mientras que el tiempo medido es la variable dependiente y masa/volumen son variables controladas."
  },
  {
    id: "2eso_fq_052",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "¿Cuál de los siguientes grupos reúne ÚNICAMENTE magnitudes derivadas del Sistema Internacional (SI)?",
    options: [
      "Masa, longitud y tiempo",
      "Velocidad, densidad y fuerza",
      "Temperatura, masa e intensidad de corriente",
      "Longitud, tiempo y cantidad de sustancia"
    ],
    correctIndex: 1,
    explanation: "La velocidad (m/s), la densidad (kg/m³) y la fuerza (N = kg·m/s²) se obtienen combinando magnitudes fundamentales mediante ecuaciones matemáticas."
  },
  {
    id: "2eso_fq_053",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "Utilizando factores de conversión y notación científica, ¿a cuántos milímetros (mm) equivalen 3,2 kilómetros (km)?",
    options: [
      "3,2 × 10³ mm",
      "3,2 × 10⁴ mm",
      "3,2 × 10⁶ mm",
      "3,2 × 10⁻⁶ mm"
    ],
    correctIndex: 2,
    explanation: "Como 1 km = 1 000 m = 10³ m y 1 m = 1 000 mm = 10³ mm, resulta 1 km = 10⁶ mm; por tanto, 3,2 km = 3,2 × 10⁶ mm."
  },
  {
    id: "2eso_fq_054",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "La densidad del mercurio líquido es 13,6 g/cm³. ¿Cuál es su valor expresado en la unidad del Sistema Internacional (kg/m³)?",
    options: [
      "13,6 kg/m³",
      "136 kg/m³",
      "1 360 kg/m³",
      "13 600 kg/m³"
    ],
    correctIndex: 3,
    explanation: "Para pasar de g/cm³ a kg/m³ se multiplica por 1 000 (1 g/cm³ = 1 000 kg/m³): 13,6 · 1 000 = 13 600 kg/m³."
  },
  {
    id: "2eso_fq_055",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "En la etiqueta de un frasco de ácido del laboratorio aparece un pictograma con dos tubos de ensayo vertiendo gotas sobre una mano y una barra metálica. ¿Qué peligro advierte?",
    options: [
      "Sustancia corrosiva: puede destruir tejidos vivos (piel y ojos) y atacar metales",
      "Sustancia explosiva: detona al menor golpe o fricción",
      "Gas comprimido a alta presión en bombona",
      "Sustancia inofensiva apta para consumo alimentario"
    ],
    correctIndex: 0,
    explanation: "El pictograma de peligro corrosivo alerta de sustancias como ácidos o bases fuertes que causan quemaduras químicas graves y corroen superficies metálicas."
  },
  {
    id: "2eso_fq_056",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "test",
    question: "¿Qué instrumento de vidrio de laboratorio está diseñado específicamente para medir con precisión un volumen determinado de líquido?",
    options: [
      "El mortero de porcelana",
      "La probeta graduada o la pipeta",
      "La rejilla de calentamiento con trípode",
      "La espátula metálica"
    ],
    correctIndex: 1,
    explanation: "Las probetas, pipetas y buretas son material volumétrico calibrado para medir volúmenes de líquidos con fiabilidad, a diferencia de vasos o matraces cuya escala es solo orientativa."
  },
  {
    id: "2eso_fq_057",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "short",
    question: "En física, ¿con qué unidad básica del Sistema Internacional expresamos la masa de un cuerpo (y no con el gramo)?",
    placeholder: "Escribe el nombre de la unidad...",
    answer: "kilogramo",
    acceptedAnswers: ["kilogramo", "kg", "el kilogramo"],
    explanation: "En el Sistema Internacional la unidad básica de masa es el kilogramo (kg), no el gramo."
  },
  {
    id: "2eso_fq_058",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_metodo",
    type: "short",
    question: "Convierte una velocidad de 15 m/s a kilómetros por hora (km/h).",
    placeholder: "Escribe un número...",
    answer: "54",
    acceptedAnswers: ["54", "54 km/h"],
    explanation: "Para pasar de m/s a km/h se multiplica por 3,6 (3 600 s / 1 000 m): 15 · 3,6 = 54 km/h."
  },
  {
    id: "2eso_fq_059",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Una pieza maciza de densidad 0,85 g/cm³ se introduce primero en agua (densidad 1,00 g/cm³) y después en etanol (densidad 0,79 g/cm³). ¿Qué ocurrirá en cada caso?",
    options: [
      "Se hundirá tanto en el agua como en el etanol",
      "Flotará tanto en el agua como en el etanol",
      "Flotará en el agua (menos densa que el agua) y se hundirá en el etanol (más densa que el etanol)",
      "Se hundirá en el agua y flotará en el etanol"
    ],
    correctIndex: 2,
    explanation: "Un cuerpo flota en un líquido cuando su densidad es menor que la del líquido (0,85 < 1,00 en agua) y se hunde cuando su densidad es mayor (0,85 > 0,79 en etanol)."
  },
  {
    id: "2eso_fq_060",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "La densidad del aluminio es 2,7 g/cm³. ¿Qué masa tiene una barra maciza de aluminio que ocupa un volumen de 50 cm³?",
    options: [
      "18,5 g",
      "52,7 g",
      "270 g",
      "135 g"
    ],
    correctIndex: 3,
    explanation: "Despejando la masa de la definición de densidad (d = m / V): m = d · V = 2,7 g/cm³ · 50 cm³ = 135 g."
  },
  {
    id: "2eso_fq_061",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "¿Qué diferencia física distingue a la evaporación de la ebullición, siendo ambas formas de vaporización?",
    options: [
      "La evaporación ocurre lentamente, a cualquier temperatura y solo en la superficie; la ebullición ocurre a una temperatura fija y en toda la masa del líquido formando burbujas",
      "La evaporación convierte un sólido en líquido y la ebullición convierte un gas en sólido",
      "La evaporación solo sucede a 100 °C y la ebullición solo a 0 °C",
      "No existe ninguna diferencia entre ambos procesos"
    ],
    correctIndex: 0,
    explanation: "La ropa tendida se seca por evaporación superficial a temperatura ambiente, mientras que el agua entra en ebullición tumultuosa en todo su volumen al alcanzar su punto de ebullición (100 °C a 1 atm)."
  },
  {
    id: "2eso_fq_062",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Un gas encerrado en un cilindro con pistón móvil ocupa 4 L a 300 K. Si lo calentamos a presión constante hasta 450 K (ley de Charles: V₁/T₁ = V₂/T₂), ¿qué volumen ocupará?",
    options: [
      "2,67 L",
      "6 L",
      "8 L",
      "5 L"
    ],
    correctIndex: 1,
    explanation: "A presión constante el volumen es directamente proporcional a la temperatura absoluta: V₂ = V₁ · (T₂ / T₁) = 4 · (450 / 300) = 6 L."
  },
  {
    id: "2eso_fq_063",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Un recipiente metálico rígido (volumen constante) contiene un gas a 2 atm de presión y 300 K. Si elevamos la temperatura hasta 600 K (ley de Gay-Lussac), ¿qué presión alcanzará el gas?",
    options: [
      "1 atm",
      "2 atm",
      "4 atm",
      "6 atm"
    ],
    correctIndex: 2,
    explanation: "Según la ley de Gay-Lussac (P₁/T₁ = P₂/T₂), al duplicarse la temperatura absoluta (de 300 K a 600 K) manteniendo fijo el volumen, la presión se duplica: 2 · 2 = 4 atm."
  },
  {
    id: "2eso_fq_064",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "test",
    question: "Según la teoría cinético-molecular, ¿por qué los gases se comprimen con gran facilidad al aplicarles presión, mientras los líquidos y sólidos apenas cambian de volumen?",
    options: [
      "Porque las partículas de los gases se destruyen al ser comprimidas",
      "Porque los sólidos y líquidos no están formados por partículas",
      "Porque las partículas de los gases carecen por completo de movimiento",
      "Porque en los gases las fuerzas de atracción son casi nulas y existen enormes espacios vacíos entre sus partículas, lo que permite acercarlas mucho"
    ],
    correctIndex: 3,
    explanation: "En sólidos y líquidos las partículas están ya muy próximas entre sí, mientras que en los gases las grandes distancias vacías permiten reducir drásticamente el volumen."
  },
  {
    id: "2eso_fq_065",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "short",
    question: "¿Cómo se llama el cambio de estado por el que un líquido pasa a estado sólido al desprender calor (por ejemplo, el agua al transformarse en hielo)?",
    placeholder: "Escribe una palabra...",
    answer: "solidificación",
    acceptedAnswers: ["solidificación", "solidificacion", "congelacion", "congelación"],
    explanation: "La solidificación es el cambio progresivo inverso a la fusión: al enfriarse, las partículas pierden movilidad y se ordenan en una estructura rígida."
  },
  {
    id: "2eso_fq_066",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_materia",
    type: "short",
    question: "Convierte una temperatura de 373 K a grados Celsius (°C), tomando 0 °C = 273 K.",
    placeholder: "Escribe un número...",
    answer: "100",
    acceptedAnswers: ["100", "100 c", "100 °c"],
    explanation: "Restando 273 a la temperatura en kelvin: t(°C) = 373 − 273 = 100 °C."
  },
  {
    id: "2eso_fq_067",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿Cuál de las siguientes muestras corresponde a una sustancia pura simple (formada por átomos de un único elemento químico)?",
    options: [
      "Oxígeno gaseoso (O₂)",
      "Agua destilada (H₂O)",
      "Aire atmosférico limpio",
      "Sal común (NaCl)"
    ],
    correctIndex: 0,
    explanation: "El oxígeno gaseoso (O₂) está integrado exclusivamente por átomos del elemento oxígeno; el agua y la sal son compuestos, y el aire es una mezcla homogénea de gases."
  },
  {
    id: "2eso_fq_068",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "Desde el punto de vista de la clasificación de la materia, ¿qué tipo de sistema material es una aleación metálica uniforme como el bronce (cobre y estaño) o el acero?",
    options: [
      "Una sustancia pura simple",
      "Una mezcla homogénea en estado sólido (disolución sólida)",
      "Una mezcla heterogénea con partículas visibles a simple vista",
      "Un compuesto químico con fórmula fija invariable"
    ],
    correctIndex: 1,
    explanation: "Las aleaciones son mezclas homogéneas (disoluciones sólidas) de dos o más elementos, al menos uno metálico, en proporciones variables."
  },
  {
    id: "2eso_fq_069",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿Qué técnica de separación se emplea en las salinas para obtener cristales sólidos de sal a partir del agua del mar?",
    options: [
      "Filtración por gravedad",
      "Decantación en embudo",
      "Cristalización (evaporación lenta del disolvente)",
      "Separación magnética"
    ],
    correctIndex: 2,
    explanation: "Al evaporarse lentamente el agua líquida (disolvente), el cloruro de sodio disuelto precipita formando cristales sólidos puros."
  },
  {
    id: "2eso_fq_070",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "¿Qué técnica permite separar los distintos pigmentos coloreados de una tinta aprovechando que avanzan a diferente velocidad arrastrados por un disolvente sobre una tira de papel poroso?",
    options: [
      "Tamizado",
      "Destilación fraccionada",
      "Centrifugación",
      "Cromatografía"
    ],
    correctIndex: 3,
    explanation: "En la cromatografía en papel, los componentes de una mezcla se separan según su distinta afinidad por la fase fija (papel) y la fase móvil (disolvente)."
  },
  {
    id: "2eso_fq_071",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "test",
    question: "Un frasco de 250 mL de agua de colonia contiene 30 mL de esencia pura. ¿Cuál es el porcentaje en volumen (% V/V) de esencia en la disolución?",
    options: [
      "12 %",
      "30 %",
      "8,3 %",
      "15 %"
    ],
    correctIndex: 0,
    explanation: "El porcentaje en volumen se calcula como (V_soluto / V_disolución) · 100 = (30 / 250) · 100 = 12 %."
  },
  {
    id: "2eso_fq_072",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "short",
    question: "En una disolución acuosa de azúcar, ¿cómo se llama el componente mayoritario (el agua) que disuelve al soluto?",
    placeholder: "Escribe una palabra...",
    answer: "disolvente",
    acceptedAnswers: ["disolvente", "solvente", "el disolvente", "el solvente"],
    explanation: "El disolvente es la sustancia que se encuentra en mayor proporción (o que determina el estado físico de la disolución) y en la cual se dispersa el soluto."
  },
  {
    id: "2eso_fq_073",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "short",
    question: "Un suero preparado al 5 % en masa pesa en total 200 g. ¿Cuántos gramos de soluto disuelto contiene?",
    placeholder: "Escribe un número...",
    answer: "10",
    acceptedAnswers: ["10", "10 g", "10 gramos"],
    explanation: "El 5 % en masa significa 5 g de soluto por cada 100 g de disolución; en 200 g totales habrá (5 / 100) · 200 = 10 g de soluto."
  },
  {
    id: "2eso_fq_074",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_mezclas",
    type: "short",
    question: "¿Qué técnica física aprovecha la fuerza de un imán para separar limaduras de hierro mezcladas con arena?",
    placeholder: "Escribe el nombre de la técnica...",
    answer: "imantación",
    acceptedAnswers: ["imantación", "imantacion", "separacion magnetica", "separación magnética", "magnetismo"],
    explanation: "La imantación o separación magnética permite aislar componentes ferromagnéticos (como el hierro) de otros materiales no magnéticos."
  },
  {
    id: "2eso_fq_075",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "Un átomo eléctricamente neutro de magnesio posee número atómico Z = 12. ¿Cuántos protones y cuántos electrones contiene?",
    options: [
      "6 protones y 6 electrones",
      "12 protones en el núcleo y 12 electrones en la corteza",
      "12 protones y 24 electrones",
      "12 neutrones y 0 electrones"
    ],
    correctIndex: 1,
    explanation: "El número atómico Z indica el número de protones; como el átomo es neutro, posee exactamente el mismo número de electrones (cargas negativas) que de protones (cargas positivas)."
  },
  {
    id: "2eso_fq_076",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "El isótopo carbono-14 tiene número atómico Z = 6 y número másico A = 14. ¿Cuántos neutrones hay en su núcleo?",
    options: [
      "6 neutrones",
      "14 neutrones",
      "8 neutrones",
      "20 neutrones"
    ],
    correctIndex: 2,
    explanation: "El número másico A es la suma de protones y neutrones (A = Z + N), por lo que N = A − Z = 14 − 6 = 8 neutrones."
  },
  {
    id: "2eso_fq_077",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "¿Cómo se origina un catión (ion con carga positiva), como el ion sodio Na⁺?",
    options: [
      "Ganando protones adicionales del exterior del átomo",
      "Perdiendo neutrones del núcleo atómico",
      "Ganando uno o más electrones en su corteza",
      "Perdiendo uno o más electrones de su corteza, de modo que quedan más protones que electrones"
    ],
    correctIndex: 3,
    explanation: "En los procesos químicos ordinarios el núcleo no cambia; un átomo neutro se convierte en catión al ceder electrones (carga negativa), adquiriendo carga neta positiva."
  },
  {
    id: "2eso_fq_078",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "¿Cuál de las siguientes ecuaciones químicas representa de forma correctamente ajustada la formación de agua a partir de hidrógeno y oxígeno gaseosos?",
    options: [
      "2 H₂ + O₂ → 2 H₂O",
      "H₂ + O₂ → H₂O",
      "2 H₂ + 2 O₂ → 2 H₂O",
      "H₂ + 2 O₂ → 2 H₂O"
    ],
    correctIndex: 0,
    explanation: "En 2 H₂ + O₂ → 2 H₂O se conserva el número de átomos de cada elemento en ambos miembros: 4 átomos de hidrógeno y 2 átomos de oxígeno."
  },
  {
    id: "2eso_fq_079",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "Según la teoría de las colisiones, ¿por qué al calentar los reactivos aumenta normalmente la velocidad de una reacción química?",
    options: [
      "Porque las moléculas dejan de moverse y se ordenan en cristales",
      "Porque al elevar la temperatura las partículas se mueven más rápido y chocan con mayor frecuencia y energía, aumentando los choques eficaces",
      "Porque el calor destruye los átomos de los reactivos antes de que choquen",
      "Porque la masa total de los productos se vuelve mayor que la de los reactivos"
    ],
    correctIndex: 1,
    explanation: "Más temperatura implica mayor energía cinética media: más partículas superan la energía de activación necesaria para romper enlaces y formar productos."
  },
  {
    id: "2eso_fq_080",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "test",
    question: "La combustión del gas natural (CH₄ + 2 O₂ → CO₂ + 2 H₂O + energía) libera abundante calor al entorno. ¿Cómo se clasifica esta reacción según su intercambio energético?",
    options: [
      "Reacción endotérmica",
      "Cambio de estado físico",
      "Reacción exotérmica",
      "Mezcla heterogénea"
    ],
    correctIndex: 2,
    explanation: "Las reacciones exotérmicas desprenden energía (habitualmente calor o luz) hacia el entorno, al contrario que las endotérmicas, que absorben energía para producirse."
  },
  {
    id: "2eso_fq_081",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "short",
    question: "¿Qué metal precioso se representa mediante el símbolo «Au» (procedente del latín «aurum») en la tabla periódica?",
    placeholder: "Escribe el nombre del elemento...",
    answer: "oro",
    acceptedAnswers: ["oro", "el oro"],
    explanation: "El símbolo químico Au corresponde al oro, cuyo nombre latino es «aurum»."
  },
  {
    id: "2eso_fq_082",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_cambios",
    type: "short",
    question: "A partir de la fórmula química de la glucosa (C₆H₁₂O₆), ¿cuántos átomos de hidrógeno contiene una sola molécula de glucosa?",
    placeholder: "Escribe un número...",
    answer: "12",
    acceptedAnswers: ["12", "doce"],
    explanation: "El subíndice 12 detrás del símbolo H indica que cada molécula de glucosa consta de 12 átomos de hidrógeno (junto a 6 de carbono y 6 de oxígeno)."
  },
  {
    id: "2eso_fq_083",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Un pasajero viaja sentado dentro de un tren que avanza a 150 km/h en línea recta. ¿Cuál es su estado de movimiento según distintos sistemas de referencia?",
    options: [
      "Está en reposo absoluto respecto a cualquier observador del universo",
      "Está en movimiento respecto al asiento donde se sienta y en reposo respecto a la estación",
      "Está en movimiento tanto respecto a su compañero de asiento como respecto a su propia mochila",
      "Está en reposo respecto a otro pasajero sentado frente a él, pero en movimiento respecto a los árboles situados junto a la vía"
    ],
    correctIndex: 3,
    explanation: "El reposo y el movimiento son relativos: dependen siempre del sistema de referencia elegido para describir si la posición del cuerpo cambia o no con el tiempo."
  },
  {
    id: "2eso_fq_084",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Un tren de alta velocidad circula en línea recta a velocidad constante de 250 km/h. ¿Cuánto tiempo tardará en recorrer 625 km?",
    options: [
      "2,5 horas (2 horas y 30 minutos)",
      "2 horas",
      "3 horas",
      "1,5 horas"
    ],
    correctIndex: 0,
    explanation: "En un MRU el tiempo es t = d / v = 625 km / (250 km/h) = 2,5 h, es decir, 2 horas y 30 minutos."
  },
  {
    id: "2eso_fq_085",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Un automóvil parte del reposo (v₀ = 0 m/s) y alcanza una velocidad de 24 m/s en 6 segundos con aceleración constante. ¿Cuál es su aceleración media?",
    options: [
      "144 m/s²",
      "4 m/s²",
      "0,25 m/s²",
      "18 m/s²"
    ],
    correctIndex: 1,
    explanation: "La aceleración media es la variación de velocidad por unidad de tiempo: a = (v − v₀) / t = (24 − 0) / 6 = 4 m/s²."
  },
  {
    id: "2eso_fq_086",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "En una gráfica posición-tiempo (x frente a t), dos ciclistas describen sendas rectas crecientes desde el origen, pero la recta del ciclista A tiene mayor pendiente (está más inclinada) que la del ciclista B. ¿Qué indica esto?",
    options: [
      "Que el ciclista A está detenido",
      "Que el ciclista B se mueve más rápido que el ciclista A",
      "Que el ciclista A se desplaza a mayor velocidad que el ciclista B",
      "Que ambos ciclistas viajan exactamente a la misma velocidad"
    ],
    correctIndex: 2,
    explanation: "En una gráfica posición-tiempo, la pendiente de la recta representa la velocidad (Δx / Δt): a mayor inclinación, mayor distancia recorrida por segundo."
  },
  {
    id: "2eso_fq_087",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "Al empujar una caja de madera hacia la derecha sobre el suelo horizontal, ¿en qué dirección y sentido actúa la fuerza de rozamiento sobre la caja?",
    options: [
      "Verticalmente hacia arriba, perpendicular al suelo",
      "Verticalmente hacia abajo, igual que el peso",
      "Horizontalmente hacia la derecha, acelerando la caja",
      "Horizontalmente hacia la izquierda, paralela a la superficie de contacto y oponiéndose al deslizamiento"
    ],
    correctIndex: 3,
    explanation: "La fuerza de rozamiento surge por las irregularidades microscópicas entre las superficies en contacto y se opone siempre al movimiento relativo entre ellas."
  },
  {
    id: "2eso_fq_088",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "test",
    question: "¿Qué conjunto incluye ÚNICAMENTE fuerzas que actúan a distancia, sin necesidad de contacto físico directo entre los cuerpos?",
    options: [
      "Fuerza gravitatoria, fuerza eléctrica y fuerza magnética",
      "Fuerza de rozamiento, fuerza elástica y tensión de una cuerda",
      "Fuerza normal, empuje manual y fuerza gravitatoria",
      "Rozamiento del aire, tensión y fuerza magnética"
    ],
    correctIndex: 0,
    explanation: "La gravedad, la interacción electrostática y el magnetismo ejercen su acción a través del espacio mediante campos, sin requerir contacto directo."
  },
  {
    id: "2eso_fq_089",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "short",
    question: "¿Cómo se llama el instrumento de laboratorio, basado en el estiramiento proporcional de un muelle (ley de Hooke), que sirve para medir fuerzas?",
    placeholder: "Escribe una palabra...",
    answer: "dinamómetro",
    acceptedAnswers: ["dinamómetro", "dinamometro", "el dinamometro", "el dinamómetro"],
    explanation: "El dinamómetro mide la intensidad de una fuerza en newtons aprovechando que el alargamiento de su resorte interno es proporcional a la fuerza aplicada."
  },
  {
    id: "2eso_fq_090",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "short",
    question: "Dos alumnos empujan un armario en la misma dirección y sentido con fuerzas horizontales de 18 N y 14 N. ¿Cuál es el valor de la fuerza resultante en newtons (N)?",
    placeholder: "Escribe un número...",
    answer: "32",
    acceptedAnswers: ["32", "32 n", "32 newtons"],
    explanation: "Cuando dos fuerzas tienen la misma dirección y sentido, sus módulos se suman: F_R = 18 N + 14 N = 32 N."
  },
  {
    id: "2eso_fq_091",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_movimiento",
    type: "short",
    question: "¿Qué nombre recibe la unidad derivada del SI (equivalente a 1 kg·m/s²) empleada para medir fuerzas como el peso o el rozamiento?",
    placeholder: "Escribe el nombre de la unidad...",
    answer: "newton",
    acceptedAnswers: ["newton", "newtons", "n", "el newton"],
    explanation: "La unidad de fuerza en el SI es el newton (N), en honor a Isaac Newton; equivale a 1 kg · m/s²."
  },
  {
    id: "2eso_fq_092",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Qué transformación energética principal tiene lugar dentro de una central hidroeléctrica cuando el agua embalsada cae por las turbinas?",
    options: [
      "De energía nuclear a energía química almacenada",
      "De energía potencial gravitatoria a energía cinética y finalmente a energía eléctrica",
      "De energía luminosa directamente a energía térmica sin piezas móviles",
      "De energía sonora a energía potencial elástica"
    ],
    correctIndex: 1,
    explanation: "El agua retenida en altura almacena energía potencial gravitatoria; al descender gana energía cinética, hace girar las turbinas y el generador la transforma en energía eléctrica."
  },
  {
    id: "2eso_fq_093",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "Al calentar una cacerola con agua sobre el fuego, ¿qué mecanismo de transferencia de calor reparte la energía por toda la masa del líquido mediante el ascenso del agua caliente y el descenso del agua fría?",
    options: [
      "Radiación electromagnética en el vacío",
      "Conducción exclusiva sin movimiento de materia",
      "Convección térmica (corrientes de convección en fluidos)",
      "Sublimación inversa"
    ],
    correctIndex: 2,
    explanation: "En líquidos y gases, las zonas calientes se dilatan, disminuyen su densidad y ascienden mientras las zonas frías más densas bajan, generando corrientes de convección."
  },
  {
    id: "2eso_fq_094",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "Si mezclamos agua caliente a 70 °C con agua fría a 20 °C dentro de un termo aislado, ¿qué ocurre espontáneamente hasta alcanzar el equilibrio térmico?",
    options: [
      "El agua fría cede calor al agua caliente, que pasa a hervir a 100 °C",
      "Ambas temperaturas permanecen separadas indefinidamente sin cambiar",
      "Las dos temperaturas descienden hasta 0 °C",
      "El agua caliente transfiere calor al agua fría hasta que toda la mezcla alcanza una temperatura común intermedia"
    ],
    correctIndex: 3,
    explanation: "El calor fluye siempre de forma espontánea desde el cuerpo a mayor temperatura hacia el de menor temperatura hasta que ambas temperaturas se igualan (equilibrio térmico)."
  },
  {
    id: "2eso_fq_095",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Por qué las sartenes y cazuelas suelen fabricarse con fondo metálico y mango de plástico termoestable o madera?",
    options: [
      "Porque los metales son buenos conductores térmicos que transmiten rápido el calor al alimento, mientras la madera y el plástico son aislantes térmicos que evitan quemaduras",
      "Porque los plásticos conducen el calor mucho mejor que el cobre y el acero",
      "Porque los metales son totalmente incapaces de calentarse por conducción",
      "Porque la madera se funde antes que el agua y protege el fogón"
    ],
    correctIndex: 0,
    explanation: "Aprovechamos la alta conductividad térmica de metales (aluminio, acero, cobre) para cocinar y la baja conductividad de aislantes (madera, baquelita, silicona) para sujetar con seguridad."
  },
  {
    id: "2eso_fq_096",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "Se deja caer una pelota desde 5 m de altura, punto en el que tiene 40 J de energía potencial y 0 J de energía cinética. Despreciando el rozamiento con el aire, cuando pasa exactamente por la mitad de altura (2,5 m), ¿cuáles son sus energías?",
    options: [
      "Ep = 40 J y Ec = 40 J",
      "Ep = 20 J y Ec = 20 J",
      "Ep = 0 J y Ec = 20 J",
      "Ep = 30 J y Ec = 0 J"
    ],
    correctIndex: 1,
    explanation: "Al reducirse la altura a la mitad, la energía potencial se reduce a la mitad (20 J); como la energía mecánica total (40 J) se conserva, los otros 20 J se han transformado en energía cinética."
  },
  {
    id: "2eso_fq_097",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "test",
    question: "¿Por qué las lámparas y enchufes de una vivienda se conectan en paralelo en lugar de en serie?",
    options: [
      "Para que si se apaga la luz del salón se apague automáticamente la nevera",
      "Para reducir la tensión de cada enchufe a menos de 1 voltio",
      "Para que cada aparato reciba la misma tensión y funcione de manera independiente sin interrumpirse si otro se apaga o se funde",
      "Porque en los circuitos en paralelo no circula corriente eléctrica"
    ],
    correctIndex: 2,
    explanation: "En una conexión en paralelo cada rama dispone de su propio camino de corriente y soporta la misma tensión de la red (230 V), garantizando funcionamiento autónomo."
  },
  {
    id: "2eso_fq_098",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "short",
    question: "¿Mediante qué mecanismo de propagación del calor se calienta el mango de una cuchara metálica cuando su otro extremo se introduce en un caldo muy caliente?",
    placeholder: "Escribe una palabra...",
    answer: "conducción",
    acceptedAnswers: ["conducción", "conduccion", "la conduccion", "la conducción"],
    explanation: "La conducción térmica transmite energía de partícula a partícula a través de los sólidos, especialmente rápido en metales, sin transporte neto de materia."
  },
  {
    id: "2eso_fq_099",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "short",
    question: "Calcula la energía mecánica total en julios (J) de un dron que en un instante posee 35 J de energía cinética y 85 J de energía potencial.",
    placeholder: "Escribe un número...",
    answer: "120",
    acceptedAnswers: ["120", "120 j", "120 julios"],
    explanation: "La energía mecánica es la suma de la energía cinética y la energía potencial: Em = Ec + Ep = 35 J + 85 J = 120 J."
  },
  {
    id: "2eso_fq_100",
    courseId: "2eso",
    subjectId: "fisica_quimica",
    topicId: "fq2_energia",
    type: "short",
    question: "Por una resistencia de 8 Ω circula una intensidad de corriente de 1,5 A. Aplicando la ley de Ohm (V = I · R), ¿cuál es el voltaje en voltios (V)?",
    placeholder: "Escribe un número...",
    answer: "12",
    acceptedAnswers: ["12", "12 v", "12 voltios"],
    explanation: "Según la ley de Ohm, la diferencia de potencial es V = I · R = 1,5 A · 8 Ω = 12 V."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · PRIMERA LENGUA EXTRANJERA: INGLÉS (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_en_051",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Select the verb form used for a fixed public timetable: \"The express train to Valencia ___ at 7:40 every weekday morning.\"",
    options: [
      "leave",
      "leaves",
      "is leaving",
      "leaving"
    ],
    correctIndex: 1,
    explanation: "Los horarios fijos de trenes, vuelos o clases se expresan en Present Simple; con sujeto singular de 3.ª persona («The express train») se añade «-s»: «leaves»."
  },
  {
    id: "2eso_en_052",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Which sentence puts the adverb of frequency in the grammatically right position?",
    options: [
      "Daniel is always punctual for robotics club.",
      "Daniel always is punctual for robotics club.",
      "Daniel arrives punctual always for robotics club.",
      "Always Daniel is punctual for robotics club."
    ],
    correctIndex: 0,
    explanation: "Los adverbios de frecuencia («always, usually, often, never») se colocan detrás del verbo «to be» («is always»), pero delante de los demás verbos principales."
  },
  {
    id: "2eso_en_053",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Pick the form that expresses a temporary situation around now: \"I normally cycle to class, but this week my dad ___ me because my bike is broken.\"",
    options: [
      "drives",
      "drove",
      "is driving",
      "drive"
    ],
    correctIndex: 2,
    explanation: "Aunque el hábito habitual va en Present Simple («normally cycle»), una acción temporal limitada a esta semana («this week») requiere Present Continuous («is driving»)."
  },
  {
    id: "2eso_en_054",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Identify the suitable form for a stative verb of preference: \"Thanks for offering, but I ___ dark chocolate to white chocolate.\"",
    options: [
      "am preferring",
      "preferring",
      "was prefer",
      "prefer"
    ],
    correctIndex: 3,
    explanation: "«Prefer» es un verbo estático (de gusto o preferencia) y normalmente no se conjuga en tiempos continuos; se utiliza Present Simple («prefer»)."
  },
  {
    id: "2eso_en_055",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Select the accurate Past Simple question: \"___ your teammates ___ the regional trophy last Sunday?\"",
    options: [
      "Did / win",
      "Did / won",
      "Were / win",
      "Do / won"
    ],
    correctIndex: 0,
    explanation: "En las preguntas en Past Simple el auxiliar «Did» ya lleva la marca de pasado, por lo que el verbo principal debe ir en infinitivo sin «to» («win», nunca «won»)."
  },
  {
    id: "2eso_en_056",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "test",
    question: "Fill in the gap with the past form of 'there is / there are': \"___ any empty seats left in the theatre last Friday night?\"",
    options: [
      "Was there",
      "Were there",
      "Did there",
      "Are there"
    ],
    correctIndex: 1,
    explanation: "Como «empty seats» es un sustantivo plural y la referencia temporal es pasada («last Friday night»), corresponde la forma interrogativa plural «Were there»."
  },
  {
    id: "2eso_en_057",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "short",
    question: "Type the Past Simple of the irregular verb \"bring\": \"Uncle Tom ___ homemade empanadas to our family picnic.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "brought",
    acceptedAnswers: ["brought"],
    explanation: "«Bring» es un verbo irregular: bring – brought – brought."
  },
  {
    id: "2eso_en_058",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_presents",
    type: "short",
    question: "Type the Past Simple of the irregular verb \"choose\": \"After reading three brochures, we ___ the hiking trail in Asturias.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "chose",
    acceptedAnswers: ["chose"],
    explanation: "El pasado simple de «choose» pierde una «o»: choose – chose – chosen."
  },
  {
    id: "2eso_en_059",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Pick the negative Past Continuous form: \"Sorry I missed your call at 6 p.m.; I ___ my phone because it was on silent.\"",
    options: [
      "weren't checking",
      "didn't checking",
      "wasn't checking",
      "am not checking"
    ],
    correctIndex: 2,
    explanation: "El Past Continuous negativo con «I» se forma con «wasn't + verbo en -ing» («wasn't checking»)."
  },
  {
    id: "2eso_en_060",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Identify the verb form for the longer background action: \"The electricity suddenly went out while the chef ___ dinner.\"",
    options: [
      "prepares",
      "prepared",
      "were preparing",
      "was preparing"
    ],
    correctIndex: 3,
    explanation: "La acción en curso interrumpida (introducida por «while») se expresa en Past Continuous; con sujeto singular («the chef») corresponde «was preparing»."
  },
  {
    id: "2eso_en_061",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Select the accurate interrogative structure with 'used to': \"___ your grandmother ___ bake bread at home when she lived in the village?\"",
    options: [
      "Did / use to",
      "Did / used to",
      "Was / use to",
      "Does / used to"
    ],
    correctIndex: 0,
    explanation: "En preguntas con el auxiliar «Did», «used to» pierde la «-d» final y pasa a su forma base: «Did ... use to + infinitivo»."
  },
  {
    id: "2eso_en_062",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Pick the conjunction that best introduces the sudden interrupting action: \"Sofia was cycling down the avenue ___ a stray dog ran across the lane.\"",
    options: [
      "during",
      "when",
      "since",
      "already"
    ],
    correctIndex: 1,
    explanation: "«When» suele introducir la acción breve en Past Simple («a stray dog ran») que interrumpe una acción prolongada en Past Continuous."
  },
  {
    id: "2eso_en_063",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Which sentence correctly expresses a single finished event in the past (where 'used to' would be wrong)?",
    options: [
      "Last Saturday we used to visit the archaeological museum in Alcalá.",
      "Last Saturday we use to visited the archaeological museum in Alcalá.",
      "Last Saturday we visited the archaeological museum in Alcalá.",
      "Last Saturday we were use to visit the archaeological museum in Alcalá."
    ],
    correctIndex: 2,
    explanation: "«Used to» solo se utiliza para hábitos o estados repetidos del pasado; para un hecho puntual ocurrido una sola vez («Last Saturday») debe usarse Past Simple."
  },
  {
    id: "2eso_en_064",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "test",
    question: "Fill in the scene-setting verb in this story opening: \"It was a bright Sunday morning: birds ___ in the trees and children were laughing in the square.\"",
    options: [
      "was singing",
      "sang",
      "are singing",
      "were singing"
    ],
    correctIndex: 3,
    explanation: "Para describir el ambiente o acciones simultáneas de fondo en una narración en pasado se usa Past Continuous; con sujeto plural («birds») corresponde «were singing»."
  },
  {
    id: "2eso_en_065",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "short",
    question: "Supply the Past Continuous of \"run\" (2 words): \"At 7:30 a.m., Hector ___ along the river path.\"",
    placeholder: "Escribe 2 palabras...",
    answer: "was running",
    acceptedAnswers: ["was running"],
    explanation: "Con sujeto singular masculino usamos «was», y el verbo «run» (monosílabo consonante-vocal-consonante) duplica la «n» al añadir «-ing»: «was running»."
  },
  {
    id: "2eso_en_066",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_past_cont",
    type: "short",
    question: "Type the Past Simple of \"catch\": \"While the goalkeeper was diving to the left, he ___ the ball brilliantly.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "caught",
    acceptedAnswers: ["caught"],
    explanation: "«Catch» es un verbo irregular: catch – caught – caught."
  },
  {
    id: "2eso_en_067",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Select the adverb showing that an action happened sooner than expected: \"Don't print the boarding passes; Clara has ___ downloaded them onto her phone.\"",
    options: [
      "already",
      "yet",
      "ever",
      "ago"
    ],
    correctIndex: 0,
    explanation: "«Already» (ya) se coloca entre «have/has» y el participio pasado en oraciones afirmativas para señalar que algo se ha completado antes de lo previsto."
  },
  {
    id: "2eso_en_068",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Distinguish between 'been' and 'gone': \"Where is Mateo? — He isn't at home right now; he has ___ to the dentist.\"",
    options: [
      "been",
      "gone",
      "went",
      "going"
    ],
    correctIndex: 1,
    explanation: "Usamos «has gone» cuando la persona se ha marchado a un lugar y todavía permanece allí (no ha regresado), mientras que «has been» indica que fue y ya volvió."
  },
  {
    id: "2eso_en_069",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Pick the question phrase used to ask about the duration of a state up to the present: \"___ have your cousins owned their rescue dog?\"",
    options: [
      "How many",
      "When",
      "How long",
      "What time"
    ],
    correctIndex: 2,
    explanation: "«How long + Present Perfect» pregunta cuánto tiempo lleva ocurriendo una situación que empezó en el pasado y continúa en el presente."
  },
  {
    id: "2eso_en_070",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Which sentence uses 'never' accurately with Present Perfect (avoiding a double negative)?",
    options: [
      "My younger brother hasn't never flown in an aeroplane.",
      "My younger brother never has fly in an aeroplane.",
      "My younger brother hasn't never flew in an aeroplane.",
      "My younger brother has never flown in an aeroplane."
    ],
    correctIndex: 3,
    explanation: "En inglés «never» ya aporta valor negativo, por lo que acompaña al auxiliar afirmativo («has never») seguido del participio pasado («flown»)."
  },
  {
    id: "2eso_en_071",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "test",
    question: "Select the tense that fits an unfinished time period ('so far this term'): \"We ___ three chapters of the English reader so far this term.\"",
    options: [
      "have finished",
      "finished",
      "were finishing",
      "finishes"
    ],
    correctIndex: 0,
    explanation: "Expresiones de periodo aún no concluido como «so far this term» (en lo que va de trimestre) requieren Present Perfect («have finished»)."
  },
  {
    id: "2eso_en_072",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "short",
    question: "Fill in the gap with \"for\" or \"since\": \"Javier hasn't checked his messages ___ Monday morning.\"",
    placeholder: "Escribe for o since...",
    answer: "since",
    acceptedAnswers: ["since"],
    explanation: "«Monday morning» señala el punto exacto de inicio de la situación, por lo que se emplea «since» (en cambio, «for» introduce duraciones)."
  },
  {
    id: "2eso_en_073",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "short",
    question: "Type the Past Participle of \"speak\": \"Has anyone in your group ever ___ in front of an auditorium?\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "spoken",
    acceptedAnswers: ["spoken"],
    explanation: "La 3.ª columna (participio pasado) del verbo irregular «speak» es «spoken» (speak – spoke – spoken)."
  },
  {
    id: "2eso_en_074",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_present_perfect",
    type: "short",
    question: "Type the Past Participle of \"take\": \"Look at these snapshots! Lucia has ___ forty photos of the cathedral.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "taken",
    acceptedAnswers: ["taken"],
    explanation: "El participio pasado de «take» es «taken» (take – took – taken)."
  },
  {
    id: "2eso_en_075",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Select the polite modal expression to ask permission in class: \"Excuse me, Mr. Evans, ___ borrow a spare calculator for the test?\"",
    options: [
      "must I to",
      "could I",
      "am I can",
      "should I to"
    ],
    correctIndex: 1,
    explanation: "«Could I + infinitivo sin to» es una forma educada y natural de pedir permiso o un favor; los modales nunca van seguidos de «to»."
  },
  {
    id: "2eso_en_076",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Pick the right structure for obligation in the past: \"The lift was out of order yesterday, so we ___ climb six flights of stairs.\"",
    options: [
      "musted",
      "must to",
      "had to",
      "have to"
    ],
    correctIndex: 2,
    explanation: "El modal «must» carece de forma de pasado; para expresar obligación pasada se usa siempre «had to + infinitivo»."
  },
  {
    id: "2eso_en_077",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Select the modal expressing strong logical certainty: \"Look at that huge queue outside the bakery! Their croissants ___ delicious.\"",
    options: [
      "can't be",
      "mustn't be",
      "don't have to be",
      "must be"
    ],
    correctIndex: 3,
    explanation: "«Must + infinitivo» también expresa una deducción lógica casi segura basada en pruebas visibles («deben de estar buenísimos»)."
  },
  {
    id: "2eso_en_078",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Identify the modal used to express logical impossibility: \"That tall man over there ___ Jorge; Jorge is currently on an exchange trip in Ireland.\"",
    options: [
      "can't be",
      "mustn't be",
      "must be",
      "shouldn't be"
    ],
    correctIndex: 0,
    explanation: "Para deducir que algo es lógicamente imposible («no puede ser Jorge») se utiliza «can't be», y nunca «mustn't be»."
  },
  {
    id: "2eso_en_079",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Pick the form expressing negative possibility: \"Don't count on an outdoor concert tonight; the band ___ perform if the wind gets stronger.\"",
    options: [
      "might not to",
      "might not",
      "doesn't might",
      "can't to"
    ],
    correctIndex: 1,
    explanation: "La posibilidad negativa se forma con «might not» (o «may not») seguido directamente del verbo en infinitivo sin «to»."
  },
  {
    id: "2eso_en_080",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "test",
    question: "Select the grammatically accurate question with 'have to': \"___ your sister ___ wear a lab coat during her internship?\"",
    options: [
      "Does / has to",
      "Must / to",
      "Does / have to",
      "Has / to"
    ],
    correctIndex: 2,
    explanation: "Con la semi-modal «have to» se forma la interrogación con «Do/Does + sujeto + have to + infinitivo» («Does your sister have to wear...»)."
  },
  {
    id: "2eso_en_081",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "short",
    question: "Fill in the negative past modal of ability: \"The fog was so thick that drivers ___ see the traffic signs.\"",
    placeholder: "Escribe couldn't o could not...",
    answer: "couldn't",
    acceptedAnswers: ["couldn't", "could not", "couldnt"],
    explanation: "«Couldn't» (forma contraída de «could not») expresa falta de capacidad o imposibilidad en el pasado."
  },
  {
    id: "2eso_en_082",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_modals",
    type: "short",
    question: "Supply the negative of \"have to\" for 3rd person singular (3 words): \"On Fridays, Alicia ___ attend afternoon robotics because the lab is closed.\"",
    placeholder: "Escribe 3 palabras...",
    answer: "doesn't have to",
    acceptedAnswers: ["doesn't have to", "doesnt have to", "does not have to"],
    explanation: "La ausencia de obligación en 3.ª persona singular se expresa con «doesn't have to» («no tiene por qué / no hace falta que»)."
  },
  {
    id: "2eso_en_083",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Pick the future form used for predictions based on personal opinion: \"In my opinion, electric bicycles ___ much more popular within five years.\"",
    options: [
      "become",
      "became",
      "are becoming to",
      "will become"
    ],
    correctIndex: 3,
    explanation: "Tras expresiones de opinión personal como «I think, I'm sure, in my opinion» se emplea «will + infinitivo» para hacer predicciones futuras."
  },
  {
    id: "2eso_en_084",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Select the form expressing a prior personal intention: \"Hugo has been saving his allowance for months because he ___ buy a drawing tablet.\"",
    options: [
      "is going to",
      "will to",
      "goes to",
      "shall to"
    ],
    correctIndex: 0,
    explanation: "Cuando existe un plan o intención decidida previamente antes de hablar (como ahorrar durante meses), se emplea «be going to + infinitivo»."
  },
  {
    id: "2eso_en_085",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Identify the suitable negative future auxiliary for a personal promise: \"Don't worry about your secret — I promise I ___ tell a single soul.\"",
    options: [
      "don't",
      "won't",
      "am not",
      "didn't"
    ],
    correctIndex: 1,
    explanation: "Las promesas y decisiones espontáneas se expresan con «will» en afirmativa y «won't» (= will not) en negativa."
  },
  {
    id: "2eso_en_086",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Watch the tense inside the 'if'-clause of this First Conditional: \"We will miss the ferry to Menorca if the taxi ___ stuck in traffic.\"",
    options: [
      "will get",
      "got",
      "gets",
      "getting"
    ],
    correctIndex: 2,
    explanation: "En el First Conditional nunca se pone «will» en la proposición introducida por «if»; el verbo va siempre en Present Simple («gets»)."
  },
  {
    id: "2eso_en_087",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Select the modal that can replace 'will' in the result clause of a First Conditional to grant permission: \"If you finish the lab report early, you ___ leave ten minutes early.\"",
    options: [
      "will can",
      "could to",
      "are",
      "can"
    ],
    correctIndex: 3,
    explanation: "En la oración principal del First Conditional pueden usarse modales como «can, may, might, should» en lugar de «will» según el matiz (permiso, posibilidad o consejo)."
  },
  {
    id: "2eso_en_088",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "test",
    question: "Identify the Zero Conditional form used for scientific facts that are always true: \"If you heat pure water to 100 °C at sea level, it ___.\"",
    options: [
      "boils",
      "boiled",
      "would boil",
      "was boiling"
    ],
    correctIndex: 0,
    explanation: "El Zero Conditional expresa leyes generales y hechos científicos usando Present Simple en ambas proposiciones: «If + Present Simple, Present Simple»."
  },
  {
    id: "2eso_en_089",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "short",
    question: "Fill in the negative Present Simple of \"hurry\" (2 words): \"If you ___, we will arrive late for the theatre show.\"",
    placeholder: "Escribe 2 palabras...",
    answer: "don't hurry",
    acceptedAnswers: ["don't hurry", "dont hurry", "do not hurry"],
    explanation: "La cláusula condicional del First Conditional lleva Present Simple: en negativa con «you» resulta «don't hurry»."
  },
  {
    id: "2eso_en_090",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "short",
    question: "Supply the Present Continuous of \"fly\" for a booked arrangement (2 words): \"Everything is packed! I ___ to Dublin tomorrow at 8 a.m.\"",
    placeholder: "Escribe 2 palabras...",
    answer: "am flying",
    acceptedAnswers: ["am flying", "'m flying", "i'm flying"],
    explanation: "Los planes futuros confirmados con fecha, hora o billetes comprados se expresan con Present Continuous: «I am flying»."
  },
  {
    id: "2eso_en_091",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_future_cond",
    type: "short",
    question: "Type the single conjunction meaning 'if ... not': \"The plants will wither ___ somebody waters them this weekend.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "unless",
    acceptedAnswers: ["unless"],
    explanation: "«Unless» equivale a «a menos que / si no» y va seguido de un verbo en forma afirmativa («unless somebody waters them»)."
  },
  {
    id: "2eso_en_092",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Select the relative pronoun referring to an object or thing: \"The documentary ___ we watched in geography class explained urban heat islands.\"",
    options: [
      "who",
      "which",
      "where",
      "whose"
    ],
    correctIndex: 1,
    explanation: "Para antecedentes que son cosas o animales («The documentary») se emplea el pronombre relativo «which» (o «that»)."
  },
  {
    id: "2eso_en_093",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Identify the relative adverb referring to a period of time: \"August is the month ___ most families in Spain take their summer holidays.\"",
    options: [
      "where",
      "who",
      "when",
      "whose"
    ],
    correctIndex: 2,
    explanation: "Cuando el antecedente expresa tiempo («the month, the day, the year»), el adverbio relativo apropiado es «when»."
  },
  {
    id: "2eso_en_094",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Pick the quantifier suitable for an uncountable noun ('noise'): \"There is ___ noise in the corridor to concentrate on my essay.\"",
    options: [
      "too many",
      "many",
      "a few",
      "too much"
    ],
    correctIndex: 3,
    explanation: "«Noise» es un sustantivo incontable, por lo que el exceso se expresa con «too much» (en cambio, «too many» acompaña a sustantivos contables en plural)."
  },
  {
    id: "2eso_en_095",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Select the quantifier that fits a countable plural noun ('students'): \"Only ___ students volunteered for the recycling stand, so we need extra help.\"",
    options: [
      "a few",
      "a little",
      "much",
      "any"
    ],
    correctIndex: 0,
    explanation: "«A few» (unos pocos) se usa delante de sustantivos contables en plural («students»), mientras que «a little» y «much» acompañan a incontables."
  },
  {
    id: "2eso_en_096",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Pick the Present Simple Passive singular form: \"Most of the glass packaging collected in this town ___ at a modern plant.\"",
    options: [
      "recycles",
      "is recycled",
      "are recycled",
      "was recycle"
    ],
    correctIndex: 1,
    explanation: "«Packaging» es incontable (concordancia singular) y recibe la acción, por lo que la pasiva en presente es «is + participio pasado» («is recycled»)."
  },
  {
    id: "2eso_en_097",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "test",
    question: "Avoid the false friend! Choose the right noun: \"I didn't buy this novel; I borrowed it for two weeks from the school ___.\"",
    options: [
      "bookshop",
      "notebook",
      "library",
      "magazine"
    ],
    correctIndex: 2,
    explanation: "«Library» es un «falso amigo»: significa biblioteca (donde se toman libros prestados), mientras que una tienda donde se compran libros es una «bookshop» o «bookstore»."
  },
  {
    id: "2eso_en_098",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "short",
    question: "Supply the Past Simple Passive of \"build\" (2 words): \"Those two stone bridges ___ by the Romans almost two thousand years ago.\"",
    placeholder: "Escribe 2 palabras...",
    answer: "were built",
    acceptedAnswers: ["were built"],
    explanation: "Con sujeto paciente plural («Those two stone bridges») en pasado, la voz pasiva se construye con «were» + participio pasado irregular de «build» («built»)."
  },
  {
    id: "2eso_en_099",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "short",
    question: "Fill in the gap with \"some\" or \"any\": \"Did you spot ___ spelling mistakes in my draft?\"",
    placeholder: "Escribe some o any...",
    answer: "any",
    acceptedAnswers: ["any"],
    explanation: "En oraciones interrogativas y negativas generales (que no sean ofertas ni peticiones educadas) se emplea «any»."
  },
  {
    id: "2eso_en_100",
    courseId: "2eso",
    subjectId: "ingles",
    topicId: "en2_passive_relatives",
    type: "short",
    question: "Type the short preposition that introduces the agent in a passive sentence: \"The first practical telephone was patented ___ Alexander Graham Bell in 1876.\"",
    placeholder: "Escribe una palabra en inglés...",
    answer: "by",
    acceptedAnswers: ["by"],
    explanation: "En la voz pasiva en inglés, el complemento agente (quien realiza la acción) se introduce siempre con la preposición «by»."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · TECNOLOGÍA Y DIGITALIZACIÓN (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_td_051",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "Dentro de la memoria técnica de un proyecto de taller, ¿qué documento detalla los materiales necesarios, sus cantidades, precios unitarios y el coste económico total?",
    options: [
      "El presupuesto",
      "El boceto artístico inicial",
      "El listado de normas de seguridad del aula",
      "La vista en perspectiva caballera"
    ],
    correctIndex: 0,
    explanation: "El presupuesto permite calcular y controlar el coste económico del proyecto desglosando materiales, componentes, mano de obra e impuestos."
  },
  {
    id: "2eso_td_052",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "Un componente electrónico mide 4 mm de longitud real y lo dibujamos en un plano a escala de ampliación 10 : 1. ¿Cuánto medirá su representación sobre el papel?",
    options: [
      "0,4 mm",
      "40 mm (4 cm)",
      "14 mm",
      "400 mm (40 cm)"
    ],
    correctIndex: 1,
    explanation: "La escala 10 : 1 significa que 10 unidades en el dibujo equivalen a 1 unidad real, por lo que multiplicamos la medida real por 10: 4 mm · 10 = 40 mm."
  },
  {
    id: "2eso_td_053",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "En las vistas diédricas normalizadas del dibujo técnico, ¿qué indica una línea fina de trazos discontinuos?",
    options: [
      "El contorno exterior visible de la pieza",
      "El borde externo de la hoja de papel A4",
      "Aristas o contornos ocultos situados detrás de alguna superficie opaca",
      "Una zona que debe pintarse obligatoriamente de color rojo"
    ],
    correctIndex: 2,
    explanation: "Las aristas visibles se dibujan con línea continua gruesa, mientras que las aristas que existen pero quedan tapadas desde esa vista se trazan con línea discontinua."
  },
  {
    id: "2eso_td_054",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "¿Qué rasgo geométrico caracteriza a la perspectiva isométrica utilizada para representar piezas en 3D?",
    options: [
      "Dos de sus ejes forman 90° y el tercero se dibuja a 45°",
      "Solo representa objetos bidimensionales sin profundidad",
      "Sus tres ejes son paralelos entre sí y nunca se cortan",
      "Sus tres ejes de coordenadas (X, Y, Z) forman ángulos iguales de 120° entre sí"
    ],
    correctIndex: 3,
    explanation: "«Isométrica» significa «igual medida»: los tres ejes forman exactamente 120° entre sí, repartiendo los 360° del plano en tres sectores idénticos."
  },
  {
    id: "2eso_td_055",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "De acuerdo con las normas de acotación en dibujo técnico, ¿cuál de estas acciones se considera un ERROR que debe evitarse?",
    options: [
      "Cruzar líneas de cota entre sí o utilizar las propias aristas de la pieza como líneas de cota",
      "Indicar cada dimensión real una sola vez sin repetir cotas innecesarias",
      "Dibujar líneas auxiliares de cota perpendiculares a la arista medida",
      "Colocar las flechas tocando las líneas auxiliares de cota"
    ],
    correctIndex: 0,
    explanation: "Para mantener la claridad del plano, las líneas de cota nunca deben coincidir con las aristas del dibujo ni cruzarse entre sí."
  },
  {
    id: "2eso_td_056",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "test",
    question: "¿Qué instrumento de medida de precisión del taller —dotado de mordazas exteriores, interiores y sonda— mide longitudes y diámetros con una precisión de décimas de milímetro?",
    options: [
      "La escuadra de carpintero",
      "El calibre o pie de rey",
      "El compás de puntas",
      "El flexómetro de obra"
    ],
    correctIndex: 1,
    explanation: "Gracias a su escala principal y a su nonio (o pantalla digital), el calibre o pie de rey mide exteriores, interiores y profundidades con gran exactitud."
  },
  {
    id: "2eso_td_057",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "short",
    question: "En el sistema europeo de vistas diédricas, ¿cómo se denomina la vista frontal principal de un objeto, elegida por ser la que más información aporta?",
    placeholder: "Escribe una palabra...",
    answer: "alzado",
    acceptedAnswers: ["alzado", "el alzado"],
    explanation: "El alzado es la vista de referencia frontal en torno a la cual se colocan la planta (debajo) y el perfil izquierdo (a la derecha)."
  },
  {
    id: "2eso_td_058",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_proceso",
    type: "short",
    question: "¿En qué unidad de medida se expresan por convenio las cifras de cota en los planos mecánicos e industriales cuando no se indica ninguna otra unidad?",
    placeholder: "Escribe una unidad...",
    answer: "milímetros",
    acceptedAnswers: ["milímetros", "milimetros", "mm", "en milimetros", "en milímetros"],
    explanation: "En dibujo industrial normalizado todas las cotas se sobrentienden en milímetros (mm), evitando tener que escribir el símbolo junto a cada cifra."
  },
  {
    id: "2eso_td_059",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Qué diferencia general existe entre las maderas blandas (coníferas como el pino o el abeto) y las maderas duras (frondosas como el roble o el nogal)?",
    options: [
      "Las maderas blandas son metales sintéticos y las duras proceden del petróleo",
      "Las maderas blandas crecen mucho más despacio y son siempre más pesadas y caras que las duras",
      "Las maderas blandas proceden de árboles de crecimiento rápido, son más ligeras, económicas y fáciles de trabajar, mientras las duras son más densas, resistentes y costosas",
      "Las maderas duras se disuelven instantáneamente en agua fría"
    ],
    correctIndex: 2,
    explanation: "Las coníferas crecen deprisa dando maderas ligeras y abundantes (pino, abeto), muy empleadas en embalaje, construcción y carpintería, frente a la mayor densidad y durabilidad de frondosas como roble o haya."
  },
  {
    id: "2eso_td_060",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿De qué está fabricado un tablero artificial de aglomerado muy común en muebles económicos?",
    options: [
      "De una única tabla maciza de roble sin encolar",
      "De planchas metálicas de aluminio remachadas",
      "De láminas de vidrio templado unidas con silicona",
      "De virutas y trozos pequeños de madera triturada mezclados con cola sintética y prensados en caliente"
    ],
    correctIndex: 3,
    explanation: "El aglomerado aprovecha restos y virutas de madera encolados y prensados, ofreciendo tableros planos, estables y baratos que suelen recubrirse con melamina."
  },
  {
    id: "2eso_td_061",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Qué conjunto de propiedades explica el enorme uso del aluminio en aeronáutica, carpintería de ventanas y envases?",
    options: [
      "Su baja densidad (muy ligero), buena resistencia a la corrosión, maleabilidad y alta conductividad eléctrica y térmica",
      "Su altísima densidad superior a la del plomo y su fuerte magnetismo",
      "Su extrema fragilidad similar a la de la porcelana y su incapacidad para conducir electricidad",
      "Que se oxida y deshace completamente en pocos días al contacto con el aire"
    ],
    correctIndex: 0,
    explanation: "Obtenido de la bauxita, el aluminio pesa casi un tercio que el acero y forma una fina capa protectora de óxido que impide la corrosión profunda."
  },
  {
    id: "2eso_td_062",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "¿Qué propiedad mecánica describe la capacidad de un material para resistir golpes o impactos bruscos sin romperse (propiedad opuesta a la fragilidad)?",
    options: [
      "Conductividad térmica",
      "Tenacidad",
      "Transparencia óptica",
      "Fusibilidad"
    ],
    correctIndex: 1,
    explanation: "Un material tenaz (como el acero estructural) absorbe mucha energía antes de fracturarse ante un choque, al contrario que un material frágil (como el vidrio o la cerámica)."
  },
  {
    id: "2eso_td_063",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "En tecnología de materiales, ¿qué mide exactamente la «dureza» de un material?",
    options: [
      "Su peso total expresado en kilogramos",
      "La temperatura exacta a la que entra en ebullición",
      "Su resistencia a ser rayado, penetrado o desgastado superficialmente por otro material",
      "Su capacidad para doblarse repetidamente sin romperse"
    ],
    correctIndex: 2,
    explanation: "La dureza (evaluada por escalas como Mohs o ensayos de penetración) mide la oposición superficial al rayado o la abrasión; por ejemplo, el diamante es muy duro pero frágil ante un golpe fuerte."
  },
  {
    id: "2eso_td_064",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "test",
    question: "En el taller de Tecnología, ¿para qué se emplea una herramienta manual llamada «escofina»?",
    options: [
      "Para soldar cables eléctricos con estaño",
      "Para medir ángulos exactos en grados sexagesimales",
      "Para sujetar piezas firmemente contra el banco de trabajo",
      "Para desbastar y dar forma a la madera arrancando virutas mediante sus dientes gruesos triangulares"
    ],
    correctIndex: 3,
    explanation: "La escofina posee un picado grueso ideal para rebajar madera rápidamente; después se afina el acabado con una lima o papel de lija."
  },
  {
    id: "2eso_td_065",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "short",
    question: "¿Cómo se denomina la aleación ferrosa de hierro con un porcentaje de carbono superior al 2 %, muy utilizada en tapas de alcantarilla y bloques de motor?",
    placeholder: "Escribe una palabra...",
    answer: "fundición",
    acceptedAnswers: ["fundición", "fundicion", "la fundicion", "la fundición", "hierro fundido"],
    explanation: "Mientras el acero contiene menos del 2 % de carbono, las fundiciones poseen entre un 2 % y un 6,67 % de carbono, lo que las hace más duras y fáciles de moldear en líquido pero más frágiles."
  },
  {
    id: "2eso_td_066",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_materiales",
    type: "short",
    question: "¿Qué propiedad mecánica permite a un cuerpo (como una goma o un muelle) recuperar su forma inicial al desaparecer la fuerza que lo deformaba?",
    placeholder: "Escribe una palabra...",
    answer: "elasticidad",
    acceptedAnswers: ["elasticidad", "la elasticidad"],
    explanation: "La elasticidad es la capacidad de sufrir deformaciones reversibles bajo una carga; la propiedad contraria (conservar la nueva forma) es la plasticidad."
  },
  {
    id: "2eso_td_067",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿Qué tipo de palanca es una carretilla de obra o un cascanueces, en los que la resistencia se sitúa entre el punto de apoyo (fulcro) y la fuerza aplicada?",
    options: [
      "Palanca de segundo género (siempre tiene ventaja mecánica, pues el brazo de fuerza es mayor que el de resistencia)",
      "Palanca de tercer género (siempre requiere más fuerza que la resistencia)",
      "Palanca de primer género (el fulcro está en el centro)",
      "Mecanismo de biela-manivela"
    ],
    correctIndex: 0,
    explanation: "En las palancas de segundo grado el fulcro está en un extremo, la resistencia en medio y la fuerza en el otro extremo, logrando siempre multiplicar la fuerza aplicada."
  },
  {
    id: "2eso_td_068",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "Mediante una polea móvil simple (sin rozamiento, donde F = R / 2) queremos levantar verticalmente un saco que pesa R = 160 N. ¿Qué fuerza F debemos ejercer sobre la cuerda?",
    options: [
      "160 N",
      "80 N",
      "320 N",
      "40 N"
    ],
    correctIndex: 1,
    explanation: "En una polea móvil el peso de la carga se reparte por igual entre los dos tramos verticales de cuerda, reduciendo a la mitad la fuerza necesaria: F = 160 / 2 = 80 N."
  },
  {
    id: "2eso_td_069",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿Qué tipo de transformación del movimiento realiza un mecanismo de biela-manivela (como el de los pistones de un motor de automóvil o una máquina de coser antigua)?",
    options: [
      "Transmite únicamente corriente eléctrica continua sin partes móviles",
      "Convierte un movimiento circular uniforme en un movimiento eléctrico",
      "Transforma un movimiento circular en un movimiento rectilíneo alternativo (de vaivén) y viceversa",
      "Multiplica la temperatura sin variar la posición de las piezas"
    ],
    correctIndex: 2,
    explanation: "El conjunto biela-manivela enlaza el giro continuo de un cigüeñal con el desplazamiento rectilíneo de vaivén de un pistón, siendo reversible en ambos sentidos."
  },
  {
    id: "2eso_td_070",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿A qué tipo de estructura artificial corresponde el esqueleto de un edificio moderno de viviendas construido con pilares verticales, vigas horizontales y forjados de hormigón armado?",
    options: [
      "Estructura neumática inflable",
      "Estructura colgante de cables",
      "Estructura masiva megalítica",
      "Estructura entramada"
    ],
    correctIndex: 3,
    explanation: "Las estructuras entramadas se componen de un armazón de barras verticales (pilares) y horizontales (vigas) rígidamente unidas que reparten las cargas hacia los cimientos."
  },
  {
    id: "2eso_td_071",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "test",
    question: "¿Qué función cumple una polea fija simple (como la de un pozo tradicional) al elevar un cubo de agua?",
    options: [
      "Cambia la dirección y sentido de la fuerza para tirar cómodamente hacia abajo, aunque la fuerza necesaria sigue siendo igual al peso (F = R)",
      "Reduce automáticamente a la cuarta parte el peso del cubo",
      "Transforma la fuerza manual en electricidad alterna",
      "Duplica la fuerza necesaria para subir la carga"
    ],
    correctIndex: 0,
    explanation: "Una polea fija no proporciona ventaja mecánica (F = R), pero facilita la ergonomía permitiendo aprovechar nuestro propio peso al tirar hacia abajo."
  },
  {
    id: "2eso_td_072",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "short",
    question: "¿Qué tipo de esfuerzo mecánico soporta una cartulina exactamente en la línea donde dos cuchillas de unas tijeras aplican fuerzas opuestas muy próximas para seccionarla?",
    placeholder: "Escribe una palabra...",
    answer: "cortadura",
    acceptedAnswers: ["cortadura", "cizalladura", "cizalla", "corte", "esfuerzo de cortadura", "esfuerzo de cizalladura"],
    explanation: "La cortadura o cizalladura se produce cuando dos fuerzas paralelas de sentido contrario actúan muy cerca entre sí tendiendo a cortar o deslizar una sección respecto a otra."
  },
  {
    id: "2eso_td_073",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "short",
    question: "En un sistema de poleas con correa, la polea motriz tiene 10 cm de diámetro y gira a 600 rpm. Si la polea conducida tiene 30 cm de diámetro (D₁ · N₁ = D₂ · N₂), ¿a cuántas rpm gira la conducida?",
    placeholder: "Escribe un número...",
    answer: "200",
    acceptedAnswers: ["200", "200 rpm"],
    explanation: "Despejando de D₁ · N₁ = D₂ · N₂: N₂ = (10 · 600) / 30 = 200 rpm (sistema reductor de velocidad)."
  },
  {
    id: "2eso_td_074",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_estructuras",
    type: "short",
    question: "¿De qué género (primero, segundo o tercero) es una palanca como unas pinzas o una caña de pescar, donde la fuerza se aplica entre el fulcro y la resistencia?",
    placeholder: "Escribe primero, segundo o tercero...",
    answer: "tercero",
    acceptedAnswers: ["tercero", "tercer", "tercer genero", "tercer género", "3", "3º", "3o", "tercer grado", "tercera clase"],
    explanation: "En las palancas de tercer género la fuerza se sitúa en el centro; aunque requieren mayor fuerza que la carga, permiten ganar precisión o velocidad en el extremo."
  },
  {
    id: "2eso_td_075",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Qué distingue en un circuito eléctrico a un «pulsador» (como el timbre de una puerta) frente a un «interruptor» corriente?",
    options: [
      "El pulsador genera energía química como una pila",
      "El pulsador solo cambia el estado del circuito mientras se mantiene apretado y vuelve a su posición de reposo al soltarlo",
      "El pulsador solo funciona con tensiones superiores a 1 000 V",
      "El interruptor no puede abrir ni cerrar el paso de corriente"
    ],
    correctIndex: 1,
    explanation: "Un interruptor mantiene de forma estable la posición abierta o cerrada tras accionarlo, mientras que el pulsador incorpora un muelle que lo devuelve al estado inicial al dejar de pulsar."
  },
  {
    id: "2eso_td_076",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Qué elemento de maniobra permite encender o apagar una misma lámpara desde dos puntos distintos de un pasillo o dormitorio?",
    options: [
      "Un par de resistencias fijas en serie",
      "Un fusible cerámico",
      "Un par de conmutadores (elementos de tres terminales capaces de desviar la corriente por dos caminos)",
      "Un voltímetro conectado en serie"
    ],
    correctIndex: 2,
    explanation: "El circuito conmutado emplea dos conmutadores conectados entre sí de forma que al accionar cualquiera de ellos cambia el estado de la lámpara."
  },
  {
    id: "2eso_td_077",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Cómo se llama el efecto físico por el que el paso de corriente eléctrica a través de una resistencia desprende calor, aprovechado en tostadoras, planchas y hornos?",
    options: [
      "Efecto fotoeléctrico",
      "Efecto Doppler",
      "Efecto Venturi",
      "Efecto Joule (efecto calorífico)"
    ],
    correctIndex: 3,
    explanation: "Al chocar los electrones en movimiento con los átomos del conductor resistivo se disipa energía en forma de calor; este fenómeno se denomina efecto Joule."
  },
  {
    id: "2eso_td_078",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "¿Cuál es la resistencia equivalente de dos resistencias iguales de 12 Ω conectadas en paralelo?",
    options: [
      "6 Ω",
      "24 Ω",
      "12 Ω",
      "144 Ω"
    ],
    correctIndex: 0,
    explanation: "En paralelo se cumple 1/R_eq = 1/R₁ + 1/R₂ = 1/12 + 1/12 = 2/12 = 1/6, de modo que R_eq = 6 Ω (menor que cualquiera de las resistencias individuales)."
  },
  {
    id: "2eso_td_079",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "Un radiador eléctrico de 2 kW de potencia permanece encendido durante 3 horas seguidas. ¿Cuánta energía eléctrica ha consumido?",
    options: [
      "5 kWh",
      "6 kWh",
      "0,67 kWh",
      "1,5 kWh"
    ],
    correctIndex: 1,
    explanation: "La energía consumida es el producto de la potencia por el tiempo de funcionamiento: E = P · t = 2 kW · 3 h = 6 kWh."
  },
  {
    id: "2eso_td_080",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "test",
    question: "Al montar un circuito escolar con una pila de 9 V y un diodo LED, ¿por qué debemos respetar su polaridad y colocar una resistencia de protección en serie?",
    options: [
      "Porque el LED funciona en cualquier sentido y necesita la máxima intensidad posible",
      "Porque la resistencia convierte la corriente eléctrica en sonido",
      "Porque el LED solo conduce corriente en un sentido (ánodo al positivo y cátodo al negativo) y la resistencia limita la corriente para evitar que se funda",
      "Porque el LED solo emite luz cuando el circuito permanece abierto"
    ],
    correctIndex: 2,
    explanation: "Un diodo LED es un componente semiconductor polarizado (pata larga = ánodo +, pata corta = cátodo −) muy sensible al exceso de intensidad, por lo que requiere resistencia limitadora."
  },
  {
    id: "2eso_td_081",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "short",
    question: "En las etiquetas de electrodomésticos y bombillas aparece el símbolo «W» para indicar su potencia eléctrica. ¿Cómo se llama esa unidad en español?",
    placeholder: "Escribe el nombre de la unidad...",
    answer: "vatio",
    acceptedAnswers: ["vatio", "vatios", "watt", "watts", "w", "el vatio"],
    explanation: "La potencia eléctrica se mide en vatios (W), equivalente a 1 julio por segundo (1 W = 1 V · 1 A)."
  },
  {
    id: "2eso_td_082",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_electricidad",
    type: "short",
    question: "Por una resistencia de 15 Ω circula una corriente de 0,4 A. Aplicando la ley de Ohm (V = I · R), ¿qué voltaje en voltios (V) se aplica a sus extremos?",
    placeholder: "Escribe un número...",
    answer: "6",
    acceptedAnswers: ["6", "6 v", "6 voltios"],
    explanation: "Multiplicando intensidad por resistencia: V = 0,4 A · 15 Ω = 6 V."
  },
  {
    id: "2eso_td_083",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "Dentro de los pilares del pensamiento computacional, ¿en qué consiste la «abstracción»?",
    options: [
      "En traducir un texto literario a otro idioma palabra por palabra",
      "En añadir miles de detalles decorativos innecesarios a un programa",
      "En eliminar todos los datos numéricos de un algoritmo",
      "En centrarse únicamente en la información y las reglas esenciales de un problema, filtrando los detalles irrelevantes"
    ],
    correctIndex: 3,
    explanation: "La abstracción permite crear un modelo simplificado y manejable de la realidad (como el plano esquemático del Metro de Madrid), reteniendo solo lo relevante para resolver el problema."
  },
  {
    id: "2eso_td_084",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "En un videojuego programado por bloques aparece la condición lógica «(llave == 1) Y (puerta_tocada == verdadero)». ¿Cuándo se abrirá la puerta?",
    options: [
      "Únicamente cuando se cumplan las dos condiciones a la vez (tener la llave y tocar la puerta)",
      "Cuando se cumpla al menos una de las dos condiciones aunque falle la otra",
      "Cuando ambas condiciones sean falsas simultáneamente",
      "Siempre, con independencia del valor de las variables"
    ],
    correctIndex: 0,
    explanation: "El operador lógico conjuntivo «Y» (AND) solo devuelve verdadero cuando todas las expresiones que enlaza son verdaderas al mismo tiempo."
  },
  {
    id: "2eso_td_085",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "Analiza esta estructura condicional doble: «temperatura = 12; si temperatura >= 20 entonces mensaje = \"Calor\" si no mensaje = \"Fresco\"». ¿Qué texto guardará «mensaje»?",
    options: [
      "\"Calor\"",
      "\"Fresco\"",
      "\"CalorFresco\"",
      "Ninguno, el programa queda bloqueado en un bucle infinito"
    ],
    correctIndex: 1,
    explanation: "Al ser 12 >= 20 falso, el programa ignora la rama «entonces» y ejecuta únicamente la rama alternativa «si no», asignando \"Fresco\"."
  },
  {
    id: "2eso_td_086",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "¿Cuándo conviene elegir un bucle condicional («repetir hasta que...») en lugar de un bucle contado («repetir 10 veces»)?",
    options: [
      "Cuando queremos ejecutar una instrucción una sola vez sin repetirla nunca",
      "Cuando está prohibido usar sensores o teclas en el programa",
      "Cuando no conocemos de antemano cuántas repeticiones harán falta y queremos continuar hasta que se cumpla una condición (como llegar a la meta o quedarse sin vidas)",
      "Cuando el programa no contiene ninguna instrucción en su interior"
    ],
    correctIndex: 2,
    explanation: "Los bucles condicionales adaptan dinámicamente el número de iteraciones al estado del programa o a la interacción del usuario."
  },
  {
    id: "2eso_td_087",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "En entornos de programación por bloques como Scratch, ¿qué función cumplen los bloques de «eventos» (por ejemplo, «al presionar la tecla espacio» o «al hacer clic en este objeto»)?",
    options: [
      "Almacenan listas de números decimales en el disco duro",
      "Sustituyen a los operadores matemáticos de suma y resta",
      "Borran automáticamente las variables del proyecto",
      "Disparan o inician la ejecución de una secuencia de bloques en respuesta a un suceso concreto del usuario o del propio programa"
    ],
    correctIndex: 3,
    explanation: "La programación orientada a eventos permite que el código reaccione instantáneamente a pulsaciones, clics, colisiones o mensajes internos."
  },
  {
    id: "2eso_td_088",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "test",
    question: "¿Qué ventaja principal aporta definir una función o bloque personalizado («Mis bloques») para una secuencia de pasos que se repite en distintos lugares de un programa?",
    options: [
      "Permite reutilizar el código, hace el programa más claro y modular, y facilita corregir errores modificándolo en un único lugar",
      "Obliga a reescribir el mismo código diez veces aumentando su longitud",
      "Impide el uso de variables y bucles dentro del proyecto",
      "Hace que el ordenador no necesite memoria RAM para ejecutarlo"
    ],
    correctIndex: 0,
    explanation: "Encapsular tareas recurrentes en funciones o bloques propios mejora la legibilidad, evita duplicar código y simplifica el mantenimiento."
  },
  {
    id: "2eso_td_089",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "short",
    question: "En un diagrama de flujo estándar, ¿qué figura geométrica (rectángulo, rombo u óvalo) representa los bloques de «Inicio» y «Fin» del algoritmo?",
    placeholder: "Escribe una figura...",
    answer: "óvalo",
    acceptedAnswers: ["óvalo", "ovalo", "el ovalo", "el óvalo", "elipse"],
    explanation: "En los diagramas de flujo el óvalo (o rectángulo redondeado terminal) marca el comienzo y la terminación del algoritmo, el rectángulo los procesos y el rombo las decisiones."
  },
  {
    id: "2eso_td_090",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "short",
    question: "¿Cómo se llama el proceso de buscar, analizar y corregir fallos o errores («bugs») en un programa informático?",
    placeholder: "Escribe una palabra...",
    answer: "depuración",
    acceptedAnswers: ["depuración", "depuracion", "debugging", "la depuracion", "la depuración"],
    explanation: "La depuración (debugging) consiste en probar el algoritmo paso a paso para identificar errores lógicos o de sintaxis y subsanarlos."
  },
  {
    id: "2eso_td_091",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_programacion",
    type: "short",
    question: "Sigue esta secuencia de instrucciones: «a = 3; b = 5; a = a * b; a = a - 4». ¿Cuál es el valor final de la variable «a»?",
    placeholder: "Escribe un número...",
    answer: "11",
    acceptedAnswers: ["11"],
    explanation: "Primero «a» pasa a valer 3 · 5 = 15; a continuación se le resta 4, quedando finalmente a = 11."
  },
  {
    id: "2eso_td_092",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Qué componente hardware interno del ordenador actúa como su «cerebro», interpretando y ejecutando las instrucciones de los programas y realizando cálculos aritméticos y lógicos?",
    options: [
      "La fuente de alimentación",
      "El microprocesador o CPU (Unidad Central de Proceso)",
      "El lector de tarjetas SD",
      "El ventilador de la caja"
    ],
    correctIndex: 1,
    explanation: "La CPU (integrada por la unidad de control y la unidad aritmético-lógica) procesa las instrucciones de los programas y coordina el funcionamiento del resto del equipo."
  },
  {
    id: "2eso_td_093",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Cuál de las siguientes opciones contiene ÚNICAMENTE periféricos de entrada/salida (capaces tanto de introducir datos al ordenador como de extraer información de él)?",
    options: [
      "Teclado, ratón y micrófono",
      "Monitor tradicional, impresora básica y altavoces",
      "Pantalla táctil, memoria USB y router de red",
      "Escáner óptico, cámara web y ratón"
    ],
    correctIndex: 2,
    explanation: "La pantalla táctil muestra imágenes y recibe toques; la memoria USB permite leer y escribir archivos; y el router envía y recibe paquetes de datos."
  },
  {
    id: "2eso_td_094",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Cuál es la función primordial de un sistema operativo (como Linux, Windows, macOS o Android) en un dispositivo digital?",
    options: [
      "Sustituir físicamente al procesador y al disco duro",
      "Navegar únicamente por páginas de redes sociales",
      "Impedir que el usuario instale programas de aplicación",
      "Actuar de intermediario entre el hardware y el usuario, gestionando recursos (CPU, memoria, archivos, periféricos) para que puedan ejecutarse las aplicaciones"
    ],
    correctIndex: 3,
    explanation: "El sistema operativo es el software base imprescindible sin el cual el hardware no puede comunicarse con el usuario ni ejecutar aplicaciones."
  },
  {
    id: "2eso_td_095",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Qué garantiza fundamentalmente la licencia de un programa de «software libre» (como LibreOffice, GIMP o GNU/Linux)?",
    options: [
      "Las libertades de ejecutar el programa con cualquier propósito, estudiar su código fuente, modificarlo y redistribuir copias",
      "Que carece de autoría legal y no puede usarse en centros educativos",
      "Que su código fuente permanece siempre secreto y cerrado bajo patente",
      "Que nunca puede recibir actualizaciones ni soporte técnico"
    ],
    correctIndex: 0,
    explanation: "«Libre» en software libre se refiere a libertad (acceso al código fuente y derecho a estudiarlo, mejorarlo y compartirlo), no simplemente a gratuidad."
  },
  {
    id: "2eso_td_096",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "¿Qué función principal realiza el «router» (enrutador) en una red doméstica o escolar?",
    options: [
      "Aumentar la resolución en píxeles de las fotografías del monitor",
      "Interconectar la red local (LAN) con redes externas como Internet y encaminar los paquetes de datos hacia su destino correcto",
      "Sustituir al antivirus del sistema operativo bloqueando el teclado",
      "Almacenar de forma permanente todas las películas de Internet en su interior"
    ],
    correctIndex: 1,
    explanation: "El router enlaza redes distintas y decide la ruta óptima para enviar y recibir cada paquete de datos entre los dispositivos locales e Internet."
  },
  {
    id: "2eso_td_097",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "test",
    question: "En ciberseguridad, ¿qué caracteriza específicamente al tipo de software malicioso denominado «ransomware»?",
    options: [
      "Muestra únicamente anuncios publicitarios inofensivos en la barra del navegador",
      "Mejora automáticamente la velocidad de descarga de la red Wi-Fi",
      "Cifra o bloquea los archivos y sistemas de la víctima exigiendo el pago de un rescate para recuperar el acceso",
      "Actualiza los controladores oficiales de la tarjeta gráfica"
    ],
    correctIndex: 2,
    explanation: "El ransomware («secuestro de datos») inutiliza documentos y equipos mediante cifrado; las copias de seguridad desconectadas y el software actualizado son defensas esenciales."
  },
  {
    id: "2eso_td_098",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "short",
    question: "¿Cómo se llama la unidad mínima de información digital en informática, capaz de representar únicamente dos estados (0 o 1)?",
    placeholder: "Escribe una palabra...",
    answer: "bit",
    acceptedAnswers: ["bit", "el bit", "un bit"],
    explanation: "Un bit («binary digit») es la unidad elemental del sistema binario con el que los circuitos electrónicos almacenan y procesan cualquier dato."
  },
  {
    id: "2eso_td_099",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "short",
    question: "¿Cuántos bits forman exactamente un byte?",
    placeholder: "Escribe un número...",
    answer: "8",
    acceptedAnswers: ["8", "ocho", "8 bits"],
    explanation: "Un byte equivale a 8 bits y permite representar 2⁸ = 256 combinaciones distintas (suficientes para codificar caracteres básicos)."
  },
  {
    id: "2eso_td_100",
    courseId: "2eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td2_digital",
    type: "short",
    question: "¿Con qué siglas inglesas de tres letras se denomina una red informática de área local que conecta equipos dentro de un mismo edificio, vivienda o instituto?",
    placeholder: "Escribe tres letras...",
    answer: "LAN",
    acceptedAnswers: ["lan", "red lan"],
    explanation: "LAN corresponde a «Local Area Network» (red de área local), en contraste con WAN («Wide Area Network», red de área extensa)."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 2º ESO · EDUCACIÓN EN VALORES CÍVICOS Y ÉTICOS (ampliación: 051-100)
  // =========================================================================
  {
    id: "2eso_val_051",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "Tus amigos te presionan para participar en una broma pesada que puede humillar a un alumno menor. ¿Qué respuesta demuestra autonomía personal frente a la presión de grupo?",
    options: [
      "Participar en silencio para evitar que se rían de ti",
      "Expresar con firmeza y calma que no vas a participar porque daña a otra persona, manteniendo tu criterio propio",
      "Insultar agresivamente a todo tu grupo de amigos para imponerte",
      "Grabar la broma con el móvil para subirla después a redes sociales"
    ],
    correctIndex: 1,
    explanation: "Resistir la presión negativa de grupo implica defender los propios principios morales con asertividad y respeto, sin ceder por miedo al rechazo ni recurrir a la agresividad."
  },
  {
    id: "2eso_val_052",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Qué caracteriza al estilo comunicativo «pasivo» frente al estilo asertivo y al agresivo?",
    options: [
      "Expresar los propios derechos con serenidad respetando a la otra persona",
      "Imponer la propia voluntad levantando la voz y despreciando los sentimientos ajenos",
      "Evitar manifestar las propias opiniones o necesidades por miedo al conflicto o a desagradar, acumulando frustración interna",
      "Escuchar atentamente para llegar a acuerdos beneficiosos para ambas partes"
    ],
    correctIndex: 2,
    explanation: "Quien se comunica de forma pasiva antepone siempre los deseos ajenos a sus derechos legítimos, lo que acaba minando su autoestima y generando malestar."
  },
  {
    id: "2eso_val_053",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Qué actitud refleja realmente la «resiliencia» ante un suspenso inesperado o una decepción personal?",
    options: [
      "Fingir que no sentimos ninguna emoción y no volver a intentarlo jamás",
      "Culpar exclusivamente a los demás sin revisar nunca nuestros hábitos",
      "Rendirse de inmediato convencidos de que nada puede mejorar",
      "Aceptar la frustración, analizar qué podemos aprender del error, pedir apoyo si hace falta y volver a intentarlo con una estrategia mejor"
    ],
    correctIndex: 3,
    explanation: "La resiliencia no significa ser insensible al dolor, sino afrontar las dificultades con flexibilidad, apoyo social y capacidad de aprendizaje y superación."
  },
  {
    id: "2eso_val_054",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "En la gestión de conflictos cotidianos, ¿qué persigue una negociación cooperativa («ganar-ganar»)?",
    options: [
      "Buscar soluciones creativas que atiendan los intereses legítimos de todas las partes preservando la relación",
      "Derrotar completamente a la otra parte aunque la relación quede destruida",
      "Ignorar el problema indefinidamente hasta que empeore",
      "Dejar que decida siempre la persona con mayor fuerza física"
    ],
    correctIndex: 0,
    explanation: "El enfoque cooperativo transforma el conflicto en una oportunidad para colaborar y construir acuerdos duraderos en los que ambas partes se sientan escuchadas y respetadas."
  },
  {
    id: "2eso_val_055",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "Cuando practicamos el pensamiento crítico, ¿qué trampa mental conocemos como «sesgo de confirmación»?",
    options: [
      "El hábito de contrastar un dato en tres fuentes independientes antes de aceptarlo",
      "La tendencia a buscar, recordar y creer únicamente la información que coincide con nuestras ideas previas, descartando las pruebas contrarias",
      "La capacidad de cambiar de opinión cuando aparecen evidencias sólidas",
      "El olvido involuntario de una fecha histórica durante un examen"
    ],
    correctIndex: 1,
    explanation: "Reconocer el sesgo de confirmación nos ayuda a cuestionar nuestras propias certezas y a escuchar argumentos distintos con rigor intelectual."
  },
  {
    id: "2eso_val_056",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Por qué la educación emocional insiste en identificar y poner nombre preciso a lo que sentimos (tristeza, frustración, miedo, celos, alegría)?",
    options: [
      "Porque las emociones negativas deben prohibirse y castigarse siempre",
      "Porque conocer nuestras emociones elimina la necesidad de pensar racionalmente",
      "Porque comprender qué sentimos y por qué lo sentimos es el primer paso para regular nuestra conducta de manera saludable y comunicarnos mejor",
      "Porque todas las personas sienten exactamente lo mismo ante cada situación"
    ],
    correctIndex: 2,
    explanation: "Todas las emociones cumplen una función adaptativa; reconocerlas sin juzgarlas permite gestionar cómo actuamos en lugar de reaccionar impulsivamente."
  },
  {
    id: "2eso_val_057",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "test",
    question: "¿Cómo se construye nuestra identidad personal a lo largo de la adolescencia y de toda la vida?",
    options: [
      "Queda completamente cerrada e inmutable el día en que nacemos",
      "Depende únicamente de las marcas de ropa que compramos",
      "Se forma en aislamiento total, sin ninguna influencia de la familia, las amistades o la cultura",
      "Es un proceso dinámico y relacional que integra nuestras experiencias, vínculos sociales, cultura y las decisiones libres que vamos tomando"
    ],
    correctIndex: 3,
    explanation: "La identidad personal evoluciona continuamente: nos construimos en diálogo con quienes nos rodean y mediante nuestras propias elecciones éticas y vitales."
  },
  {
    id: "2eso_val_058",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "short",
    question: "¿Cómo se denomina la capacidad de una persona para afrontar las adversidades, adaptarse a las dificultades y salir fortalecida de ellas?",
    placeholder: "Escribe una palabra...",
    answer: "resiliencia",
    acceptedAnswers: ["resiliencia", "la resiliencia"],
    explanation: "La resiliencia combina fortaleza interior, flexibilidad y apoyo social para superar situaciones difíciles sin perder el sentido ni la esperanza."
  },
  {
    id: "2eso_val_059",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "short",
    question: "¿Qué término opuesto a «autonomía» describe la conducta moral regida exclusivamente por normas impuestas desde fuera o por miedo al castigo?",
    placeholder: "Escribe una palabra...",
    answer: "heteronomía",
    acceptedAnswers: ["heteronomía", "heteronomia", "la heteronomia", "la heteronomía"],
    explanation: "En la heteronomía moral el sujeto obedece reglas externas sin haberlas reflexionado ni asumido libremente desde su propia conciencia."
  },
  {
    id: "2eso_val_060",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_identidad",
    type: "short",
    question: "¿Cómo se llama el método pacífico y voluntario de resolución de conflictos en el que una tercera persona imparcial ayuda a las partes a dialogar para construir su propio acuerdo?",
    placeholder: "Escribe una palabra...",
    answer: "mediación",
    acceptedAnswers: ["mediación", "mediacion", "la mediacion", "la mediación"],
    explanation: "En la mediación escolar o social, la persona mediadora facilita la comunicación sin imponer soluciones ni juzgar a los implicados."
  },
  {
    id: "2eso_val_061",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿En qué consistía el método filosófico de Sócrates (la mayéutica) para investigar qué son la justicia, la valentía o el bien?",
    options: [
      "En dialogar formulando preguntas críticas que llevan al interlocutor a examinar sus prejuicios y descubrir verdades más fundadas por sí mismo",
      "En imponer sus opiniones mediante amenazas sin dejar hablar a nadie",
      "En cobrar elevadas sumas por enseñar a ganar debates con argumentos falsos",
      "En memorizar normas sin cuestionar jamás su significado"
    ],
    correctIndex: 0,
    explanation: "Sócrates concebía la filosofía como un examen compartido mediante el diálogo racional («una vida sin examen no merece ser vivida»)."
  },
  {
    id: "2eso_val_062",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Qué entendía realmente el filósofo griego Epicuro por la vida feliz y el placer verdadero?",
    options: [
      "Acumular lujos ilimitados y entregarse a excesos físicos constantes",
      "Alcanzar la serenidad del ánimo (ataraxia) y la ausencia de dolor mediante placeres sencillos, moderación, amistad y superación de los miedos irracionales",
      "Despreciar la amistad y vivir obsesionado por el poder político",
      "Sufrir voluntariamente todo tipo de dolores sin buscar bienestar alguno"
    ],
    correctIndex: 1,
    explanation: "Lejos del tópico del desenfreno, el epicureísmo propone un cálculo prudente de los deseos: disfrutar con sobriedad de los placeres naturales y necesarios, sobre todo la amistad y la filosofía."
  },
  {
    id: "2eso_val_063",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Cuál es una enseñanza central de la ética estoica (defendida por Séneca, Epicteto y Marco Aurelio)?",
    options: [
      "Dejarse arrastrar por la ira y la venganza ante cualquier contratiempo",
      "Creer que el dinero y la fama son las únicas fuentes reales de felicidad",
      "Distinguir entre lo que depende de nosotros (nuestros juicios, actitudes y actos) y lo que no depende de nosotros, cultivando el autocontrol y la virtud",
      "Evitar cualquier compromiso con el deber y el bien común"
    ],
    correctIndex: 2,
    explanation: "Los estoicos enseñan que nuestra libertad interior reside en cómo interpretamos y respondemos racionalmente a los hechos externos que no podemos controlar."
  },
  {
    id: "2eso_val_064",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Qué aporta la llamada «ética del cuidado» (desarrollada por pensadoras como Carol Gilligan) a la reflexión moral contemporánea?",
    options: [
      "Afirma que los seres humanos son completamente autosuficientes y nunca necesitan ayuda",
      "Sustituye los derechos humanos por normas exclusivamente económicas",
      "Niega el valor moral de la empatía y de los vínculos afectivos",
      "Destaca que las personas somos vulnerables e interdependientes y reivindica el valor ético de cuidar, escuchar y atender las necesidades concretas de los demás"
    ],
    correctIndex: 3,
    explanation: "La ética del cuidado complementa la ética de la justicia recordando que la vida humana solo es posible gracias a redes de cuidado mutuo y responsabilidad afectiva."
  },
  {
    id: "2eso_val_065",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "Frente a la «ética de mínimos» exigible a toda la ciudadanía, ¿qué designa la «ética de máximos» en una sociedad pluralista?",
    options: [
      "Los proyectos personales, filosóficos o religiosos de plenitud y felicidad que pueden proponerse libremente, pero nunca imponerse por la fuerza a los demás",
      "El código penal obligatorio aprobado por el Parlamento estatal",
      "Un conjunto de normas que autoriza vulnerar los Derechos Humanos",
      "La obligación legal de que todos los ciudadanos compartan idénticas aficiones y creencias"
    ],
    correctIndex: 0,
    explanation: "Según Adela Cortina, la ética de mínimos garantiza la justicia básica común, mientras que la ética de máximos ofrece ideales diversos de vida buena que se invitan, no se imponen."
  },
  {
    id: "2eso_val_066",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Qué diferencia a una norma jurídica (ley estatal) de una norma moral?",
    options: [
      "Las normas jurídicas son siempre secretas y las morales se publican en el Boletín Oficial del Estado",
      "Las normas jurídicas son aprobadas por las instituciones públicas y su incumplimiento conlleva sanción legal, mientras las normas morales obligan en conciencia por convicción ética",
      "No existe ninguna diferencia: todo lo legal es automáticamente ético en cualquier régimen",
      "Las normas morales solo rigen en el tráfico rodado y las jurídicas en la amistad"
    ],
    correctIndex: 1,
    explanation: "Aunque en una democracia muchas leyes protegen valores éticos fundamentales, derecho y moral se distinguen por su origen, ámbito y tipo de sanción."
  },
  {
    id: "2eso_val_067",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "test",
    question: "¿Por qué la filosofía ética suele criticar el «relativismo moral extremo» (la idea de que todo vale igual según cada cultura o individuo)?",
    options: [
      "Porque impide respetar tradiciones gastronómicas o idiomas diferentes",
      "Porque obliga a imponer una única religión en todos los continentes",
      "Porque nos dejaría sin argumentos morales objetivos para rechazar prácticas gravemente injustas como la esclavitud, la tortura o el sometimiento de la mujer",
      "Porque afirma que los Derechos Humanos son universales"
    ],
    correctIndex: 2,
    explanation: "Respetar la diversidad cultural (pluralismo) es compatible con defender mínimos éticos universales basados en la dignidad humana, que el relativismo absoluto disolvería."
  },
  {
    id: "2eso_val_068",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "short",
    question: "¿Qué filósofo griego antiguo, maestro de Platón, promovió el examen racional de las propias ideas mediante el diálogo y la famosa frase «solo sé que no sé nada»?",
    placeholder: "Escribe un nombre...",
    answer: "Sócrates",
    acceptedAnswers: ["sócrates", "socrates"],
    explanation: "Sócrates inauguró el giro ético de la filosofía griega, poniendo en el centro la pregunta por la virtud, la justicia y el cuidado del alma."
  },
  {
    id: "2eso_val_069",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "short",
    question: "¿Cómo se llama la escuela filosófica antigua (representada por Séneca, Epicteto y Marco Aurelio) que busca la serenidad aceptando con entereza lo que no podemos controlar y actuando con virtud?",
    placeholder: "Escribe una palabra...",
    answer: "estoicismo",
    acceptedAnswers: ["estoicismo", "el estoicismo"],
    explanation: "El estoicismo, fundado por Zenón de Citio en Atenas y muy influyente en Roma, identifica la vida buena con el dominio racional de las pasiones y el cumplimiento del deber."
  },
  {
    id: "2eso_val_070",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_etica",
    type: "short",
    question: "¿Con qué palabra de origen griego designaba Aristóteles la felicidad plena o realización humana que se alcanza cultivando la virtud y la razón?",
    placeholder: "Escribe una palabra...",
    answer: "eudaimonía",
    acceptedAnswers: ["eudaimonía", "eudaimonia", "la eudaimonia", "la eudaimonía"],
    explanation: "Para Aristóteles la eudaimonía no es un placer pasajero, sino el florecimiento de las capacidades humanas a lo largo de una vida virtuosa."
  },
  {
    id: "2eso_val_071",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "Dentro de la clasificación histórica por generaciones de Derechos Humanos, ¿qué derechos caracterizan a la «tercera generación» o derechos de solidaridad?",
    options: [
      "Únicamente el derecho a la propiedad privada de tierras agrícolas",
      "La abolición de la libertad de prensa en épocas electorales",
      "Exclusivamente el derecho a cobrar salarios sin pagar impuestos",
      "Derechos colectivos orientados a la solidaridad global, como el derecho a la paz, a un medio ambiente sano y al desarrollo sostenible de los pueblos"
    ],
    correctIndex: 3,
    explanation: "Tras la 1.ª generación (civiles y políticos) y la 2.ª (económicos, sociales y culturales), la 3.ª generación reivindica bienes compartidos por toda la humanidad como la paz y el entorno saludable."
  },
  {
    id: "2eso_val_072",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Qué diferencia existe entre los conceptos de «xenofobia» y «racismo»?",
    options: [
      "La xenofobia es el rechazo u hostilidad hacia las personas extranjeras por su origen nacional, mientras el racismo se basa en la falsa idea de superioridad o inferioridad según rasgos étnicos o biológicos",
      "La xenofobia es un valor democrático positivo y el racismo una ley científica",
      "Ambos términos designan exclusivamente conflictos económicos entre empresas",
      "El racismo afecta únicamente al idioma hablado y la xenofobia solo a la edad"
    ],
    correctIndex: 0,
    explanation: "Aunque con frecuencia aparecen unidos, la xenofobia rechaza al «extranjero» o «forastero» y el racismo jerarquiza falsamente a los seres humanos por rasgos físicos o étnicos."
  },
  {
    id: "2eso_val_073",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "En el ámbito de la igualdad de género dentro de la familia y la sociedad, ¿qué significa la «corresponsabilidad»?",
    options: [
      "Asignar automáticamente todas las tareas del hogar a las mujeres por tradición",
      "Repartir de forma justa y equilibrada entre mujeres y hombres las tareas domésticas, el cuidado de las personas dependientes y la participación en la vida pública",
      "Prohibir que los adolescentes colaboren en el cuidado de su propia casa",
      "Considerar que las tareas de cuidado carecen de valor social"
    ],
    correctIndex: 1,
    explanation: "La corresponsabilidad rompe roles sexistas tradicionales y garantiza que todos los miembros de la familia y la sociedad dispongan de las mismas oportunidades de desarrollo personal y profesional."
  },
  {
    id: "2eso_val_074",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Por qué la libertad de expresión, siendo un derecho fundamental esencial en democracia, NO ampara los llamados «discursos de odio»?",
    options: [
      "Porque en democracia está prohibido criticar las decisiones de los gobiernos",
      "Porque la libertad de expresión solo existe para opiniones unánimes",
      "Porque incitar a la violencia, al desprecio o a la discriminación contra personas o grupos vulnerables atenta directamente contra su dignidad y derechos fundamentales",
      "Porque solo pueden expresarse opiniones a través de libros impresos"
    ],
    correctIndex: 2,
    explanation: "La libertad de expresión protege la crítica política, el debate plural y la disidencia pacífica, pero tiene límites claros frente a la calumnia y la incitación al odio o la violencia."
  },
  {
    id: "2eso_val_075",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿Qué objetivo persigue la «accesibilidad universal» (rampas, lectura fácil, subtítulos, braille, semáforos sonoros) respecto a los derechos de las personas con discapacidad?",
    options: [
      "Separar a las personas con discapacidad en espacios aislados del resto de la ciudad",
      "Sustituir las leyes de igualdad por acciones puntuales de caridad",
      "Limitar el acceso a los edificios públicos solo a quienes no necesitan apoyos",
      "Eliminar barreras físicas, sensoriales y cognitivas para que todas las personas puedan participar con autonomía e igualdad de oportunidades en la vida comunitaria"
    ],
    correctIndex: 3,
    explanation: "La Convención de la ONU sobre los Derechos de las Personas con Discapacidad entiende que las barreras están en el entorno no adaptado y exige entornos inclusivos para todos."
  },
  {
    id: "2eso_val_076",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "Naciones Unidas subraya que los Derechos Humanos son «indivisibles e interdependientes». ¿Qué consecuencia práctica implica este principio?",
    options: [
      "Que forman un conjunto conectado en el que todos son igualmente necesarios, pues vulnerar uno (como la educación o la salud) obstaculiza el disfrute efectivo de los demás",
      "Que cada país puede elegir libremente respetar solo dos o tres derechos y suprimir el resto",
      "Que los derechos políticos siempre anulan el derecho a la alimentación",
      "Que solo se aplican en tiempos de guerra y no en tiempos de paz"
    ],
    correctIndex: 0,
    explanation: "Sin alimentación, vivienda o educación resulta muy difícil ejercer plenamente las libertades civiles, y sin libertades democráticas es difícil reclamar derechos sociales."
  },
  {
    id: "2eso_val_077",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "test",
    question: "¿En qué se distingue la «tolerancia activa» de la simple indiferencia en una sociedad intercultural?",
    options: [
      "La tolerancia activa acepta pasivamente cualquier injusticia o violencia sin intervenir",
      "La tolerancia activa respeta, escucha y valora la diversidad legítima de creencias y culturas, pero rechaza firmemente las conductas que vulneran los Derechos Humanos",
      "La tolerancia activa consiste en ignorar completamente a quienes piensan diferente",
      "No hay diferencia: tolerar significa desentenderse de lo que les pase a los demás"
    ],
    correctIndex: 1,
    explanation: "Como señaló el filósofo Karl Popper con la paradoja de la tolerancia, una sociedad tolerante debe fomentar el respeto mutuo y, a la vez, defender los derechos frente a la intolerancia violenta."
  },
  {
    id: "2eso_val_078",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "short",
    question: "¿Qué palabra, acuñada por la filósofa española Adela Cortina, denomina el rechazo, aversión o desprecio hacia las personas pobres o sin recursos?",
    placeholder: "Escribe una palabra...",
    answer: "aporofobia",
    acceptedAnswers: ["aporofobia", "la aporofobia"],
    explanation: "Del griego «áporos» (sin recursos) y «fobos» (rechazo/miedo), la aporofobia señala que con frecuencia no se rechaza al extranjero por serlo, sino a quien carece de medios económicos."
  },
  {
    id: "2eso_val_079",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "short",
    question: "¿Cómo se llama la imagen mental simplificada y rígida que atribuye un mismo rasgo generalizado a todos los integrantes de un colectivo social?",
    placeholder: "Escribe una palabra...",
    answer: "estereotipo",
    acceptedAnswers: ["estereotipo", "el estereotipo", "un estereotipo"],
    explanation: "El estereotipo es una generalización reduccionista que suele alimentar prejuicios y acabar justificando conductas discriminatorias."
  },
  {
    id: "2eso_val_080",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_ddhh",
    type: "short",
    question: "¿Cómo se denomina el acoso deliberado y repetido (insultos, amenazas, suplantación o difusión de imágenes sin permiso) que sufre un menor mediante móviles, redes sociales o Internet?",
    placeholder: "Escribe una palabra...",
    answer: "ciberacoso",
    acceptedAnswers: ["ciberacoso", "ciberbullying", "cyberbullying", "el ciberacoso"],
    explanation: "El ciberacoso prolonga el daño las 24 horas del día y multiplica la audiencia de la humillación; requiere no difundirlo, guardar pruebas y avisar de inmediato a adultos y al centro."
  },
  {
    id: "2eso_val_081",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "Según la Constitución española de 1978, ¿qué órgano constitucional ejerce el poder ejecutivo dirigiendo la política interior y exterior y la Administración del Estado?",
    options: [
      "El Tribunal Supremo",
      "El Defensor del Pueblo",
      "El Gobierno de la nación (presidente, vicepresidentes y ministros)",
      "El Consejo Escolar del Estado"
    ],
    correctIndex: 2,
    explanation: "El artículo 97 de la Constitución atribuye al Gobierno la dirección política y administrativa y el ejercicio de la función ejecutiva y la potestad reglamentaria."
  },
  {
    id: "2eso_val_082",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Qué dos cámaras parlamentarias componen las Cortes Generales en España?",
    options: [
      "El Ayuntamiento y la Diputación Provincial",
      "El Tribunal Constitucional y el Consejo General del Poder Judicial",
      "La Asamblea Nacional y la Cámara de los Lores",
      "El Congreso de los Diputados y el Senado"
    ],
    correctIndex: 3,
    explanation: "Las Cortes Generales son bicamerales: el Congreso de los Diputados (cámara baja) y el Senado (cámara de representación territorial)."
  },
  {
    id: "2eso_val_083",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Cuál es la misión primordial del Tribunal Constitucional en el sistema democrático español?",
    options: [
      "Garantizar la supremacía de la Constitución revisando que las leyes la respeten y proteger los derechos fundamentales mediante el recurso de amparo",
      "Aprobar los Presupuestos Generales del Estado cada año",
      "Dirigir el tráfico urbano y gestionar los parques municipales",
      "Elegir directamente al presidente de la Comisión Europea"
    ],
    correctIndex: 0,
    explanation: "El Tribunal Constitucional es el intérprete supremo de la Constitución: puede anular leyes inconstitucionales y resolver conflictos de competencias entre el Estado y las comunidades autónomas."
  },
  {
    id: "2eso_val_084",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "El artículo 1.1 define a España como un Estado «social» y democrático de Derecho. ¿Qué implica concretamente la palabra «social»?",
    options: [
      "Que los poderes públicos deben desentenderse por completo de la pobreza y la sanidad",
      "Que el Estado interviene para promover la igualdad real de oportunidades garantizando servicios públicos básicos como educación, sanidad, pensiones y protección social",
      "Que está prohibida la iniciativa empresarial privada",
      "Que únicamente los ciudadanos con mayor patrimonio pueden acudir a escuelas públicas"
    ],
    correctIndex: 1,
    explanation: "El Estado social (Estado del bienestar) busca que la libertad y la igualdad sean efectivas mediante redes de protección y servicios universales financiados solidariamente."
  },
  {
    id: "2eso_val_085",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "Según el artículo 1.3 de la Constitución de 1978, la forma política del Estado español es la «monarquía parlamentaria». ¿Qué papel desempeña en ella el Rey?",
    options: [
      "Redacta y aprueba personalmente todas las leyes sin consultar al Congreso",
      "Nombra libremente a los alcaldes de todos los municipios sin elecciones",
      "Es el Jefe del Estado, simboliza su unidad y permanencia y ejerce funciones arbitrales y representativas, pero el gobierno y las leyes corresponden a los órganos elegidos democráticamente",
      "Preside el Gobierno y dirige directamente las campañas electorales de los partidos"
    ],
    correctIndex: 2,
    explanation: "En una monarquía parlamentaria el rey «reina, pero no gobierna»: sus actos oficiales requieren refrendo y están plenamente sometidos a la Constitución."
  },
  {
    id: "2eso_val_086",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Por qué en una democracia los derechos ciudadanos van siempre estrechamente ligados a deberes cívicos?",
    options: [
      "Porque solo quienes ocupan cargos políticos tienen derechos fundamentales",
      "Porque los deberes cívicos sirven para eliminar la libertad de expresión",
      "Porque los derechos existen sin necesidad de que nadie respete las normas de convivencia",
      "Porque el ejercicio efectivo de nuestros derechos requiere que todos respetemos los derechos ajenos, cumplamos las leyes, cuidemos los bienes públicos y contribuyamos solidariamente"
    ],
    correctIndex: 3,
    explanation: "La convivencia democrática se sostiene en la reciprocidad: el derecho de cada ciudadano a la educación, la seguridad o la limpieza pública depende del compromiso cívico colectivo."
  },
  {
    id: "2eso_val_087",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "test",
    question: "¿Qué derechos concretos otorga la ciudadanía de la Unión Europea a cualquier ciudadano español o de otro Estado miembro?",
    options: [
      "Circular y residir libremente en los países de la UE, votar y presentarse en elecciones municipales y al Parlamento Europeo, y recibir protección diplomática de cualquier país miembro en el exterior",
      "Quedar exento de cumplir las leyes de tráfico al viajar por Europa",
      "Dejar de pertenecer a su país de origen automáticamente",
      "Cambiar la moneda oficial de cada región sin autorización institucional"
    ],
    correctIndex: 0,
    explanation: "La ciudadanía europea complementa (sin sustituir) a la nacionalidad estatal y se asienta sobre los valores comunes de dignidad, democracia, igualdad y Estado de Derecho."
  },
  {
    id: "2eso_val_088",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "short",
    question: "Dentro de la división de poderes del Estado, ¿cuál de los tres poderes ejerce el Gobierno al aplicar las leyes y dirigir la Administración pública?",
    placeholder: "Escribe una palabra...",
    answer: "ejecutivo",
    acceptedAnswers: ["ejecutivo", "poder ejecutivo", "el poder ejecutivo"],
    explanation: "El poder ejecutivo corresponde al Gobierno, mientras el legislativo pertenece a las Cortes Generales y el judicial a los jueces y tribunales."
  },
  {
    id: "2eso_val_089",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "short",
    question: "¿Cómo se denomina el derecho democrático por el que toda la ciudadanía mayor de edad puede votar en las elecciones sin exclusiones de sexo, renta o origen?",
    placeholder: "Escribe dos palabras...",
    answer: "sufragio universal",
    acceptedAnswers: ["sufragio universal", "el sufragio universal", "voto universal"],
    explanation: "El sufragio universal, libre, igual, directo y secreto es la base de la representación democrática moderna (en España el voto femenino se aprobó en 1931)."
  },
  {
    id: "2eso_val_090",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_democracia",
    type: "short",
    question: "¿Qué nombre conjunto reciben las dos cámaras (Congreso de los Diputados y Senado) que representan al pueblo español y ejercen el poder legislativo estatal?",
    placeholder: "Escribe dos palabras...",
    answer: "Cortes Generales",
    acceptedAnswers: ["cortes generales", "las cortes generales", "cortes"],
    explanation: "Las Cortes Generales constituyen el parlamento bicameral español encargado de elaborar las leyes estatales, aprobar los Presupuestos y controlar la acción del Gobierno."
  },
  {
    id: "2eso_val_091",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué mide respectivamente la «huella de carbono» frente a la «huella hídrica» de un producto como unos pantalones vaqueros?",
    options: [
      "La huella de carbono mide los kilómetros de carretera y la hídrica solo el peso del botón metálico",
      "La huella de carbono cuantifica las emisiones de gases de efecto invernadero generadas en su ciclo de vida, mientras la huella hídrica mide el volumen total de agua dulce consumido en su producción",
      "Ambas miden únicamente el precio final de venta en la tienda",
      "La huella hídrica mide el CO₂ emitido por los aviones y la de carbono el agua de lluvia"
    ],
    correctIndex: 1,
    explanation: "Estos indicadores ambientales revelan el impacto invisible de lo que consumimos —por ejemplo, fabricar unos vaqueros consume miles de litros de agua desde el cultivo del algodón hasta el teñido."
  },
  {
    id: "2eso_val_092",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué principios éticos garantiza un producto certificado con el sello de «comercio justo» (como café, cacao o algodón)?",
    options: [
      "Que ha sido fabricado al menor coste salarial posible sin controles ambientales",
      "Que solo puede venderse en subastas internacionales privadas",
      "Precios dignos para los productores, condiciones laborales seguras, ausencia de explotación infantil, igualdad de género y prácticas ecológicas sostenibles",
      "Que no paga ningún impuesto ni cumple normas sanitarias"
    ],
    correctIndex: 2,
    explanation: "El comercio justo promueve relaciones comerciales más equitativas con pequeñas cooperativas de países en desarrollo, uniendo justicia social y cuidado ambiental."
  },
  {
    id: "2eso_val_093",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué plantea el principio ético de «justicia intergeneracional» frente a la crisis climática y la pérdida de biodiversidad?",
    options: [
      "Que cada generación tiene derecho absoluto a agotar todos los recursos naturales sin pensar en el futuro",
      "Que solo las generaciones futuras deben ocuparse de proteger los océanos y los bosques",
      "Que el cuidado del planeta es incompatible con cualquier bienestar humano actual",
      "Que tenemos el deber moral de conservar el clima, los ecosistemas y los recursos naturales para no privar a las generaciones futuras de una vida digna"
    ],
    correctIndex: 3,
    explanation: "Filósofos como Hans Jonas («El principio de responsabilidad») subrayan que nuestras decisiones tecnológicas y ambientales actuales condicionan el futuro de quienes aún no han nacido."
  },
  {
    id: "2eso_val_094",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Por qué conviene gestionar con mucho cuidado la privacidad y reflexionar antes de publicar fotografías, ubicación o datos personales en redes sociales?",
    options: [
      "Porque una vez publicado en Internet pierdes el control sobre su copia y difusión, pudiendo permanecer indefinidamente y afectar a tu seguridad o reputación futura",
      "Porque las redes sociales borran automáticamente todo contenido pasados cinco minutos",
      "Porque solo los familiares cercanos pueden ver un perfil público",
      "Porque la ley prohíbe usar contraseñas seguras en cuentas juveniles"
    ],
    correctIndex: 0,
    explanation: "Proteger la intimidad propia y la de los demás (no subir fotos de terceros sin su consentimiento) es una responsabilidad esencial de la ciudadanía digital."
  },
  {
    id: "2eso_val_095",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿Qué riesgo para el pensamiento crítico generan las llamadas «burbujas de filtro» producidas por los algoritmos de recomendación en redes sociales?",
    options: [
      "Obligan a leer periódicos científicos de todas las tendencias políticas cada mañana",
      "Muestran preferentemente contenidos afines a lo que ya nos gusta o creemos, reduciendo la exposición a puntos de vista diversos y reforzando prejuicios y polarización",
      "Impidiendo que se muestren vídeos entretenidos en teléfonos móviles",
      "Eliminan automáticamente cualquier noticia falsa de la red"
    ],
    correctIndex: 1,
    explanation: "Para maximizar el tiempo en pantalla, los algoritmos personalizan lo que vemos; diversificar nuestras fuentes informativas ayuda a romper esas cámaras de eco."
  },
  {
    id: "2eso_val_096",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "Al elaborar un trabajo escolar consultando artículos e imágenes de Internet, ¿qué práctica respeta la ética académica y los derechos de autor?",
    options: [
      "Copiar y pegar párrafos enteros cambiando solo el título y firmarlo como propio",
      "Utilizar cualquier fotografía con derechos reservados borrando la firma del autor",
      "Comprender la información, redactar con palabras propias, citar adecuadamente las fuentes consultadas y emplear imágenes con licencia libre o autorización",
      "Inventar referencias bibliográficas que nunca se han leído"
    ],
    correctIndex: 2,
    explanation: "Reconocer la autoría intelectual evita el plagio, demuestra rigor y educa en el respeto al trabajo creativo y científico ajeno."
  },
  {
    id: "2eso_val_097",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "test",
    question: "¿En qué fundamento ético se apoyan las leyes modernas de bienestar animal y la conservación de la biodiversidad?",
    options: [
      "En considerar a los animales simples objetos inanimados incapaces de sentir dolor",
      "En permitir la extinción de especies silvestres que no generan beneficio económico inmediato",
      "En prohibir por completo la observación científica de la naturaleza",
      "En reconocer a los animales como seres sintientes que merecen respeto y protección frente al maltrato, así como el valor irremplazable de los ecosistemas para la vida"
    ],
    correctIndex: 3,
    explanation: "La ética ecológica y animal amplía nuestra esfera de consideración moral hacia los seres sintientes y el equilibrio interdependiente de la biosfera."
  },
  {
    id: "2eso_val_098",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "short",
    question: "¿Qué expresión de dos palabras designa el aumento progresivo de la temperatura media de la atmósfera y los océanos causado sobre todo por las emisiones humanas de gases de efecto invernadero?",
    placeholder: "Escribe dos palabras...",
    answer: "calentamiento global",
    acceptedAnswers: ["calentamiento global", "el calentamiento global", "cambio climatico", "cambio climático", "el cambio climatico"],
    explanation: "El calentamiento global es el motor del cambio climático actual, asociado principalmente a la quema de combustibles fósiles y la deforestación."
  },
  {
    id: "2eso_val_099",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "short",
    question: "¿Cómo se llama el rastro de datos, comentarios, búsquedas y fotografías que cada usuario va dejando a lo largo del tiempo en Internet?",
    placeholder: "Escribe dos palabras...",
    answer: "huella digital",
    acceptedAnswers: ["huella digital", "la huella digital", "identidad digital"],
    explanation: "La huella digital refleja nuestra actividad en línea y configura en buena medida nuestra identidad y reputación en la red."
  },
  {
    id: "2eso_val_100",
    courseId: "2eso",
    subjectId: "valores_civicos",
    topicId: "val2_sostenibilidad",
    type: "short",
    question: "¿Cómo se denomina la práctica deshonesta de copiar textos, trabajos o ideas de otras personas y presentarlos como propios sin citar la fuente?",
    placeholder: "Escribe una palabra...",
    answer: "plagio",
    acceptedAnswers: ["plagio", "el plagio"],
    explanation: "El plagio vulnera la honestidad académica y los derechos de autor; citar siempre las fuentes y elaborar respuestas propias es clave para aprender con integridad."
  }
);
