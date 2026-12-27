/**
 * EXAM-WORK · Banco completo de preguntas de 1º ESO (Comunidad de Madrid · LOMLOE)
 *
 * 300 preguntas rigurosas y únicas repartidas exactamente en las 6 materias de 1º ESO:
 * Lengua Castellana y Literatura (50), Matemáticas (50), Geografía (50),
 * Historia (50), Biología y Geología (50) e Inglés (50).
 */
window.EXAM_WORK_QUESTIONS = window.EXAM_WORK_QUESTIONS || [];

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · LENGUA CASTELLANA Y LITERATURA (50 preguntas)
  // =========================================================================
  {
    id: "1eso_len_001",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "En el acto comunicativo, ¿qué elemento es el sistema de signos compartido por emisor y receptor para elaborar e interpretar el mensaje?",
    options: ["El canal", "El código", "El contexto", "El referente"],
    correctIndex: 1,
    explanation: "El código es el conjunto de signos y reglas que permite construir y descifrar el mensaje (por ejemplo, la lengua española). El canal es el medio físico por el que viaja."
  },
  {
    id: "1eso_len_002",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "¿Qué función del lenguaje predomina en la oración «¡Cierra la ventana, por favor!»?",
    options: ["Función representativa", "Función metalingüística", "Función apelativa o conativa", "Función fática"],
    correctIndex: 2,
    explanation: "La función apelativa o conativa busca influir en el receptor para provocar una respuesta o acción, como ocurre en órdenes y peticiones."
  },
  {
    id: "1eso_len_003",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "¿Cuál de las siguientes series contiene únicamente palabras llanas correctamente acentuadas?",
    options: [
      "árbol, lápiz, césped",
      "camión, sofá, reloj",
      "música, pájaro, lámpara",
      "examen, joven, cárcel"
    ],
    correctIndex: 0,
    explanation: "Árbol, lápiz y césped son llanas terminadas en consonante distinta de -n o -s, por lo que llevan tilde. En las demás series hay agudas, esdrújulas o llanas sin tilde."
  },
  {
    id: "1eso_len_004",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "short",
    question: "Según la posición de su sílaba tónica, ¿qué tipo de palabra es «brújula» (aguda, llana o esdrújula)?",
    placeholder: "Escribe el tipo de palabra...",
    answer: "Esdrújula",
    acceptedAnswers: ["esdrujula", "esdrújula", "palabra esdrujula", "palabra esdrújula"],
    explanation: "La sílaba tónica de «brú-ju-la» es la antepenúltima, por lo que es una palabra esdrújula y siempre lleva tilde."
  },
  {
    id: "1eso_len_005",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "¿Cómo se clasifica el sustantivo «rebaño» por su significado?",
    options: [
      "Abstracto e incontable",
      "Común, concreto y colectivo",
      "Propio e individual",
      "Abstracto y colectivo"
    ],
    correctIndex: 1,
    explanation: "«Rebaño» designa en singular a un conjunto de animales (colectivo), se percibe por los sentidos (concreto) y nombra seres de una misma clase (común)."
  },
  {
    id: "1eso_len_006",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "short",
    question: "En la oración «Esta mochila es más ligera que la tuya», ¿qué palabra funciona como adjetivo calificativo?",
    placeholder: "Escribe una sola palabra...",
    answer: "ligera",
    acceptedAnswers: ["ligera"],
    explanation: "«Ligera» expresa una cualidad del sustantivo «mochila» (y aquí aparece en grado comparativo de superioridad: «más ligera que»)."
  },
  {
    id: "1eso_len_007",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "¿A qué tiempo y modo verbal pertenece la forma «cantábamos»?",
    options: [
      "Pretérito perfecto simple de indicativo",
      "Pretérito imperfecto de indicativo",
      "Condicional simple de indicativo",
      "Pretérito imperfecto de subjuntivo"
    ],
    correctIndex: 1,
    explanation: "«Cantábamos» es la 1.ª persona del plural del pretérito imperfecto de indicativo del verbo cantar (terminación -ábamos)."
  },
  {
    id: "1eso_len_008",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "short",
    question: "¿Qué categoría gramatical (palabra invariable) son las palabras «bajo, contra, desde, entre, hacia»?",
    placeholder: "Nombre de la categoría...",
    answer: "Preposiciones",
    acceptedAnswers: ["preposicion", "preposición", "preposiciones"],
    explanation: "Son preposiciones: palabras invariables que sirven para enlazar palabras o sintagmas estableciendo relaciones de dependencia."
  },
  {
    id: "1eso_len_009",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿Cuál de las siguientes palabras está formada por composición (palabra compuesta)?",
    options: ["Librería", "Deshacer", "Sacapuntas", "Panadero"],
    correctIndex: 2,
    explanation: "«Sacapuntas» une dos lexemas independientes («saca» + «puntas»). Librería, deshacer y panadero son palabras derivadas (lexema + prefijo o sufijo)."
  },
  {
    id: "1eso_len_010",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿Cómo se denominan las palabras que tienen un único significante pero varios significados relacionados, como «banco» o «hoja»?",
    options: ["Sinónimas", "Antónimas", "Polisémicas", "Parónimas"],
    correctIndex: 2,
    explanation: "Las palabras polisémicas presentan varios significados o acepciones bajo una misma entrada en el diccionario (por ejemplo, «hoja» de árbol y «hoja» de papel)."
  },
  {
    id: "1eso_len_011",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "¿Qué tipo de narrador cuenta la historia en 3.ª persona y conoce los pensamientos y sentimientos de todos los personajes?",
    options: [
      "Narrador protagonista",
      "Narrador omnisciente",
      "Narrador testigo",
      "Narrador en segunda persona"
    ],
    correctIndex: 1,
    explanation: "El narrador omnisciente narra desde fuera de la acción en 3.ª persona y posee un conocimiento total sobre hechos, pasado, futuro e interioridad de los personajes."
  },
  {
    id: "1eso_len_012",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "short",
    question: "¿Cuáles son los tres grandes géneros literarios clásicos? Escribe el que falta: narrativo, lírico y ...",
    placeholder: "Escribe el género que falta...",
    answer: "Dramático",
    acceptedAnswers: ["dramatico", "dramático", "teatral", "teatro"],
    explanation: "Los tres grandes géneros literarios son el narrativo (o épico), el lírico y el dramático (o teatral)."
  },
  {
    id: "1eso_len_013",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "En la oración «A mis primos les encantan las películas de aventuras», ¿cuál es el sujeto?",
    options: [
      "A mis primos",
      "les",
      "las películas de aventuras",
      "Sujeto omitido (ellos)"
    ],
    correctIndex: 2,
    explanation: "Al cambiar el verbo a singular («encanta»), el sintagma que cambia con él es «la película de aventuras». Ese sintagma concuerda con el verbo y es el sujeto."
  },
  {
    id: "1eso_len_014",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "short",
    question: "¿Qué tipo de predicado (nominal o verbal) tiene la oración «El cielo parece despejado hoy»?",
    placeholder: "Nominal o verbal...",
    answer: "Nominal",
    acceptedAnswers: ["nominal", "predicado nominal"],
    explanation: "El verbo «parecer» es copulativo (junto con ser y estar) y va acompañado de un atributo («despejado»), formando un predicado nominal."
  },
  {
    id: "1eso_len_015",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "¿Cómo se llama la licencia métrica por la cual la vocal final de una palabra se une en una sola sílaba con la vocal inicial de la palabra siguiente?",
    options: ["Diéresis", "Sinalefa", "Anáfora", "Aliteración"],
    correctIndex: 1,
    explanation: "La sinalefa une la sílaba final terminada en vocal con la inicial empezada por vocal (o h muda) de la palabra siguiente al medir un verso."
  },
  {
    id: "1eso_len_016",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "short",
    question: "¿Qué recurso literario consiste en identificar dos realidades sin usar el nexo «como», por ejemplo «Las perlas de tu boca»?",
    placeholder: "Nombre de la figura literaria...",
    answer: "Metáfora",
    acceptedAnswers: ["metafora", "metáfora"],
    explanation: "La metáfora identifica un término real (dientes) con uno imaginario (perlas) por su semejanza, sin utilizar nexos comparativos como «como» o «parece»."
  },
  {
    id: "1eso_len_017",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿Cuál de las siguientes lenguas cooficiales de España NO procede del latín?",
    options: ["Catalán", "Gallego", "Euskera", "Valenciano"],
    correctIndex: 2,
    explanation: "El euskera (o vasco) es una lengua prerromana de origen no indoeuropeo; el castellano, el gallego y el catalán/valenciano son lenguas romances derivadas del latín."
  },
  {
    id: "1eso_len_018",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿Cuál es la finalidad principal de un texto expositivo?",
    options: [
      "Relatar sucesos imaginarios en orden cronológico",
      "Informar y explicar un tema de forma clara, ordenada y objetiva",
      "Expresar sentimientos íntimos en verso",
      "Dar órdenes paso a paso mediante imperativos"
    ],
    correctIndex: 1,
    explanation: "Los textos expositivos transmiten información y explican conceptos de manera clara, estructurada y predominantemente objetiva (como enciclopedias o libros de texto)."
  },
  {
    id: "1eso_len_019",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "¿Qué función del lenguaje predomina en la oración «El verbo 'haber' se escribe siempre con hache»?",
    options: [
      "Función expresiva o emotiva",
      "Función poética",
      "Función metalingüística",
      "Función fática"
    ],
    correctIndex: 2,
    explanation: "La función metalingüística se centra en el código y se emplea cuando utilizamos la lengua para hablar sobre la propia lengua (gramática, ortografía o diccionarios)."
  },
  {
    id: "1eso_len_020",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "Al hablar por teléfono y preguntar «¿Sí? ¿Me oyes bien?», ¿qué función del lenguaje se está utilizando principalmente?",
    options: [
      "Función fática o de contacto",
      "Función representativa",
      "Función poética",
      "Función metalingüística"
    ],
    correctIndex: 0,
    explanation: "La función fática sirve para iniciar, mantener, comprobar o cerrar el canal de comunicación entre emisor y receptor."
  },
  {
    id: "1eso_len_021",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "short",
    question: "¿Qué función del lenguaje predomina en un mensaje objetivo como «El agua hierve a 100 °C al nivel del mar»?",
    placeholder: "Nombre de la función...",
    answer: "Representativa",
    acceptedAnswers: ["representativa", "referencial", "funcion representativa", "función representativa", "funcion referencial", "función referencial"],
    explanation: "La función representativa (o referencial) transmite información objetiva sobre la realidad o el referente sin expresar emociones del emisor."
  },
  {
    id: "1eso_len_022",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "short",
    question: "En los elementos de la comunicación, ¿cómo se denomina el medio físico (como el aire, el papel o la pantalla) por el que viaja el mensaje?",
    placeholder: "Escribe una sola palabra...",
    answer: "Canal",
    acceptedAnswers: ["canal", "el canal"],
    explanation: "El canal es el soporte o medio físico que permite la transmisión del mensaje desde el emisor hasta el receptor."
  },
  {
    id: "1eso_len_023",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "¿Cuál de las siguientes palabras contiene un hiato formado por vocal abierta y vocal cerrada tónica?",
    options: ["Aire", "Ciudad", "País", "Cielo"],
    correctIndex: 2,
    explanation: "En «pa-ís» concurren una vocal abierta (a) y una vocal cerrada tónica (í), que se pronuncian en sílabas distintas formando un hiato y llevan siempre tilde en la cerrada. «Aire», «ciudad» y «cielo» tienen diptongo."
  },
  {
    id: "1eso_len_024",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "Según las reglas generales de acentuación, ¿cuándo llevan tilde las palabras agudas?",
    options: [
      "Siempre, sea cual sea su terminación",
      "Cuando terminan en consonante distinta de -n o -s",
      "Cuando terminan en vocal, -n o -s (no precedida de otra consonante)",
      "Nunca, salvo que lleven un diptongo"
    ],
    correctIndex: 2,
    explanation: "Las palabras agudas (sílaba tónica en la última sílaba) llevan tilde si acaban en vocal, -n o -s, como «sofá», «camión» o «compás»."
  },
  {
    id: "1eso_len_025",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "¿En cuál de las siguientes oraciones está usada correctamente la tilde diacrítica?",
    options: [
      "El quiere que le dé mas te verde.",
      "Él quiere que tú le des mas té verde.",
      "Tu primo me dijo que si vendrá a tomar te.",
      "Él quiere que le des más té verde."
    ],
    correctIndex: 3,
    explanation: "Llevan tilde diacrítica «él» (pronombre personal), «más» (adverbio de cantidad) y «té» (sustantivo referido a la infusión), mientras que «le» y «des» no llevan tilde."
  },
  {
    id: "1eso_len_026",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "short",
    question: "¿Cómo se llama la secuencia de dos vocales contiguas que se pronuncian en una misma sílaba, como en «puerta» o «ruido»?",
    placeholder: "Escribe una sola palabra...",
    answer: "Diptongo",
    acceptedAnswers: ["diptongo", "el diptongo"],
    explanation: "Un diptongo es la unión de dos vocales dentro de la misma sílaba (una abierta y una cerrada átona, o dos cerradas distintas)."
  },
  {
    id: "1eso_len_027",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "En el sintagma «aquellos tres cuadernos azules», ¿qué clases de determinantes son «aquellos» y «tres»?",
    options: [
      "Posesivo e indefinido",
      "Demostrativo y numeral cardinal",
      "Artículo y numeral ordinal",
      "Indefinido y demostrativo"
    ],
    correctIndex: 1,
    explanation: "«Aquellos» señala lejanía en el espacio o el tiempo (determinante demostrativo) y «tres» indica una cantidad exacta (determinante numeral cardinal)."
  },
  {
    id: "1eso_len_028",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "¿Cuál de los siguientes sustantivos es abstracto?",
    options: ["Teclado", "Nube", "Esperanza", "Bosque"],
    correctIndex: 2,
    explanation: "Los sustantivos abstractos designan sentimientos, ideas o conceptos que no se perciben directamente por los sentidos, como «esperanza», «alegría» o «libertad»."
  },
  {
    id: "1eso_len_029",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "¿En qué grado aparece el adjetivo en la expresión «una montaña altísima»?",
    options: [
      "Grado positivo",
      "Grado comparativo de superioridad",
      "Grado superlativo absoluto",
      "Grado comparativo de igualdad"
    ],
    correctIndex: 2,
    explanation: "El sufijo «-ísimo/-a» expresa la cualidad en su grado máximo sin comparar con otro elemento, lo que corresponde al grado superlativo absoluto."
  },
  {
    id: "1eso_len_030",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "short",
    question: "Para evitar la cacofonía, ¿qué forma del artículo determinado singular («el» o «la») se antepone al sustantivo femenino «águila»?",
    placeholder: "el o la...",
    answer: "el",
    acceptedAnswers: ["el"],
    explanation: "Delante de sustantivos femeninos singulares que empiezan por /a/ tónica («águila», «agua», «hacha») se usa la forma «el» del artículo determinado («el águila blanca»)."
  },
  {
    id: "1eso_len_031",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "¿Cuál de las siguientes palabras es una forma no personal del verbo?",
    options: ["Escribía", "Escribiendo", "Escribirá", "Escribiera"],
    correctIndex: 1,
    explanation: "Las formas no personales carecen de desinencias de persona y número: son el infinitivo («escribir»), el gerundio («escribiendo») y el participio («escrito»)."
  },
  {
    id: "1eso_len_032",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "En la oración «Llegamos ayer a la estación muy pronto», ¿qué categoría gramatical es la palabra «ayer»?",
    options: [
      "Adjetivo calificativo",
      "Conjunción copulativa",
      "Adverbio de tiempo",
      "Determinante posesivo"
    ],
    correctIndex: 2,
    explanation: "«Ayer» es una palabra invariable que indica cuándo ocurre la acción verbal, por lo que es un adverbio de tiempo."
  },
  {
    id: "1eso_len_033",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "En «Nosotros trajimos el balón, pero ellos se olvidaron las camisetas», ¿qué tipo de palabras son «nosotros» y «ellos»?",
    options: [
      "Pronombres personales tónicos",
      "Determinantes demostrativos",
      "Pronombres relativos",
      "Adverbios de lugar"
    ],
    correctIndex: 0,
    explanation: "«Nosotros» y «ellos» sustituyen a sustantivos señalando las personas del discurso y poseen acento propio: son pronombres personales tónicos."
  },
  {
    id: "1eso_len_034",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "short",
    question: "Escribe la 1.ª persona del singular del pretérito perfecto simple de indicativo del verbo irregular «tener» (yo ...).",
    placeholder: "Escribe la forma verbal...",
    answer: "tuve",
    acceptedAnswers: ["tuve", "yo tuve"],
    explanation: "El verbo «tener» es irregular en el pretérito perfecto simple de indicativo: «tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron»."
  },
  {
    id: "1eso_len_035",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿Qué relación semántica existe entre «fruta» (término general) y «manzana, pera, plátano» (términos incluidos en él)?",
    options: [
      "Homonimia",
      "Antonimia recíproca",
      "Hiperonimia e hiponimia",
      "Paronimia"
    ],
    correctIndex: 2,
    explanation: "«Fruta» es el hiperónimo porque su significado abarca a otros más específicos, llamados hipónimos («manzana», «pera», «plátano»)."
  },
  {
    id: "1eso_len_036",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿Cuál de los siguientes grupos forma una familia léxica (palabras que comparten el mismo lexema o raíz)?",
    options: [
      "Mar, playa, barco, arena",
      "Mar, marinero, marea, submarino",
      "Río, lago, océano, arroyo",
      "Rojo, azul, verde, amarillo"
    ],
    correctIndex: 1,
    explanation: "Todas las palabras de «mar, marinero, marea, submarino» comparten el lexema «mar-». Los demás grupos forman campos semánticos, no familias léxicas."
  },
  {
    id: "1eso_len_037",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "short",
    question: "¿Cómo se denominan las palabras que tienen significados opuestos o contrarios, como «frío» y «caliente»?",
    placeholder: "Escribe una sola palabra...",
    answer: "Antónimos",
    acceptedAnswers: ["antonimos", "antónimos", "antonimas", "antónimas", "palabras antonimas", "palabras antónimas"],
    explanation: "Los antónimos son palabras que expresan ideas opuestas o contrarias entre sí."
  },
  {
    id: "1eso_len_038",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "short",
    question: "En la palabra derivada «injusticia», ¿cuál es el prefijo que aporta significado de negación?",
    placeholder: "Escribe el prefijo...",
    answer: "in-",
    acceptedAnswers: ["in", "in-"],
    explanation: "El prefijo «in-» se antepone al lexema o base «justicia» para expresar negación o carencia."
  },
  {
    id: "1eso_len_039",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "¿En qué parte de la estructura clásica de una narración se presentan los personajes principales, el lugar y el tiempo iniciales?",
    options: ["Nudo", "Desenlace", "Planteamiento", "Moraleja"],
    correctIndex: 2,
    explanation: "La estructura narrativa clásica consta de planteamiento (presentación inicial), nudo (desarrollo del conflicto) y desenlace (resolución)."
  },
  {
    id: "1eso_len_040",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "¿Qué subgénero narrativo breve suele estar protagonizado por animales que hablan y concluye con una enseñanza moral o moraleja?",
    options: ["Novela histórica", "Fábula", "Epopeya", "Romance"],
    correctIndex: 1,
    explanation: "La fábula es un relato breve de intención didáctica, frecuentemente protagonizado por animales personificados, que cierra con una moraleja."
  },
  {
    id: "1eso_len_041",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "short",
    question: "En una obra de teatro, ¿cómo se llaman las indicaciones del autor, escritas entre paréntesis y en cursiva, sobre decorados, gestos o entradas de los personajes?",
    placeholder: "Nombre de estas indicaciones...",
    answer: "Acotaciones",
    acceptedAnswers: ["acotaciones", "acotacion", "acotación", "las acotaciones"],
    explanation: "Las acotaciones orientan la puesta en escena y no son pronunciadas por los actores durante la representación."
  },
  {
    id: "1eso_len_042",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "¿Cuál de los siguientes enunciados es una frase (enunciado no oracional) y NO una oración?",
    options: [
      "Llueve suavemente desde ayer.",
      "¡Buenos días a todos!",
      "Ven inmediatamente.",
      "Mi hermana estudia piano."
    ],
    correctIndex: 1,
    explanation: "Una oración contiene al menos un verbo conjugado; «¡Buenos días a todos!» carece de verbo, por lo que es una frase o enunciado no oracional."
  },
  {
    id: "1eso_len_043",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "Según la actitud del hablante (modalidad oracional), ¿qué tipo de oración es «Ojalá llueva mañana en el campo»?",
    options: [
      "Enunciativa negativa",
      "Interrogativa directa",
      "Desiderativa",
      "Exhortativa o imperativa"
    ],
    correctIndex: 2,
    explanation: "Las oraciones desiderativas (u optativas) expresan un deseo del hablante, a menudo introducido por «ojalá» y un verbo en modo subjuntivo."
  },
  {
    id: "1eso_len_044",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "En la oración «En verano leemos novelas policíacas en la terraza», ¿cuál es el sujeto?",
    options: [
      "novelas policíacas",
      "En verano",
      "Sujeto omitido (nosotros/nosotras)",
      "Oración impersonal sin sujeto"
    ],
    correctIndex: 2,
    explanation: "La desinencia verbal de «leemos» indica 1.ª persona del plural, por lo que el sujeto está omitido o elíptico: «nosotros/nosotras»."
  },
  {
    id: "1eso_len_045",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "En métrica española, ¿qué regla se aplica al cómputo silábico cuando un verso termina en palabra aguda o monosílaba tónica?",
    options: [
      "Se resta una sílaba métrica",
      "Se suma una sílaba métrica",
      "Se mantiene exactamente el mismo número de sílabas",
      "Se eliminan todas las sinalefas del verso"
    ],
    correctIndex: 1,
    explanation: "Por la ley del acento final, si el verso termina en palabra aguda se suma una sílaba (+1); si es llana queda igual; si es esdrújula se resta una (−1)."
  },
  {
    id: "1eso_len_046",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "¿Qué tipo de rima presentan dos versos cuyas palabras finales son «cama» y «taza»?",
    options: [
      "Rima consonante",
      "Rima asonante",
      "Versos libres sin rima",
      "Rima interna"
    ],
    correctIndex: 1,
    explanation: "En «cama» y «taza» solo coinciden las vocales a partir de la última vocal tónica (a-a), mientras que las consonantes (m y z) son distintas: es rima asonante."
  },
  {
    id: "1eso_len_047",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "¿Qué figura literaria consiste en atribuir acciones o cualidades humanas a objetos inanimados o animales, como en «El viento susurraba secretos al bosque»?",
    options: ["Hipérbole", "Comparación o símil", "Personificación", "Anáfora"],
    correctIndex: 2,
    explanation: "La personificación (o prosopopeya) otorga rasgos, sentimientos o conductas humanas a elementos de la naturaleza, animales u objetos."
  },
  {
    id: "1eso_len_048",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿Cómo se llama la descripción de una persona que combina tanto sus rasgos físicos (prosopografía) como su carácter y forma de ser (etopeya)?",
    options: ["Caricatura", "Retrato", "Topografía", "Biografía"],
    correctIndex: 1,
    explanation: "El retrato integra la descripción física (prosopografía) y la psicológica o moral (etopeya) de un personaje o persona."
  },
  {
    id: "1eso_len_049",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿Cuál de las siguientes variedades lingüísticas habladas en España es un dialecto del castellano y NO una lengua distinta?",
    options: ["Gallego", "Catalán", "Andaluz", "Euskera"],
    correctIndex: 2,
    explanation: "El andaluz (al igual que el canario, el extremeño o el murciano) es una variedad dialectal meridional del castellano; el gallego, el catalán y el euskera son lenguas propias."
  },
  {
    id: "1eso_len_050",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "short",
    question: "¿Cómo se denominan las lenguas modernas que evolucionaron a partir del latín, como el castellano, el gallego, el catalán, el francés o el italiano?",
    placeholder: "Escribe el nombre (una o dos palabras)...",
    answer: "Lenguas romances",
    acceptedAnswers: ["romances", "lenguas romances", "romanicas", "románicas", "lenguas romanicas", "lenguas románicas"],
    explanation: "Las lenguas romances (o románicas) son las lenguas derivadas del latín vulgar hablado en las provincias del Imperio romano."
  },

  // =========================================================================
  // 1º ESO · MATEMÁTICAS (50 preguntas)
  // =========================================================================
  {
    id: "1eso_mat_001",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "¿Cuál es el mínimo común múltiplo (m.c.m.) de 12 y 18?",
    options: ["6", "24", "36", "72"],
    correctIndex: 2,
    explanation: "Factorizando: 12 = 2² × 3 y 18 = 2 × 3². Tomamos los factores comunes y no comunes con mayor exponente: 2² × 3² = 4 × 9 = 36."
  },
  {
    id: "1eso_mat_002",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "short",
    question: "Calcula el máximo común divisor (m.c.d.) de 24 y 36.",
    placeholder: "Escribe un número entero...",
    answer: "12",
    acceptedAnswers: ["12"],
    explanation: "24 = 2³ × 3 y 36 = 2² × 3². El m.c.d. toma los factores comunes con menor exponente: 2² × 3 = 12."
  },
  {
    id: "1eso_mat_003",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "¿Cuál es el resultado de la operación combinada: −8 + 3 · (−4) − (−5)?",
    options: ["−15", "−25", "15", "25"],
    correctIndex: 0,
    explanation: "Primero multiplicamos: 3 · (−4) = −12. Luego operamos de izquierda a derecha: −8 − 12 + 5 = −20 + 5 = −15."
  },
  {
    id: "1eso_mat_004",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "short",
    question: "Un termómetro marca −4 °C al amanecer y a mediodía la temperatura sube 11 °C. ¿Qué temperatura marca a mediodía (en °C)?",
    placeholder: "Ej.: 7",
    answer: "7",
    acceptedAnswers: ["7", "+7", "7 c", "7 °c", "7 grados"],
    explanation: "Sumamos la subida a la temperatura inicial: −4 + 11 = +7 °C."
  },
  {
    id: "1eso_mat_005",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "Aplicando las propiedades de las potencias, ¿a qué equivale (2³ · 2⁴) : 2²?",
    options: ["2⁵", "2⁹", "2¹⁰", "2¹⁴"],
    correctIndex: 0,
    explanation: "Al multiplicar potencias de igual base se suman los exponentes (3 + 4 = 7) y al dividir se restan (7 − 2 = 5), obteniendo 2⁵."
  },
  {
    id: "1eso_mat_006",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "¿Cuál es el valor de la raíz cuadrada exacta √169?",
    options: ["11", "12", "13", "14"],
    correctIndex: 2,
    explanation: "13² = 13 × 13 = 169, por lo tanto √169 = 13."
  },
  {
    id: "1eso_mat_007",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿Cuál es la fracción irreducible equivalente a 18/24?",
    options: ["9/12", "3/4", "2/3", "6/8"],
    correctIndex: 1,
    explanation: "Dividiendo numerador y denominador entre su m.c.d. (6): 18 : 6 = 3 y 24 : 6 = 4, así que la fracción irreducible es 3/4."
  },
  {
    id: "1eso_mat_008",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿Cuál es el resultado de sumar 2/3 + 1/4?",
    options: ["3/7", "3/12", "11/12", "7/12"],
    correctIndex: 2,
    explanation: "El común denominador de 3 y 4 es 12: 2/3 = 8/12 y 1/4 = 3/12. Sumamos los numeradores: 8/12 + 3/12 = 11/12."
  },
  {
    id: "1eso_mat_009",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "short",
    question: "Un libro cuesta 20 € y tiene un descuento del 15 %. ¿Cuál es su precio final en euros?",
    placeholder: "Escribe el precio (solo número)...",
    answer: "17",
    acceptedAnswers: ["17", "17 €", "17€", "17 euros", "17,00", "17.00"],
    explanation: "El 15 % de 20 es (15 × 20) / 100 = 3 €. Restando el descuento: 20 − 3 = 17 €."
  },
  {
    id: "1eso_mat_010",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "Si 4 entradas de cine cuestan 28 €, ¿cuánto costarán 7 entradas al mismo precio?",
    options: ["42 €", "45 €", "49 €", "56 €"],
    correctIndex: 2,
    explanation: "Son magnitudes directamente proporcionales. Cada entrada cuesta 28 : 4 = 7 €, por lo que 7 entradas cuestan 7 × 7 = 49 €."
  },
  {
    id: "1eso_mat_011",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "short",
    question: "Resuelve la siguiente ecuación de primer grado y escribe el valor de x: 3x − 7 = 14",
    placeholder: "Valor de x...",
    answer: "7",
    acceptedAnswers: ["7", "x=7", "x = 7"],
    explanation: "Sumamos 7 a ambos miembros: 3x = 21. Dividimos entre 3: x = 21 / 3 = 7."
  },
  {
    id: "1eso_mat_012",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "¿Cómo se expresa en lenguaje algebraico «el doble de un número menos cinco»?",
    options: ["2(x − 5)", "2x − 5", "x² − 5", "x/2 − 5"],
    correctIndex: 1,
    explanation: "El doble de un número x es 2x; al restarle cinco unidades queda 2x − 5."
  },
  {
    id: "1eso_mat_013",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "En un triángulo, dos de sus ángulos interiores miden 45° y 65°. ¿Cuánto mide el tercer ángulo?",
    options: ["60°", "70°", "80°", "90°"],
    correctIndex: 1,
    explanation: "La suma de los ángulos interiores de cualquier triángulo es 180°. Por tanto: 180° − (45° + 65°) = 180° − 110° = 70°."
  },
  {
    id: "1eso_mat_014",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "¿Cómo se llama el polígono regular que tiene exactamente 8 lados?",
    options: ["Heptágono", "Hexágono", "Octógono", "Decágono"],
    correctIndex: 2,
    explanation: "Un polígono de 8 lados se denomina octógono (u octágono). El hexágono tiene 6, el heptágono 7 y el decágono 10."
  },
  {
    id: "1eso_mat_015",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "short",
    question: "Calcula el área (en cm²) de un triángulo cuya base mide 10 cm y cuya altura mide 6 cm.",
    placeholder: "Escribe solo el número...",
    answer: "30",
    acceptedAnswers: ["30", "30 cm2", "30 cm²"],
    explanation: "El área de un triángulo es (base × altura) / 2 = (10 × 6) / 2 = 60 / 2 = 30 cm²."
  },
  {
    id: "1eso_mat_016",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "¿Cuál es el perímetro de un rectángulo de 9 cm de base y 4 cm de altura?",
    options: ["13 cm", "26 cm", "36 cm", "18 cm"],
    correctIndex: 1,
    explanation: "El perímetro es la suma de todos sus lados: 2 · (9 + 4) = 2 · 13 = 26 cm."
  },
  {
    id: "1eso_mat_017",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "short",
    question: "Calcula la media aritmética de las siguientes notas: 6, 8, 7, 9 y 5.",
    placeholder: "Escribe la media...",
    answer: "7",
    acceptedAnswers: ["7", "7,0", "7.0"],
    explanation: "Sumamos todos los datos (6 + 8 + 7 + 9 + 5 = 35) y dividimos entre el total de datos (5): 35 / 5 = 7."
  },
  {
    id: "1eso_mat_018",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "En el plano cartesiano, ¿en qué cuadrante se encuentra el punto P(−3, 4)?",
    options: ["Primer cuadrante", "Segundo cuadrante", "Tercer cuadrante", "Cuarto cuadrante"],
    correctIndex: 1,
    explanation: "Cuando la coordenada x (abscisa) es negativa (−3) y la coordenada y (ordenada) es positiva (4), el punto está en el segundo cuadrante."
  },
  {
    id: "1eso_mat_019",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "Resuelve respetando la jerarquía de operaciones: 4 + 5 · (8 − 3) − 12 : 4",
    options: ["17", "26", "42", "30"],
    correctIndex: 1,
    explanation: "Primero resolvemos el paréntesis (8 − 3 = 5), después multiplicaciones y divisiones (5 · 5 = 25 y 12 : 4 = 3) y finalmente sumas y restas: 4 + 25 − 3 = 26."
  },
  {
    id: "1eso_mat_020",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "¿Cuál de los siguientes números naturales es un número primo?",
    options: ["51", "57", "59", "63"],
    correctIndex: 2,
    explanation: "59 solo es divisible por 1 y por sí mismo. En cambio, 51 = 3 × 17, 57 = 3 × 19 y 63 = 7 × 9 son números compuestos."
  },
  {
    id: "1eso_mat_021",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "¿Cuál es la descomposición en factores primos del número 90?",
    options: ["2² · 3 · 5", "2 · 3² · 5", "2 · 3 · 5²", "3² · 10"],
    correctIndex: 1,
    explanation: "Dividiendo sucesivamente entre primos: 90 = 2 × 45 = 2 × 3 × 15 = 2 × 3 × 3 × 5 = 2 · 3² · 5."
  },
  {
    id: "1eso_mat_022",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "short",
    question: "Dos autobuses salen a la vez de una estación. Uno pasa cada 15 minutos y el otro cada 20 minutos. ¿Cuántos minutos tardarán en volver a coincidir?",
    placeholder: "Escribe los minutos (solo número)...",
    answer: "60",
    acceptedAnswers: ["60", "60 minutos", "60 min"],
    explanation: "Debemos calcular m.c.m.(15, 20). Como 15 = 3 × 5 y 20 = 2² × 5, el m.c.m. es 2² × 3 × 5 = 60 minutos."
  },
  {
    id: "1eso_mat_023",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "¿Cuál es el resultado de calcular |−9| + (−4)?",
    options: ["−13", "−5", "5", "13"],
    correctIndex: 2,
    explanation: "El valor absoluto de −9 es 9 (|−9| = 9). Al sumar −4 obtenemos 9 − 4 = 5."
  },
  {
    id: "1eso_mat_024",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "¿Cuál es el valor de la operación con enteros (−36) : (−4) · (−2)?",
    options: ["−18", "18", "−4", "4"],
    correctIndex: 0,
    explanation: "Operando de izquierda a derecha: (−36) : (−4) = +9 (menos entre menos es más), y (+9) · (−2) = −18."
  },
  {
    id: "1eso_mat_025",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "¿Cuál de las siguientes ordenaciones de números enteros de menor a mayor es correcta?",
    options: [
      "−2 < −7 < 0 < 3",
      "−7 < −2 < 0 < 3",
      "0 < −2 < −7 < 3",
      "−7 < 0 < −2 < 3"
    ],
    correctIndex: 1,
    explanation: "En la recta numérica, cuanto más a la izquierda está un número negativo, menor es: −7 es menor que −2, ambos menores que 0 y que 3."
  },
  {
    id: "1eso_mat_026",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "short",
    question: "Un submarino se encuentra a −120 metros bajo el nivel del mar y asciende 45 metros. ¿Qué número entero representa su nueva posición?",
    placeholder: "Ej.: -75",
    answer: "-75",
    acceptedAnswers: ["-75", "−75", "-75 m", "−75 m", "-75 metros"],
    explanation: "Al ascender sumamos 45 metros a la posición inicial: −120 + 45 = −75 metros."
  },
  {
    id: "1eso_mat_027",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "¿Cuál es el valor de la potencia de base negativa (−3)⁴?",
    options: ["−81", "−12", "12", "81"],
    correctIndex: 3,
    explanation: "Una base negativa elevada a un exponente par da resultado positivo: (−3) · (−3) · (−3) · (−3) = +81."
  },
  {
    id: "1eso_mat_028",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "Expresado como una sola potencia, ¿a qué equivale (5²)³?",
    options: ["5⁵", "5⁶", "5⁸", "25⁵"],
    correctIndex: 1,
    explanation: "Para calcular la potencia de una potencia se mantiene la misma base y se multiplican los exponentes: 2 × 3 = 6, es decir, 5⁶."
  },
  {
    id: "1eso_mat_029",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "short",
    question: "¿Cuál es la raíz cuadrada entera de 50 (el mayor número natural cuyo cuadrado es menor o igual que 50)?",
    placeholder: "Escribe un número natural...",
    answer: "7",
    acceptedAnswers: ["7"],
    explanation: "Como 7² = 49 y 8² = 64, el mayor cuadrado perfecto que no supera 50 es 49, por lo que la raíz entera es 7 (y el resto es 1)."
  },
  {
    id: "1eso_mat_030",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿Cuál es el resultado simplificado de la división de fracciones (3/5) : (9/10)?",
    options: ["27/50", "2/3", "3/2", "1/3"],
    correctIndex: 1,
    explanation: "Multiplicamos en cruz: (3 × 10) / (5 × 9) = 30/45. Dividiendo numerador y denominador entre 15 obtenemos 2/3."
  },
  {
    id: "1eso_mat_031",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "En un grupo de 30 estudiantes, los 2/5 practican baloncesto. ¿Cuántos estudiantes practican baloncesto?",
    options: ["6", "10", "12", "15"],
    correctIndex: 2,
    explanation: "Calculamos 2/5 de 30: dividimos 30 entre 5 (resulta 6) y multiplicamos por 2: 6 × 2 = 12 estudiantes."
  },
  {
    id: "1eso_mat_032",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿Qué resultado se obtiene al multiplicar 0,45 × 100 y dividir después el resultado entre 0,5?",
    options: ["22,5", "45", "90", "9"],
    correctIndex: 2,
    explanation: "0,45 × 100 = 45. Al dividir 45 entre 0,5 (que equivale a multiplicar por 2) se obtiene 90."
  },
  {
    id: "1eso_mat_033",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "short",
    question: "Redondea el número decimal 4,678 a las décimas.",
    placeholder: "Ej.: 4,7",
    answer: "4,7",
    acceptedAnswers: ["4,7", "4.7"],
    explanation: "La cifra de las décimas es 6 y la cifra siguiente (centésimas) es 7 (mayor o igual que 5), por lo que sumamos una unidad a las décimas: 4,7."
  },
  {
    id: "1eso_mat_034",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "Una bicicleta cuesta 250 € antes de impuestos. Si su precio aumenta un 20 %, ¿cuánto costará finalmente?",
    options: ["270 €", "290 €", "300 €", "310 €"],
    correctIndex: 2,
    explanation: "El 20 % de 250 € es (20 × 250) / 100 = 50 €. Sumando el incremento: 250 + 50 = 300 €."
  },
  {
    id: "1eso_mat_035",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "En un examen de 40 preguntas, Sara ha respondido correctamente 30. ¿Qué porcentaje de aciertos ha logrado?",
    options: ["65 %", "70 %", "75 %", "80 %"],
    correctIndex: 2,
    explanation: "Dividimos los aciertos entre el total y multiplicamos por 100: (30 / 40) × 100 = 0,75 × 100 = 75 %."
  },
  {
    id: "1eso_mat_036",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "Si una impresora imprime 90 páginas en 6 minutos a ritmo constante, ¿cuántas páginas imprimirá en 10 minutos?",
    options: ["120 páginas", "135 páginas", "150 páginas", "180 páginas"],
    correctIndex: 2,
    explanation: "Por reducción a la unidad: 90 : 6 = 15 páginas por minuto. En 10 minutos imprimirá 15 × 10 = 150 páginas."
  },
  {
    id: "1eso_mat_037",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "short",
    question: "Calcula el 35 % de 200.",
    placeholder: "Escribe solo el número...",
    answer: "70",
    acceptedAnswers: ["70"],
    explanation: "El 35 % de 200 es (35 × 200) / 100 = 35 × 2 = 70."
  },
  {
    id: "1eso_mat_038",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "¿Cuál es el valor numérico de la expresión algebraica 2x² − 3x + 1 cuando x = 3?",
    options: ["4", "10", "16", "28"],
    correctIndex: 1,
    explanation: "Sustituyendo x por 3: 2 · 3² − 3 · 3 + 1 = 2 · 9 − 9 + 1 = 18 − 9 + 1 = 10."
  },
  {
    id: "1eso_mat_039",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "Al reducir los términos semejantes en la expresión 5a − 2b + 3a + 6b se obtiene:",
    options: ["8a + 4b", "8a − 8b", "12ab", "2a + 4b"],
    correctIndex: 0,
    explanation: "Agrupamos los monomios con la misma parte literal: (5a + 3a) = 8a y (−2b + 6b) = +4b, resultando 8a + 4b."
  },
  {
    id: "1eso_mat_040",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "¿Cuál es la solución de la ecuación de primer grado 2(x + 4) = 18?",
    options: ["x = 5", "x = 7", "x = 11", "x = 13"],
    correctIndex: 0,
    explanation: "Aplicamos la propiedad distributiva: 2x + 8 = 18. Restamos 8: 2x = 10. Dividimos entre 2: x = 5."
  },
  {
    id: "1eso_mat_041",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "short",
    question: "Resuelve la ecuación de primer grado y escribe el valor de x: 5x − 6 = 2x + 12",
    placeholder: "Valor de x...",
    answer: "6",
    acceptedAnswers: ["6", "x=6", "x = 6"],
    explanation: "Pasamos las x a un miembro y los números al otro: 5x − 2x = 12 + 6, es decir, 3x = 18, de donde x = 18 / 3 = 6."
  },
  {
    id: "1eso_mat_042",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "Si dos ángulos son suplementarios y uno de ellos mide 115°, ¿cuánto mide el otro ángulo?",
    options: ["25°", "55°", "65°", "75°"],
    correctIndex: 2,
    explanation: "Dos ángulos suplementarios suman 180°. Por tanto, el otro ángulo mide 180° − 115° = 65°."
  },
  {
    id: "1eso_mat_043",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "¿Cómo se clasifica un triángulo que tiene dos lados iguales y un ángulo interior de 90°?",
    options: [
      "Equilátero y rectángulo",
      "Isósceles y rectángulo",
      "Escaleno y obtusángulo",
      "Isósceles y acutángulo"
    ],
    correctIndex: 1,
    explanation: "Por sus lados es isósceles (tiene dos lados de igual longitud) y por sus ángulos es rectángulo (tiene un ángulo recto de 90°)."
  },
  {
    id: "1eso_mat_044",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "short",
    question: "¿Cuántos grados suman los cuatro ángulos interiores de cualquier cuadrilátero?",
    placeholder: "Escribe solo el número...",
    answer: "360",
    acceptedAnswers: ["360", "360°", "360 grados", "360º"],
    explanation: "Cualquier cuadrilátero puede dividirse mediante una diagonal en dos triángulos, por lo que sus ángulos suman 2 × 180° = 360°."
  },
  {
    id: "1eso_mat_045",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "¿Cuál es el área de un trapecio cuyas bases miden 12 cm y 8 cm, y cuya altura es de 5 cm?",
    options: ["40 cm²", "50 cm²", "60 cm²", "100 cm²"],
    correctIndex: 1,
    explanation: "El área de un trapecio es ((B + b) × h) / 2 = ((12 + 8) × 5) / 2 = (20 × 5) / 2 = 50 cm²."
  },
  {
    id: "1eso_mat_046",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "¿Cuál es la longitud aproximada de una circunferencia de radio r = 5 cm (usando π ≈ 3,14)?",
    options: ["15,7 cm", "31,4 cm", "78,5 cm", "25,12 cm"],
    correctIndex: 1,
    explanation: "La longitud de la circunferencia es L = 2 · π · r = 2 × 3,14 × 5 = 31,4 cm (78,5 cm² correspondería al área del círculo)."
  },
  {
    id: "1eso_mat_047",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "short",
    question: "Calcula el área (en cm²) de un rombo cuyas diagonales miden 14 cm y 8 cm.",
    placeholder: "Escribe solo el número...",
    answer: "56",
    acceptedAnswers: ["56", "56 cm2", "56 cm²"],
    explanation: "El área del rombo es (Diagonal mayor × diagonal menor) / 2 = (14 × 8) / 2 = 112 / 2 = 56 cm²."
  },
  {
    id: "1eso_mat_048",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "En la siguiente serie de datos ordenados: 2, 4, 4, 5, 8, 9, 10, ¿cuál es la mediana?",
    options: ["4", "5", "6", "8"],
    correctIndex: 1,
    explanation: "La mediana es el valor central de los datos ordenados. Al haber 7 datos, el dato central ocupa la cuarta posición, que corresponde al 5."
  },
  {
    id: "1eso_mat_049",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "En una encuesta realizada a 25 alumnos, 10 prefieren el fútbol como deporte. ¿Cuál es la frecuencia relativa de esa respuesta?",
    options: ["0,10", "0,25", "0,40", "2,50"],
    correctIndex: 2,
    explanation: "La frecuencia relativa es el cociente entre la frecuencia absoluta y el número total de datos: 10 / 25 = 0,40 (equivalente al 40 %)."
  },
  {
    id: "1eso_mat_050",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "short",
    question: "En el conjunto de edades {12, 13, 12, 14, 12, 13, 15}, ¿cuál es la moda?",
    placeholder: "Escribe un número...",
    answer: "12",
    acceptedAnswers: ["12", "12 años"],
    explanation: "La moda es el valor que se repite con mayor frecuencia: el 12 aparece tres veces, más que cualquier otro dato."
  },

  // =========================================================================
  // 1º ESO · GEOGRAFÍA (50 preguntas)
  // =========================================================================
  {
    id: "1eso_geo_001",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Qué consecuencia principal provoca el movimiento de traslación de la Tierra combinado con la inclinación de su eje?",
    options: [
      "La sucesión de los días y las noches",
      "Las mareas oceánicas",
      "La sucesión de las estaciones del año",
      "El desplazamiento de las placas tectónicas"
    ],
    correctIndex: 2,
    explanation: "La traslación alrededor del Sol (365 días y unas 6 horas) junto con la inclinación del eje terrestre (~23,5°) hace que los rayos solares incidan distinto a lo largo del año, creando las estaciones."
  },
  {
    id: "1eso_geo_002",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "short",
    question: "¿Cómo se llama el meridiano 0° que sirve de referencia para medir la longitud este y oeste?",
    placeholder: "Nombre del meridiano...",
    answer: "Greenwich",
    acceptedAnswers: ["greenwich", "meridiano de greenwich", "meridiano greenwich"],
    explanation: "El meridiano de Greenwich (0°) divide la Tierra en hemisferio oriental (este) y hemisferio occidental (oeste)."
  },
  {
    id: "1eso_geo_003",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Cómo se llama la distancia angular entre cualquier punto de la Tierra y el Ecuador (0°), medida hacia el norte o el sur?",
    options: ["Longitud", "Latitud", "Altitud", "Escala cartográfica"],
    correctIndex: 1,
    explanation: "La latitud se mide de 0° a 90° norte o sur respecto al paralelo 0° (Ecuador). La longitud se mide este u oeste respecto al meridiano de Greenwich."
  },
  {
    id: "1eso_geo_004",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Cuál es la cordillera más alta de la Tierra, donde se encuentra el monte Everest?",
    options: ["Los Andes", "Los Alpes", "El Himalaya", "Las Montañas Rocosas"],
    correctIndex: 2,
    explanation: "La cordillera del Himalaya, en Asia, alberga las cumbres más elevadas del planeta, encabezadas por el monte Everest (8.848 m)."
  },
  {
    id: "1eso_geo_005",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Cuál es el océano más extenso y profundo de la Tierra?",
    options: ["Océano Atlántico", "Océano Índico", "Océano Pacífico", "Océano Glacial Ártico"],
    correctIndex: 2,
    explanation: "El océano Pacífico ocupa aproximadamente un tercio de la superficie terrestre y alberga la fosa de las Marianas, el punto más profundo del planeta."
  },
  {
    id: "1eso_geo_006",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "short",
    question: "¿Qué nombre recibe el río más caudaloso del mundo, situado en América del Sur?",
    placeholder: "Nombre del río...",
    answer: "Amazonas",
    acceptedAnswers: ["amazonas", "el amazonas", "rio amazonas", "río amazonas"],
    explanation: "El río Amazonas atraviesa la gran cuenca amazónica en Sudamérica y es el río más caudaloso de la Tierra."
  },
  {
    id: "1eso_geo_007",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué instrumento meteorológico se utiliza para medir la cantidad de precipitaciones (lluvia)?",
    options: ["Barómetro", "Anemómetro", "Pluviómetro", "Veleta"],
    correctIndex: 2,
    explanation: "El pluviómetro mide las precipitaciones en milímetros o litros por metro cuadrado (l/m²). El barómetro mide la presión atmosférica y el anemómetro, la velocidad del viento."
  },
  {
    id: "1eso_geo_008",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué paisaje natural propio de climas fríos carece de árboles y está cubierto por musgos y líquenes sobre suelo helado (permafrost)?",
    options: ["Sabana", "Selva ecuatorial", "Tundra", "Bosque mediterráneo"],
    correctIndex: 2,
    explanation: "La tundra se desarrolla en zonas polares y subpolares con inviernos muy largos y fríos que impiden el crecimiento de árboles."
  },
  {
    id: "1eso_geo_009",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Cuál es la diferencia fundamental entre «tiempo atmosférico» y «clima»?",
    options: [
      "El tiempo solo mide la lluvia y el clima solo la temperatura",
      "El tiempo es el estado de la atmósfera en un momento y lugar concretos; el clima es el conjunto habitual de valores durante al menos 30 años",
      "El tiempo cambia cada siglo y el clima cambia cada día",
      "Son exactamente sinónimos en Geografía"
    ],
    correctIndex: 1,
    explanation: "El tiempo atmosférico es momentáneo y cambiante (hoy llueve o hace sol), mientras que el clima describe el comportamiento medio de la atmósfera en una región durante décadas."
  },
  {
    id: "1eso_geo_010",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "short",
    question: "¿Qué nombre recibe el pico más alto de España, situado en la isla de Tenerife?",
    placeholder: "Nombre del pico...",
    answer: "Teide",
    acceptedAnswers: ["teide", "el teide", "pico del teide", "volcan teide", "volcán teide"],
    explanation: "El Teide (3.715 m), en Tenerife (Islas Canarias), es la cima más alta de España. En la Península Ibérica, el pico más alto es el Mulhacén."
  },
  {
    id: "1eso_geo_011",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué tipo de clima predomina en la Comunidad de Madrid y en gran parte del interior peninsular español?",
    options: [
      "Clima oceánico",
      "Clima mediterráneo de interior (continentalizado)",
      "Clima subtropical canario",
      "Clima ecuatorial"
    ],
    correctIndex: 1,
    explanation: "En el interior de la Península (como Madrid) domina el clima mediterráneo continentalizado: inviernos fríos, veranos calurosos y secos, y precipitaciones escasas concentradas en primavera y otoño."
  },
  {
    id: "1eso_geo_012",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "short",
    question: "¿Cómo se llama el río más largo de la Península Ibérica, que pasa por Aranjuez y desemboca en Lisboa?",
    placeholder: "Nombre del río...",
    answer: "Tajo",
    acceptedAnswers: ["tajo", "el tajo", "rio tajo", "río tajo"],
    explanation: "El río Tajo nace en la sierra de Albarracín, atraviesa el sur de la Comunidad de Madrid (Aranjuez) y desemboca en el océano Atlántico en Lisboa (1.007 km)."
  },
  {
    id: "1eso_geo_013",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Cuánto tarda aproximadamente la Tierra en completar el movimiento de rotación sobre su propio eje y qué fenómeno produce?",
    options: [
      "365 días y produce las estaciones del año",
      "24 horas y produce la sucesión de los días y las noches",
      "28 días y produce las fases lunares",
      "12 horas y produce los eclipses solares"
    ],
    correctIndex: 1,
    explanation: "La Tierra gira sobre su eje de oeste a este en unas 24 horas (un día), haciendo que distintas zonas queden alternativamente iluminadas por el Sol o en penumbra."
  },
  {
    id: "1eso_geo_014",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿En cuántos husos horarios teóricos de 15° de longitud cada uno se divide la superficie terrestre?",
    options: ["12 husos horarios", "18 husos horarios", "24 husos horarios", "36 husos horarios"],
    correctIndex: 2,
    explanation: "Al dividir los 360° de la circunferencia terrestre entre las 24 horas que dura la rotación, cada huso horario abarca 15° de longitud (una hora de diferencia)."
  },
  {
    id: "1eso_geo_015",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "En un mapa topográfico cuya escala numérica es 1:50.000, ¿a qué distancia real equivale 1 centímetro medido en el mapa?",
    options: ["50 metros", "500 metros", "5 kilómetros", "50 kilómetros"],
    correctIndex: 1,
    explanation: "Una escala 1:50.000 significa que 1 cm del mapa representa 50.000 cm en la realidad. Dividiendo entre 100 para pasar a metros: 50.000 / 100 = 500 metros (0,5 km)."
  },
  {
    id: "1eso_geo_016",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Qué paralelo notable, situado a 23° 27' de latitud norte, señala el límite septentrional donde los rayos solares pueden incidir verticalmente?",
    options: [
      "Trópico de Capricornio",
      "Círculo Polar Ártico",
      "Trópico de Cáncer",
      "Círculo Polar Antártico"
    ],
    correctIndex: 2,
    explanation: "El Trópico de Cáncer se sitúa en el hemisferio norte (23° 27' N) y el Trópico de Capricornio en el hemisferio sur (23° 27' S)."
  },
  {
    id: "1eso_geo_017",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿En torno a qué fechas se producen los equinoccios, momentos en los que el día y la noche duran prácticamente lo mismo en toda la Tierra?",
    options: [
      "21 de junio y 21 de diciembre",
      "21 de marzo y 23 de septiembre",
      "1 de enero y 1 de julio",
      "15 de febrero y 15 de agosto"
    ],
    correctIndex: 1,
    explanation: "Los equinoccios (hacia el 21 de marzo y el 23 de septiembre) marcan el inicio de la primavera y el otoño; los solsticios ocurren en junio y diciembre."
  },
  {
    id: "1eso_geo_018",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "short",
    question: "¿Cómo se llama el paralelo 0° que divide la Tierra en hemisferio norte y hemisferio sur?",
    placeholder: "Nombre del paralelo...",
    answer: "Ecuador",
    acceptedAnswers: ["ecuador", "el ecuador", "paralelo ecuador", "linea del ecuador", "línea del ecuador"],
    explanation: "El Ecuador es el paralelo máximo (0° de latitud) que divide el planeta en dos mitades iguales: hemisferio norte y hemisferio sur."
  },
  {
    id: "1eso_geo_019",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "short",
    question: "¿Qué coordenada geográfica expresa la distancia angular de un punto al este o al oeste del meridiano de Greenwich?",
    placeholder: "Escribe una sola palabra...",
    answer: "Longitud",
    acceptedAnswers: ["longitud", "la longitud"],
    explanation: "La longitud varía entre 0° y 180° este (E) u oeste (O) respecto al meridiano de Greenwich."
  },
  {
    id: "1eso_geo_020",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Cuál es el continente más extenso y también el más poblado de la Tierra?",
    options: ["África", "América", "Asia", "Europa"],
    correctIndex: 2,
    explanation: "Asia cubre casi el 30 % de las tierras emergidas (unos 44 millones de km²) y concentra alrededor del 60 % de la población mundial."
  },
  {
    id: "1eso_geo_021",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Cómo se denomina una llanura extensa situada a una altitud elevada sobre el nivel del mar?",
    options: ["Depresión", "Meseta", "Valle fluvial", "Estuario"],
    correctIndex: 1,
    explanation: "Una meseta (o altiplanicie) es una superficie llana o suavemente ondulada situada a notable altura sobre el nivel del mar, como la Meseta Central española o el Tíbet."
  },
  {
    id: "1eso_geo_022",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Qué forma de relieve costero es una extensión de tierra rodeada de agua por todas partes menos por una franja estrecha llamada istmo?",
    options: ["Archipiélago", "Golfo", "Península", "Acantilado"],
    correctIndex: 2,
    explanation: "Una península (como la Ibérica o la Itálica) está unida al continente por un istmo. Un archipiélago es un conjunto de islas."
  },
  {
    id: "1eso_geo_023",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Cómo se llaman las largas cordilleras volcánicas submarinas que recorren el fondo de los océanos?",
    options: [
      "Plataformas continentales",
      "Fosas marinas",
      "Dorsales oceánicas",
      "Taludes continentales"
    ],
    correctIndex: 2,
    explanation: "Las dorsales oceánicas son extensas cadenas montañosas submarinas (como la dorsal Mesoatlántica) donde aflora magma y se crea nueva corteza oceánica."
  },
  {
    id: "1eso_geo_024",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Dónde se encuentra almacenada la mayor parte del agua dulce de la Tierra (aproximadamente dos tercios del total de agua dulce)?",
    options: [
      "En los ríos y arroyos",
      "En los glaciares y casquetes polares",
      "En los lagos y embalses superficiales",
      "En el vapor de agua de la atmósfera"
    ],
    correctIndex: 1,
    explanation: "Cerca del 69 % del agua dulce del planeta está congelada en los casquetes polares (Antártida y Groenlandia) y en los glaciares de montaña."
  },
  {
    id: "1eso_geo_025",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "short",
    question: "¿Qué nombre recibe la extensa cordillera que recorre el oeste de América del Sur desde Venezuela hasta la Patagonia?",
    placeholder: "Nombre de la cordillera...",
    answer: "Andes",
    acceptedAnswers: ["andes", "los andes", "cordillera de los andes"],
    explanation: "La cordillera de los Andes es la cadena montañosa continental más larga del mundo (más de 7.000 km) y su cumbre más alta es el Aconcagua."
  },
  {
    id: "1eso_geo_026",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "short",
    question: "¿Cómo se llama el río secundario que vierte sus aguas en otro río principal en lugar de desembocar directamente en el mar?",
    placeholder: "Escribe una sola palabra...",
    answer: "Afluente",
    acceptedAnswers: ["afluente", "un afluente", "rio afluente", "río afluente"],
    explanation: "Un afluente (o tributario) aporta su caudal a un río principal; por ejemplo, el río Jarama es afluente del Tajo."
  },
  {
    id: "1eso_geo_027",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Entre qué paralelos se extiende la zona climática cálida (intertropical) del planeta?",
    options: [
      "Entre los círculos polares y los polos",
      "Entre el Trópico de Cáncer y el Trópico de Capricornio",
      "Entre el Trópico de Cáncer y el Círculo Polar Ártico",
      "Únicamente sobre el meridiano de Greenwich"
    ],
    correctIndex: 1,
    explanation: "La zona cálida está situada entre ambos trópicos (23° 27' N y 23° 27' S), donde los rayos solares llegan con gran inclinación vertical durante todo el año."
  },
  {
    id: "1eso_geo_028",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Por qué hace normalmente más frío en la cima de una montaña que en el valle situado a sus pies?",
    options: [
      "Porque las montañas están más lejos del Sol",
      "Por efecto de la altitud: la temperatura desciende unos 0,6 °C cada 100 metros de ascenso",
      "Porque en las montañas nunca sopla el viento",
      "Porque el aire en la cima es más denso y atrapa el frío"
    ],
    correctIndex: 1,
    explanation: "La altitud es un factor climático clave: en la troposfera el aire se enfría al ascender a razón de unos 0,6 °C por cada 100 metros (6 °C por kilómetro)."
  },
  {
    id: "1eso_geo_029",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué rasgo distingue al clima mediterráneo típico frente al clima oceánico en cuanto a las precipitaciones?",
    options: [
      "Lluvias muy abundantes repartidas por igual durante los doce meses",
      "Precipitaciones irregulares con una clara sequía en verano",
      "Ausencia absoluta de lluvias en invierno y monzones en verano",
      "Precipitaciones exclusivamente en forma de nieve todo el año"
    ],
    correctIndex: 1,
    explanation: "El rasgo definitorio del clima mediterráneo es la aridez estival: veranos secos y calurosos frente a lluvias concentradas en primavera y otoño."
  },
  {
    id: "1eso_geo_030",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué tipo de tiempo atmosférico suele asociarse con una borrasca o centro de bajas presiones (por debajo de 1013 hPa)?",
    options: [
      "Tiempo estable, despejado y sin lluvias",
      "Tiempo inestable, nubosidad, vientos y precipitaciones",
      "Calma total y cielos completamente limpios",
      "Aumento repentino de la salinidad marina"
    ],
    correctIndex: 1,
    explanation: "En una borrasca el aire asciende, se enfría y condensa su humedad formando nubes y precipitaciones, mientras que los anticiclones suelen traer tiempo estable."
  },
  {
    id: "1eso_geo_031",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "short",
    question: "¿Cómo se llama el instrumento meteorológico empleado para medir la presión atmosférica?",
    placeholder: "Nombre del instrumento...",
    answer: "Barómetro",
    acceptedAnswers: ["barometro", "barómetro", "el barometro", "el barómetro"],
    explanation: "El barómetro mide la presión que ejerce la columna de aire atmosférico, expresada habitualmente en hectopascales (hPa) o milibares."
  },
  {
    id: "1eso_geo_032",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "short",
    question: "¿Cómo se denominan las líneas trazadas en los mapas del tiempo que unen puntos con la misma presión atmosférica?",
    placeholder: "Nombre de las líneas...",
    answer: "Isobaras",
    acceptedAnswers: ["isobaras", "isobara", "las isobaras", "lineas isobaras", "líneas isobaras"],
    explanation: "Las isobaras permiten identificar en los mapas meteorológicos los centros de altas presiones (anticiclones, A) y bajas presiones (borrascas, B)."
  },
  {
    id: "1eso_geo_033",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "short",
    question: "¿Cómo se llama el gráfico climático que representa a la vez las temperaturas medias mensuales (con una línea) y las precipitaciones mensuales (con barras)?",
    placeholder: "Escribe una sola palabra...",
    answer: "Climograma",
    acceptedAnswers: ["climograma", "el climograma"],
    explanation: "Un climograma resume visualmente los datos térmicos y pluviométricos de un lugar a lo largo de los doce meses del año para identificar su clima."
  },
  {
    id: "1eso_geo_034",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué cadena montañosa divide la Meseta Central española en Submeseta Norte y Submeseta Sur?",
    options: [
      "Cordillera Cantábrica",
      "Sistema Central",
      "Sistema Ibérico",
      "Sierra Morena"
    ],
    correctIndex: 1,
    explanation: "El Sistema Central atraviesa el interior de la Meseta de oeste a este (con sierras como Gredos y Guadarrama), separando la Submeseta Norte de la Submeseta Sur."
  },
  {
    id: "1eso_geo_035",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿En qué sistema montañoso se encuentra el pico Mulhacén (3.479 m), la cumbre más alta de la Península Ibérica?",
    options: [
      "Los Pirineos",
      "Las Cordilleras Béticas (Sierra Nevada)",
      "La Cordillera Cantábrica",
      "Los Montes de Toledo"
    ],
    correctIndex: 1,
    explanation: "El Mulhacén se alza en Sierra Nevada, dentro de la Cordillera Penibética (Cordilleras Béticas), en la provincia de Granada."
  },
  {
    id: "1eso_geo_036",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿A qué vertiente hidrográfica española pertenece el río Ebro, el más caudaloso de España?",
    options: [
      "Vertiente cantábrica",
      "Vertiente atlántica",
      "Vertiente mediterránea",
      "Vertiente pirenaica"
    ],
    correctIndex: 2,
    explanation: "El río Ebro nace en Fontibre (Cantabria), recorre la depresión del Ebro y desemboca en el mar Mediterráneo formando un amplio delta."
  },
  {
    id: "1eso_geo_037",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué sierra del Sistema Central cierra la Comunidad de Madrid por el norte y noroeste y alberga su techo geográfico, el pico Peñalara (2.428 m)?",
    options: [
      "Sierra de Guadarrama",
      "Sierra Morena",
      "Sierra de Tramuntana",
      "Montes de León"
    ],
    correctIndex: 0,
    explanation: "La Sierra de Guadarrama (parte declarada Parque Nacional) separa las provincias de Madrid y Segovia, y su cumbre más alta es Peñalara."
  },
  {
    id: "1eso_geo_038",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué río atraviesa la ciudad de Madrid antes de desembocar en el río Jarama?",
    options: ["Río Duero", "Río Manzanares", "Río Miño", "Río Segura"],
    correctIndex: 1,
    explanation: "El río Manzanares nace en la Sierra de Guadarrama, cruza el municipio de Madrid y aporta sus aguas al Jarama (afluente a su vez del Tajo)."
  },
  {
    id: "1eso_geo_039",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿En qué región de España predomina el clima oceánico, caracterizado por temperaturas suaves y lluvias abundantes durante todo el año?",
    options: [
      "En el sureste peninsular (Murcia y Almería)",
      "En la cornisa cantábrica y Galicia",
      "En la depresión del Guadalquivir",
      "En el archipiélago canario"
    ],
    correctIndex: 1,
    explanation: "La influencia constante de las borrascas atlánticas da lugar al clima oceánico en Galicia, Asturias, Cantabria, País Vasco y el norte de Navarra."
  },
  {
    id: "1eso_geo_040",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "short",
    question: "¿Cómo se llama el archipiélago español situado en el mar Mediterráneo, formado entre otras por Mallorca, Menorca, Ibiza y Formentera?",
    placeholder: "Nombre del archipiélago...",
    answer: "Islas Baleares",
    acceptedAnswers: ["baleares", "islas baleares", "las islas baleares", "archipielago balear", "archipiélago balear"],
    explanation: "Las Islas Baleares constituyen un archipiélago en el Mediterráneo occidental que forma una comunidad autónoma de España."
  },
  {
    id: "1eso_geo_041",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué paisaje bioclimático se caracteriza por una vegetación densa, siempre verde y distribuida en pisos debido al calor y a las lluvias constantes todo el año?",
    options: ["Estepa continental", "Selva ecuatorial", "Tundra ártica", "Matorral alpino"],
    correctIndex: 1,
    explanation: "La selva ecuatorial (como la Amazonia o la cuenca del Congo) presenta la mayor biodiversidad terrestre gracias a las temperaturas cálidas y precipitaciones diarias."
  },
  {
    id: "1eso_geo_042",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué paisaje natural propio del clima tropical alterna estación húmeda y estación seca, con extensas praderas de hierbas altas y árboles dispersos como acacias y baobabs?",
    options: ["Sabana", "Taiga", "Bosque caducifolio", "Desierto polar"],
    correctIndex: 0,
    explanation: "La sabana se extiende por regiones tropicales de África, América del Sur y Australia, adaptada a una estación lluviosa y otra prolongadamente seca."
  },
  {
    id: "1eso_geo_043",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué especies arbóreas de hoja perenne, pequeña y endurecida, adaptadas a la sequía estival, caracterizan al bosque mediterráneo español?",
    options: [
      "Hayas y abedules",
      "Encinas y alcornoques",
      "Abetos boreales y alerces",
      "Manglares y secuoyas"
    ],
    correctIndex: 1,
    explanation: "La encina y el alcornoque son árboles esclerófilos típicos del bosque mediterráneo (y de la dehesa), capaces de reducir la pérdida de agua en verano."
  },
  {
    id: "1eso_geo_044",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué formación vegetal extensa de las regiones frías del hemisferio norte (Canadá, Escandinavia y Siberia) está dominada por bosques de coníferas como pinos y abetos?",
    options: ["Taiga", "Sabana", "Selva monzónica", "Garriga"],
    correctIndex: 0,
    explanation: "La taiga o bosque boreal crece en climas continentales fríos gracias a las hojas aciculares de las coníferas, que soportan las heladas y el peso de la nieve."
  },
  {
    id: "1eso_geo_045",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué riesgo natural consiste en una serie de olas marinas de enorme altura y energía provocadas habitualmente por un terremoto submarino?",
    options: ["Alud de nieve", "Tsunami o maremoto", "Sequía prolongada", "Tornado continental"],
    correctIndex: 1,
    explanation: "Un tsunami (o maremoto) se genera cuando un seísmo o erupción volcánica submarina desplaza bruscamente una gran masa de agua oceánica."
  },
  {
    id: "1eso_geo_046",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Cuál de los siguientes recursos naturales es una fuente de energía renovable?",
    options: ["Petróleo", "Carbón mineral", "Energía solar", "Gas natural"],
    correctIndex: 2,
    explanation: "La energía solar (junto con la eólica, hidráulica o geotérmica) se regenera de forma natural y es inagotable a escala humana; los combustibles fósiles no son renovables."
  },
  {
    id: "1eso_geo_047",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Cómo se denomina el proceso de degradación del suelo en zonas áridas y semiáridas que causa la pérdida de fertilidad y cobertura vegetal?",
    options: ["Reforestación", "Desertificación", "Glaciación", "Sedimentación marina"],
    correctIndex: 1,
    explanation: "La desertificación resulta de la combinación de sequías climáticas y actividades humanas (sobrepastoreo, incendios o deforestación) y supone un grave riesgo ambiental en España."
  },
  {
    id: "1eso_geo_048",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "short",
    question: "¿Cómo se llama el paisaje bioclimático de regiones extremadamente áridas (menos de 250 mm de lluvia al año), con vegetación escasa como cactus y grandes diferencias térmicas entre día y noche?",
    placeholder: "Escribe una sola palabra...",
    answer: "Desierto",
    acceptedAnswers: ["desierto", "el desierto", "paisaje desertico", "paisaje desértico"],
    explanation: "El desierto se forma allí donde la aridez extrema limita la vida vegetal y animal, tanto en desiertos cálidos (Sáhara) como en desiertos fríos (Gobi)."
  },
  {
    id: "1eso_geo_049",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "short",
    question: "¿Cómo se denomina la destrucción masiva de bosques causada por la actividad humana (talas abusivas, incendios o expansión agrícola)?",
    placeholder: "Escribe una sola palabra...",
    answer: "Deforestación",
    acceptedAnswers: ["deforestacion", "deforestación", "la deforestacion", "la deforestación"],
    explanation: "La deforestación destruye hábitats, acelera la erosión del suelo y reduce la capacidad del planeta para absorber dióxido de carbono."
  },
  {
    id: "1eso_geo_050",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "short",
    question: "¿Con qué acrónimo de cuatro letras (o expresión tradicional) se conoce en España a la Depresión Aislada en Niveles Altos que provoca lluvias torrenciales e inundaciones?",
    placeholder: "Ej.: DANA",
    answer: "DANA",
    acceptedAnswers: ["dana", "la dana", "gota fria", "gota fría", "la gota fria", "la gota fría"],
    explanation: "Una DANA (Depresión Aislada en Niveles Altos), conocida popularmente como gota fría, puede descargar lluvias torrenciales en pocas horas y causar inundaciones relámpago."
  },

  // =========================================================================
  // 1º ESO · HISTORIA (50 preguntas)
  // =========================================================================
  {
    id: "1eso_his_001",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Qué gran transformación económica y social definió el inicio del Neolítico?",
    options: [
      "El descubrimiento del fuego",
      "La aparición de la agricultura, la ganadería y el sedentarismo",
      "La invención de la escritura cuneiforme",
      "El dominio de la metalurgia del hierro"
    ],
    correctIndex: 1,
    explanation: "En el Neolítico los grupos humanos pasaron de una economía depredadora y nómada (caza y recolección) a producir sus alimentos mediante la agricultura y la ganadería, fundando poblados estables."
  },
  {
    id: "1eso_his_002",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "short",
    question: "¿Qué invención marca convencionalmente el final de la Prehistoria y el comienzo de la Historia (hacia el 3500 a. C.)?",
    placeholder: "Escribe el invento...",
    answer: "La escritura",
    acceptedAnswers: ["escritura", "la escritura"],
    explanation: "La invención de la escritura en Mesopotamia y Egipto permite contar con fuentes escritas, lo que da paso a la Edad Antigua."
  },
  {
    id: "1eso_his_003",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Entre qué dos grandes ríos se desarrolló la civilización de Mesopotamia?",
    options: [
      "Nilo y Jordán",
      "Tigris y Éufrates",
      "Indo y Ganges",
      "Danubio y Rin"
    ],
    correctIndex: 1,
    explanation: "«Mesopotamia» significa literalmente «tierra entre ríos» en griego, en referencia a las fértiles llanuras entre el Tigris y el Éufrates."
  },
  {
    id: "1eso_his_004",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "short",
    question: "¿Cómo se denominaba el rey considerado un dios viviente que gobernaba el Antiguo Egipto?",
    placeholder: "Título del gobernante...",
    answer: "Faraón",
    acceptedAnswers: ["faraon", "faraón", "el faraon", "el faraón"],
    explanation: "El faraón concentraba el poder político, militar y religioso en el Antiguo Egipto."
  },
  {
    id: "1eso_his_005",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿En qué polis de la Antigua Grecia nació y alcanzó su esplendor el sistema político de la democracia en el siglo V a. C.?",
    options: ["Esparta", "Atenas", "Tebas", "Corinto"],
    correctIndex: 1,
    explanation: "Atenas desarrolló la democracia (especialmente en época de Pericles), donde los ciudadanos varones participaban en la Asamblea (Ekklesía). Esparta, en cambio, tenía un sistema oligárquico militar."
  },
  {
    id: "1eso_his_006",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Cómo se llamaba la plaza pública que servía como centro comercial y de reunión ciudadana en las polis griegas?",
    options: ["Acrópolis", "Ágora", "Partenón", "Foro"],
    correctIndex: 1,
    explanation: "El ágora era la plaza pública de la ciudad baja griega; la acrópolis era la ciudad alta amurallada con los templos principales (como el Partenón)."
  },
  {
    id: "1eso_his_007",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿Cuál fue el orden cronológico correcto de las tres grandes etapas políticas de la Antigua Roma?",
    options: [
      "República → Monarquía → Imperio",
      "Monarquía → Imperio → República",
      "Monarquía → República → Imperio",
      "Imperio → República → Monarquía"
    ],
    correctIndex: 2,
    explanation: "Roma fue primero Monarquía (753–509 a. C.), después República (509–27 a. C.) y finalmente Imperio (27 a. C.–476 d. C. en Occidente)."
  },
  {
    id: "1eso_his_008",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "short",
    question: "¿Qué nombre recibió el primer emperador de Roma, cuyo mandato inició en el año 27 a. C.?",
    placeholder: "Nombre del emperador...",
    answer: "Augusto",
    acceptedAnswers: ["augusto", "octavio augusto", "octavio", "cesar augusto", "césar augusto"],
    explanation: "Octavio recibió el título de Augusto por parte del Senado en el 27 a. C., inaugurando el Imperio romano y la Pax Romana."
  },
  {
    id: "1eso_his_009",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué obra de ingeniería romana servía para transportar agua hasta las ciudades, como el famoso ejemplo conservado en Segovia?",
    options: ["Anfiteatro", "Acueducto", "Arco de triunfo", "Calzada"],
    correctIndex: 1,
    explanation: "Los acueductos conducían el agua potable desde manantiales lejanos hasta las ciudades romanas aprovechando una ligera pendiente."
  },
  {
    id: "1eso_his_010",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Cómo se denominó el proceso por el cual los pueblos de la Península Ibérica adoptaron el latín, el derecho y las costumbres romanas?",
    options: ["Helenización", "Romanización", "Feudalización", "Colonización fenicia"],
    correctIndex: 1,
    explanation: "La romanización transformó profundamente Hispania mediante la red de calzadas, ciudades, el uso del latín, el derecho romano y la religión."
  },
  {
    id: "1eso_his_011",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "short",
    question: "¿En qué año cayó el Imperio romano de Occidente (destitución de Rómulo Augústulo), marcando el fin de la Edad Antigua?",
    placeholder: "Escribe el año (número)...",
    answer: "476",
    acceptedAnswers: ["476", "476 d.c.", "476 d. c.", "476 dc", "año 476"],
    explanation: "En el año 476 d. C. el caudillo germano Odoacro depuso al último emperador de Occidente, Rómulo Augústulo, iniciando la Edad Media."
  },
  {
    id: "1eso_his_012",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué emperador dividió definitivamente el Imperio romano en Imperio de Occidente e Imperio de Oriente en el año 395 d. C.?",
    options: ["Julio César", "Teodosio", "Trajano", "Nerón"],
    correctIndex: 1,
    explanation: "Teodosio I dividió el Imperio en el 395 entre sus dos hijos: Honorio (Occidente) y Arcadio (Oriente, futuro Imperio bizantino)."
  },
  {
    id: "1eso_his_013",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿En qué yacimiento arqueológico de la provincia de Burgos (España) se han descubierto restos fósiles fundamentales de la evolución humana europea, como los de Homo antecessor?",
    options: ["Pompeya", "Atapuerca", "Micenas", "Troya"],
    correctIndex: 1,
    explanation: "Los yacimientos de la sierra de Atapuerca (Patrimonio de la Humanidad) conservan fósiles de homínidos de más de un millón de años, entre ellos Homo antecessor y Homo heidelbergensis."
  },
  {
    id: "1eso_his_014",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Cómo obtenían sus alimentos y de qué manera vivían las comunidades humanas durante el Paleolítico?",
    options: [
      "Cultivaban cereales en aldeas amuralladas y criaban rebaños",
      "Practicaban la caza, la pesca y la recolección, desplazándose de forma nómada",
      "Comerciaban con monedas de bronce entre grandes ciudades",
      "Vivían exclusivamente de la minería del hierro"
    ],
    correctIndex: 1,
    explanation: "Durante el Paleolítico la economía era depredadora (caza, pesca y recolección), por lo que los grupos se desplazaban en busca de recursos (nomadismo)."
  },
  {
    id: "1eso_his_015",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Qué célebre cueva de Cantabria alberga pinturas rupestres polícromas del Paleolítico superior con representaciones muy realistas de bisontes?",
    options: ["Cueva de Lascaux", "Cueva de Altamira", "Abrigo de Cogul", "Cueva de los Milagros"],
    correctIndex: 1,
    explanation: "La cueva de Altamira (Santillana del Mar, Cantabria) es la obra cumbre del arte rupestre franco-cantábrico del Paleolítico superior."
  },
  {
    id: "1eso_his_016",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿En qué orden cronológico se sucedieron las tres etapas de la Edad de los Metales?",
    options: [
      "Edad del Hierro → Edad del Bronce → Edad del Cobre",
      "Edad del Bronce → Edad del Cobre → Edad del Hierro",
      "Edad del Cobre → Edad del Bronce → Edad del Hierro",
      "Edad del Cobre → Edad del Hierro → Edad del Bronce"
    ],
    correctIndex: 2,
    explanation: "Primero se trabajó el cobre (Calcolítico), luego el bronce (aleación de cobre y estaño, más duro) y finalmente el hierro, que exigía hornos de mayor temperatura."
  },
  {
    id: "1eso_his_017",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Qué monumento megalítico prehistórico servía habitualmente como sepultura colectiva y estaba formado por grandes losas verticales cubiertas por una losa horizontal?",
    options: ["Menhir", "Dolmen", "Crómlech", "Zigurat"],
    correctIndex: 1,
    explanation: "El dolmen era una cámara funeraria cubierta de tierra (túmulo) que se empleaba para enterramientos colectivos; el menhir era una piedra vertical aislada y el crómlech un círculo de piedras."
  },
  {
    id: "1eso_his_018",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "short",
    question: "¿Cómo se denominan los grandes monumentos construidos con enormes bloques de piedra a finales del Neolítico y en la Edad de los Metales (como dólmenes, menhires y crómlechs)?",
    placeholder: "Escribe una sola palabra...",
    answer: "Megalitos",
    acceptedAnswers: ["megalitos", "megalito", "monumentos megaliticos", "monumentos megalíticos"],
    explanation: "La palabra «megalito» procede del griego y significa literalmente «piedra grande»."
  },
  {
    id: "1eso_his_019",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "short",
    question: "Durante el Neolítico se inventó la fabricación de vasijas de barro cocido para almacenar grano, agua y alimentos. ¿Cómo se llama esta técnica artesanal?",
    placeholder: "Escribe una sola palabra...",
    answer: "Cerámica",
    acceptedAnswers: ["ceramica", "cerámica", "la ceramica", "la cerámica", "alfareria", "alfarería"],
    explanation: "La invención de la cerámica (junto con el tejido y la piedra pulimentada) fue una innovación esencial del Neolítico para conservar los excedentes agrícolas."
  },
  {
    id: "1eso_his_020",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Qué célebre rey babilonio ordenó recopilar uno de los primeros códigos de leyes escritas de la Historia, basado en la ley del talión?",
    options: ["Ramsés II", "Hammurabi", "Tutankamón", "Darío I"],
    correctIndex: 1,
    explanation: "El Código de Hammurabi (siglo XVIII a. C.) se grabó en una estela de piedra en Babilonia y fijaba penas proporcionales al delito cometido."
  },
  {
    id: "1eso_his_021",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Qué nombre recibe el sistema de escritura inventado por los sumerios en Mesopotamia mediante signos con forma de cuña impresos sobre tablillas de arcilla?",
    options: [
      "Escritura jeroglífica",
      "Escritura cuneiforme",
      "Alfabeto griego",
      "Escritura rúnica"
    ],
    correctIndex: 1,
    explanation: "La escritura cuneiforme (de «cuneus», cuña) nació hacia el 3500 a. C. en Sumeria para llevar la contabilidad de cosechas e impuestos."
  },
  {
    id: "1eso_his_022",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Qué eran los zigurats que se levantaban en el centro de las ciudades mesopotámicas?",
    options: [
      "Grandes templos con forma de torre escalonada coronados por un santuario",
      "Canales subterráneos construidos para navegar entre ciudades",
      "Anfiteatros circulares para representaciones teatrales",
      "Tumbas excavadas en acantilados junto al mar"
    ],
    correctIndex: 0,
    explanation: "Los zigurats eran torres escalonadas de ladrillo de adobe que servían como templos dedicados a la divinidad protectora de la ciudad y observatorios astronómicos."
  },
  {
    id: "1eso_his_023",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Por qué el historiador griego Heródoto afirmó que «Egipto es un don del Nilo»?",
    options: [
      "Porque el Nilo desemboca en el océano Índico",
      "Porque las crecidas periódicas del río depositaban limo fértil en las orillas y permitían la agricultura en medio del desierto",
      "Porque en las aguas del Nilo abundaban las minas de hierro",
      "Porque impedía que Egipto se comunicara por barco con otras regiones"
    ],
    correctIndex: 1,
    explanation: "Sin el agua y el limo oscuro que dejaba el Nilo tras cada inundación estival, la tierra egipcia habría sido un desierto estéril."
  },
  {
    id: "1eso_his_024",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Con qué propósito religioso practicaban los antiguos egipcios la momificación de los difuntos?",
    options: [
      "Para decorar las plazas públicas de las ciudades",
      "Para preservar el cuerpo incorrupto y garantizar que el alma alcanzara la vida eterna en el Más Allá",
      "Para enviar mensajes escritos a los dioses mesopotámicos",
      "Para demostrar conocimientos de cirugía en los mercados"
    ],
    correctIndex: 1,
    explanation: "Los egipcios creían en la vida tras la muerte y pensaban que el espíritu necesitaba conservar un cuerpo intacto para superar el Juicio de Osiris y vivir eternamente."
  },
  {
    id: "1eso_his_025",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "short",
    question: "¿Cómo se llamaba la escritura sagrada del Antiguo Egipto basada en signos figurativos y símbolos grabados en templos y tumbas?",
    placeholder: "Tipo de escritura...",
    answer: "Jeroglífica",
    acceptedAnswers: ["jeroglifica", "jeroglífica", "escritura jeroglifica", "escritura jeroglífica", "jeroglificos", "jeroglíficos"],
    explanation: "La escritura jeroglífica se reservaba para inscripciones monumentales y religiosas; fue descifrada en el siglo XIX gracias a la piedra de Rosetta."
  },
  {
    id: "1eso_his_026",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "short",
    question: "¿Qué nombre reciben las célebres tumbas monumentales construidas en Guiza durante el Imperio Antiguo egipcio para los faraones Keops, Kefrén y Micerinos?",
    placeholder: "Escribe una sola palabra...",
    answer: "Pirámides",
    acceptedAnswers: ["piramides", "pirámides", "las piramides", "las pirámides", "piramide", "pirámide"],
    explanation: "Las pirámides de Guiza son las tumbas monumentales más famosas del Antiguo Egipto y la única maravilla del mundo antiguo que sigue en pie."
  },
  {
    id: "1eso_his_027",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Qué rasgos caracterizaron a la polis de Esparta en contraste con la democracia ateniense?",
    options: [
      "El comercio marítimo abierto y el fomento de la filosofía",
      "Un régimen político oligárquico y una sociedad estrictamente militarizada",
      "Un imperio gobernado por un faraón hereditario",
      "La abolición total de la esclavitud y del ejército"
    ],
    correctIndex: 1,
    explanation: "Esparta era una oligarquía gobernada por una minoría guerrera (los espartiatas), con una dura educación militar desde la infancia."
  },
  {
    id: "1eso_his_028",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Qué potencias se enfrentaron en las Guerras Médicas (siglo V a. C.), con batallas célebres como Maratón, las Termópilas y Salamina?",
    options: [
      "Atenas contra Esparta",
      "Las polis griegas contra el Imperio persa",
      "Roma contra Cartago",
      "Egipto contra Babilonia"
    ],
    correctIndex: 1,
    explanation: "En las Guerras Médicas las polis griegas unieron sus fuerzas para frenar el intento de conquista del Imperio persa (reyes Darío I y Jerjes I)."
  },
  {
    id: "1eso_his_029",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Qué joven rey de Macedonia conquistó el Imperio persa en el siglo IV a. C. y extendió la cultura griega hasta la India, iniciando la época helenística?",
    options: ["Pericles", "Leónidas", "Alejandro Magno", "Solón"],
    correctIndex: 2,
    explanation: "Alejandro Magno creó un inmenso imperio desde Grecia y Egipto hasta el río Indo, fundando ciudades como Alejandría y fusionando la cultura griega con las orientales."
  },
  {
    id: "1eso_his_030",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Cuáles son los tres órdenes arquitectónicos clásicos que distinguen las columnas y capiteles de los templos griegos?",
    options: [
      "Románico, gótico y barroco",
      "Dórico, jónico y corintio",
      "Egipcio, persa y fenicio",
      "Visigodo, mudéjar y renacentista"
    ],
    correctIndex: 1,
    explanation: "El orden dórico es el más sobrio y sin basa; el jónico destaca por sus volutas en espiral; el corintio, más esbelto y ornamentado, emplea hojas de acanto."
  },
  {
    id: "1eso_his_031",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "short",
    question: "¿Cómo se llamaba la ciudad alta amurallada de las polis griegas donde se alzaban los principales templos, como el Partenón en Atenas?",
    placeholder: "Escribe una sola palabra...",
    answer: "Acrópolis",
    acceptedAnswers: ["acropolis", "acrópolis", "la acropolis", "la acrópolis"],
    explanation: "La acrópolis («ciudad en lo alto») servía de recinto sagrado y refugio defensivo en caso de ataque."
  },
  {
    id: "1eso_his_032",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "short",
    question: "¿Qué grandes juegos deportivos panhelénicos se celebraban cada cuatro años en honor a Zeus desde el año 776 a. C.?",
    placeholder: "Nombre de los juegos...",
    answer: "Juegos Olímpicos",
    acceptedAnswers: ["juegos olimpicos", "juegos olímpicos", "olimpiadas", "olimpíadas", "las olimpiadas", "los juegos olimpicos", "los juegos olímpicos"],
    explanation: "Los Juegos Olímpicos de la Antigüedad se disputaban en Olimpia y durante su celebración se declaraba una tregua sagrada entre todas las polis griegas."
  },
  {
    id: "1eso_his_033",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "Durante la República romana, ¿qué dos grupos de ciudadanos libres protagonizaron largas luchas para lograr la igualdad política y legal?",
    options: [
      "Siervos y señores feudales",
      "Patricios y plebeyos",
      "Faraones y escribas",
      "Espartiatas e ilotas"
    ],
    correctIndex: 1,
    explanation: "Los patricios eran las familias aristocráticas que acaparaban el poder al inicio de la República; los plebeyos lucharon hasta conseguir derechos como los tribunos de la plebe y la Ley de las XII Tablas."
  },
  {
    id: "1eso_his_034",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿Qué poderosa institución de la República romana, compuesta por antiguos magistrados, dirigía la política exterior, controlaba el tesoro y aconsejaba a los cónsules?",
    options: ["La Ekklesía", "El Senado", "El Areópago", "Las Cortes"],
    correctIndex: 1,
    explanation: "El Senado romano era el órgano más prestigioso y estable de la República, encargado de las decisiones estratégicas, diplomáticas y financieras."
  },
  {
    id: "1eso_his_035",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿Contra qué gran potencia marítima del norte de África se enfrentó Roma en las tres Guerras Púnicas por el dominio del Mediterráneo occidental?",
    options: ["Persia", "Cartago", "Esparta", "Macedonia"],
    correctIndex: 1,
    explanation: "Roma derrotó a Cartago (donde destacó el general cartaginés Aníbal) en las tres Guerras Púnicas (264–146 a. C.), haciéndose dueña del Mediterráneo occidental e iniciando la conquista de Hispania."
  },
  {
    id: "1eso_his_036",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿Qué edificio público romano de planta ovalada, cuyo máximo ejemplo es el Coliseo de Roma, se construía para luchas de gladiadores y combates de fieras?",
    options: ["Termas", "Anfiteatro", "Basílica", "Circo"],
    correctIndex: 1,
    explanation: "El anfiteatro albergaba luchas de gladiadores y cacerías de fieras; el circo estaba dedicado a las carreras de carros, y las termas eran baños públicos."
  },
  {
    id: "1eso_his_037",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "short",
    question: "¿Cómo se denominaba la gran plaza pública que constituía el centro político, comercial y religioso de las ciudades romanas?",
    placeholder: "Escribe una sola palabra...",
    answer: "Foro",
    acceptedAnswers: ["foro", "el foro", "foro romano"],
    explanation: "El foro se situaba habitualmente en el cruce de las dos calles principales (cardo y decumano) y concentraba templos, basílicas y mercados."
  },
  {
    id: "1eso_his_038",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "short",
    question: "¿Qué lengua hablaban los antiguos romanos y extendieron por todo su Imperio, origen de idiomas como el español, el francés, el italiano o el portugués?",
    placeholder: "Nombre de la lengua...",
    answer: "Latín",
    acceptedAnswers: ["latin", "latín", "el latin", "el latín"],
    explanation: "El latín fue la lengua oficial de Roma y de su administración, dejando una huella profunda en las lenguas romances europeas."
  },
  {
    id: "1eso_his_039",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué dos grandes grupos de pueblos prerromanos habitaban la Península Ibérica antes de la conquista romana?",
    options: [
      "Vikingos y normandos",
      "Íberos (en el este y sur) y celtas o celtíberos (en el centro, oeste y norte)",
      "Sumerios y babilonios",
      "Etruscos y espartanos"
    ],
    correctIndex: 1,
    explanation: "Antes de Roma convivían en la Península los pueblos íberos en la franja mediterránea y sur, y los pueblos celtas y celtíberos en la Meseta y el norte-oeste."
  },
  {
    id: "1eso_his_040",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué pueblo comerciante del Mediterráneo oriental fundó colonias como Gadir (Cádiz) o Malaka (Málaga) e introdujo la escritura alfabética y el torno de alfarero en la Península?",
    options: ["Los fenicios", "Los francos", "Los hunos", "Los vikingos"],
    correctIndex: 0,
    explanation: "Los fenicios llegaron a la costa meridional peninsular buscando metales (plata, estaño y cobre) y fundaron factorías comerciales como Gadir, Malaka y Sexi."
  },
  {
    id: "1eso_his_041",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué ciudad celtíbera situada en la actual provincia de Soria opuso una tenaz resistencia a Roma hasta caer tras un largo asedio en el año 133 a. C.?",
    options: ["Tarraco", "Numancia", "Emporion", "Itálica"],
    correctIndex: 1,
    explanation: "Numancia resistió durante años a las legiones romanas hasta que Escipión Emiliano rodeó la ciudad con un cerco fortificado y la destruyó en el 133 a. C."
  },
  {
    id: "1eso_his_042",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué importante ciudad romana ubicada en la actual Comunidad de Madrid (Alcalá de Henares) conserva restos de su foro, termas y casas decoradas con mosaicos?",
    options: ["Emerita Augusta", "Complutum", "Segobriga", "Baelo Claudia"],
    correctIndex: 1,
    explanation: "Complutum, situada en el valle del Henares (Alcalá de Henares), fue el principal enclave urbano romano del territorio actual de la Comunidad de Madrid."
  },
  {
    id: "1eso_his_043",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "short",
    question: "¿Cómo se llama el célebre busto escultórico del arte íbero hallado en 1897 en Alicante y conservado en el Museo Arqueológico Nacional de Madrid?",
    placeholder: "Nombre de la escultura...",
    answer: "Dama de Elche",
    acceptedAnswers: ["dama de elche", "la dama de elche"],
    explanation: "La Dama de Elche (siglos V–IV a. C.) es la obra maestra de la escultura íbera y destaca por su tocado ceremonial y sus grandes rodetes laterales."
  },
  {
    id: "1eso_his_044",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "short",
    question: "¿Qué nombre dieron los romanos a la Península Ibérica al incorporarla a su Imperio?",
    placeholder: "Escribe una sola palabra...",
    answer: "Hispania",
    acceptedAnswers: ["hispania"],
    explanation: "Los romanos denominaron Hispania a todo el territorio peninsular y lo organizaron en varias provincias (como la Bética, la Lusitania y la Tarraconense)."
  },
  {
    id: "1eso_his_045",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué combinación de problemas desencadenó la grave crisis del Imperio romano a partir del siglo III d. C.?",
    options: [
      "El descubrimiento de América y el exceso de oro",
      "El fin de las conquistas, la escasez de esclavos, las guerras civiles y los ataques en las fronteras",
      "La desaparición total de la agricultura en el Mediterráneo",
      "La conquista del Imperio romano por parte de Alejandro Magno"
    ],
    correctIndex: 1,
    explanation: "A partir del siglo III el Imperio sufrió inestabilidad política, descenso del comercio y de mano de obra esclava, subida de impuestos y presiones constantes de pueblos germanos y persas."
  },
  {
    id: "1eso_his_046",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué medida trascendental aprobó el emperador Constantino mediante el Edicto de Milán en el año 313 d. C.?",
    options: [
      "La prohibición de hablar latín en las provincias",
      "La libertad religiosa en el Imperio, legalizando el cristianismo y poniendo fin a sus persecuciones",
      "El reparto del Imperio entre sus hijos",
      "La destrucción de las calzadas romanas"
    ],
    correctIndex: 1,
    explanation: "El Edicto de Milán (313 d. C.) concedió libertad de culto a los cristianos; décadas más tarde, en el 380 d. C., Teodosio declaró el cristianismo religión oficial."
  },
  {
    id: "1eso_his_047",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué ciudad inauguró el emperador Constantino en el año 330 d. C. sobre la antigua colonia griega de Bizancio como nueva capital oriental del Imperio?",
    options: ["Alejandría", "Constantinopla", "Cartago", "Rávena"],
    correctIndex: 1,
    explanation: "Constantinopla (actual Estambul) se convirtió en la esplendorosa capital del Imperio romano de Oriente (Imperio bizantino), que sobrevivió casi mil años tras la caída de Occidente."
  },
  {
    id: "1eso_his_048",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué proceso afectó a la vida urbana en la parte occidental del Imperio durante los siglos III al V d. C.?",
    options: [
      "La industrialización masiva de las ciudades",
      "La ruralización: muchos habitantes abandonaron las ciudades inseguras para trabajar en grandes villas del campo",
      "La desaparición completa de las aldeas rurales",
      "El traslado de toda la población a Egipto"
    ],
    correctIndex: 1,
    explanation: "Ante la inseguridad, el encarecimiento de la vida y los altos impuestos urbanos, la población y la economía del Bajo Imperio se desplazaron hacia las grandes propiedades rurales (villas)."
  },
  {
    id: "1eso_his_049",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué pueblo germánico acabó asentándose en la mayor parte de Hispania tras el hundimiento de Roma y estableció su reino con capital en Toledo?",
    options: ["Los francos", "Los visigodos", "Los anglosajones", "Los vándalos"],
    correctIndex: 1,
    explanation: "Los visigodos entraron inicialmente como aliados de Roma y, tras el 476 d. C., consolidaron un reino independiente en la Península Ibérica con capital en Toledo."
  },
  {
    id: "1eso_his_050",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "short",
    question: "¿Con qué nombre (que originariamente significaba «extranjero») designaban los romanos a los pueblos que habitaban fuera de las fronteras del Imperio, como los germanos o los hunos?",
    placeholder: "Escribe una sola palabra...",
    answer: "Bárbaros",
    acceptedAnswers: ["barbaros", "bárbaros", "los barbaros", "los bárbaros", "pueblos barbaros", "pueblos bárbaros"],
    explanation: "Los romanos llamaban «bárbaros» a los pueblos externos al Imperio que no hablaban latín ni griego ni compartían sus costumbres."
  },

  // =========================================================================
  // 1º ESO · BIOLOGÍA Y GEOLOGÍA (50 preguntas)
  // =========================================================================
  {
    id: "1eso_bg_001",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Cuál de los siguientes planetas del Sistema Solar pertenece al grupo de los planetas rocosos (interiores)?",
    options: ["Júpiter", "Marte", "Saturno", "Neptuno"],
    correctIndex: 1,
    explanation: "Los cuatro planetas rocosos o interiores son Mercurio, Venus, la Tierra y Marte. Júpiter, Saturno, Urano y Neptuno son planetas gaseosos/helados exteriores."
  },
  {
    id: "1eso_bg_002",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "short",
    question: "¿Cómo se llama la galaxia espiral en la que se encuentra nuestro Sistema Solar?",
    placeholder: "Nombre de la galaxia...",
    answer: "Vía Láctea",
    acceptedAnswers: ["via lactea", "vía láctea", "la via lactea", "la vía láctea"],
    explanation: "Nuestro Sistema Solar está situado en uno de los brazos espirales (brazo de Orión) de la galaxia llamada Vía Láctea."
  },
  {
    id: "1eso_bg_003",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿Qué gas es el componente más abundante del aire en la atmósfera terrestre (~78 %)?",
    options: ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Argón"],
    correctIndex: 2,
    explanation: "La atmósfera seca está compuesta aproximadamente por un 78 % de nitrógeno (N₂), un 21 % de oxígeno (O₂) y un 1 % de otros gases (argón, CO₂, etc.)."
  },
  {
    id: "1eso_bg_004",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "Según la escala de dureza de Mohs (del 1 al 10), ¿cuál es el mineral más duro de la naturaleza?",
    options: ["Cuarzo", "Talco", "Diamante", "Corindón"],
    correctIndex: 2,
    explanation: "El diamante ocupa el grado 10 en la escala de Mohs (el más duro), mientras que el talco ocupa el grado 1 (el más blando)."
  },
  {
    id: "1eso_bg_005",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Cuál es la diferencia fundamental entre una célula procariota y una célula eucariota?",
    options: [
      "La procariota tiene cloroplastos y la eucariota no",
      "La eucariota posee un núcleo verdadero rodeado de membrana y la procariota no",
      "La eucariota carece de membrana plasmática",
      "La procariota solo forma seres pluricelulares"
    ],
    correctIndex: 1,
    explanation: "En las células eucariotas el material genético (ADN) está protegido dentro de un núcleo con membrana nuclear; en las procariotas (bacterias) está disperso en el citoplasma."
  },
  {
    id: "1eso_bg_006",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "short",
    question: "¿Qué orgánulo de las células vegetales contiene clorofila y realiza la fotosíntesis?",
    placeholder: "Nombre del orgánulo...",
    answer: "Cloroplasto",
    acceptedAnswers: ["cloroplasto", "cloroplastos", "el cloroplasto", "los cloroplastos"],
    explanation: "Los cloroplastos captan la energía de la luz solar gracias a la clorofila para fabricar materia orgánica mediante la fotosíntesis."
  },
  {
    id: "1eso_bg_007",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "¿A qué reino de seres vivos pertenecen las bacterias?",
    options: ["Reino Protoctistas", "Reino Hongos", "Reino Moneras", "Reino Plantas"],
    correctIndex: 2,
    explanation: "El reino Moneras agrupa a todos los organismos unicelulares procariotas, principalmente bacterias."
  },
  {
    id: "1eso_bg_008",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "¿Qué tipo de nutrición presentan los seres vivos del reino Hongos (como las setas y los mohos)?",
    options: [
      "Autótrofa fotosintética",
      "Heterótrofa",
      "Autótrofa quimiosintética",
      "No necesitan nutrirse"
    ],
    correctIndex: 1,
    explanation: "A diferencia de las plantas, los hongos carecen de clorofila y no hacen fotosíntesis: tienen nutrición heterótrofa (saprofitos, parásitos o simbiontes)."
  },
  {
    id: "1eso_bg_009",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "short",
    question: "¿Cómo se llama el proceso mediante el cual las plantas fabrican materia orgánica a partir de agua, sales minerales, CO₂ y luz solar?",
    placeholder: "Nombre del proceso...",
    answer: "Fotosíntesis",
    acceptedAnswers: ["fotosintesis", "fotosíntesis", "la fotosintesis", "la fotosíntesis"],
    explanation: "Durante la fotosíntesis las plantas transforman la savia bruta y el CO₂ en savia elaborada (materia orgánica) usando energía lumínica, y liberan oxígeno."
  },
  {
    id: "1eso_bg_010",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "¿Qué grupo de plantas produce semillas protegidas dentro de un fruto verdadero?",
    options: ["Briófitos (musgos)", "Pteridófitos (helechos)", "Gimnospermas", "Angiospermas"],
    correctIndex: 3,
    explanation: "Las angiospermas desarrollan flores vistosas y frutos que protegen las semillas. Las gimnospermas (como los pinos) tienen semillas desnudas en piñas."
  },
  {
    id: "1eso_bg_011",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿Cuál es el grupo de animales invertebrados más numeroso de la Tierra, caracterizado por tener patas articuladas y exoesqueleto?",
    options: ["Moluscos", "Artrópodos", "Equinodermos", "Anélidos"],
    correctIndex: 1,
    explanation: "Los artrópodos (insectos, arácnidos, crustáceos y miriápodos) poseen apéndices articulados y un esqueleto externo de quitina, y representan más del 75 % de las especies animales."
  },
  {
    id: "1eso_bg_012",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "short",
    question: "¿A qué grupo de artrópodos (insectos, arácnidos, crustáceos o miriápodos) pertenecen las arañas y los escorpiones?",
    placeholder: "Nombre del grupo...",
    answer: "Arácnidos",
    acceptedAnswers: ["aracnidos", "arácnidos", "aracnido", "arácnido"],
    explanation: "Las arañas y escorpiones son arácnidos: tienen el cuerpo dividido en cefalotórax y abdomen, cuatro pares de patas (8 patas) y carecen de antenas."
  },
  {
    id: "1eso_bg_013",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Qué grupo de vertebrados se caracteriza por tener piel desnuda y húmeda, sufrir metamorfosis y depender del agua para reproducirse?",
    options: ["Reptiles", "Anfibios", "Peces", "Aves"],
    correctIndex: 1,
    explanation: "Los anfibios (ranas, sapos, salamandras) tienen piel fina sin escamas (que permite respiración cutánea), ponen huevos sin cáscara en el agua y pasan de renacuajo a adulto mediante metamorfosis."
  },
  {
    id: "1eso_bg_014",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Cuál de los siguientes animales es un mamífero marino?",
    options: ["Tiburón blanco", "Delfín", "Atún rojo", "Tortuga boba"],
    correctIndex: 1,
    explanation: "El delfín es un mamífero (cetáceo): respira mediante pulmones, es endotermo (sangre caliente), vivíparo y amamanta a sus crías."
  },
  {
    id: "1eso_bg_015",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "En un ecosistema, ¿cómo se denomina el conjunto de factores físicos y químicos del medio (temperatura, luz, agua, suelo)?",
    options: ["Biocenosis", "Biotopo", "Biosfera", "Comunidad trófica"],
    correctIndex: 1,
    explanation: "Un ecosistema está formado por el biotopo (medio físico y sus factores abióticos), la biocenosis (conjunto de seres vivos) y las relaciones entre ambos."
  },
  {
    id: "1eso_bg_016",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "short",
    question: "En una cadena trófica, ¿qué nivel ocupan las plantas y las algas por ser capaces de fabricar su propio alimento?",
    placeholder: "Productores, consumidores o descomponedores...",
    answer: "Productores",
    acceptedAnswers: ["productores", "productor", "los productores"],
    explanation: "Los productores son los organismos autótrofos que constituyen la base de todas las cadenas y redes tróficas."
  },
  {
    id: "1eso_bg_017",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Qué significan las «3 R» fundamentales de la gestión sostenible de residuos?",
    options: [
      "Recoger, repartir y restaurar",
      "Reducir, reutilizar y reciclar",
      "Renovar, regular y reservar",
      "Recortar, reemplazar y rellenar"
    ],
    correctIndex: 1,
    explanation: "La regla de las 3 R prioriza primero Reducir el consumo, luego Reutilizar los objetos alargando su vida útil y, por último, Reciclar los materiales."
  },
  {
    id: "1eso_bg_018",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "short",
    question: "¿Cómo se llama la variedad de especies, ecosistemas y diversidad genética que existe en un territorio o en todo el planeta?",
    placeholder: "Escribe una sola palabra...",
    answer: "Biodiversidad",
    acceptedAnswers: ["biodiversidad", "la biodiversidad", "diversidad biologica", "diversidad biológica"],
    explanation: "La biodiversidad (o diversidad biológica) abarca la riqueza de especies, genes y ecosistemas de la Tierra."
  },
  {
    id: "1eso_bg_019",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Cuál es el orden correcto de los cuatro planetas rocosos (interiores) desde el más cercano al Sol hasta el más alejado?",
    options: [
      "Venus, Mercurio, Tierra y Marte",
      "Mercurio, Venus, Tierra y Marte",
      "Mercurio, Tierra, Venus y Marte",
      "Mercurio, Marte, Venus y Tierra"
    ],
    correctIndex: 1,
    explanation: "Partiendo del Sol hacia el exterior, los planetas interiores se ordenan así: Mercurio, Venus, la Tierra y Marte."
  },
  {
    id: "1eso_bg_020",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Cómo están alineados el Sol, la Tierra y la Luna cuando se produce un eclipse de Sol?",
    options: [
      "La Tierra se sitúa entre el Sol y la Luna",
      "La Luna se interpone entre el Sol y la Tierra, proyectando su sombra sobre la superficie terrestre",
      "El Sol se sitúa entre la Tierra y la Luna",
      "La Luna gira perpendicularmente lejos de la eclíptica"
    ],
    correctIndex: 1,
    explanation: "En un eclipse solar, la Luna (en fase de luna nueva) bloquea total o parcialmente la luz del Sol sobre una franja de la Tierra. Si es la Tierra la que se interpone, ocurre un eclipse lunar."
  },
  {
    id: "1eso_bg_021",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Qué magnitud mide exactamente un «año luz» en Astronomía?",
    options: [
      "El tiempo que tarda la Tierra en orbitar alrededor del Sol",
      "La distancia que recorre la luz en el vacío durante un año",
      "La temperatura media de una estrella joven",
      "La masa aproximada de una galaxia espiral"
    ],
    correctIndex: 1,
    explanation: "A pesar de contener la palabra «año», el año luz es una unidad de longitud que equivale a unos 9,46 billones de kilómetros."
  },
  {
    id: "1eso_bg_022",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "short",
    question: "¿Cómo se llama el único satélite natural de la Tierra, principal responsable de las mareas oceánicas?",
    placeholder: "Nombre del satélite...",
    answer: "Luna",
    acceptedAnswers: ["luna", "la luna"],
    explanation: "La atracción gravitatoria de la Luna sobre los océanos terrestres provoca la subida y bajada periódica del nivel del mar (mareas)."
  },
  {
    id: "1eso_bg_023",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿Cuáles son las tres grandes capas composicionales de la geosfera ordenadas desde el exterior hacia el centro de la Tierra?",
    options: [
      "Núcleo, manto y corteza",
      "Corteza, manto y núcleo",
      "Troposfera, manto y litosfera",
      "Hidrosfera, corteza y núcleo"
    ],
    correctIndex: 1,
    explanation: "De fuera hacia dentro, la geosfera está formada por una delgada corteza sólida, un manto muy grueso de silicatos y un núcleo metálico (externo líquido e interno sólido)."
  },
  {
    id: "1eso_bg_024",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿A qué gran grupo de rocas pertenecen el granito y el basalto, originados por el enfriamiento y solidificación del magma?",
    options: [
      "Rocas sedimentarias",
      "Rocas metamórficas",
      "Rocas magmáticas o ígneas",
      "Rocas evaporíticas"
    ],
    correctIndex: 2,
    explanation: "Las rocas magmáticas o ígneas se forman al solidificarse el magma: lentamente en el interior (plutónicas, como el granito) o rápidamente en la superficie (volcánicas, como el basalto)."
  },
  {
    id: "1eso_bg_025",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿En qué capa inferior de la atmósfera, en contacto con la superficie terrestre, tienen lugar los fenómenos meteorológicos como las nubes, la lluvia y el viento?",
    options: ["Estratosfera", "Troposfera", "Mesosfera", "Termosfera"],
    correctIndex: 1,
    explanation: "La troposfera contiene casi todo el vapor de agua atmosférico y es donde ocurre el tiempo atmosférico; la capa de ozono protectora se sitúa por encima, en la estratosfera."
  },
  {
    id: "1eso_bg_026",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "short",
    question: "En el ciclo del agua, ¿cómo se llama el cambio de estado mediante el cual el vapor de agua se enfría en altura y se transforma en gotitas líquidas que forman las nubes?",
    placeholder: "Nombre del cambio de estado...",
    answer: "Condensación",
    acceptedAnswers: ["condensacion", "condensación", "la condensacion", "la condensación"],
    explanation: "Tras evaporarse desde océanos y continentes, el vapor de agua asciende, se enfría y sufre condensación para originar las nubes."
  },
  {
    id: "1eso_bg_027",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Cuáles son las tres funciones vitales que definen a todos los seres vivos?",
    options: [
      "Fotosíntesis, locomoción y digestión",
      "Nutrición, relación y reproducción",
      "Respiración, circulación y sueño",
      "Crecimiento, floración y metamorfosis"
    ],
    correctIndex: 1,
    explanation: "Todo ser vivo, desde una bacteria hasta un mamífero, realiza las tres funciones vitales: nutrición (obtener materia y energía), relación (percibir y responder al entorno) y reproducción."
  },
  {
    id: "1eso_bg_028",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Qué orgánulo presente tanto en las células animales como en las vegetales obtiene energía para la célula mediante la respiración celular?",
    options: ["Mitocondria", "Pared celular", "Cloroplasto", "Flagelo"],
    correctIndex: 0,
    explanation: "Las mitocondrias son las «centrales energéticas» de las células eucariotas: utilizan oxígeno para degradar nutrientes y liberar energía útil."
  },
  {
    id: "1eso_bg_029",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Qué dos estructuras celulares aparecen en las células eucariotas vegetales y NO existen en las células animales?",
    options: [
      "Membrana plasmática y núcleo",
      "Pared celular rígida y cloroplastos",
      "Mitocondrias y ribosomas",
      "Citoplasma y material genético"
    ],
    correctIndex: 1,
    explanation: "Las células vegetales poseen pared celular de celulosa (que les da forma poligonal y rigidez), cloroplastos y grandes vacuolas, estructuras ausentes en la célula animal."
  },
  {
    id: "1eso_bg_030",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "short",
    question: "¿Qué instrumento óptico se utiliza en el laboratorio para observar células y microorganismos invisibles a simple vista?",
    placeholder: "Nombre del instrumento...",
    answer: "Microscopio",
    acceptedAnswers: ["microscopio", "el microscopio", "microscopio optico", "microscopio óptico"],
    explanation: "El microscopio amplía la imagen mediante lentes (ocular y objetivos) y permitió el descubrimiento de la célula en el siglo XVII."
  },
  {
    id: "1eso_bg_031",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "¿Qué dos grandes grupos de organismos eucariotas (sin verdaderos tejidos) integran el reino Protoctistas?",
    options: [
      "Bacterias y virus",
      "Protozoos (heterótrofos) y algas (autótrofas fotosintéticas)",
      "Musgos y helechos",
      "Setas y levaduras"
    ],
    correctIndex: 1,
    explanation: "El reino Protoctistas agrupa a los protozoos (como amebas y paramecios) y a las algas unicelulares y pluricelulares."
  },
  {
    id: "1eso_bg_032",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "¿Qué hongos unicelulares se utilizan en la industria alimentaria para elaborar pan, vino y cerveza mediante fermentación?",
    options: ["Las levaduras", "Los protozoos flagelados", "Los líquenes", "Las cianobacterias"],
    correctIndex: 0,
    explanation: "Las levaduras son hongos unicelulares (como Saccharomyces cerevisiae) que transforman azúcares en alcohol o dióxido de carbono, haciendo subir la masa del pan."
  },
  {
    id: "1eso_bg_033",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "short",
    question: "¿Cómo se llaman los medicamentos (como la penicilina, obtenida de un hongo) que combaten las infecciones causadas por bacterias pero que NO tienen efecto contra los virus?",
    placeholder: "Escribe una sola palabra...",
    answer: "Antibióticos",
    acceptedAnswers: ["antibioticos", "antibióticos", "antibiotico", "antibiótico", "los antibioticos", "los antibióticos"],
    explanation: "Los antibióticos destruyen bacterias o impiden su reproducción; tomarlos contra infecciones víricas (como la gripe o el resfriado común) es ineficaz y favorece resistencias bacterianas."
  },
  {
    id: "1eso_bg_034",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "¿Cuál es la función principal de los estomas, diminutos poros situados sobre todo en el envés de las hojas?",
    options: [
      "Absorber agua y sales minerales del subsuelo",
      "Permitir el intercambio de gases (CO₂ y O₂) y la transpiración de vapor de agua",
      "Fabricar semillas dentro de las raíces",
      "Atraer insectos polinizadores con pétalos de colores"
    ],
    correctIndex: 1,
    explanation: "Los estomas se abren y cierran para regular la entrada de dióxido de carbono, la salida de oxígeno y la pérdida de agua por transpiración."
  },
  {
    id: "1eso_bg_035",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "¿Mediante qué estructuras reproductoras se reproducen los musgos (briófitos) y los helechos (pteridófitos), que carecen de flores y semillas?",
    options: ["Mediante frutos carnosos", "Mediante esporas", "Mediante piñas leñosas", "Mediante polen floral"],
    correctIndex: 1,
    explanation: "Tanto los musgos como los helechos son plantas sin semillas que se reproducen mediante esporas (en los helechos se agrupan en soros en el envés de las frondes)."
  },
  {
    id: "1eso_bg_036",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "¿Cuál de las siguientes plantas es una gimnosperma (planta con semillas desnudas alojadas en conos o piñas, sin fruto verdadero)?",
    options: ["El manzano", "El pino", "El trigo", "El rosal"],
    correctIndex: 1,
    explanation: "El pino (junto con el abeto, el cedro o el ciprés) es una conífera perteneciente al grupo de las gimnospermas; manzano, trigo y rosal son angiospermas."
  },
  {
    id: "1eso_bg_037",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "short",
    question: "¿Cómo se llama el pigmento de color verde presente en los cloroplastos de las plantas que absorbe la energía luminosa del Sol?",
    placeholder: "Escribe una sola palabra...",
    answer: "Clorofila",
    acceptedAnswers: ["clorofila", "la clorofila"],
    explanation: "La clorofila da el color verde a hojas y tallos jóvenes y es imprescindible para captar la luz durante la fotosíntesis."
  },
  {
    id: "1eso_bg_038",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿A qué clase de moluscos pertenecen el pulpo, la sepia y el calamar, provistos de tentáculos con ventosas alrededor de la cabeza?",
    options: ["Gasterópodos", "Bivalvos", "Cefalópodos", "Crustáceos"],
    correctIndex: 2,
    explanation: "Los cefalópodos («pies en la cabeza») son moluscos marinos carnívoros con ojos muy desarrollados; los caracoles son gasterópodos y los mejillones son bivalvos."
  },
  {
    id: "1eso_bg_039",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿A qué filo de animales invertebrados marinos pertenecen las estrellas de mar y los erizos de mar, caracterizados por su simetría radial y placas calcáreas bajo la piel?",
    options: ["Poríferos", "Cnidarios", "Equinodermos", "Anélidos"],
    correctIndex: 2,
    explanation: "Los equinodermos son exclusivamente marinos, poseen un aparato ambulacral para desplazarse y suelen mostrar simetría radial pentarradiada."
  },
  {
    id: "1eso_bg_040",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "short",
    question: "¿Cuántas patas tienen los insectos adultos (como las hormigas, mariposas o escarabajos), cuyo cuerpo se divide en cabeza, tórax y abdomen?",
    placeholder: "Escribe el número...",
    answer: "6",
    acceptedAnswers: ["6", "seis", "6 patas", "seis patas", "3 pares", "tres pares"],
    explanation: "Todos los insectos adultos poseen tres pares de patas articuladas (6 patas) insertadas en el tórax, un par de antenas y, en muchos casos, uno o dos pares de alas."
  },
  {
    id: "1eso_bg_041",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Mediante qué órganos respiratorios captan los peces el oxígeno disuelto en el agua?",
    options: ["Pulmones", "Branquias", "Tráqueas", "Estomas"],
    correctIndex: 1,
    explanation: "Los peces toman agua por la boca y la hacen pasar a través de las branquias, ricas en capilares sanguíneos que absorben el oxígeno disuelto."
  },
  {
    id: "1eso_bg_042",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Qué adaptación clave permitió a los reptiles independizarse del medio acuático para reproducirse a diferencia de los anfibios?",
    options: [
      "Tener branquias externas durante la fase adulta",
      "Poner huevos amnióticos con cáscara impermeable y poseer piel seca cubierta de escamas",
      "Amamantar a sus crías con glándulas mamarias",
      "Realizar la fotosíntesis en su piel"
    ],
    correctIndex: 1,
    explanation: "El huevo amniótico con cáscara evita la desecación del embrión en tierra firme, y las escamas córneas protegen al reptil de la pérdida de agua."
  },
  {
    id: "1eso_bg_043",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Qué dos grupos de vertebrados son endotermos (homeotermos), capaces de regular internamente y mantener constante su temperatura corporal?",
    options: [
      "Peces y anfibios",
      "Reptiles y anfibios",
      "Aves y mamíferos",
      "Peces y reptiles"
    ],
    correctIndex: 2,
    explanation: "Las aves y los mamíferos producen su propio calor metabólico y lo conservan gracias al plumaje o al pelo; peces, anfibios y reptiles son ectotermos."
  },
  {
    id: "1eso_bg_044",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "short",
    question: "¿Cómo se llaman los animales (como la mayoría de los mamíferos) cuyas crías se desarrollan dentro del cuerpo de la madre y nacen ya formadas, en contraste con los ovíparos?",
    placeholder: "Escribe una sola palabra...",
    answer: "Vivíparos",
    acceptedAnswers: ["viviparos", "vivíparos", "viviparo", "vivíparo", "animales viviparos", "animales vivíparos"],
    explanation: "Los animales vivíparos gestan al embrión en el interior materno (normalmente mediante placenta en los mamíferos placentarios) hasta el parto."
  },
  {
    id: "1eso_bg_045",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "¿Qué papel imprescindible desempeñan los organismos descomponedores (bacterias y hongos) en el equilibrio de los ecosistemas?",
    options: [
      "Fabrican glucosa directamente a partir de la luz solar",
      "Transforman los restos orgánicos muertos en materia inorgánica y nutrientes que vuelven al suelo",
      "Impiden que crezcan las plantas en los bosques",
      "Cazan a los depredadores apicales de la cadena trófica"
    ],
    correctIndex: 1,
    explanation: "Los descomponedores cierran el ciclo de la materia al reciclar restos y excrementos en sales minerales que los productores vuelven a absorber."
  },
  {
    id: "1eso_bg_046",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "¿Qué tipo de relación interespecífica mantienen las abejas y las plantas con flores, donde ambas especies salen beneficiadas (la abeja obtiene néctar y la planta logra polinizarse)?",
    options: ["Parasitismo", "Depredación", "Mutualismo", "Competencia"],
    correctIndex: 2,
    explanation: "En el mutualismo los dos organismos implicados obtienen un beneficio mutuo; en el parasitismo uno se beneficia perjudicando al hospedador."
  },
  {
    id: "1eso_bg_047",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "short",
    question: "En un ecosistema, ¿cómo se denomina el conjunto de todos los seres vivos (plantas, animales, hongos y microorganismos) que habitan un mismo biotopo?",
    placeholder: "Escribe una sola palabra...",
    answer: "Biocenosis",
    acceptedAnswers: ["biocenosis", "la biocenosis", "comunidad", "comunidad biologica", "comunidad biológica"],
    explanation: "La biocenosis (o comunidad biológica) es la parte viva del ecosistema, que interactúa constantemente con el medio físico o biotopo."
  },
  {
    id: "1eso_bg_048",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Cuál de las siguientes actividades humanas figura entre las principales causas de pérdida de biodiversidad en la actualidad?",
    options: [
      "La creación de parques nacionales y reservas de la biosfera",
      "La destrucción de hábitats naturales, la contaminación y la introducción de especies invasoras",
      "La rotación tradicional de cultivos ecológicos",
      "El reciclaje selectivo de vidrio, papel y envases"
    ],
    correctIndex: 1,
    explanation: "La pérdida y fragmentación de hábitats, la contaminación, la sobreexplotación de recursos, el cambio climático y las especies exóticas invasoras son las mayores amenazas para la biodiversidad."
  },
  {
    id: "1eso_bg_049",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Qué gas liberado en grandes cantidades al quemar combustibles fósiles (carbón, petróleo y gas natural) es el principal responsable del aumento del efecto invernadero?",
    options: [
      "Oxígeno (O₂)",
      "Dióxido de carbono (CO₂)",
      "Nitrógeno (N₂)",
      "Helio (He)"
    ],
    correctIndex: 1,
    explanation: "El dióxido de carbono (CO₂) retiene parte de la radiación infrarroja emitida por la Tierra; su acumulación excesiva intensifica el efecto invernadero y calienta el clima global."
  },
  {
    id: "1eso_bg_050",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "short",
    question: "¿Qué adjetivo designa a una especie (como el lince ibérico o el pino canario) que vive de forma natural únicamente en una región geográfica concreta del mundo?",
    placeholder: "Escribe una sola palabra...",
    answer: "Endémica",
    acceptedAnswers: ["endemica", "endémica", "especie endemica", "especie endémica", "endemismo"],
    explanation: "Una especie endémica es exclusiva de un territorio determinado, por lo que su conservación resulta prioritaria para evitar su extinción global."
  },

  // =========================================================================
  // 1º ESO · PRIMERA LENGUA EXTRANJERA: INGLÉS (50 preguntas)
  // =========================================================================
  {
    id: "1eso_en_001",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Complete the sentence: «My brother and I _____ two dogs, and _____ names are Max and Luna.»",
    options: [
      "has got / their",
      "have got / their",
      "have got / they",
      "is / our"
    ],
    correctIndex: 1,
    explanation: "«My brother and I» equivale a «we», que lleva «have got». Para referirnos a los nombres de los perros (ellos) usamos el adjetivo posesivo «their»."
  },
  {
    id: "1eso_en_002",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "short",
    question: "Complete with the correct negative form of «to be» (full or contracted): «She _____ from Italy; she is from Spain.»",
    placeholder: "e.g. isn't / is not",
    answer: "isn't",
    acceptedAnswers: ["isn't", "is not", "isnt"],
    explanation: "Para la 3.ª persona del singular (she), el verbo «to be» en negativa es «is not» o su contracción «isn't»."
  },
  {
    id: "1eso_en_003",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Choose the correct Present Simple sentence:",
    options: [
      "Laura don't plays tennis on Fridays.",
      "Laura doesn't play tennis on Fridays.",
      "Laura doesn't plays tennis on Fridays.",
      "Laura not play tennis on Fridays."
    ],
    correctIndex: 1,
    explanation: "En Present Simple negativo para 3.ª persona del singular (she) se usa el auxiliar «doesn't» seguido del verbo principal en infinitivo sin -s («play»)."
  },
  {
    id: "1eso_en_004",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Which sentence places the adverb of frequency correctly?",
    options: [
      "He goes always to school by bus.",
      "He always goes to school by bus.",
      "Always he goes to school by bus.",
      "He goes to school always by bus."
    ],
    correctIndex: 1,
    explanation: "Los adverbios de frecuencia (always, usually, often, never) van delante del verbo principal («always goes»), aunque detrás del verbo «to be»."
  },
  {
    id: "1eso_en_005",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "short",
    question: "What is the English word for the son of your aunt and uncle?",
    placeholder: "Write one English word...",
    answer: "cousin",
    acceptedAnswers: ["cousin", "my cousin", "a cousin"],
    explanation: "En inglés, tanto «primo» como «prima» (hijo o hija de tus tíos) se dicen «cousin»."
  },
  {
    id: "1eso_en_006",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "If someone is from France, what is their nationality in English?",
    options: ["France", "French", "Franch", "Francian"],
    correctIndex: 1,
    explanation: "El gentilicio de France en inglés es «French» (y en inglés las nacionalidades e idiomas se escriben siempre con mayúscula inicial)."
  },
  {
    id: "1eso_en_007",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Complete the sentence: «Look! It _____ outside right now, so take an umbrella.»",
    options: ["rains", "rain", "is raining", "are raining"],
    correctIndex: 2,
    explanation: "Expresiones como «Look!» y «right now» indican una acción que ocurre en este mismo momento, por lo que usamos Present Continuous: «is raining»."
  },
  {
    id: "1eso_en_008",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "short",
    question: "Write the -ing form (gerund) of the verb «swim»:",
    placeholder: "e.g. playing",
    answer: "swimming",
    acceptedAnswers: ["swimming"],
    explanation: "«Swim» es un verbo monosílabo acabado en consonante-vocal-consonante (CVC), por lo que dobla la consonante final antes de añadir -ing: «swimming»."
  },
  {
    id: "1eso_en_009",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Complete the question: «Is there _____ milk in the fridge?»",
    options: ["some", "any", "many", "a"],
    correctIndex: 1,
    explanation: "Con sustantivos incontables («milk») en oraciones interrogativas y negativas usamos «any» (y «some» en afirmativas)."
  },
  {
    id: "1eso_en_010",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Choose the correct option: «How _____ apples do we need for the cake?»",
    options: ["much", "many", "any", "little"],
    correctIndex: 1,
    explanation: "«Apples» es un sustantivo contable en plural, por lo que para preguntar por cantidad se usa «How many» («How much» se usa con incontables)."
  },
  {
    id: "1eso_en_011",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "short",
    question: "Write the comparative form of the irregular adjective «good»:",
    placeholder: "Write one English word...",
    answer: "better",
    acceptedAnswers: ["better"],
    explanation: "«Good» es un adjetivo irregular: su comparativo es «better» (mejor) y su superlativo es «the best» (el mejor)."
  },
  {
    id: "1eso_en_012",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Complete the rule for a library: «You _____ shout in the library.»",
    options: ["must", "mustn't", "can", "have"],
    correctIndex: 1,
    explanation: "«Mustn't» expresa prohibición («no debes / está prohibido gritar en la biblioteca»)."
  },
  {
    id: "1eso_en_013",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "short",
    question: "Write the Past Simple form of the irregular verb «go»:",
    placeholder: "Past Simple of 'go'...",
    answer: "went",
    acceptedAnswers: ["went"],
    explanation: "El pasado simple del verbo irregular «go» es «went» (go – went – gone)."
  },
  {
    id: "1eso_en_014",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Choose the correct Past Simple question:",
    options: [
      "Did you watched the match yesterday?",
      "Did you watch the match yesterday?",
      "Were you watch the match yesterday?",
      "Do you watched the match yesterday?"
    ],
    correctIndex: 1,
    explanation: "En preguntas en Past Simple se usa el auxiliar «Did» + sujeto + verbo principal en infinitivo sin -ed («Did you watch...»)."
  },
  {
    id: "1eso_en_015",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Complete this future plan: «Next summer we _____ visit our grandparents in Galicia.»",
    options: ["going to", "are going to", "is going to", "go to"],
    correctIndex: 1,
    explanation: "La estructura de planes e intenciones futuras es «be going to + infinitivo». Con «we» corresponde «are going to»."
  },
  {
    id: "1eso_en_016",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Complete the prediction: «I think people _____ live on Mars in the year 2100.»",
    options: ["will", "are", "did", "was"],
    correctIndex: 0,
    explanation: "Para predicciones basadas en opiniones (como tras «I think») se utiliza «will» + infinitivo («will live»)."
  },
  {
    id: "1eso_en_017",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "short",
    question: "Complete with the correct preposition of time (in, on, at): «My birthday is _____ Monday.»",
    placeholder: "in, on, or at...",
    answer: "on",
    acceptedAnswers: ["on"],
    explanation: "En inglés se utiliza la preposición «on» delante de los días de la semana y fechas concretas («on Monday», «on 5th May»)."
  },
  {
    id: "1eso_en_018",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Where do you go in a town if you want to borrow books for free?",
    options: ["Bookshop", "Library", "Chemist's", "Bakery"],
    correctIndex: 1,
    explanation: "«Library» significa biblioteca (donde se toman libros prestados). «Bookshop» es librería (donde se compran)."
  },
  {
    id: "1eso_en_019",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Complete the question and short answer with «have got»: «_____ your sister got a bike?» «Yes, _____.»",
    options: [
      "Have / she have",
      "Has / she has",
      "Does / she has",
      "Has / she got"
    ],
    correctIndex: 1,
    explanation: "Con «your sister» (3.ª persona singular) la pregunta se forma con «Has ... got?» y la respuesta corta omite «got»: «Yes, she has.»"
  },
  {
    id: "1eso_en_020",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Complete the sentence with the correct subject pronoun and possessive adjective: «This is Tom. _____ is thirteen years old and _____ favourite subject is History.»",
    options: ["His / he", "He / his", "He / her", "Him / his"],
    correctIndex: 1,
    explanation: "Como sujeto usamos el pronombre personal «He», y delante del sustantivo «favourite subject» empleamos el adjetivo posesivo masculino «his»."
  },
  {
    id: "1eso_en_021",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "short",
    question: "Complete the question with the correct present form of «to be»: «_____ your friends at the cinema today?»",
    placeholder: "Am, Is or Are...",
    answer: "Are",
    acceptedAnswers: ["are", "Are"],
    explanation: "«Your friends» es plural (equivale a «they»), por lo que la forma correspondiente de «to be» es «Are»."
  },
  {
    id: "1eso_en_022",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Complete the sentence in the Present Simple: «My father _____ English at a secondary school in Madrid.»",
    options: ["teach", "teaches", "teachs", "teaching"],
    correctIndex: 1,
    explanation: "En la 3.ª persona del singular del Present Simple, los verbos acabados en -ch, -sh, -s, -x o -o añaden -es: «teach» → «teaches»."
  },
  {
    id: "1eso_en_023",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Choose the grammatically correct Present Simple question:",
    options: [
      "What time wake you up on weekdays?",
      "What time does you wake up on weekdays?",
      "What time do you wake up on weekdays?",
      "What time are you wake up on weekdays?"
    ],
    correctIndex: 2,
    explanation: "Las preguntas en Present Simple con «you» siguen el orden: partícula interrogativa + auxiliar «do» + sujeto + verbo en infinitivo."
  },
  {
    id: "1eso_en_024",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Which sentence places the adverb of frequency correctly with the verb «to be»?",
    options: [
      "Elena never is late for class.",
      "Elena is never late for class.",
      "Elena is late never for class.",
      "Never Elena is late for class."
    ],
    correctIndex: 1,
    explanation: "Con el verbo «to be», los adverbios de frecuencia (always, often, never...) se colocan siempre después del verbo: «is never»."
  },
  {
    id: "1eso_en_025",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "short",
    question: "Write the 3rd person singular Present Simple form of the verb «study» (he/she/it _____):",
    placeholder: "Write one verb form...",
    answer: "studies",
    acceptedAnswers: ["studies"],
    explanation: "Los verbos terminados en consonante + y cambian la «y» por «-ies» en la 3.ª persona del singular del Present Simple: «study» → «studies»."
  },
  {
    id: "1eso_en_026",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "Which school subject focuses on maps, countries, rivers, mountains, and world climates?",
    options: ["Chemistry", "Geography", "Physical Education", "Art"],
    correctIndex: 1,
    explanation: "«Geography» es la asignatura de Geografía; «Chemistry» es Química, «Physical Education» es Educación Física y «Art» es Plástica."
  },
  {
    id: "1eso_en_027",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "Choose the correct verb for this daily routine: «Every morning I _____ a shower before breakfast.»",
    options: ["do", "have", "make", "go"],
    correctIndex: 1,
    explanation: "La colocación habitual en inglés británico para «ducharse» es «have a shower» (al igual que «have breakfast» o «have lunch»)."
  },
  {
    id: "1eso_en_028",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "short",
    question: "If someone is from Germany, what is their nationality in English?",
    placeholder: "Write the nationality...",
    answer: "German",
    acceptedAnswers: ["german", "German"],
    explanation: "La nacionalidad correspondiente a Germany (Alemania) en inglés es «German»."
  },
  {
    id: "1eso_en_029",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Choose the correct contrast between routine and current action: «Usually Daniel _____ football after school, but today he _____ for his Maths exam.»",
    options: [
      "is playing / studies",
      "plays / is studying",
      "play / is studying",
      "plays / studying"
    ],
    correctIndex: 1,
    explanation: "«Usually» expresa un hábito (Present Simple: «plays») y «today» marca una acción temporal en curso (Present Continuous: «is studying»)."
  },
  {
    id: "1eso_en_030",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Complete the Present Continuous question: «_____ the students _____ to the teacher at the moment?»",
    options: [
      "Do / listening",
      "Is / listening",
      "Are / listening",
      "Are / listen"
    ],
    correctIndex: 2,
    explanation: "En Present Continuous interrogativo con sujeto plural («the students») usamos «Are» + sujeto + verbo terminado en -ing («Are the students listening?»)."
  },
  {
    id: "1eso_en_031",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Which sentence is grammatically correct with the stative verb «understand»?",
    options: [
      "Sorry, I am not understanding this exercise.",
      "Sorry, I don't understand this exercise.",
      "Sorry, I doesn't understand this exercise.",
      "Sorry, I not understand this exercise."
    ],
    correctIndex: 1,
    explanation: "«Understand» es un verbo de estado (stative verb) que no suele usarse en tiempos continuos, por lo que empleamos Present Simple: «I don't understand»."
  },
  {
    id: "1eso_en_032",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "short",
    question: "Write the -ing form (gerund) of the verb «write»:",
    placeholder: "e.g. making",
    answer: "writing",
    acceptedAnswers: ["writing"],
    explanation: "Los verbos terminados en «-e» muda pierden esa «e» antes de añadir «-ing»: «write» → «writing»."
  },
  {
    id: "1eso_en_033",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Which of the following food nouns is UNCOUNTABLE in English?",
    options: ["tomato", "egg", "bread", "carrot"],
    correctIndex: 2,
    explanation: "«Bread» (pan) es incontable en inglés: no admite plural (*breads) ni artículo «a» (se dice «a loaf of bread» o «a slice of bread»)."
  },
  {
    id: "1eso_en_034",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Complete the sentence: «_____ some fresh oranges in the basket, and _____ a bottle of water on the table.»",
    options: [
      "There is / there are",
      "There are / there is",
      "There are / there are",
      "There aren't / there is"
    ],
    correctIndex: 1,
    explanation: "Usamos «There are» con sustantivos en plural («some fresh oranges») y «There is» con sustantivos en singular («a bottle of water»)."
  },
  {
    id: "1eso_en_035",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Complete the question: «How _____ sugar do you put in your tea?»",
    options: ["many", "much", "some", "any"],
    correctIndex: 1,
    explanation: "«Sugar» es un sustantivo incontable, por lo que para preguntar por su cantidad se emplea «How much»."
  },
  {
    id: "1eso_en_036",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "short",
    question: "Complete the affirmative sentence with «some» or «any»: «We have got _____ sandwiches for the picnic.»",
    placeholder: "some or any...",
    answer: "some",
    acceptedAnswers: ["some"],
    explanation: "En oraciones afirmativas con sustantivos contables en plural o incontables se utiliza el cuantificador «some»."
  },
  {
    id: "1eso_en_037",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Complete the comparisons: «A cheetah is _____ than a horse, and Maths is _____ than Art for me.»",
    options: [
      "more fast / difficulter",
      "faster / more difficult",
      "faster / most difficult",
      "fastest / more difficult"
    ],
    correctIndex: 1,
    explanation: "Los adjetivos cortos forman el comparativo añadiendo «-er» («faster») y los adjetivos largos anteponiendo «more» («more difficult»)."
  },
  {
    id: "1eso_en_038",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Complete the sentence with the correct superlative: «Mount Everest is _____ mountain in the world.»",
    options: [
      "the higher",
      "the highest",
      "highest than",
      "the most high"
    ],
    correctIndex: 1,
    explanation: "«High» es un adjetivo corto de una sílaba; su superlativo se forma con «the» + adjetivo + «-est»: «the highest»."
  },
  {
    id: "1eso_en_039",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Choose the correct sentence using the modal verb «can»:",
    options: [
      "My cousin cans speak three languages fluently.",
      "My cousin can to speak three languages fluently.",
      "My cousin can speak three languages fluently.",
      "My cousin can speaking three languages fluently."
    ],
    correctIndex: 2,
    explanation: "Los verbos modales como «can» no añaden -s en 3.ª persona y van siempre seguidos de un infinitivo sin «to» («can speak»)."
  },
  {
    id: "1eso_en_040",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "short",
    question: "Write the superlative form (including «the») of the irregular adjective «bad»:",
    placeholder: "e.g. the best",
    answer: "the worst",
    acceptedAnswers: ["the worst", "worst"],
    explanation: "«Bad» es un adjetivo irregular: su comparativo es «worse» (peor) y su superlativo es «the worst» (el peor)."
  },
  {
    id: "1eso_en_041",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Complete the Past Simple sentence with «was» or «were»: «Yesterday Marta _____ at home because she had a cold, so her friends _____ worried about her.»",
    options: ["were / was", "was / were", "was / was", "were / were"],
    correctIndex: 1,
    explanation: "Con sujeto singular («Marta» = she) usamos «was»; con sujeto plural («her friends» = they) usamos «were»."
  },
  {
    id: "1eso_en_042",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Choose the correct Past Simple regular verbs: «Last night it _____ raining and we _____ our homework early.»",
    options: [
      "stoped / finish",
      "stopped / finished",
      "stopped / finish",
      "stop / finished"
    ],
    correctIndex: 1,
    explanation: "«Stop» (monosílabo acabado en consonante-vocal-consonante) dobla la «p» antes de -ed («stopped»), y «finish» añade -ed («finished»)."
  },
  {
    id: "1eso_en_043",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Choose the correct Past Simple negative sentence:",
    options: [
      "They didn't bought any souvenirs in London.",
      "They didn't buy any souvenirs in London.",
      "They not bought any souvenirs in London.",
      "They don't bought any souvenirs in London."
    ],
    correctIndex: 1,
    explanation: "En el pasado simple negativo siempre usamos «didn't» seguido del verbo principal en infinitivo («buy»), nunca en pasado."
  },
  {
    id: "1eso_en_044",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "short",
    question: "Write the Past Simple form of the irregular verb «eat»:",
    placeholder: "Past Simple of 'eat'...",
    answer: "ate",
    acceptedAnswers: ["ate"],
    explanation: "El pasado simple del verbo irregular «eat» es «ate» (eat – ate – eaten)."
  },
  {
    id: "1eso_en_045",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Complete the promise with the negative contracted form of «will»: «Don't worry, I promise I _____ tell anyone your secret.»",
    options: ["willn't", "won't", "don't will", "amn't"],
    correctIndex: 1,
    explanation: "La contracción negativa de «will not» es «won't», utilizada habitualmente en promesas y predicciones negativas."
  },
  {
    id: "1eso_en_046",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Choose the correct future question with «be going to»:",
    options: [
      "Do you going to watch the new film on Saturday?",
      "Are you go to watch the new film on Saturday?",
      "Are you going to watch the new film on Saturday?",
      "Going you to watch the new film on Saturday?"
    ],
    correctIndex: 2,
    explanation: "Las preguntas con «be going to» colocan el verbo «to be» delante del sujeto: «Are + you + going to + infinitivo?»."
  },
  {
    id: "1eso_en_047",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "short",
    question: "Complete the future plan with the missing present form of «to be» (one word): «My sister _____ going to learn French next year.»",
    placeholder: "am, is or are...",
    answer: "is",
    acceptedAnswers: ["is", "'s"],
    explanation: "Con «My sister» (she) la estructura «be going to» requiere la forma «is»: «My sister is going to learn...»."
  },
  {
    id: "1eso_en_048",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Look at the dark clouds! There is loud thunder and bright lightning in the sky. What is the weather like?",
    options: ["It's sunny.", "It's stormy.", "It's boiling.", "It's dry."],
    correctIndex: 1,
    explanation: "«Stormy» significa tormentoso (con truenos «thunder» y relámpagos «lightning»)."
  },
  {
    id: "1eso_en_049",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Complete the sentence with the correct preposition of place: «The museum is _____ the post office and the bank.»",
    options: ["under", "between", "into", "through"],
    correctIndex: 1,
    explanation: "«Between» indica que un lugar se encuentra situado en medio de otros dos puntos («entre la oficina de correos y el banco»)."
  },
  {
    id: "1eso_en_050",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "short",
    question: "Complete with the correct preposition of time (in, on, at): «Our English class starts _____ 9 o'clock.»",
    placeholder: "in, on, or at...",
    answer: "at",
    acceptedAnswers: ["at"],
    explanation: "En inglés se emplea siempre la preposición «at» delante de horas exactas («at 9 o'clock», «at half past seven»)."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · LENGUA CASTELLANA Y LITERATURA (Ampliación 051–100)
  // =========================================================================
  {
    id: "1eso_len_051",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "En la exclamación «¡Qué alegría tan grande volver a veros después del verano!», ¿qué función del lenguaje destaca?",
    options: [
      "Función expresiva o emotiva",
      "Función metalingüística",
      "Función fática",
      "Función representativa"
    ],
    correctIndex: 0,
    explanation: "La función expresiva o emotiva se centra en el emisor y sirve para manifestar sus sentimientos, estados de ánimo o valoraciones personales."
  },
  {
    id: "1eso_len_052",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "Cuando un refrán o un poema cuida especialmente el ritmo y la rima para llamar la atención sobre la belleza del propio mensaje (como «En abril, aguas mil»), predomina la función:",
    options: [
      "Fática o de contacto",
      "Poética o estética",
      "Apelativa o conativa",
      "Metalingüística"
    ],
    correctIndex: 1,
    explanation: "La función poética o estética centra el interés en la forma y el cuidado expresivo del mensaje, algo habitual en literatura, refranes y eslóganes."
  },
  {
    id: "1eso_len_053",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "¿Cuál de los siguientes ejemplos corresponde a comunicación NO verbal?",
    options: [
      "Un mensaje de texto enviado por teléfono móvil",
      "Una carta escrita a mano en castellano",
      "La luz roja de un semáforo que indica detenerse",
      "Una entrevista emitida por radio"
    ],
    correctIndex: 2,
    explanation: "La comunicación no verbal transmite información sin emplear palabras habladas ni escritas, usando signos visuales, gestuales o acústicos como las luces de un semáforo."
  },
  {
    id: "1eso_len_054",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "test",
    question: "Una receta de cocina paso a paso o el reglamento de un juego de mesa pertenecen a la modalidad textual:",
    options: [
      "Lírica",
      "Narrativa",
      "Descriptiva",
      "Instructiva o prescriptiva"
    ],
    correctIndex: 3,
    explanation: "Los textos instructivos o prescriptivos ofrecen pasos ordenados, normas o indicaciones para guiar al receptor en la realización de una tarea."
  },
  {
    id: "1eso_len_055",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_comunicacion",
    type: "short",
    question: "Dentro de los elementos de la comunicación, ¿cómo se denomina la persona o entidad que elabora y transmite el mensaje?",
    placeholder: "Escribe el elemento...",
    answer: "Emisor",
    acceptedAnswers: ["emisor", "el emisor"],
    explanation: "El emisor es quien codifica y envía el mensaje al receptor utilizando un código compartido."
  },
  {
    id: "1eso_len_056",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "¿Cuál de las siguientes palabras contiene un triptongo (tres vocales pronunciadas en una sola sílaba)?",
    options: [
      "limpiáis",
      "aéreo",
      "poeta",
      "baúl"
    ],
    correctIndex: 0,
    explanation: "«Lim-piáis» presenta una vocal abierta («a») situada entre dos vocales cerradas átonas («i» e «i») dentro de la misma sílaba, formando un triptongo."
  },
  {
    id: "1eso_len_057",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "¿Qué ocurre con la acentuación gráfica de las palabras sobresdrújulas, como «devuélvemelo» o «cuéntaselo»?",
    options: [
      "Solo llevan tilde cuando terminan en vocal",
      "Llevan tilde siempre, sin excepción",
      "Nunca llevan tilde porque son verbos con pronombres",
      "Solo llevan tilde si terminan en -n o -s"
    ],
    correctIndex: 1,
    explanation: "Las palabras sobresdrújulas (cuya sílaba tónica es anterior a la antepenúltima) llevan tilde ortográfica en todos los casos."
  },
  {
    id: "1eso_len_058",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "test",
    question: "¿Cuál de estos adverbios terminados en «-mente» está correctamente acentuado según la norma ortográfica?",
    options: [
      "suávemente",
      "dulceménte",
      "fácilmente",
      "rápidaménte"
    ],
    correctIndex: 2,
    explanation: "Los adverbios acabados en «-mente» conservan la tilde del adjetivo del que proceden: «fácil» lleva tilde, por lo que «fácilmente» la mantiene; «suave» y «dulce» no la llevan."
  },
  {
    id: "1eso_len_059",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "short",
    question: "Al separar en sílabas la palabra «poema» (po-e-ma), las dos vocales abiertas contiguas quedan en sílabas diferentes. ¿Cómo se llama este fenómeno vocálico?",
    placeholder: "Escribe el nombre del fenómeno...",
    answer: "Hiato",
    acceptedAnswers: ["hiato", "el hiato", "un hiato"],
    explanation: "El hiato se produce cuando dos vocales seguidas se pronuncian en sílabas distintas, como sucede siempre con dos vocales abiertas («a, e, o»)."
  },
  {
    id: "1eso_len_060",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_acentuacion",
    type: "short",
    question: "Aplica la tilde diacrítica y escribe la forma correcta del verbo «dar» que completa la oración: «Espero que el profesor me _____ permiso para salir».",
    placeholder: "Escribe la palabra...",
    answer: "dé",
    acceptedAnswers: ["de", "dé"],
    explanation: "El monosílabo «dé» lleva tilde diacrítica cuando pertenece al verbo «dar» para distinguirse de la preposición «de»."
  },
  {
    id: "1eso_len_061",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "¿Cuál de las siguientes parejas está formada únicamente por sustantivos NO contables (incontables)?",
    options: [
      "silla y ventana",
      "árbol y moneda",
      "pájaro y cuaderno",
      "harina y aceite"
    ],
    correctIndex: 3,
    explanation: "Los sustantivos incontables designan materias o sustancias que se miden o pesan pero no se enumeran por unidades sueltas, como «harina» y «aceite»."
  },
  {
    id: "1eso_len_062",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "En la oración «Tu bicicleta es tan resistente como la mía», ¿en qué grado aparece el adjetivo «resistente»?",
    options: [
      "Grado comparativo de igualdad",
      "Grado comparativo de superioridad",
      "Grado superlativo relativo",
      "Grado positivo"
    ],
    correctIndex: 0,
    explanation: "La estructura «tan + adjetivo + como» expresa el grado comparativo de igualdad entre dos elementos."
  },
  {
    id: "1eso_len_063",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "test",
    question: "¿Cuál de los siguientes adjetivos es de una sola terminación (mantiene la misma forma tanto en masculino como en femenino)?",
    options: [
      "pequeño",
      "amable",
      "oscuro",
      "limpio"
    ],
    correctIndex: 1,
    explanation: "«Amable» es invariable en género («chico amable / chica amable»), mientras que «pequeño/a», «oscuro/a» y «limpio/a» tienen dos terminaciones."
  },
  {
    id: "1eso_len_064",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "short",
    question: "En el grupo nominal «nuestros mapas antiguos», ¿qué palabra desempeña la función de determinante posesivo?",
    placeholder: "Escribe la palabra...",
    answer: "nuestros",
    acceptedAnswers: ["nuestros"],
    explanation: "«Nuestros» acompaña al sustantivo «mapas» indicando posesión o pertenencia, por lo que es un determinante posesivo."
  },
  {
    id: "1eso_len_065",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t1_morfologia_nombre",
    type: "short",
    question: "El adjetivo «peor» es un comparativo irregular. ¿Cuál es el adjetivo en grado positivo del que procede?",
    placeholder: "Escribe el adjetivo...",
    answer: "malo",
    acceptedAnswers: ["malo", "mala"],
    explanation: "En español existen comparativos sintéticos irregulares heredados del latín: «mejor» procede de «bueno» y «peor» procede de «malo»."
  },
  {
    id: "1eso_len_066",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "¿Qué modo verbal se utiliza en «Quizá vengan mañana a cenar» para expresar posibilidad o duda?",
    options: [
      "Modo indicativo",
      "Modo imperativo",
      "Modo subjuntivo",
      "Forma no personal"
    ],
    correctIndex: 2,
    explanation: "El modo subjuntivo se emplea para expresar deseos, dudas, hipótesis o hechos no presentados como reales («vengan» es presente de subjuntivo)."
  },
  {
    id: "1eso_len_067",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "¿A qué categoría gramatical pertenecen las palabras invariables «y, ni, pero, sino, o», encargadas de enlazar palabras u oraciones?",
    options: [
      "Preposiciones",
      "Interjecciones",
      "Adverbios",
      "Conjunciones"
    ],
    correctIndex: 3,
    explanation: "Las conjunciones son palabras invariables que sirven de nexo para unir palabras, sintagmas u oraciones entre sí."
  },
  {
    id: "1eso_len_068",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "test",
    question: "Palabras invariables como «¡Ay!», «¡Uf!» o «¡Eh!», que por sí solas expresan sorpresa, dolor o llaman la atención del oyente, se denominan:",
    options: [
      "Interjecciones",
      "Determinantes",
      "Pronombres relativos",
      "Locuciones prepositivas"
    ],
    correctIndex: 0,
    explanation: "Las interjecciones son palabras invariables con valor exclamativo que forman enunciados independientes para manifestar emociones o apelar al interlocutor."
  },
  {
    id: "1eso_len_069",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "short",
    question: "Escribe el participio irregular del verbo «escribir».",
    placeholder: "Escribe el participio...",
    answer: "escrito",
    acceptedAnswers: ["escrito"],
    explanation: "El verbo «escribir» forma un participio irregular terminado en «-to»: «escrito» (no se dice *escribido)."
  },
  {
    id: "1eso_len_070",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_verbo_pronombres",
    type: "short",
    question: "Los verbos españoles se agrupan en primera, segunda y tercera conjugación. ¿A qué conjugación pertenecen los verbos cuyo infinitivo termina en «-ir», como «vivir» o «partir»?",
    placeholder: "primera, segunda o tercera...",
    answer: "Tercera",
    acceptedAnswers: ["tercera", "3", "3ª", "3.ª", "tercera conjugacion", "tercera conjugación"],
    explanation: "La primera conjugación agrupa los verbos en «-ar», la segunda los acabados en «-er» y la tercera los terminados en «-ir»."
  },
  {
    id: "1eso_len_071",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿Qué mecanismo de formación de palabras ha creado «aterrizar» (a- + tierr- + -izar), donde prefijo y sufijo se añaden a la vez porque no existen ni *atierra ni *terrizar?",
    options: [
      "Composición",
      "Parasíntesis",
      "Siglación",
      "Acortamiento"
    ],
    correctIndex: 1,
    explanation: "La parasíntesis forma palabras añadiendo simultáneamente un prefijo y un sufijo a una raíz, sin que exista previamente la palabra solo con el prefijo o solo con el sufijo."
  },
  {
    id: "1eso_len_072",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "Las palabras «violín, flauta, piano, guitarra y trompeta» comparten categoría gramatical y se relacionan por su significado («instrumentos musicales»). Este conjunto forma:",
    options: [
      "Una familia léxica",
      "Un conjunto de homónimos",
      "Un campo semántico",
      "Una serie de siglas"
    ],
    correctIndex: 2,
    explanation: "Un campo semántico agrupa palabras de la misma categoría gramatical con un rasgo de significado común, aunque tengan raíces diferentes."
  },
  {
    id: "1eso_len_073",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿Qué relación léxica une a «vaca» (animal) y «baca» (portaequipajes del coche), que se pronuncian igual pero tienen distinto origen, escritura y significado?",
    options: [
      "Sinonimia",
      "Antonimia",
      "Hiperonimia",
      "Homonimia (palabras homófonas)"
    ],
    correctIndex: 3,
    explanation: "Las palabras homófonas son un tipo de homónimos: proceden de étimos distintos y coinciden en la pronunciación, aunque se escriben diferente y significan cosas distintas."
  },
  {
    id: "1eso_len_074",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "test",
    question: "¿En cuál de las siguientes oraciones se emplea la palabra destacada en sentido figurado y NO literal?",
    options: [
      "Después de discutir, mi hermano se puso hecho una fiera",
      "El león es una fiera que habita en la sabana africana",
      "Guardamos las herramientas dentro de una caja metálica",
      "Compramos dos kilos de naranjas en el mercado del barrio"
    ],
    correctIndex: 0,
    explanation: "El sentido figurado traslada el significado de una palabra por semejanza expresiva: llamar «fiera» a una persona enfadada expresa su ira de forma metafórica."
  },
  {
    id: "1eso_len_075",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "short",
    question: "¿Cómo se denominan las palabras que poseen un significado igual o muy parecido, como «empezar» y «comenzar»?",
    placeholder: "Escribe el término...",
    answer: "Sinónimos",
    acceptedAnswers: ["sinonimos", "sinónimos", "sinonimas", "sinónimas", "palabras sinonimas", "palabras sinónimas"],
    explanation: "Los sinónimos son palabras distintas que comparten un significado idéntico o muy cercano y pueden intercambiarse en muchos contextos."
  },
  {
    id: "1eso_len_076",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_semantica",
    type: "short",
    question: "En la familia léxica formada por «panadero, panadería, empanada y panecillo», ¿cuál es el lexema o raíz común?",
    placeholder: "Escribe la raíz...",
    answer: "pan",
    acceptedAnswers: ["pan", "pan-"],
    explanation: "El lexema o raíz «pan» aporta el significado básico común a toda esa familia de palabras."
  },
  {
    id: "1eso_len_077",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "Cuando el relato está narrado en primera persona por el personaje principal que vive los acontecimientos, hablamos de un:",
    options: [
      "Narrador omnisciente",
      "Narrador protagonista",
      "Narrador externo objetivo",
      "Narrador en segunda persona"
    ],
    correctIndex: 1,
    explanation: "El narrador protagonista es un narrador interno que relata en primera persona («yo») su propia historia desde su punto de vista."
  },
  {
    id: "1eso_len_078",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "¿Qué característica diferencia habitualmente a la novela frente al cuento tradicional?",
    options: [
      "La novela siempre está escrita en verso y carece de diálogos",
      "El cuento desarrolla múltiples tramas paralelas durante cientos de páginas",
      "La novela presenta mayor extensión, trama más compleja y evolución más detallada de los personajes",
      "La novela excluye los personajes secundarios"
    ],
    correctIndex: 2,
    explanation: "El cuento es una narración breve con una sola trama y pocos personajes, mientras que la novela es extensa y permite desarrollar conflictos complejos y diversos personajes."
  },
  {
    id: "1eso_len_079",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "¿Qué subgénero narrativo tradicional protagonizado por dioses y héroes intentaba explicar el origen del universo o de los fenómenos naturales?",
    options: [
      "La biografía",
      "La crónica periodística",
      "El ensayo",
      "El mito"
    ],
    correctIndex: 3,
    explanation: "El mito es un relato tradicional protagonizado por seres sobrenaturales o héroes que ofrece una explicación simbólica sobre el origen del mundo y de la naturaleza."
  },
  {
    id: "1eso_len_080",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "test",
    question: "En una historia narrativa, ¿qué nombre recibe el personaje que se enfrenta al protagonista y trata de impedir que logre su objetivo?",
    options: [
      "Antagonista",
      "Narrador testigo",
      "Personaje fugaz",
      "Acotador"
    ],
    correctIndex: 0,
    explanation: "El antagonista representa la fuerza opuesta al protagonista y genera o intensifica el conflicto principal de la trama."
  },
  {
    id: "1eso_len_081",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "short",
    question: "Una narración clásica se divide en tres partes: planteamiento, desenlace y la parte central donde se desarrolla el conflicto. ¿Cómo se llama esa parte central?",
    placeholder: "Escribe la parte...",
    answer: "Nudo",
    acceptedAnswers: ["nudo", "el nudo", "desarrollo"],
    explanation: "El nudo es la parte intermedia y generalmente más extensa del relato, en la que se plantea y complica el problema que deben resolver los personajes."
  },
  {
    id: "1eso_len_082",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t2_narracion",
    type: "short",
    question: "Dentro del género teatral o dramático, ¿cómo se llama el subgénero de tono humorístico o ligero que busca divertir al público y suele concluir con un final feliz?",
    placeholder: "Escribe el subgénero teatral...",
    answer: "Comedia",
    acceptedAnswers: ["comedia", "la comedia"],
    explanation: "La comedia aborda situaciones cotidianas o enredos con intención humorística y final feliz, en contraste con la tragedia."
  },
  {
    id: "1eso_len_083",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "¿Cuál de las siguientes oraciones es impersonal (carece de sujeto gramatical, tanto expreso como omitido)?",
    options: [
      "Salimos temprano hacia la sierra",
      "Granizó con mucha fuerza durante toda la tarde",
      "Los vecinos recogieron la ropa del tendal",
      "A Luis le gustó el documental"
    ],
    correctIndex: 1,
    explanation: "Los verbos que indican fenómenos meteorológicos («llover, nevar, granizar, tronar») construyen oraciones impersonales sin sujeto."
  },
  {
    id: "1eso_len_084",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "Según la intención del hablante, ¿qué modalidad oracional presenta «Tal vez lleguen en el tren de las ocho»?",
    options: [
      "Exhortativa o imperativa",
      "Interrogativa directa",
      "Dubitativa",
      "Exclamativa"
    ],
    correctIndex: 2,
    explanation: "Las oraciones dubitativas manifiestan duda o probabilidad y suelen introducirse con adverbios como «quizá», «tal vez» o «acaso»."
  },
  {
    id: "1eso_len_085",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "¿Qué trío de verbos funciona habitualmente como verbos copulativos para construir predicados nominales?",
    options: [
      "hacer, tener y decir",
      "correr, saltar y nadar",
      "haber, poder y deber",
      "ser, estar y parecer"
    ],
    correctIndex: 3,
    explanation: "«Ser», «estar» y «parecer» actúan como nexo entre el sujeto y un atributo formando un predicado nominal."
  },
  {
    id: "1eso_len_086",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "En la oración «Elena compró un diccionario bilingüe en la librería», ¿qué sintagma desempeña la función de complemento directo (CD)?",
    options: [
      "un diccionario bilingüe",
      "Elena",
      "en la librería",
      "compró"
    ],
    correctIndex: 0,
    explanation: "«Un diccionario bilingüe» recibe directamente la acción verbal y puede sustituirse por el pronombre átono «lo» («Elena lo compró en la librería»)."
  },
  {
    id: "1eso_len_087",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "test",
    question: "Identifica el núcleo del sintagma nominal «La bicicleta roja de mi hermana mayor»:",
    options: [
      "roja",
      "bicicleta",
      "hermana",
      "mayor"
    ],
    correctIndex: 1,
    explanation: "El núcleo del sintagma nominal es el sustantivo principal al que se refieren los demás modificadores: «bicicleta»."
  },
  {
    id: "1eso_len_088",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_oracion_simple",
    type: "short",
    question: "En la oración copulativa «Aquella novela es fascinante», ¿qué función sintáctica cumple el adjetivo «fascinante» (sustituible por «lo»)?",
    placeholder: "Escribe la función sintáctica...",
    answer: "Atributo",
    acceptedAnswers: ["atributo", "el atributo"],
    explanation: "El atributo acompaña a un verbo copulativo («ser, estar, parecer»), concuerda con el sujeto y se puede conmutar por el pronombre neutro «lo» («Aquella novela lo es»)."
  },
  {
    id: "1eso_len_089",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "En métrica española, los versos de ocho sílabas métricas o menos (como los octosílabos de un romance) pertenecen al:",
    options: [
      "Verso libre",
      "Arte mayor",
      "Arte menor",
      "Alejandrino"
    ],
    correctIndex: 2,
    explanation: "Los versos de 2 a 8 sílabas son de arte menor (su rima se representa con letras minúsculas), mientras que los de 9 o más sílabas son de arte mayor."
  },
  {
    id: "1eso_len_090",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "Al medir un verso en poesía castellana, ¿qué ajuste se realiza cuando la última palabra del verso es esdrújula?",
    options: [
      "Se suma una sílaba al recuento",
      "Se suman dos sílabas al recuento",
      "El número de sílabas no cambia",
      "Se resta una sílaba al recuento"
    ],
    correctIndex: 3,
    explanation: "Si un verso acaba en palabra esdrújula, se cuenta una sílaba métrica menos (mientras que si acaba en aguda se suma una y si acaba en llana se mantiene igual)."
  },
  {
    id: "1eso_len_091",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "¿Qué recurso estilístico aparece en «Sus ojos brillaban como dos estrellas en la noche»?",
    options: [
      "Símil o comparación",
      "Onomatopeya",
      "Aliteración",
      "Elipsis"
    ],
    correctIndex: 0,
    explanation: "El símil o comparación relaciona dos elementos semejantes utilizando un nexo comparativo explícito, como «como», «cual» o «parece»."
  },
  {
    id: "1eso_len_092",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "test",
    question: "En la expresión «Te he repetido lo mismo un millón de veces», ¿qué figura literaria se basa en una exageración intencionada?",
    options: [
      "Antítesis",
      "Hipérbole",
      "Epíteto",
      "Hipérbaton"
    ],
    correctIndex: 1,
    explanation: "La hipérbole exagera de forma desmesurada una cualidad, cantidad o acción para dotar de mayor énfasis al mensaje."
  },
  {
    id: "1eso_len_093",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "short",
    question: "Cuando dos versos repiten exactamente las mismas vocales y consonantes desde la última vocal acentuada (por ejemplo, «canción» y «corazón»), ¿qué tipo de rima tienen?",
    placeholder: "asonante o consonante...",
    answer: "Consonante",
    acceptedAnswers: ["consonante", "rima consonante"],
    explanation: "La rima consonante coincide en todos los sonidos (vocales y consonantes) a partir de la última vocal tónica, a diferencia de la asonante, donde solo coinciden las vocales."
  },
  {
    id: "1eso_len_094",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lirica_metrica",
    type: "short",
    question: "¿Cómo se llama el recurso literario consistente en repetir una o varias palabras al comienzo de varios versos seguidos, como «Temprano levantó la muerte el vuelo, / temprano madrugó la madrugada»?",
    placeholder: "Escribe la figura literaria...",
    answer: "Anáfora",
    acceptedAnswers: ["anafora", "anáfora", "la anafora", "la anáfora"],
    explanation: "La anáfora repite una misma palabra o expresión al inicio de versos o enunciados consecutivos para intensificar el ritmo y el significado."
  },
  {
    id: "1eso_len_095",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿En qué comunidad autónoma española es lengua cooficial el gallego junto con el castellano?",
    options: [
      "Cantabria",
      "Asturias",
      "Galicia",
      "Aragón"
    ],
    correctIndex: 2,
    explanation: "El gallego es lengua romance propia y cooficial junto al castellano en la comunidad autónoma de Galicia."
  },
  {
    id: "1eso_len_096",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿En qué territorios de España goza de estatuto de lengua cooficial el catalán (denominado también valenciano en uno de ellos)?",
    options: [
      "Cataluña, Navarra y La Rioja",
      "Cataluña, Extremadura y Murcia",
      "Cataluña y Canarias",
      "Cataluña, Illes Balears y Comunitat Valenciana"
    ],
    correctIndex: 3,
    explanation: "El catalán es lengua cooficial en Cataluña e Illes Balears, y con la denominación estatutaria de valenciano en la Comunitat Valenciana."
  },
  {
    id: "1eso_len_097",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "El rasgo fonético propio de variedades meridionales del español (como el canario y gran parte del andaluz) que consiste en pronunciar la «z» y la «c» ante «e, i» como «s» se llama:",
    options: [
      "Seseo",
      "Leísmo",
      "Bilingüismo",
      "Arcaísmo"
    ],
    correctIndex: 0,
    explanation: "El seseo consiste en articular con sonido /s/ las grafías «c» (ante e, i) y «z», y está plenamente aceptado en la norma culta del español."
  },
  {
    id: "1eso_len_098",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿Qué rasgo distingue a una descripción objetiva (propia de textos científicos o enciclopédicos) frente a una descripción subjetiva?",
    options: [
      "Abunda en metáforas, hipérboles y opiniones personales del autor",
      "Emplea vocabulario preciso, datos verificables y evita valoraciones personales",
      "Está redactada obligatoriamente en verso octosílabo",
      "Solo puede describir paisajes imaginarios"
    ],
    correctIndex: 1,
    explanation: "La descripción objetiva refleja la realidad con rigor y neutralidad, usando tecnicismos y adjetivos especificativos sin expresar sentimientos del emisor."
  },
  {
    id: "1eso_len_099",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "test",
    question: "¿En qué tres partes suele estructurarse un texto expositivo claro y bien ordenado?",
    options: [
      "Planteamiento, clímax y moraleja",
      "Acto primero, entreacto y epílogo",
      "Introducción, desarrollo y conclusión",
      "Saludo, cuerpo y posdata"
    ],
    correctIndex: 2,
    explanation: "El texto expositivo suele presentar el tema en la introducción, explicarlo de forma ordenada en el desarrollo y sintetizar las ideas principales en la conclusión."
  },
  {
    id: "1eso_len_100",
    courseId: "1eso",
    subjectId: "lengua",
    topicId: "l1_t3_lenguas_espana",
    type: "short",
    question: "¿Qué nombre recibe la coexistencia y el uso habitual de dos lenguas distintas por parte de una persona o una comunidad, como ocurre en Galicia, Cataluña o el País Vasco?",
    placeholder: "Escribe el término...",
    answer: "Bilingüismo",
    acceptedAnswers: ["bilinguismo", "bilingüismo", "el bilinguismo", "el bilingüismo"],
    explanation: "El bilingüismo es la capacidad de un hablante o la situación de un territorio en el que se emplean dos lenguas de forma habitual."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · MATEMÁTICAS (Ampliación 051–100)
  // =========================================================================
  {
    id: "1eso_mat_051",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "Aplicando los criterios de divisibilidad, ¿cuál de los siguientes números es divisible simultáneamente por 2, por 3 y por 5?",
    options: ["210", "145", "234", "160"],
    correctIndex: 0,
    explanation: "210 termina en 0 (por lo que es divisible por 2 y por 5) y la suma de sus cifras es 2 + 1 + 0 = 3, múltiplo de 3."
  },
  {
    id: "1eso_mat_052",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "Queremos cortar dos cintas de 30 cm y 45 cm en trozos iguales lo más largos posible sin desperdiciar nada. ¿Cuánto medirá cada trozo?",
    options: ["5 cm", "15 cm", "10 cm", "9 cm"],
    correctIndex: 1,
    explanation: "Buscamos el máximo común divisor: 30 = 2 · 3 · 5 y 45 = 3² · 5, por lo que m.c.d.(30, 45) = 3 · 5 = 15 cm."
  },
  {
    id: "1eso_mat_053",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "En una división entera exacta o inexacta, el divisor es 7, el cociente es 13 y el resto es 4. ¿Cuál es el dividendo?",
    options: ["87", "91", "95", "101"],
    correctIndex: 2,
    explanation: "Por la prueba de la división: Dividendo = divisor × cociente + resto = 7 × 13 + 4 = 91 + 4 = 95."
  },
  {
    id: "1eso_mat_054",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "test",
    question: "¿Cuántos divisores naturales distintos tiene en total el número 18?",
    options: ["4 divisores", "5 divisores", "8 divisores", "6 divisores"],
    correctIndex: 3,
    explanation: "Los divisores naturales de 18 son 1, 2, 3, 6, 9 y 18: exactamente 6 divisores."
  },
  {
    id: "1eso_mat_055",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_naturales",
    type: "short",
    question: "Calcula el resultado de la operación combinada: 36 : (9 − 3) + 2 · 7",
    placeholder: "Escribe el resultado...",
    answer: "20",
    acceptedAnswers: ["20"],
    explanation: "Primero el paréntesis: 9 − 3 = 6. Después división y multiplicación: 36 : 6 = 6 y 2 · 7 = 14. Por último la suma: 6 + 14 = 20."
  },
  {
    id: "1eso_mat_056",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "¿Cuál es el número entero opuesto al resultado de (−6) + (−5)?",
    options: ["+11", "−11", "+1", "−1"],
    correctIndex: 0,
    explanation: "La suma (−6) + (−5) vale −11, y el opuesto de un número entero cambia su signo: Op(−11) = +11."
  },
  {
    id: "1eso_mat_057",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "¿Qué valor se obtiene al resolver 15 − [8 + (−3) · 4]?",
    options: ["11", "19", "−5", "3"],
    correctIndex: 1,
    explanation: "Dentro del corchete se multiplica primero: (−3) · 4 = −12; luego 8 + (−12) = −4. Finalmente, 15 − (−4) = 15 + 4 = 19."
  },
  {
    id: "1eso_mat_058",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "test",
    question: "Un ascensor parte del sótano −3, sube 9 plantas y después baja 4 plantas. ¿En qué planta se detiene?",
    options: ["Planta −2", "Planta 6", "Planta 2", "Planta 0"],
    correctIndex: 2,
    explanation: "Representando el recorrido con números enteros: −3 + 9 − 4 = 6 − 4 = +2 (planta 2)."
  },
  {
    id: "1eso_mat_059",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "short",
    question: "En un pueblo de montaña la temperatura mínima fue de −6 °C y la máxima de 9 °C. ¿Cuántos grados de diferencia hubo entre la máxima y la mínima?",
    placeholder: "Número en °C...",
    answer: "15",
    acceptedAnswers: ["15", "15 c", "15 °c", "15 grados", "+15"],
    explanation: "La diferencia térmica se calcula restando la mínima a la máxima: 9 − (−6) = 9 + 6 = 15 °C."
  },
  {
    id: "1eso_mat_060",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_enteros",
    type: "short",
    question: "Halla el resultado del producto de tres enteros: (−2) · (−5) · (−3)",
    placeholder: "Incluye el signo si es negativo...",
    answer: "−30",
    acceptedAnswers: ["-30", "−30"],
    explanation: "Multiplicando por pasos: (−2) · (−5) = +10, y después (+10) · (−3) = −30 (un número impar de factores negativos da producto negativo)."
  },
  {
    id: "1eso_mat_061",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "¿Cuál es el valor de la suma de potencias 7⁰ + 1⁵?",
    options: ["0", "8", "12", "2"],
    correctIndex: 3,
    explanation: "Cualquier número distinto de cero elevado a 0 vale 1 (7⁰ = 1), y 1 elevado a cualquier exponente vale 1 (1⁵ = 1). Por tanto, 1 + 1 = 2."
  },
  {
    id: "1eso_mat_062",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "¿Qué número resulta de calcular la potencia (−2)⁵?",
    options: ["−32", "+32", "−10", "−16"],
    correctIndex: 0,
    explanation: "Una potencia de base negativa con exponente impar tiene resultado negativo: (−2)⁵ = −(2 · 2 · 2 · 2 · 2) = −32."
  },
  {
    id: "1eso_mat_063",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "¿A qué número natural corresponde la descomposición polinómica 4 · 10⁴ + 3 · 10² + 7?",
    options: ["4.307", "40.307", "40.370", "43.007"],
    correctIndex: 1,
    explanation: "4 · 10.000 = 40.000; 3 · 100 = 300; y sumando 7 unidades se obtiene 40.000 + 300 + 7 = 40.307."
  },
  {
    id: "1eso_mat_064",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "test",
    question: "Usando la propiedad del producto de potencias con el mismo exponente, ¿cuál es el valor de 2³ · 5³?",
    options: ["10⁶ = 1.000.000", "7³ = 343", "10³ = 1.000", "25³ = 15.625"],
    correctIndex: 2,
    explanation: "Cuando dos potencias tienen el mismo exponente se multiplican las bases y se conserva el exponente: 2³ · 5³ = (2 · 5)³ = 10³ = 1.000."
  },
  {
    id: "1eso_mat_065",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "short",
    question: "Escribe el resultado de la raíz cuadrada exacta √225.",
    placeholder: "Escribe el número...",
    answer: "15",
    acceptedAnswers: ["15"],
    explanation: "Como 15 × 15 = 225, la raíz cuadrada exacta de 225 es 15."
  },
  {
    id: "1eso_mat_066",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t1_potencias",
    type: "short",
    question: "Al calcular la raíz cuadrada entera de 40, se obtiene 6. ¿Cuál es el resto de dicha raíz?",
    placeholder: "Escribe el resto...",
    answer: "4",
    acceptedAnswers: ["4"],
    explanation: "El mayor cuadrado perfecto menor o igual que 40 es 6² = 36, de modo que el resto es 40 − 36 = 4."
  },
  {
    id: "1eso_mat_067",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿Cuál de las siguientes cuatro fracciones representa la cantidad MAYOR?",
    options: ["3/4", "2/3", "7/12", "5/6"],
    correctIndex: 3,
    explanation: "Reduciendo a común denominador 12: 3/4 = 9/12, 2/3 = 8/12, 7/12 = 7/12 y 5/6 = 10/12. La mayor es 5/6."
  },
  {
    id: "1eso_mat_068",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿Qué fracción irreducible se obtiene al efectuar la resta 5/6 − 1/4?",
    options: ["7/12", "4/2", "1/3", "5/12"],
    correctIndex: 0,
    explanation: "El m.c.m.(6, 4) es 12: 5/6 = 10/12 y 1/4 = 3/12. Restando los numeradores: 10/12 − 3/12 = 7/12."
  },
  {
    id: "1eso_mat_069",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "¿A qué fracción irreducible equivale el número decimal exacto 0,75?",
    options: ["7/5", "3/4", "3/5", "15/25"],
    correctIndex: 1,
    explanation: "0,75 = 75/100. Dividiendo numerador y denominador entre su m.c.d. (25) se obtiene la fracción irreducible 3/4."
  },
  {
    id: "1eso_mat_070",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "test",
    question: "Marcos ya ha leído los 3/8 de una novela que tiene 160 páginas. ¿Cuántas páginas le faltan todavía por leer?",
    options: ["60 páginas", "80 páginas", "100 páginas", "120 páginas"],
    correctIndex: 2,
    explanation: "Ha leído (3/8) · 160 = 60 páginas, por lo que le quedan por leer 160 − 60 = 100 páginas (equivalente a 5/8 del libro)."
  },
  {
    id: "1eso_mat_071",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "short",
    question: "Expresa la fracción 7/8 en forma de número decimal exacto.",
    placeholder: "Ejemplo: 0,5",
    answer: "0,875",
    acceptedAnswers: ["0,875", "0.875"],
    explanation: "Al dividir 7 entre 8 se obtiene exactamente 0,875."
  },
  {
    id: "1eso_mat_072",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_fracciones",
    type: "short",
    question: "Multiplica las fracciones (4/9) · (3/2) y escribe el resultado simplificado (en formato a/b).",
    placeholder: "Ejemplo: 1/2",
    answer: "2/3",
    acceptedAnswers: ["2/3"],
    explanation: "Multiplicando en línea: (4 · 3) / (9 · 2) = 12/18. Simplificando entre 6 resulta 2/3."
  },
  {
    id: "1eso_mat_073",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "En la proporción 6/9 = x/15, ¿qué valor debe tomar x para que ambas razones sean equivalentes?",
    options: ["8", "9", "12", "10"],
    correctIndex: 3,
    explanation: "En toda proporción el producto de extremos iguala al producto de medios: 6 · 15 = 9 · x ⇒ 90 = 9x ⇒ x = 10."
  },
  {
    id: "1eso_mat_074",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "Un automóvil consume 6 litros de combustible cada 100 km recorridos. Si mantiene ese consumo, ¿cuántos litros necesitará para un viaje de 350 km?",
    options: ["21 litros", "18 litros", "24 litros", "19,5 litros"],
    correctIndex: 0,
    explanation: "Por regla de tres directa: (6 · 350) / 100 = 2.100 / 100 = 21 litros."
  },
  {
    id: "1eso_mat_075",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "El 25 % de los socios de un club deportivo son menores de 14 años. Si el club cuenta con 18 socios menores de 14 años, ¿cuántos socios tiene en total?",
    options: ["54 socios", "72 socios", "90 socios", "64 socios"],
    correctIndex: 1,
    explanation: "Como el 25 % equivale a una cuarta parte (1/4), el total de socios es 18 × 4 = 72 socios."
  },
  {
    id: "1eso_mat_076",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "test",
    question: "En el plano de una vivienda dibujado a escala 1:200, el salón mide 3 cm de longitud. ¿Cuántos metros mide en la realidad?",
    options: ["0,6 metros", "60 metros", "6 metros", "3,2 metros"],
    correctIndex: 2,
    explanation: "Cada centímetro del plano representa 200 cm (2 m) reales, así que 3 cm equivalen a 3 × 200 = 600 cm = 6 metros."
  },
  {
    id: "1eso_mat_077",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_proporcionalidad",
    type: "short",
    question: "Un abrigo que costaba 80 € se vende en rebajas por 60 €. ¿Qué porcentaje de descuento se le ha aplicado?",
    placeholder: "Ejemplo: 20 %",
    answer: "25 %",
    acceptedAnswers: ["25", "25%", "25 %"],
    explanation: "El ahorro es de 80 − 60 = 20 €. Dividiendo 20 entre el precio inicial 80 y multiplicando por 100: (20 / 80) × 100 = 25 %."
  },
  {
    id: "1eso_mat_078",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "En el monomio −7x³y, ¿cuáles son respectivamente su coeficiente y su grado?",
    options: [
      "Coeficiente 7 y grado 3",
      "Coeficiente −7 y grado 3",
      "Coeficiente 3 y grado −7",
      "Coeficiente −7 y grado 4"
    ],
    correctIndex: 3,
    explanation: "El coeficiente es el factor numérico con su signo (−7) y el grado es la suma de los exponentes de las letras: 3 + 1 = 4."
  },
  {
    id: "1eso_mat_079",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "Si la letra «n» representa un número cualquiera, ¿qué expresión algebraica traduce «la mitad de un número aumentada en tres unidades»?",
    options: ["n/2 + 3", "(n + 3)/2", "2n + 3", "n/3 + 2"],
    correctIndex: 0,
    explanation: "La mitad de un número se escribe n/2, y al aumentar esa cantidad en tres unidades resulta n/2 + 3."
  },
  {
    id: "1eso_mat_080",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "test",
    question: "La suma de dos números naturales consecutivos es 37. ¿Cuál es el mayor de esos dos números?",
    options: ["18", "19", "20", "17"],
    correctIndex: 1,
    explanation: "Planteando la ecuación x + (x + 1) = 37 se obtiene 2x = 36, luego x = 18. Los números son 18 y 19, y el mayor es 19."
  },
  {
    id: "1eso_mat_081",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "short",
    question: "Despeja la incógnita «x» en la ecuación: x/4 + 5 = 8",
    placeholder: "Escribe el valor de x...",
    answer: "12",
    acceptedAnswers: ["12", "x=12", "x = 12"],
    explanation: "Restando 5 en ambos miembros queda x/4 = 3; multiplicando por 4 se obtiene x = 12."
  },
  {
    id: "1eso_mat_082",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t2_algebra",
    type: "short",
    question: "Halla el valor numérico de 4a − 2b cuando a = 5 y b = −3.",
    placeholder: "Escribe el resultado...",
    answer: "26",
    acceptedAnswers: ["26", "+26"],
    explanation: "Sustituyendo los valores: 4 · 5 − 2 · (−3) = 20 − (−6) = 20 + 6 = 26."
  },
  {
    id: "1eso_mat_083",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "Dos ángulos son complementarios (suman 90°). Si uno de ellos mide 38°, ¿cuánto mide el otro?",
    options: ["142°", "62°", "52°", "42°"],
    correctIndex: 2,
    explanation: "Los ángulos complementarios suman un ángulo recto (90°), así que el complemento de 38° es 90° − 38° = 52°."
  },
  {
    id: "1eso_mat_084",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "¿Qué nombre recibe la semirrecta que parte del vértice de un ángulo y lo divide en dos ángulos de exactamente la misma medida?",
    options: ["Mediatriz", "Altura", "Diagonal", "Bisectriz"],
    correctIndex: 3,
    explanation: "La bisectriz divide un ángulo en dos partes iguales, mientras que la mediatriz es la recta perpendicular que pasa por el punto medio de un segmento."
  },
  {
    id: "1eso_mat_085",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "¿Qué paralelogramo tiene sus cuatro lados de igual longitud, pero sus cuatro ángulos no tienen por qué ser rectos (son iguales dos a dos)?",
    options: ["Rombo", "Rectángulo", "Trapecio escaleno", "Trapezoide"],
    correctIndex: 0,
    explanation: "El rombo es un paralelogramo con los cuatro lados iguales y diagonales perpendiculares; sus ángulos opuestos son iguales dos a dos."
  },
  {
    id: "1eso_mat_086",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "test",
    question: "En el sistema sexagesimal, ¿cuánto suman los ángulos 25° 40' y 14° 35'?",
    options: ["39° 75'", "40° 15'", "40° 25'", "39° 15'"],
    correctIndex: 1,
    explanation: "Sumando grados y minutos: 25° + 14° = 39° y 40' + 35' = 75'. Como 60' = 1°, convertimos 75' = 1° 15', obteniendo 40° 15'."
  },
  {
    id: "1eso_mat_087",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "short",
    question: "En un triángulo isósceles, el ángulo desigual mide 40°. ¿Cuántos grados mide cada uno de los otros dos ángulos iguales?",
    placeholder: "Escribe los grados...",
    answer: "70°",
    acceptedAnswers: ["70", "70°", "70 grados"],
    explanation: "Como los tres ángulos de un triángulo suman 180°, entre los dos ángulos iguales suman 180° − 40° = 140°, y cada uno mide 140° : 2 = 70°."
  },
  {
    id: "1eso_mat_088",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_geometria",
    type: "short",
    question: "¿Cuántos lados tiene un polígono llamado dodecágono?",
    placeholder: "Escribe el número de lados...",
    answer: "12",
    acceptedAnswers: ["12", "doce", "12 lados"],
    explanation: "Un decágono tiene 10 lados, un endecágono 11 lados y un dodecágono tiene exactamente 12 lados."
  },
  {
    id: "1eso_mat_089",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "¿Cuál es el área aproximada de un círculo cuyo radio mide r = 4 cm (tomando π ≈ 3,14)?",
    options: ["25,12 cm²", "12,56 cm²", "50,24 cm²", "64 cm²"],
    correctIndex: 2,
    explanation: "El área del círculo es A = π · r² ≈ 3,14 · 4² = 3,14 · 16 = 50,24 cm²."
  },
  {
    id: "1eso_mat_090",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "Un hexágono regular tiene 6 cm de lado y 5,2 cm de apotema. ¿Cuál es su área?",
    options: ["31,2 cm²", "187,2 cm²", "62,4 cm²", "93,6 cm²"],
    correctIndex: 3,
    explanation: "El perímetro es P = 6 · 6 = 36 cm. Aplicando A = (P · apotema) / 2 = (36 · 5,2) / 2 = 18 · 5,2 = 93,6 cm²."
  },
  {
    id: "1eso_mat_091",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "Si un cuadrado tiene un área de 81 cm², ¿cuál es su perímetro?",
    options: ["36 cm", "18 cm", "9 cm", "40,5 cm"],
    correctIndex: 0,
    explanation: "El lado del cuadrado es √81 = 9 cm, por lo que su perímetro mide 4 × 9 = 36 cm."
  },
  {
    id: "1eso_mat_092",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "Un romboide tiene una base de 11 cm, lados inclinados de 7 cm y una altura perpendicular de 6 cm. ¿Cuál es su área?",
    options: ["77 cm²", "66 cm²", "33 cm²", "36 cm²"],
    correctIndex: 1,
    explanation: "El área de un romboide es base × altura perpendicular (no por el lado inclinado): A = 11 × 6 = 66 cm²."
  },
  {
    id: "1eso_mat_093",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "test",
    question: "¿A cuántos centímetros cuadrados (cm²) equivalen 2,5 decímetros cuadrados (dm²)?",
    options: ["25 cm²", "2.500 cm²", "250 cm²", "0,025 cm²"],
    correctIndex: 2,
    explanation: "En unidades de superficie cada salto equivale a multiplicar o dividir por 100 (1 dm² = 100 cm²), luego 2,5 × 100 = 250 cm²."
  },
  {
    id: "1eso_mat_094",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_areas",
    type: "short",
    question: "Un patio rectangular mide 25 m de largo y 15 m de ancho. Si un corredor da 3 vueltas completas a su contorno, ¿cuántos metros recorre en total?",
    placeholder: "Escribe los metros...",
    answer: "240",
    acceptedAnswers: ["240", "240 m", "240 metros"],
    explanation: "Una vuelta equivale al perímetro: 2 · (25 + 15) = 80 m. En 3 vueltas recorre 3 × 80 = 240 m."
  },
  {
    id: "1eso_mat_095",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "¿En qué posición del plano cartesiano se localiza exactamente el punto Q(0, −5)?",
    options: [
      "En el tercer cuadrante",
      "En el cuarto cuadrante",
      "Sobre el eje de abscisas (eje X), a la izquierda del origen",
      "Sobre el eje de ordenadas (eje Y), 5 unidades por debajo del origen"
    ],
    correctIndex: 3,
    explanation: "Como su primera coordenada (x) es 0 y la segunda (y) es negativa (−5), el punto pertenece al semieje negativo de ordenadas (eje Y)."
  },
  {
    id: "1eso_mat_096",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "¿Cuál de las siguientes características estudiadas en una encuesta es una variable estadística CUALITATIVA?",
    options: [
      "El color de ojos de los estudiantes",
      "La estatura medida en centímetros",
      "El número de libros leídos este mes",
      "La edad expresada en años"
    ],
    correctIndex: 0,
    explanation: "Las variables cualitativas describen cualidades o categorías no numéricas (como el color de ojos), mientras que las demás se expresan mediante números."
  },
  {
    id: "1eso_mat_097",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "Las temperaturas registradas durante siete días fueron 11 °C, 14 °C, 9 °C, 18 °C, 15 °C, 12 °C y 16 °C. ¿Cuál es el rango o recorrido de estos datos?",
    options: ["5 °C", "9 °C", "14 °C", "7 °C"],
    correctIndex: 1,
    explanation: "El rango es la diferencia entre el valor máximo y el valor mínimo del conjunto: 18 − 9 = 9 °C."
  },
  {
    id: "1eso_mat_098",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "test",
    question: "En un diagrama de sectores sobre cómo acuden al instituto 120 estudiantes, el sector «a pie» ocupa un ángulo de 90°. ¿Cuántos estudiantes van a pie?",
    options: ["20 estudiantes", "40 estudiantes", "30 estudiantes", "60 estudiantes"],
    correctIndex: 2,
    explanation: "Un ángulo de 90° representa la cuarta parte de una circunferencia completa (90°/360° = 1/4), por lo que 120 : 4 = 30 estudiantes."
  },
  {
    id: "1eso_mat_099",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "short",
    question: "Obtén la mediana del siguiente conjunto ordenado de seis valores: 3, 7, 9, 13, 15, 21.",
    placeholder: "Escribe la mediana...",
    answer: "11",
    acceptedAnswers: ["11"],
    explanation: "Al haber un número par de datos (6), la mediana es la media de los dos valores centrales (9 y 13): (9 + 13) / 2 = 11."
  },
  {
    id: "1eso_mat_100",
    courseId: "1eso",
    subjectId: "matematicas",
    topicId: "m1_t3_estadistica",
    type: "short",
    question: "¿A qué cuadrante del plano cartesiano (1, 2, 3 o 4) pertenece el punto R(−4, −6)?",
    placeholder: "1, 2, 3 o 4...",
    answer: "3",
    acceptedAnswers: ["3", "iii", "tercero", "tercer cuadrante", "3º", "3.º", "cuadrante 3"],
    explanation: "Los puntos con abscisa negativa (x < 0) y ordenada negativa (y < 0) se sitúan siempre en el tercer cuadrante (III)."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · GEOGRAFÍA (Ampliación 051–100)
  // =========================================================================
  {
    id: "1eso_geo_051",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Qué sucede en torno al 21 de junio y al 21 de diciembre, fechas correspondientes a los solsticios?",
    options: [
      "El día y la noche duran exactamente 12 horas en todo el planeta",
      "Uno de los hemisferios alcanza el día más largo del año mientras el opuesto vive la noche más larga",
      "La Tierra detiene temporalmente su movimiento de rotación",
      "Los rayos solares caen siempre perpendiculares sobre el Ecuador"
    ],
    correctIndex: 1,
    explanation: "En los solsticios los rayos solares inciden verticalmente sobre uno de los trópicos, dando comienzo al verano en un hemisferio (día más largo) y al invierno en el contrario (noche más larga)."
  },
  {
    id: "1eso_geo_052",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿En qué sentido gira la Tierra sobre su eje durante la rotación, lo que explica que veamos amanecer por el este y anochecer por el oeste?",
    options: [
      "De norte a sur",
      "De este a oeste",
      "De oeste a este",
      "De sur a norte"
    ],
    correctIndex: 2,
    explanation: "La Tierra rota de oeste a este (sentido antihorario vista desde el Polo Norte), por lo que el Sol aparece primero por el horizonte oriental (este)."
  },
  {
    id: "1eso_geo_053",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Por qué motivo astronómico existe un año bisiesto de 366 días aproximadamente cada cuatro años?",
    options: [
      "Porque la Luna tarda 29 días en completar su órbita",
      "Porque los polos magnéticos se invierten cada cuatro años",
      "Porque la rotación terrestre dura 25 horas en invierno",
      "Porque la traslación terrestre dura 365 días y casi 6 horas, que cada cuatro años suman un día extra"
    ],
    correctIndex: 3,
    explanation: "Las casi 6 horas sobrantes de cada vuelta completa alrededor del Sol (365 días, 5 horas y 49 minutos) se acumulan cada cuatro años formando un día adicional, el 29 de febrero."
  },
  {
    id: "1eso_geo_054",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Por qué ninguna proyección cartográfica plana logra representar toda la Tierra sin algún tipo de deformación en áreas, formas o distancias?",
    options: [
      "Porque trasladar una superficie casi esférica a un plano siempre exige estirar o comprimir alguna zona",
      "Porque los satélites no pueden fotografiar los océanos",
      "Porque la escala numérica solo sirve para mapas de ciudades",
      "Porque los meridianos no existen en el hemisferio sur"
    ],
    correctIndex: 0,
    explanation: "Una esfera no puede desarrollarse sobre un plano sin distorsión; por eso los cartógrafos eligen distintas proyecciones (cilíndrica, cónica o acimutal) según el propósito del mapa."
  },
  {
    id: "1eso_geo_055",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "¿Cuál es el objetivo propio de un mapa temático frente a un mapa topográfico general?",
    options: [
      "Mostrar únicamente la posición de las estrellas en el cielo",
      "Representar un fenómeno específico, como la densidad de población, los climas o las lenguas",
      "Sustituir la escala por fotografías sin coordenadas",
      "Dibujar exclusivamente curvas de nivel cada 20 metros"
    ],
    correctIndex: 1,
    explanation: "Un mapa temático utiliza una base geográfica para cartografiar la distribución espacial de un aspecto concreto (climas, población, economía, vegetación, etc.)."
  },
  {
    id: "1eso_geo_056",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "En un mapa topográfico, ¿qué indica el hecho de que las curvas de nivel aparezcan muy juntas entre sí?",
    options: [
      "Que el terreno es completamente llano",
      "Que hay un océano profundo en esa zona",
      "Que la pendiente del terreno es muy pronunciada o escarpada",
      "Que la temperatura media anual supera los 25 °C"
    ],
    correctIndex: 2,
    explanation: "Las curvas de nivel unen puntos de igual altitud; cuando están muy próximas significa que se gana o pierde mucha altura en poca distancia horizontal, es decir, hay fuerte pendiente."
  },
  {
    id: "1eso_geo_057",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "test",
    question: "Si en Londres (meridiano 0°) son las 12:00 del mediodía, ¿qué hora solar teórica corresponde a una ciudad situada a 45° de longitud ESTE?",
    options: ["Las 09:00", "Las 13:00", "Las 16:00", "Las 15:00"],
    correctIndex: 3,
    explanation: "Cada huso horario abarca 15° de longitud (45° : 15° = 3 husos) y hacia el este se adelanta el reloj: 12:00 + 3 horas = 15:00."
  },
  {
    id: "1eso_geo_058",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "short",
    question: "¿Qué nombre recibe el paralelo notable situado a 23° 27' de latitud SUR?",
    placeholder: "Escribe el nombre del paralelo...",
    answer: "Trópico de Capricornio",
    acceptedAnswers: ["tropico de capricornio", "trópico de capricornio", "capricornio"],
    explanation: "El Trópico de Capricornio marca la latitud más austral (23° 27' S) en la que los rayos del Sol caen verticalmente durante el solsticio de diciembre."
  },
  {
    id: "1eso_geo_059",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "short",
    question: "¿Cómo se llama el recuadro incluido en un mapa que explica el significado de todos sus símbolos, líneas y colores?",
    placeholder: "Escribe el nombre...",
    answer: "Leyenda",
    acceptedAnswers: ["leyenda", "la leyenda"],
    explanation: "La leyenda actúa como clave de lectura del mapa, permitiendo interpretar correctamente los signos convencionales y la simbología."
  },
  {
    id: "1eso_geo_060",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_tierra",
    type: "short",
    question: "¿Qué nombre recibe la forma real aproximada de la Tierra, ligeramente achatada en los polos y ensanchada en la zona ecuatorial?",
    placeholder: "Escribe el término...",
    answer: "Geoide",
    acceptedAnswers: ["geoide", "un geoide", "el geoide"],
    explanation: "La Tierra no es una esfera perfecta, sino un geoide (esferoide oblato) debido al efecto centrífugo de su rotación."
  },
  {
    id: "1eso_geo_061",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Cuál es la fosa submarina más profunda conocida en la Tierra, situada en el océano Pacífico con cerca de 11.000 metros bajo el nivel del mar?",
    options: [
      "Fosa de las Marianas",
      "Fosa de Puerto Rico",
      "Fosa de Java",
      "Dorsal Mesoatlántica"
    ],
    correctIndex: 0,
    explanation: "La Fosa de las Marianas, en el Pacífico occidental, alcanza casi 11.000 metros de profundidad en el abismo Challenger."
  },
  {
    id: "1eso_geo_062",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "En el relieve submarino, ¿cómo se denomina la suave prolongación sumergida de los continentes (hasta unos 200 metros de profundidad) donde abunda la pesca?",
    options: [
      "Llanura abisal",
      "Plataforma continental",
      "Fosa oceánica",
      "Talud abisal"
    ],
    correctIndex: 1,
    explanation: "La plataforma continental desciende suavemente desde la costa hasta unos 200 m de profundidad, donde llega luz solar y nutrientes que favorecen ricos caladeros."
  },
  {
    id: "1eso_geo_063",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Qué papel desempeñan los agentes externos (como el agua de los ríos, el viento, los glaciares y las olas) sobre el relieve terrestre?",
    options: [
      "Provocan el choque de las placas tectónicas",
      "Crean las fosas abisales del fondo del Pacífico",
      "Desgastan, transportan y depositan materiales, modelando lentamente el relieve",
      "Generan el campo magnético del núcleo terrestre"
    ],
    correctIndex: 2,
    explanation: "Mientras las fuerzas internas levantan cordilleras y volcanes, los agentes externos modelan el paisaje mediante erosión, transporte y sedimentación."
  },
  {
    id: "1eso_geo_064",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Qué diferencia a un delta frente a un estuario en la desembocadura de un río?",
    options: [
      "El delta siempre se forma en lo alto de una montaña",
      "El estuario acumula tierra en forma triangular y el delta es un glaciar",
      "Solo existen deltas en ríos subterráneos",
      "El delta se forma por acumulación triangular de sedimentos fluviales (como el Ebro o el Nilo), mientras el estuario es una desembocadura amplia donde penetra el agua del mar"
    ],
    correctIndex: 3,
    explanation: "En mares tranquilos los sedimentos fluviales avanzan hacia el mar formando deltas; en costas con fuertes mareas y corrientes se abren estuarios anchos."
  },
  {
    id: "1eso_geo_065",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Qué causa principal origina las mareas (subidas y bajadas periódicas del nivel del mar cada día)?",
    options: [
      "La atracción gravitatoria de la Luna y, en menor medida, del Sol",
      "El soplido constante del viento sobre la superficie marina",
      "Las erupciones submarinas en las dorsales oceánicas",
      "La evaporación del agua en el Ecuador"
    ],
    correctIndex: 0,
    explanation: "Las mareas se deben a la atracción gravitatoria que ejercen la Luna y el Sol sobre las grandes masas de agua oceánica."
  },
  {
    id: "1eso_geo_066",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Qué gran río africano discurre de sur a norte atravesando el desierto del Sáhara hasta desembocar en un amplio delta en el mar Mediterráneo?",
    options: [
      "Río Congo",
      "Río Nilo",
      "Río Níger",
      "Río Zambeze"
    ],
    correctIndex: 1,
    explanation: "El Nilo, con más de 6.600 km de longitud, es uno de los ríos más largos de la Tierra y atraviesa Sudán y Egipto rumbo al Mediterráneo."
  },
  {
    id: "1eso_geo_067",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "test",
    question: "¿Qué importante cordillera de Europa central, cuya cumbre más elevada es el Mont Blanc (4.808 m), se extiende por Francia, Suiza, Italia y Austria?",
    options: [
      "Los Cárpatos",
      "Los Montes Urales",
      "Los Alpes",
      "Los Apeninos"
    ],
    correctIndex: 2,
    explanation: "Los Alpes forman el gran arco montañoso del centro-sur de Europa y albergan glaciares y picos superiores a los 4.000 metros como el Mont Blanc."
  },
  {
    id: "1eso_geo_068",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "short",
    question: "¿Cómo se llama un entrante amplio del mar en la costa entre dos cabos, como el de Vizcaya o el de Cádiz?",
    placeholder: "Escribe la forma costera...",
    answer: "Golfo",
    acceptedAnswers: ["golfo", "el golfo", "un golfo"],
    explanation: "Un golfo es una gran porción de mar que se interna en la tierra firme; cuando es de menor tamaño suele denominarse bahía o cala."
  },
  {
    id: "1eso_geo_069",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "short",
    question: "¿Qué término geográfico designa a un conjunto de islas relativamente próximas entre sí en un mar u océano?",
    placeholder: "Escribe el término...",
    answer: "Archipiélago",
    acceptedAnswers: ["archipielago", "archipiélago", "un archipielago", "un archipiélago"],
    explanation: "Un archipiélago agrupa varias islas cercanas con un origen o localización común, como Canarias, Baleares, Japón o Filipinas."
  },
  {
    id: "1eso_geo_070",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_relieve_aguas",
    type: "short",
    question: "¿Cómo se denomina una reserva natural de agua dulce subterránea acumulada en rocas porosas y permeables bajo la superficie terrestre?",
    placeholder: "Escribe el término...",
    answer: "Acuífero",
    acceptedAnswers: ["acuifero", "acuífero", "un acuifero", "un acuífero", "manto freatico", "manto freático"],
    explanation: "Los acuíferos se recargan por filtración del agua de lluvia y constituyen una reserva esencial de agua dulce continental."
  },
  {
    id: "1eso_geo_071",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué tipo de tiempo atmosférico suele acompañar a un anticiclón o centro de altas presiones (por encima de 1013 hPa)?",
    options: [
      "Tormentas intensas y vientos huracanados",
      "Lluvias persistentes y frentes fríos continuos",
      "Granizadas acompañadas de descenso brusco de presión",
      "Tiempo estable, cielos despejados y escasez de precipitaciones"
    ],
    correctIndex: 3,
    explanation: "En un anticiclón el aire desciende, se calienta y se seca, impidiendo la formación de nubes de lluvia y favoreciendo tiempo estable y soleado."
  },
  {
    id: "1eso_geo_072",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Por qué las localidades costeras presentan temperaturas más suaves (menor amplitud térmica) que las del interior continental a la misma latitud?",
    options: [
      "Porque el mar tarda más en calentarse y enfriarse que la tierra firme, actuando como regulador térmico",
      "Porque en las costas no llega nunca la radiación solar",
      "Porque el agua salada bloquea totalmente los vientos",
      "Porque todas las ciudades costeras están a mayor altitud"
    ],
    correctIndex: 0,
    explanation: "El océano posee una gran inercia térmica: refresca el litoral en verano y modera el frío en invierno, mientras que lejos del mar (continentalidad) los contrastes son mucho mayores."
  },
  {
    id: "1eso_geo_073",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué clima templado, extendido por el interior de América del Norte, Europa oriental y Siberia, se distingue por inviernos largos y gélidos, veranos breves y una enorme amplitud térmica anual?",
    options: [
      "Clima ecuatorial",
      "Clima continental",
      "Clima mediterráneo costero",
      "Clima tropical húmedo"
    ],
    correctIndex: 1,
    explanation: "Al estar alejado de la influencia moderadora del mar, el clima continental registra diferencias térmicas muy acusadas entre invierno y verano, con lluvias concentradas sobre todo en verano."
  },
  {
    id: "1eso_geo_074",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué características definen al clima polar, propio de la Antártida, Groenlandia y el entorno del Ártico?",
    options: [
      "Temperaturas superiores a 20 °C y lluvias torrenciales diarias",
      "Veranos secos y calurosos con inviernos templados",
      "Temperaturas muy bajas todo el año y precipitaciones escasas en forma de nieve",
      "Lluvias muy abundantes todo el año gracias a los vientos alisios"
    ],
    correctIndex: 2,
    explanation: "Debido a la extrema inclinación de los rayos solares en altas latitudes, el clima polar presenta frío intenso permanente y muy escasas precipitaciones (desierto frío)."
  },
  {
    id: "1eso_geo_075",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "Cuando una masa de aire húmedo choca contra una cordillera y se ve obligada a ascender, ¿qué ocurre habitualmente en la ladera expuesta al viento (barlovento)?",
    options: [
      "El aire se calienta y desaparece toda la humedad",
      "Se forma un desierto cálido de dunas",
      "Desciende la presión hasta provocar un terremoto",
      "El aire se enfría, el vapor se condensa y se producen lluvias orográficas"
    ],
    correctIndex: 3,
    explanation: "El ascenso forzado por el relieve enfría el aire húmedo y provoca condensación y lluvias en barlovento, mientras el aire desciende más seco por la ladera opuesta (sotavento)."
  },
  {
    id: "1eso_geo_076",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "¿Qué elemento meteorológico mide exactamente un anemómetro en una estación del tiempo?",
    options: [
      "La velocidad del viento",
      "La cantidad de lluvia recogida",
      "La humedad relativa del aire",
      "La temperatura máxima diaria"
    ],
    correctIndex: 0,
    explanation: "El anemómetro (generalmente con cazoletas giratorias) mide la velocidad del viento en km/h o m/s."
  },
  {
    id: "1eso_geo_077",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "test",
    question: "En los mapas climáticos, ¿qué puntos conectan las líneas llamadas isotermas?",
    options: [
      "Puntos que registran la misma cantidad de precipitación anual",
      "Puntos que tienen la misma temperatura",
      "Puntos situados a la misma altitud sobre el nivel del mar",
      "Puntos con idéntica presión atmosférica"
    ],
    correctIndex: 1,
    explanation: "Las isotermas unen lugares con igual temperatura (del griego «isos», igual, y «thermos», calor), mientras que las isoyetas unen igual precipitación y las isobaras igual presión."
  },
  {
    id: "1eso_geo_078",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "short",
    question: "¿Qué instrumento meteorológico señala la dirección desde la que sopla el viento (norte, sur, este, oeste)?",
    placeholder: "Escribe el instrumento...",
    answer: "Veleta",
    acceptedAnswers: ["veleta", "la veleta"],
    explanation: "La veleta gira libremente orientada por el viento e indica su dirección de procedencia."
  },
  {
    id: "1eso_geo_079",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "short",
    question: "¿Cómo se denomina la diferencia entre la temperatura media del mes más cálido y la del mes más frío de un lugar?",
    placeholder: "Escribe el concepto...",
    answer: "Amplitud térmica",
    acceptedAnswers: ["amplitud termica", "amplitud térmica", "oscilacion termica", "oscilación térmica"],
    explanation: "La amplitud u oscilación térmica anual refleja el contraste entre estaciones y suele ser baja en climas costeros y ecuatoriales y muy alta en climas continentales."
  },
  {
    id: "1eso_geo_080",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_climas",
    type: "short",
    question: "¿En qué unidad se expresan habitualmente las precipitaciones recogidas en un climograma o pluviómetro (escribe su abreviatura o nombre)?",
    placeholder: "Ejemplo: mm...",
    answer: "mm",
    acceptedAnswers: ["mm", "milimetros", "milímetros", "l/m2", "l/m²", "litros por metro cuadrado"],
    explanation: "Las precipitaciones se miden en milímetros (mm) de altura de agua recogida, que equivalen exactamente a litros por metro cuadrado (l/m²)."
  },
  {
    id: "1eso_geo_081",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué gran cordillera forma la frontera natural entre España y Francia desde el mar Cantábrico hasta el mar Mediterráneo y culmina en el pico Aneto (3.404 m)?",
    options: [
      "Sistema Ibérico",
      "Cordillera Cantábrica",
      "Los Pirineos",
      "Sierra Morena"
    ],
    correctIndex: 2,
    explanation: "Los Pirineos actúan como barrera montañosa natural entre la Península Ibérica y el resto de Europa continental, con su techo en el pico Aneto."
  },
  {
    id: "1eso_geo_082",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Cómo son, por lo general, los ríos españoles de la vertiente cantábrica (como el Nalón, el Nervión o el Bidasoa)?",
    options: [
      "Muy largos, secos en verano y de escasa pendiente",
      "Extremadamente largos y con desembocadura en el mar Mediterráneo",
      "Temporales, ya que solo llevan agua durante el deshielo primaveral",
      "Cortos, muy caudalosos y regulares debido a la proximidad de las montañas al mar y las lluvias constantes"
    ],
    correctIndex: 3,
    explanation: "Al nacer en la Cordillera Cantábrica muy cerca del mar y recibir lluvias abundantes todo el año, los ríos cantábricos son cortos, caudalosos, regulares y con gran poder erosivo."
  },
  {
    id: "1eso_geo_083",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿En qué comunidad autónoma española se extiende la amplia depresión del Guadalquivir, abierta al océano Atlántico y famosa por las marismas de Doñana?",
    options: [
      "Andalucía",
      "Aragón",
      "Extremadura",
      "Castilla y León"
    ],
    correctIndex: 0,
    explanation: "La depresión del Guadalquivir ocupa gran parte de Andalucía entre Sierra Morena y las Cordilleras Béticas, desembocando en el golfo de Cádiz."
  },
  {
    id: "1eso_geo_084",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué tipo de clima caracteriza a las Islas Canarias, con temperaturas suaves todo el año (en torno a 18–24 °C) y escasa amplitud térmica gracias a los vientos alisios y la cercanía al trópico?",
    options: [
      "Clima de alta montaña polar",
      "Clima subtropical",
      "Clima continental extremo",
      "Clima oceánico frío"
    ],
    correctIndex: 1,
    explanation: "La situación latitudinal de Canarias próxima al Trópico de Cáncer, junto a los vientos alisios y la corriente marina fría de Canarias, genera un clima subtropical de temperaturas muy estables."
  },
  {
    id: "1eso_geo_085",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué dos grandes dominios de relieve estructuran el territorio de la Comunidad de Madrid?",
    options: [
      "Una meseta volcánica al sur y una costa acantilada al norte",
      "Una llanura glaciar al este y un delta fluvial al oeste",
      "La zona montañosa del Sistema Central al norte-noroeste y la depresión sedimentaria de la cuenca del Tajo al centro y sur",
      "Un archipiélago fluvial y los Pirineos occidentales"
    ],
    correctIndex: 2,
    explanation: "El relieve madrileño desciende desde las sierras graníticas de Guadarrama y Somosierra (norte y noroeste) hasta las campiñas, páramos y vegas sedimentarias del centro y sur."
  },
  {
    id: "1eso_geo_086",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "Los principales ríos que recorren la Comunidad de Madrid (Jarama, Lozoya, Henares, Guadarrama y Alberche) vierten finalmente sus aguas en la cuenca del:",
    options: [
      "Río Duero",
      "Río Ebro",
      "Río Guadiana",
      "Río Tajo"
    ],
    correctIndex: 3,
    explanation: "Toda la red hidrográfica de la Comunidad de Madrid pertenece a la vertiente atlántica y confluye directa o indirectamente en el río Tajo."
  },
  {
    id: "1eso_geo_087",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "test",
    question: "¿Qué reborde montañoso delimita la Meseta Central española por el sur, separando la Submeseta Sur de la depresión del Guadalquivir?",
    options: [
      "Sierra Morena",
      "Montes de León",
      "Cordillera Costero-Catalana",
      "Macizo Galaico"
    ],
    correctIndex: 0,
    explanation: "Sierra Morena forma el escalón meridional de la Meseta Central y separa Castilla-La Mancha y Extremadura de Andalucía (paso de Despeñaperros)."
  },
  {
    id: "1eso_geo_088",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "short",
    question: "¿Cómo se llama el paso marítimo que separa el sur de la Península Ibérica de África y comunica el océano Atlántico con el mar Mediterráneo?",
    placeholder: "Escribe el nombre del estrecho...",
    answer: "Estrecho de Gibraltar",
    acceptedAnswers: ["estrecho de gibraltar", "gibraltar"],
    explanation: "El estrecho de Gibraltar, de unos 14 km en su punto más angosto, enlaza el Atlántico y el Mediterráneo entre Europa y África."
  },
  {
    id: "1eso_geo_089",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "short",
    question: "¿Qué gran río andaluz nace en la sierra de Cazorla, baña Córdoba y Sevilla y desemboca en el océano Atlántico?",
    placeholder: "Escribe el nombre del río...",
    answer: "Guadalquivir",
    acceptedAnswers: ["guadalquivir", "rio guadalquivir", "río guadalquivir", "el guadalquivir"],
    explanation: "El Guadalquivir es el principal río de Andalucía y el único gran río español navegable en su tramo inferior hasta Sevilla."
  },
  {
    id: "1eso_geo_090",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_espana_madrid",
    type: "short",
    question: "¿Cómo se llama el archipiélago español de origen volcánico situado en el océano Atlántico, integrado entre otras por Tenerife, Gran Canaria, Lanzarote y La Palma?",
    placeholder: "Escribe el archipiélago...",
    answer: "Islas Canarias",
    acceptedAnswers: ["islas canarias", "canarias", "archipielago canario", "archipiélago canario"],
    explanation: "Las Islas Canarias conforman un archipiélago atlántico de origen volcánico compuesto por ocho islas habitadas."
  },
  {
    id: "1eso_geo_091",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué árboles de hoja caduca que pierden su follaje en otoño caracterizan al bosque atlántico (clima oceánico) del norte de España y Europa occidental?",
    options: [
      "Baobabs, acacias y palmeras",
      "Robles, hayas y castaños",
      "Cactus, chumberas y pitas",
      "Abetos siberianos y líquenes de tundra"
    ],
    correctIndex: 1,
    explanation: "La humedad constante y las temperaturas suaves del clima oceánico favorecen frondosos bosques caducifolios de robles, hayas y castaños, junto a prados verdes."
  },
  {
    id: "1eso_geo_092",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Por qué en las grandes cordilleras la vegetación aparece escalonada en distintos pisos bioclimáticos desde la base hasta la cumbre?",
    options: [
      "Porque en las cumbres siempre llueve agua salada",
      "Porque las plantas solo crecen donde existen volcanes activos",
      "Porque al subir en altitud disminuyen las temperaturas y cambian la humedad y la exposición al viento",
      "Porque el eje terrestre cambia de inclinación cada kilómetro de altura"
    ],
    correctIndex: 2,
    explanation: "El descenso térmico con la altura (~0,6 °C cada 100 m) y el aumento del frío y la nieve generan pisos vegetales sucesivos: bosque, matorral alpino, prados y roca/nieve."
  },
  {
    id: "1eso_geo_093",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué tipo de paisaje vegetal domina las extensas llanuras de clima continental menos lluvioso, como las grandes llanuras norteamericanas o el centro de Asia?",
    options: [
      "Selvas ecuatoriales de varios pisos",
      "Manglares costeros tropicales",
      "Bosques de alcornoques mediterráneos",
      "Praderas de hierbas y estepas de vegetación baja"
    ],
    correctIndex: 3,
    explanation: "Al sur de la taiga, donde las lluvias son insuficientes para mantener grandes bosques, se extienden extensas praderas herbáceas y estepas."
  },
  {
    id: "1eso_geo_094",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué instrumento científico detecta y registra las vibraciones u ondas sísmicas provocadas por un terremoto?",
    options: [
      "Sismógrafo",
      "Higrómetro",
      "Pluviómetro",
      "Termómetro de máxima"
    ],
    correctIndex: 0,
    explanation: "El sismógrafo registra en un sismograma la llegada y amplitud de las ondas sísmicas, permitiendo calcular la magnitud y localización de los seísmos."
  },
  {
    id: "1eso_geo_095",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Cuál de los siguientes grupos incluye ÚNICAMENTE recursos energéticos NO renovables (combustibles fósiles)?",
    options: [
      "Energía solar, eólica y mareomotriz",
      "Carbón, petróleo y gas natural",
      "Biomasa, energía geotérmica e hidráulica",
      "Viento, petróleo y radiación solar"
    ],
    correctIndex: 1,
    explanation: "El carbón, el petróleo y el gas natural se formaron a lo largo de millones de años, existen en reservas limitadas y su combustión emite gases de efecto invernadero."
  },
  {
    id: "1eso_geo_096",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Por qué aumenta notablemente el riesgo de incendios forestales durante el verano en los paisajes mediterráneos?",
    options: [
      "Porque las lluvias torrenciales de julio impiden el paso de los bomberos",
      "Porque las nieves perpetuas reflejan el calor sobre los bosques",
      "Porque coinciden temperaturas elevadas, baja humedad ambiental y sequía estival sobre una vegetación seca",
      "Porque los ríos mediterráneos se congelan en agosto"
    ],
    correctIndex: 2,
    explanation: "La aridez veraniega propia del clima mediterráneo deseca la hojarasca y el matorral, facilitando la ignición y rápida propagación del fuego."
  },
  {
    id: "1eso_geo_097",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "test",
    question: "¿Qué Parque Nacional, compartido entre la Comunidad de Madrid y Castilla y León, protege pinares de pino silvestre, cumbres graníticas y circos glaciares como el de Peñalara?",
    options: [
      "Parque Nacional de Timanfaya",
      "Parque Nacional de Doñana",
      "Parque Nacional de Ordesa y Monte Perdido",
      "Parque Nacional de la Sierra de Guadarrama"
    ],
    correctIndex: 3,
    explanation: "Declarado en 2013, el Parque Nacional de la Sierra de Guadarrama conserva ecosistemas de alta montaña mediterránea muy próximos a la ciudad de Madrid."
  },
  {
    id: "1eso_geo_098",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "short",
    question: "¿Cómo se llama la capa superficial de la corteza terrestre, formada por fragmentos minerales, materia orgánica, agua y aire, indispensable para el crecimiento de las plantas?",
    placeholder: "Escribe el nombre...",
    answer: "Suelo",
    acceptedAnswers: ["suelo", "el suelo"],
    explanation: "El suelo es un recurso natural de formación muy lenta que sostiene la vegetación natural y la agricultura, por lo que protegerlo de la erosión es vital."
  },
  {
    id: "1eso_geo_099",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "short",
    question: "En un seísmo o terremoto, ¿cómo se denomina el punto de la superficie terrestre situado justo encima del foco subterráneo (hipocentro), donde el temblor se siente con mayor fuerza?",
    placeholder: "Escribe el término...",
    answer: "Epicentro",
    acceptedAnswers: ["epicentro", "el epicentro"],
    explanation: "El hipocentro es el punto interior de la corteza donde se libera la energía sísmica, y el epicentro es su proyección vertical en la superficie."
  },
  {
    id: "1eso_geo_100",
    courseId: "1eso",
    subjectId: "geografia",
    topicId: "geo1_riesgos_paisajes",
    type: "short",
    question: "¿Qué nombre recibe la precipitación contaminada por gases industriales (óxidos de azufre y nitrógeno) que acidifica ríos, daña bosques y corroe monumentos de piedra?",
    placeholder: "Escribe dos palabras...",
    answer: "Lluvia ácida",
    acceptedAnswers: ["lluvia acida", "lluvia ácida", "la lluvia acida", "la lluvia ácida"],
    explanation: "La lluvia ácida se produce cuando gases contaminantes liberados por centrales térmicas, industrias y tráfico reaccionan con el vapor de agua atmosférico formando ácidos."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · HISTORIA (Ampliación 051–100)
  // =========================================================================
  {
    id: "1eso_his_051",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "Durante el proceso de hominización, ¿qué gran ventaja evolutiva supuso el bipedismo (caminar erguido sobre las dos piernas)?",
    options: [
      "Permitió liberar las manos para fabricar y transportar herramientas y ampliar el campo de visión",
      "Aumentó el pelaje corporal para sobrevivir a las glaciaciones",
      "Permitió volar distancias cortas entre los árboles de la sabana",
      "Redujo el tamaño del cerebro para gastar menos energía"
    ],
    correctIndex: 0,
    explanation: "La marcha bípeda liberó las extremidades superiores para manipular objetos y tallar útiles de piedra, además de facilitar la vigilancia en la sabana."
  },
  {
    id: "1eso_his_052",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Por qué resultó tan decisivo el dominio del fuego para los grupos humanos del Paleolítico?",
    options: [
      "Permitió fundir hierro y acuñar monedas desde el inicio del Paleolítico",
      "Sirvió para calentarse, iluminar cuevas, ahuyentar depredadores y cocinar alimentos",
      "Hizo posible la navegación a vela por el océano Atlántico",
      "Sustituyó completamente el uso de herramientas de piedra y hueso"
    ],
    correctIndex: 1,
    explanation: "Controlar el fuego mejoró la supervivencia frente al frío y los animales salvajes, prolongó la actividad nocturna y permitió asar carne, haciéndola más nutritiva y digerible."
  },
  {
    id: "1eso_his_053",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Qué rasgo distingue al arte rupestre levantino (en abrigos rocosos del este de la Península Ibérica) frente al arte franco-cantábrico de cuevas como Altamira?",
    options: [
      "Pinta solo bisontes polícromos en salas subterráneas oscuras sin figuras humanas",
      "Se esculpe exclusivamente sobre mármol pulido",
      "Representa escenas narrativas de caza o danza con figuras humanas esquemáticas y de un solo color",
      "Fue creado por los romanos en el siglo II d. C."
    ],
    correctIndex: 2,
    explanation: "El arte levantino aparece en abrigos al aire libre y destaca por su esquematismo, monocromía y dinamismo en escenas colectivas donde aparece la figura humana."
  },
  {
    id: "1eso_his_054",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Qué avance técnico dio nombre al Neolítico («piedra nueva») en la fabricación de utensilios como hachas, azadas y hoces?",
    options: [
      "El moldeado de plástico caliente",
      "La forja de acero en altos hornos",
      "El tallado exclusivo de huesos de ballena",
      "El pulimento de la piedra para obtener filos más resistentes y precisos"
    ],
    correctIndex: 3,
    explanation: "Frente a la piedra tallada a golpes del Paleolítico, en el Neolítico se pulía la piedra por frotamiento para fabricar útiles agrícolas más eficaces."
  },
  {
    id: "1eso_his_055",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "¿Qué tres grandes invenciones técnicas de la Edad de los Metales revolucionaron la agricultura, el transporte y el comercio?",
    options: [
      "La rueda, la vela y el arado",
      "La imprenta, la brújula y la pólvora",
      "El ferrocarril, el telégrafo y el telescopio",
      "El papel, la seda y el hormigón"
    ],
    correctIndex: 0,
    explanation: "La rueda facilitó el transporte terrestre con carros, la vela impulsó la navegación comercial y el arado tirado por animales multiplicó la producción agrícola."
  },
  {
    id: "1eso_his_056",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "test",
    question: "Dentro de la arquitectura megalítica, ¿qué diferencia a un menhir de un crómlech (como Stonehenge)?",
    options: [
      "El menhir es una pirámide de ladrillo y el crómlech es un barco",
      "El menhir es una gran piedra vertical aislada, mientras que el crómlech es un conjunto de menhires dispuestos en círculo",
      "El menhir servía de puente y el crómlech era un acueducto",
      "El menhir se construía con madera y el crómlech con hierro"
    ],
    correctIndex: 1,
    explanation: "Un menhir es un monolito vertical hincado en el suelo; un crómlech agrupa numerosos menhires (a menudo con dinteles) formando un recinto circular, vinculado a ritos o calendarios solares."
  },
  {
    id: "1eso_his_057",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "short",
    question: "¿Cómo se llama el modo de vida que adoptaron las comunidades del Neolítico al dejar de ser nómadas y establecerse de forma permanente en poblados junto a sus campos?",
    placeholder: "Escribe el término...",
    answer: "Sedentarismo",
    acceptedAnswers: ["sedentarismo", "sedentario", "vida sedentaria", "el sedentarismo"],
    explanation: "El cuidado de los cultivos y del ganado llevó a los grupos humanos al sedentarismo, originando las primeras aldeas estables."
  },
  {
    id: "1eso_his_058",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_prehistoria",
    type: "short",
    question: "El bronce es una aleación mucho más dura y resistente empleada en la Edad de los Metales que se obtiene al fundir estaño junto con otro metal rojizo. ¿Qué metal es?",
    placeholder: "Escribe el nombre del metal...",
    answer: "Cobre",
    acceptedAnswers: ["cobre", "el cobre"],
    explanation: "Al mezclar cobre (en torno al 90 %) con estaño (alrededor del 10 %) se creó el bronce, más duro para armas y herramientas."
  },
  {
    id: "1eso_his_059",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Qué rasgo religioso compartían las antiguas civilizaciones de Mesopotamia y Egipto?",
    options: [
      "Eran religiones ateas sin templos ni sacerdotes",
      "Adoraban únicamente a un dios invisible sin imágenes",
      "Eran politeístas: rendían culto a numerosos dioses vinculados a la naturaleza y al cosmos",
      "Prohibían construir estatuas y santuarios"
    ],
    correctIndex: 2,
    explanation: "Tanto mesopotámicos (Anu, Ishtar, Marduk) como egipcios (Ra, Osiris, Isis, Anubis) practicaban religiones politeístas con poderosos cleros y grandes templos."
  },
  {
    id: "1eso_his_060",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "Ante la escasez de piedra y madera en Mesopotamia, sus constructores emplearon ladrillos de adobe e introdujeron dos grandes innovaciones arquitectónicas:",
    options: [
      "Las columnas dóricas de mármol y los frontones triangulares",
      "Los rascacielos de acero y los puentes colgantes",
      "Los arbotantes góticos y las vidrieras de colores",
      "El arco de medio punto y la bóveda"
    ],
    correctIndex: 3,
    explanation: "Los arquitectos mesopotámicos inventaron el arco y la bóveda usando ladrillo y adobe (a veces vidriado, como en la Puerta de Ishtar en Babilonia)."
  },
  {
    id: "1eso_his_061",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "En la sociedad jerarquizada del Antiguo Egipto, ¿qué función esencial desempeñaban los escribas?",
    options: [
      "Dominaban la escritura y el cálculo para registrar impuestos, cosechas, censos y documentos oficiales",
      "Combatían en primera línea como soldados mercenarios extranjeros",
      "Cultivaban manualmente las tierras inundadas tras la crecida del Nilo",
      "Eran esclavos encargados únicamente de transportar bloques de piedra"
    ],
    correctIndex: 0,
    explanation: "Como muy pocas personas sabían leer y escribir, los escribas formaban un grupo privilegiado imprescindible para la administración del Estado faraónico."
  },
  {
    id: "1eso_his_062",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿De qué planta acuática que crecía en las orillas del Nilo elaboraban los antiguos egipcios las hojas sobre las que escribían con cálamo y tinta?",
    options: [
      "Del bambú",
      "Del papiro",
      "Del lino",
      "Del algodón"
    ],
    correctIndex: 1,
    explanation: "Las tiras prensadas y secadas del tallo de papiro proporcionaban rollos flexibles y ligeros para redactar textos administrativos, literarios y religiosos."
  },
  {
    id: "1eso_his_063",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "¿Qué simbolizaba la doble corona (blanca y roja) que lucían los faraones desde hacia el año 3100 a. C.?",
    options: [
      "La alianza militar entre Egipto y Grecia",
      "La división del año en dos estaciones de lluvia",
      "La unificación política del Alto Egipto (sur) y el Bajo Egipto (norte)",
      "El dominio simultáneo sobre Egipto y Mesopotamia"
    ],
    correctIndex: 2,
    explanation: "La corona blanca representaba al Alto Egipto y la roja al Bajo Egipto; su fusión simbolizaba el poder único del faraón sobre las Dos Tierras."
  },
  {
    id: "1eso_his_064",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "test",
    question: "Durante el Imperio Nuevo egipcio, para evitar los saqueos que sufrían las pirámides, los faraones se hicieron enterrar en el Valle de los Reyes en tumbas excavadas en el interior de la roca llamadas:",
    options: [
      "Zigurats",
      "Crómlechs",
      "Dólmenes",
      "Hipogeos"
    ],
    correctIndex: 3,
    explanation: "Los hipogeos eran tumbas subterráneas ocultas en la montaña, como la célebre tumba intacta del faraón Tutankamón."
  },
  {
    id: "1eso_his_065",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "short",
    question: "¿Cómo se llama la famosa losa de piedra hallada en 1799 con un mismo decreto grabado en jeroglífico, demótico y griego que permitió descifrar la escritura egipcia?",
    placeholder: "Escribe el nombre de la piedra...",
    answer: "Piedra de Rosetta",
    acceptedAnswers: ["piedra de rosetta", "rosetta", "piedra rosetta", "la piedra de rosetta"],
    explanation: "Gracias al texto trilingüe de la Piedra de Rosetta, el estudioso francés Jean-François Champollion logró descifrar los jeroglíficos en 1822."
  },
  {
    id: "1eso_his_066",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_primeras_civilizaciones",
    type: "short",
    question: "¿Cuál era el nombre del principal dios del Sol en la mitología del Antiguo Egipto, representado habitualmente con cabeza de halcón coronada por el disco solar?",
    placeholder: "Escribe el nombre del dios...",
    answer: "Ra",
    acceptedAnswers: ["ra", "amon-ra", "amón-ra", "amon ra", "amón ra"],
    explanation: "Ra (más tarde fusionado con Amón como Amón-Ra) era el dios solar egipcio, fuente de vida y protector del faraón."
  },
  {
    id: "1eso_his_067",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Por qué la Antigua Grecia no formó un único Estado unificado en época arcaica y clásica, sino decenas de «polis»?",
    options: [
      "Porque el relieve montañoso y las islas favorecieron el surgimiento de ciudades-Estado independientes que compartían lengua y cultura",
      "Porque sus habitantes hablaban idiomas completamente incomprensibles entre sí",
      "Porque los faraones egipcios prohibieron su unión política",
      "Porque las polis griegas carecían de puertos y comercio marítimo"
    ],
    correctIndex: 0,
    explanation: "Cada polis tenía sus propias leyes, gobierno, ejército y moneda, aunque todas se sentían parte de una misma cultura común (la Hélade)."
  },
  {
    id: "1eso_his_068",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Qué limitación social presentaba la democracia ateniense del siglo V a. C. en comparación con las democracias actuales?",
    options: [
      "Solo podían votar los comerciantes extranjeros (metecos)",
      "Quedaban excluidos de la ciudadanía política las mujeres, los extranjeros y las personas esclavizadas",
      "No existía ninguna asamblea donde debatir leyes",
      "Los cargos públicos solo pertenecían a los reyes hereditarios"
    ],
    correctIndex: 1,
    explanation: "En Atenas la participación en la Asamblea (Ekklesía) estaba reservada únicamente a los varones adultos libres nacidos de padre y madre atenienses."
  },
  {
    id: "1eso_his_069",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "Entre los siglos VIII y VI a. C., los griegos fundaron numerosas colonias por el Mediterráneo (como Massalia o Emporion). ¿Cuál fue la causa principal de esas colonizaciones?",
    options: [
      "La huida ante la invasión de los vikingos del norte",
      "La prohibición religiosa de vivir en la península balcánica",
      "El aumento de población frente a la escasez de tierras fértiles y la búsqueda de nuevos mercados y metales",
      "El deseo de conquistar el desierto del Sáhara"
    ],
    correctIndex: 2,
    explanation: "La presión demográfica, la falta de tierras cultivables y el impulso comercial llevaron a las metrópolis griegas a fundar colonias independientes por todo el Mediterráneo y el mar Negro."
  },
  {
    id: "1eso_his_070",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Qué dos grandes polis griegas y sus respectivas alianzas se enfrentaron en la destructiva Guerra del Peloponeso (431–404 a. C.)?",
    options: [
      "Corinto y Cartago",
      "Troya y Tebas",
      "Alejandría y Roma",
      "Atenas y Esparta"
    ],
    correctIndex: 3,
    explanation: "La rivalidad entre Atenas (Liga de Delos) y Esparta (Liga del Peloponeso) desembocó en una guerra que concluyó con la victoria espartana y el agotamiento de las polis griegas."
  },
  {
    id: "1eso_his_071",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "¿Qué gran aportación al pensamiento humano impulsaron filósofos griegos como Sócrates, Platón y Aristóteles?",
    options: [
      "Buscar explicaciones racionales y lógicas sobre la naturaleza, el ser humano y la sociedad más allá de los mitos",
      "Inventar la escritura cuneiforme sobre tablillas de barro",
      "Establecer el culto exclusivo al faraón viviente",
      "Redactar las leyes del Imperio persa"
    ],
    correctIndex: 0,
    explanation: "La filosofía griega supuso el paso del mito al logos, promoviendo la reflexión crítica, la ciencia y el pensamiento político."
  },
  {
    id: "1eso_his_072",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "test",
    question: "El teatro nació en la Antigua Grecia ligado a fiestas en honor al dios Dioniso. ¿Qué dos grandes géneros teatrales crearon los griegos?",
    options: [
      "Ópera y zarzuela",
      "Tragedia y comedia",
      "Novela y ensayo",
      "Crónica y biografía"
    ],
    correctIndex: 1,
    explanation: "En los teatros semicirculares al aire libre (con excelente acústica) los autores griegos representaban tragedias solemnes y comedias satíricas."
  },
  {
    id: "1eso_his_073",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "short",
    question: "¿Cómo se llama el célebre templo de orden dórico dedicado a la diosa Atenea que se alza en la Acrópolis de Atenas?",
    placeholder: "Escribe el nombre del templo...",
    answer: "Partenón",
    acceptedAnswers: ["partenon", "partenón", "el partenon", "el partenón"],
    explanation: "Construido en el siglo V a. C. en tiempos de Pericles por los arquitectos Ictino y Calícrates, el Partenón es el símbolo supremo de la arquitectura clásica griega."
  },
  {
    id: "1eso_his_074",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "short",
    question: "¿Qué célebre poeta griego es considerado tradicionalmente el autor de los poemas épicos «La Ilíada» y «La Odisea»?",
    placeholder: "Escribe el nombre del poeta...",
    answer: "Homero",
    acceptedAnswers: ["homero"],
    explanation: "A Homero (siglo VIII a. C.) se atribuyen las dos grandes epopeyas fundacionales de la literatura griega: «La Ilíada» y «La Odisea»."
  },
  {
    id: "1eso_his_075",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_grecia",
    type: "short",
    question: "En la mitología griega, ¿qué dios del cielo y del rayo reinaba en el monte Olimpo como padre de los dioses?",
    placeholder: "Escribe el nombre del dios...",
    answer: "Zeus",
    acceptedAnswers: ["zeus"],
    explanation: "Zeus era la divinidad suprema del panteón olímpico griego (equivalente a Júpiter en la mitología romana)."
  },
  {
    id: "1eso_his_076",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "Según la leyenda fundacional situada en el año 753 a. C., ¿qué dos hermanos gemelos amamantados por una loba están ligados al nacimiento de la ciudad de Roma?",
    options: [
      "Aquiles y Héctor",
      "Cástor y Pólux",
      "Rómulo y Remo",
      "Aníbal y Asdrúbal"
    ],
    correctIndex: 2,
    explanation: "El mito cuenta que Rómulo y Remo fundaron la ciudad junto al río Tíber y que Rómulo se convirtió en el primer rey de Roma."
  },
  {
    id: "1eso_his_077",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "Durante la República romana, ¿qué dos magistrados supremos elegidos cada año dirigían el gobierno y mandaban el ejército?",
    options: [
      "Los faraones",
      "Los censores perpetuos",
      "Los emperadores",
      "Los cónsules"
    ],
    correctIndex: 3,
    explanation: "Para evitar el regreso de una monarquía, el poder ejecutivo de la República se confiaba durante un año a dos cónsules con derecho de veto mutuo."
  },
  {
    id: "1eso_his_078",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿Qué papel histórico protagonizó el general y político Julio César a mediados del siglo I a. C.?",
    options: [
      "Conquistó la Galia, venció en la guerra civil, asumió el cargo de dictador perpetuo y fue asesinado en el 44 a. C., precipitando el fin de la República",
      "Dividió el Imperio romano en dos mitades en el siglo IV d. C.",
      "Fundó la ciudad de Cartago en el norte de África",
      "Aprobó la libertad religiosa de los cristianos en Milán"
    ],
    correctIndex: 0,
    explanation: "El enorme prestigio militar de Julio César y su concentración de poder provocaron su asesinato por un grupo de senadores en los idus de marzo del 44 a. C."
  },
  {
    id: "1eso_his_079",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿A qué etapa del Imperio romano (siglos I y II d. C.) alude la expresión «Pax Romana»?",
    options: [
      "Al periodo de constantes invasiones bárbaras y ruina económica del siglo V",
      "A un largo periodo de estabilidad interior, prosperidad comercial, auge urbano y expansión cultural",
      "A la tregua de una semana firmada durante las Guerras Púnicas",
      "A la etapa previa a la fundación de Roma por los etruscos"
    ],
    correctIndex: 1,
    explanation: "Iniciada con Augusto, la «Pax Romana» consolidó las fronteras, impulsó la romanización de las provincias y fomentó un intenso intercambio comercial por todo el Mediterráneo."
  },
  {
    id: "1eso_his_080",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "¿Qué popular espectáculo de masas se celebraba en el circo romano (recinto alargado con pista y «spina» central, como el Circo Máximo)?",
    options: [
      "Obras filosóficas leídas por senadores",
      "Batallas navales con barcos de guerra",
      "Carreras de carros tirados por caballos (cuádrigas y bigas)",
      "Debates judiciales sobre impuestos"
    ],
    correctIndex: 2,
    explanation: "Mientras los combates de gladiadores tenían lugar en el anfiteatro, el circo romano estaba diseñado específicamente para apasionantes carreras de carros."
  },
  {
    id: "1eso_his_081",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "test",
    question: "En las ciudades romanas, ¿qué diferencia existía entre una «domus» y una «insula»?",
    options: [
      "La «domus» era un templo y la «insula» era un puerto marítimo",
      "Ambas eran campamentos militares de frontera",
      "La «domus» se construía en islas y la «insula» solo existía en el campo",
      "La «domus» era la vivienda unifamiliar de las familias adineradas y la «insula» un edificio de pisos modestos para la plebe"
    ],
    correctIndex: 3,
    explanation: "Las clases acomodadas residían en amplias «domus» organizadas en torno a un atrio y un jardín (peristilo), mientras la mayoría de la población urbana vivía alquilada en «insulae»."
  },
  {
    id: "1eso_his_082",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "short",
    question: "¿Cómo se denominaban los grandes baños públicos romanos dotados de salas de agua fría, templada y caliente que servían además como punto de encuentro social?",
    placeholder: "Escribe el nombre...",
    answer: "Termas",
    acceptedAnswers: ["termas", "las termas", "termas romanas"],
    explanation: "Las termas contaban con vestuarios, palestras deportivas y piscinas de distintas temperaturas (frigidarium, tepidarium y caldarium)."
  },
  {
    id: "1eso_his_083",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "short",
    question: "Al dominar todas las costas del mar Mediterráneo, los romanos lo bautizaron con una expresión latina de dos palabras que significa «Nuestro Mar». ¿Cuál es?",
    placeholder: "Dos palabras en latín...",
    answer: "Mare Nostrum",
    acceptedAnswers: ["mare nostrum"],
    explanation: "El control total sobre las orillas europeas, asiáticas y africanas convirtió al Mediterráneo en el «Mare Nostrum», gran autopista comercial del Imperio."
  },
  {
    id: "1eso_his_084",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_roma",
    type: "short",
    question: "¿Cómo se llaman las sólidas vías o carreteras empedradas que construyeron los ingenieros romanos para conectar Roma con las provincias y agilizar el tránsito de legiones y mercancías?",
    placeholder: "Escribe el nombre...",
    answer: "Calzadas",
    acceptedAnswers: ["calzadas", "calzadas romanas", "las calzadas", "vias romanas", "vías romanas"],
    explanation: "Las calzadas romanas se construían en varias capas de piedra y grava con drenaje lateral y mojones de distancia llamados miliarios."
  },
  {
    id: "1eso_his_085",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué célebre colonia comercial fundaron los griegos en la actual costa de Girona (Cataluña) hacia el siglo VI a. C.?",
    options: [
      "Emporion (Ampurias)",
      "Gadir (Cádiz)",
      "Cartago Nova (Cartagena)",
      "Emerita Augusta (Mérida)"
    ],
    correctIndex: 0,
    explanation: "Los colonos griegos foceos fundaron Emporion (que significa «mercado») y Rhode (Rosas) en la costa catalana para comerciar con los pueblos íberos."
  },
  {
    id: "1eso_his_086",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué zonas de la Península Ibérica habitaban principalmente los pueblos celtas prerromanos y cómo se llamaban sus poblados fortificados en alto con viviendas circulares?",
    options: [
      "La costa mediterránea, en ciudades de rascacielos llamadas zigurats",
      "El norte, centro y oeste peninsular, en poblados fortificados llamados castros",
      "Las Islas Baleares, en puertos fenicios",
      "El valle del Guadalquivir, en palacios egipcios"
    ],
    correctIndex: 1,
    explanation: "Los celtas ocupaban la mitad norte y oeste peninsular, practicaban la ganadería y la metalurgia del hierro, y se asentaban en castros amurallados."
  },
  {
    id: "1eso_his_087",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Bajo el mando de qué gobernante romano se completó finalmente la conquista de toda la Península Ibérica tras las Guerras Cántabras (29–19 a. C.)?",
    options: [
      "Rómulo",
      "Nerón",
      "Augusto",
      "Constantino"
    ],
    correctIndex: 2,
    explanation: "Tras casi dos siglos de conquista (iniciada en el 218 a. C.), el emperador Augusto culminó el sometimiento de cántabros y astures en el año 19 a. C."
  },
  {
    id: "1eso_his_088",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿En qué tres provincias dividió el emperador Augusto el territorio de Hispania tras concluir su conquista?",
    options: [
      "Galia, Britania y Germania",
      "Castilla, Aragón y Navarra",
      "Andalucía, Galicia y Cataluña",
      "Tarraconense, Bética y Lusitania"
    ],
    correctIndex: 3,
    explanation: "Augusto reorganizó Hispania en tres provincias: Tarraconensis (capital Tarraco), Baetica (capital Corduba) y Lusitania (capital Emerita Augusta)."
  },
  {
    id: "1eso_his_089",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "¿Qué dos célebres emperadores romanos del siglo II d. C., bajo los cuales el Imperio alcanzó su apogeo, nacieron en la ciudad hispana de Itálica (cerca de Sevilla)?",
    options: [
      "Trajano y Adriano",
      "Augusto y Tiberio",
      "Julio César y Marco Antonio",
      "Calígula y Claudio"
    ],
    correctIndex: 0,
    explanation: "La profunda romanización de Hispania hizo posible que figuras hispanas llegasen al trono imperial, destacando Trajano (máxima expansión territorial) y Adriano."
  },
  {
    id: "1eso_his_090",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "test",
    question: "Además de trigo, vino y aceite de oliva (tríada mediterránea), ¿qué importantes recursos económicos exportaba Hispania hacia Roma?",
    options: [
      "Seda china, especias de la India y cacao americano",
      "Metales (oro de Las Médulas, plata, cobre) y conservas de pescado como la salsa «garum»",
      "Petróleo, carbón mineral y caucho natural",
      "Maíz, patatas y tomates"
    ],
    correctIndex: 1,
    explanation: "Hispania fue una provincia sumamente rica para Roma gracias a su minería (oro en León, plata en Cartagena, mercurio en Almadén), su aceite bético y la apreciada salsa «garum»."
  },
  {
    id: "1eso_his_091",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "short",
    question: "¿Qué célebre caudillo lusitano dirigió durante años la resistencia guerrillera contra las legiones romanas en Hispania (siglo II a. C.) hasta ser asesinado por traición?",
    placeholder: "Escribe su nombre...",
    answer: "Viriato",
    acceptedAnswers: ["viriato"],
    explanation: "Viriato derrotó a varios ejércitos romanos aprovechando el conocimiento del terreno y tácticas de guerrilla antes de ser traicionado en el 139 a. C."
  },
  {
    id: "1eso_his_092",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_hispania",
    type: "short",
    question: "¿Qué ciudad española actual corresponde a la antigua Emerita Augusta (capital de Lusitania), célebre por conservar magníficamente su teatro y su anfiteatro romanos?",
    placeholder: "Escribe la ciudad...",
    answer: "Mérida",
    acceptedAnswers: ["merida", "mérida"],
    explanation: "Fundada en el 25 a. C. para soldados veteranos (eméritos) de las legiones de Augusto, Mérida alberga uno de los conjuntos arqueológicos romanos más importantes de Europa."
  },
  {
    id: "1eso_his_093",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué decretó el emperador Teodosio mediante el Edicto de Tesalónica en el año 380 d. C.?",
    options: [
      "La prohibición absoluta del latín en los tribunales",
      "La reconstrucción del Imperio persa",
      "La declaración del cristianismo como religión oficial del Imperio romano",
      "El reparto de todas las tierras de Italia entre los hunos"
    ],
    correctIndex: 2,
    explanation: "Si Constantino había legalizado el cristianismo en el 313, Teodosio dio el paso definitivo en el 380 al convertirlo en la religión oficial del Imperio."
  },
  {
    id: "1eso_his_094",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué ocurrió con el Imperio romano de Oriente tras el hundimiento del Imperio romano de Occidente en el año 476 d. C.?",
    options: [
      "Desapareció esa misma semana invadido por los visigodos",
      "Se unió inmediatamente al Imperio de Alejandro Magno",
      "Trasladó su capital a la ciudad de Toledo",
      "Sobrevivió casi mil años más (hasta 1453) como Imperio bizantino, con capital en Constantinopla"
    ],
    correctIndex: 3,
    explanation: "Más rico y mejor defendido, el Imperio oriental resistió las invasiones y perduró durante toda la Edad Media bajo el nombre de Imperio bizantino."
  },
  {
    id: "1eso_his_095",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Por qué numerosos pueblos germánicos (como godos, vándalos o suevos) presionaron y cruzaron las fronteras del Imperio romano a partir de finales del siglo IV d. C.?",
    options: [
      "Huyendo del violento avance desde las estepas asiáticas de un pueblo nómada a caballo: los hunos",
      "Porque el mar Mediterráneo se secó por completo",
      "Invitados por el Senado para construir pirámides en Roma",
      "Para buscar rutas marítimas hacia América"
    ],
    correctIndex: 0,
    explanation: "El empuje militar de los hunos hacia el oeste desencadenó un efecto dominó que empujó a las tribus germánicas a atravesar el Danubio y el Rin."
  },
  {
    id: "1eso_his_096",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "¿Qué era el «limes» romano, cuya defensa resultó cada vez más difícil y costosa durante el Bajo Imperio?",
    options: [
      "La moneda de oro emitida por Constantino",
      "La extensa frontera fortificada (murallas, torres, campamentos y ríos) que protegía el perímetro del Imperio",
      "El cargo religioso supremo de la ciudad de Roma",
      "El impuesto sobre el aceite exportado desde Hispania"
    ],
    correctIndex: 1,
    explanation: "El «limes» marcaba las fronteras terrestres y fluviales (como el Rin y el Danubio) vigiladas por las legiones romanas para contener incursiones exteriores."
  },
  {
    id: "1eso_his_097",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "test",
    question: "Tras fragmentarse el Imperio romano de Occidente en varios reinos germánicos, ¿qué pueblo se estableció principalmente en la antigua Galia (actual Francia)?",
    options: [
      "Los suevos",
      "Los vándalos",
      "Los francos",
      "Los ostrogodos"
    ],
    correctIndex: 2,
    explanation: "Los francos formaron un poderoso reino en la Galia (origen del nombre de Francia), los visigodos en Hispania, los ostrogodos en Italia y los vándalos en el norte de África."
  },
  {
    id: "1eso_his_098",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "short",
    question: "¿Cómo se llamaba el temido caudillo de los hunos del siglo V d. C., apodado «el azote de Dios», que saqueó amplias regiones del Imperio romano?",
    placeholder: "Escribe su nombre...",
    answer: "Atila",
    acceptedAnswers: ["atila"],
    explanation: "Atila unificó a los hunos y sembró el pánico en ambos imperios romanos hasta ser frenado en la batalla de los Campos Cataláunicos (451 d. C.)."
  },
  {
    id: "1eso_his_099",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "short",
    question: "¿Qué nombre reciben las galerías subterráneas excavadas en Roma donde los primeros cristianos enterraban a sus difuntos y celebraban ritos durante las persecuciones?",
    placeholder: "Escribe el nombre...",
    answer: "Catacumbas",
    acceptedAnswers: ["catacumbas", "las catacumbas"],
    explanation: "Antes del Edicto de Milán (313 d. C.), las catacumbas fueron cementerios subterráneos y lugares de culto y arte paleocristiano."
  },
  {
    id: "1eso_his_100",
    courseId: "1eso",
    subjectId: "historia",
    topicId: "his1_caida_roma",
    type: "short",
    question: "La caída del Imperio romano de Occidente en el año 476 d. C. señala el final de la Edad Antigua y el comienzo de la siguiente gran etapa histórica europea. ¿Cuál es?",
    placeholder: "Escribe la etapa histórica...",
    answer: "Edad Media",
    acceptedAnswers: ["edad media", "la edad media"],
    explanation: "Convencionalmente la Edad Media abarca desde la caída de Roma en el 476 d. C. hasta finales del siglo XV (1453 o 1492)."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · BIOLOGÍA Y GEOLOGÍA (Ampliación 051–100)
  // =========================================================================
  {
    id: "1eso_bg_051",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Cuál es el planeta más grande del Sistema Solar, perteneciente al grupo de los gigantes gaseosos exteriores?",
    options: ["Júpiter", "Saturno", "Urano", "Neptuno"],
    correctIndex: 0,
    explanation: "Júpiter es el mayor planeta del Sistema Solar (su masa supera la de todos los demás planetas juntos) y está compuesto principalmente por hidrógeno y helio."
  },
  {
    id: "1eso_bg_052",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "En un eclipse lunar, el disco de la Luna llena se oscurece progresivamente al atravesar una zona de sombra. ¿Qué alineación astronómica origina este fenómeno?",
    options: [
      "La Luna se interpone entre el Sol y la Tierra",
      "La Tierra se sitúa entre el Sol y la Luna llena, proyectando su sombra sobre el satélite",
      "El Sol queda colocado entre la Tierra y la Luna",
      "La Tierra y la Luna forman un ángulo recto con el Sol"
    ],
    correctIndex: 1,
    explanation: "En un eclipse lunar nuestro planeta bloquea la luz solar directa y proyecta su cono de sombra sobre la Luna llena."
  },
  {
    id: "1eso_bg_053",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Entre las órbitas de qué dos planetas se encuentra el cinturón principal de asteroides del Sistema Solar?",
    options: [
      "Entre Mercurio y Venus",
      "Entre la Tierra y Marte",
      "Entre Marte y Júpiter",
      "Entre Saturno y Urano"
    ],
    correctIndex: 2,
    explanation: "El cinturón de asteroides separa los planetas rocosos interiores de los planetas gigantes exteriores, orbitando entre Marte y Júpiter."
  },
  {
    id: "1eso_bg_054",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "test",
    question: "¿Qué combinación de factores hace posible la existencia de vida abundante en la Tierra?",
    options: [
      "La ausencia total de atmósfera y la proximidad extrema al Sol",
      "Una gravedad nula y mares de metano congelado",
      "La falta de campo magnético y temperaturas superiores a 200 °C",
      "La distancia adecuada al Sol (agua líquida), una atmósfera protectora con gases respirables y un campo magnético"
    ],
    correctIndex: 3,
    explanation: "La Tierra está en la zona habitable del Sol, posee agua líquida, atmósfera con oxígeno y ozono, y un campo magnético que desvía el viento solar."
  },
  {
    id: "1eso_bg_055",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_universo_tierra",
    type: "short",
    question: "¿Con qué nombre (en inglés o en español) se conoce la teoría científica más aceptada sobre el origen y expansión del Universo hace unos 13.800 millones de años?",
    placeholder: "Escribe el nombre de la teoría...",
    answer: "Big Bang",
    acceptedAnswers: ["big bang", "gran explosion", "gran explosión", "la gran explosion", "la gran explosión", "teoria del big bang", "teoría del big bang"],
    explanation: "La teoría del Big Bang explica que toda la materia y energía del Universo comenzaron a expandirse y enfriarse desde un estado extremadamente denso y caliente."
  },
  {
    id: "1eso_bg_056",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿En qué capa de la atmósfera se concentra la capa de ozono y qué función vital desempeña?",
    options: [
      "En la estratosfera; absorbe gran parte de la radiación ultravioleta dañina procedente del Sol",
      "En la exosfera; produce la lluvia ácida",
      "En la termosfera; origina los huracanes y las tormentas",
      "En el manto terrestre; regula las mareas oceánicas"
    ],
    correctIndex: 0,
    explanation: "El ozono estratosférico (O₃) actúa como escudo filtrando la radiación ultravioleta más perjudicial para el ADN de los seres vivos."
  },
  {
    id: "1eso_bg_057",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿A qué gran tipo de rocas pertenecen la caliza, la arenisca y el carbón, originadas por acumulación y compactación de sedimentos y habituales portadoras de fósiles?",
    options: [
      "Rocas magmáticas plutónicas",
      "Rocas sedimentarias",
      "Rocas metamórficas foliadas",
      "Rocas volcánicas vítreas"
    ],
    correctIndex: 1,
    explanation: "Las rocas sedimentarias se forman en la superficie terrestre por compactación y cementación de sedimentos o restos orgánicos, conservando a menudo fósiles."
  },
  {
    id: "1eso_bg_058",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "test",
    question: "¿Cómo se forman las rocas metamórficas, como el mármol (procedente de la caliza) o la pizarra (procedente de la arcilla)?",
    options: [
      "Por enfriamiento rápido de la lava en contacto con el océano",
      "Por evaporación directa del agua de lluvia en los desiertos",
      "Por transformación de otras rocas sometidas a altas presiones y temperaturas en el interior terrestre sin llegar a fundirse",
      "Por congelación de hielo glacial sobre el suelo"
    ],
    correctIndex: 2,
    explanation: "El metamorfismo altera los minerales y la textura de rocas previas en estado sólido bajo grandes presiones y temperaturas dentro de la corteza."
  },
  {
    id: "1eso_bg_059",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "short",
    question: "En la escala de dureza de Mohs (del 1 al 10), ¿qué mineral tan blando que puede rayarse fácilmente con la uña ocupa el grado 1?",
    placeholder: "Escribe el nombre del mineral...",
    answer: "Talco",
    acceptedAnswers: ["talco", "el talco"],
    explanation: "El talco es el mineral de referencia con dureza 1 en la escala de Mohs (en el extremo opuesto al diamante, de dureza 10)."
  },
  {
    id: "1eso_bg_060",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_geosfera_atmosfera",
    type: "short",
    question: "Dentro del ciclo del agua, ¿cómo se llama el paso de agua líquida (de océanos, lagos y ríos) a vapor de agua por efecto del calor del Sol?",
    placeholder: "Escribe el proceso...",
    answer: "Evaporación",
    acceptedAnswers: ["evaporacion", "evaporación", "la evaporacion", "la evaporación"],
    explanation: "La energía solar impulsa la evaporación desde la superficie de las aguas, elevando el vapor hacia la atmósfera."
  },
  {
    id: "1eso_bg_061",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Qué tres componentes básicos están presentes en TODAS las células, sean procariotas o eucariotas?",
    options: [
      "Cloroplastos, pared de celulosa y núcleo",
      "Cilios, flagelos y gran vacuola central",
      "Pared rígida, mitocondrias y centriolos",
      "Membrana plasmática, citoplasma y material genético (ADN)"
    ],
    correctIndex: 3,
    explanation: "Todas las células están delimitadas por una membrana plasmática, rellenas de citoplasma y regidas por información genética en forma de ADN."
  },
  {
    id: "1eso_bg_062",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Cuál es la función principal del núcleo en las células eucariotas?",
    options: [
      "Proteger el material genético (ADN) y controlar la actividad y reproducción celular",
      "Realizar la fotosíntesis captando luz solar",
      "Impulsar el desplazamiento de la célula en medios líquidos",
      "Almacenar oxígeno gaseoso en su interior"
    ],
    correctIndex: 0,
    explanation: "Rodeado por una membrana nuclear con poros, el núcleo guarda el ADN y coordina todas las funciones celulares."
  },
  {
    id: "1eso_bg_063",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "¿Qué diferencia esencial existe entre la nutrición autótrofa y la nutrición heterótrofa?",
    options: [
      "Los organismos autótrofos no necesitan agua ni sales minerales",
      "Los autótrofos fabrican su propia materia orgánica a partir de sustancias inorgánicas, mientras que los heterótrofos deben tomar materia orgánica de otros seres vivos",
      "Los heterótrofos realizan la fotosíntesis durante la noche",
      "Solo las bacterias son heterótrofas y todos los animales son autótrofos"
    ],
    correctIndex: 1,
    explanation: "Plantas, algas y ciertas bacterias son autótrofos; animales, hongos y protozoos son heterótrofos porque dependen de materia orgánica elaborada por otros organismos."
  },
  {
    id: "1eso_bg_064",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "test",
    question: "En los organismos pluricelulares complejos (como los animales), ¿cuál es el orden correcto de menor a mayor complejidad en sus niveles de organización?",
    options: [
      "Órgano → tejido → célula → aparato → organismo",
      "Tejido → célula → aparato → órgano → organismo",
      "Célula → tejido → órgano → aparato o sistema → organismo",
      "Célula → aparato → órgano → tejido → organismo"
    ],
    correctIndex: 2,
    explanation: "Las células especializadas se agrupan en tejidos, los tejidos forman órganos, estos trabajan coordinados en aparatos o sistemas y el conjunto constituye el organismo."
  },
  {
    id: "1eso_bg_065",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "short",
    question: "¿Con qué siglas de tres letras se conoce la molécula que almacena la información genética hereditaria en todos los seres vivos?",
    placeholder: "Tres letras...",
    answer: "ADN",
    acceptedAnswers: ["adn", "dna", "acido desoxirribonucleico", "ácido desoxirribonucleico"],
    explanation: "El ADN (ácido desoxirribonucleico) contiene las instrucciones genéticas necesarias para el desarrollo y funcionamiento de cada organismo."
  },
  {
    id: "1eso_bg_066",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t1_celula",
    type: "short",
    question: "¿Cómo se llama la gran vesícula membranosa de las células vegetales que almacena agua y sustancias de reserva, manteniendo la célula turgente?",
    placeholder: "Escribe el nombre del orgánulo...",
    answer: "Vacuola",
    acceptedAnswers: ["vacuola", "la vacuola", "gran vacuola", "vacuola central"],
    explanation: "En las células vegetales la vacuola central suele ocupar la mayor parte del volumen celular regulando la presión de agua y almacenando sustancias."
  },
  {
    id: "1eso_bg_067",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "Según la morfología celular de las bacterias, ¿qué forma tienen las bacterias llamadas «cocos»?",
    options: [
      "Alargada como bastoncillos",
      "De espiral o sacacorchos",
      "Curvada en forma de coma",
      "Esférica o redondeada"
    ],
    correctIndex: 3,
    explanation: "Los cocos son esféricos, los bacilos tienen forma de bastón, los vibrios forma de coma y los espirilos forma helicoidal."
  },
  {
    id: "1eso_bg_068",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "¿Por qué los virus NO se clasifican en ninguno de los cinco reinos de seres vivos?",
    options: [
      "Porque no están formados por células y no pueden reproducirse por sí mismos sin infectar una célula viva",
      "Porque son demasiado grandes para verse al microscopio",
      "Porque están compuestos exclusivamente de minerales metálicos",
      "Porque pertenecen al reino de las plantas"
    ],
    correctIndex: 0,
    explanation: "Los virus son entidades acelulares (ácido nucleico dentro de una cápside proteica) que actúan como parásitos intracelulares obligados."
  },
  {
    id: "1eso_bg_069",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "¿Mediante qué prolongaciones temporales de su citoplasma se desplazan y atrapan alimento protozoos como las amebas?",
    options: [
      "Esporas aéreas",
      "Pseudópodos («falsos pies»)",
      "Raíces fibrosas",
      "Tentáculos con ventosas"
    ],
    correctIndex: 1,
    explanation: "Los protozoos rizópodos, como las amebas, emiten pseudópodos para reptar y englobar partículas alimenticias."
  },
  {
    id: "1eso_bg_070",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "test",
    question: "Los líquenes, excelentes bioindicadores de aire limpio que crecen sobre rocas y cortezas, surgen de la simbiosis estrecha entre:",
    options: [
      "Un musgo y un helecho",
      "Una bacteria y un virus",
      "Un hongo y un alga unicelular (o cianobacteria)",
      "Un insecto y una planta con flores"
    ],
    correctIndex: 2,
    explanation: "En el liquen el hongo aporta protección y retención de agua y minerales, mientras el alga realiza la fotosíntesis proporcionando alimento a ambos."
  },
  {
    id: "1eso_bg_071",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "short",
    question: "El cuerpo de los hongos pluricelulares (como setas y mohos) está formado por filamentos llamados hifas. ¿Cómo se denomina la red o conjunto entrelazado de todas las hifas?",
    placeholder: "Escribe el término...",
    answer: "Micelio",
    acceptedAnswers: ["micelio", "el micelio"],
    explanation: "El micelio crece oculto bajo el suelo o en el sustrato absorbiendo nutrientes, mientras que la seta es únicamente el cuerpo fructífero que produce esporas."
  },
  {
    id: "1eso_bg_072",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_microorganismos_hongos",
    type: "short",
    question: "¿Qué organismos fotosintéticos acuáticos del reino Protoctistas carecen de verdaderos tejidos (raíz, tallo y hojas), pueden ser verdes, pardos o rojos y generan gran parte del oxígeno terrestre?",
    placeholder: "Escribe el nombre del grupo...",
    answer: "Algas",
    acceptedAnswers: ["algas", "las algas", "alga"],
    explanation: "Las algas son protoctistas autótrofos eucariotas esenciales en los ecosistemas acuáticos y en la producción global de oxígeno."
  },
  {
    id: "1eso_bg_073",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "En la nutrición vegetal, ¿qué vasos conductores transportan la savia bruta (agua y sales minerales) desde la raíz hasta las hojas?",
    options: [
      "Los estomas",
      "Los pétalos",
      "El floema o vasos liberianos",
      "El xilema o vasos leñosos"
    ],
    correctIndex: 3,
    explanation: "El xilema conduce la savia bruta en sentido ascendente hasta las hojas, y el floema distribuye después la savia elaborada (rica en azúcares) por toda la planta."
  },
  {
    id: "1eso_bg_074",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "¿Cuándo llevan a cabo las plantas la respiración celular (tomando oxígeno y liberando dióxido de carbono para obtener energía)?",
    options: [
      "Durante las 24 horas del día, tanto con luz como en oscuridad",
      "Únicamente durante la noche",
      "Solo cuando carecen de agua en el suelo",
      "Nunca, porque las plantas solo realizan la fotosíntesis"
    ],
    correctIndex: 0,
    explanation: "Las células vegetales respiran continuamente día y noche en sus mitocondrias; la fotosíntesis, en cambio, requiere energía luminosa y solo se realiza de día."
  },
  {
    id: "1eso_bg_075",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "El crecimiento lento y permanente del tallo de una planta orientándose hacia una ventana iluminada es un ejemplo de:",
    options: [
      "Geotropismo positivo",
      "Fototropismo positivo",
      "Reproducción por esporas",
      "Fermentación vegetal"
    ],
    correctIndex: 1,
    explanation: "Los tropismos son respuestas de crecimiento direccionales: el tallo presenta fototropismo positivo (crece hacia la luz) mientras la raíz tiene geotropismo positivo (crece hacia abajo)."
  },
  {
    id: "1eso_bg_076",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "test",
    question: "En la flor típica de una planta angiosperma, ¿qué parte constituye el órgano reproductor masculino encargado de producir el polen?",
    options: [
      "El cáliz (sépalos)",
      "El pistilo o carpelo",
      "Los estambres (filamento y antera)",
      "El pedúnculo floral"
    ],
    correctIndex: 2,
    explanation: "Los estambres forman la parte masculina de la flor y producen los granos de polen en sus anteras; el pistilo alberga el ovario con los óvulos."
  },
  {
    id: "1eso_bg_077",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_plantas",
    type: "short",
    question: "¿Cómo se llama el transporte de los granos de polen (por acción del viento o de animales como los insectos) desde los estambres hasta el pistilo de una flor?",
    placeholder: "Escribe el proceso...",
    answer: "Polinización",
    acceptedAnswers: ["polinizacion", "polinización", "la polinizacion", "la polinización"],
    explanation: "La polinización es el paso previo indispensable para la fecundación y la formación posterior de semillas y frutos."
  },
  {
    id: "1eso_bg_078",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿Qué características identifican a los poríferos (esponjas), el filo más sencillo del reino Animal?",
    options: [
      "Tienen patas articuladas y alas membranosas",
      "Poseen columna vertebral cartilaginosa y aletas",
      "Presentan concha espiral y respiración pulmonar",
      "Son acuáticos, viven fijos al sustrato, carecen de tejidos verdaderos y filtran el agua a través de poros"
    ],
    correctIndex: 3,
    explanation: "Las esponjas tienen un cuerpo en forma de saco perforado por poros inhalantes y una abertura superior (ósculo) por donde sale el agua ya filtrada."
  },
  {
    id: "1eso_bg_079",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿A qué filo de animales invertebrados acuáticos pertenecen las medusas, las anémonas y los corales, dotados de simetría radial y tentáculos con células urticantes?",
    options: [
      "Cnidarios",
      "Anélidos",
      "Equinodermos",
      "Platelmintos"
    ],
    correctIndex: 0,
    explanation: "Los cnidarios existen en forma de pólipo fijo (anémonas, corales) o medusa nadadora, y usan células urticantes (cnidoblastos) para capturar presas."
  },
  {
    id: "1eso_bg_080",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿Qué rasgo anatómico distingue a los anélidos (como la lombriz de tierra y la sanguijuela)?",
    options: [
      "Un exoesqueleto duro dividido en cefalotórax y abdomen",
      "Un cuerpo blando, cilíndrico y alargado dividido en anillos o segmentos iguales (metámeros)",
      "Un manto con dos valvas calcáreas",
      "Cinco brazos con pies ambulacrales"
    ],
    correctIndex: 1,
    explanation: "Los anélidos presentan metamería (cuerpo anillado), carecen de patas y la lombriz de tierra respira a través de su piel húmeda (respiración cutánea)."
  },
  {
    id: "1eso_bg_081",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "test",
    question: "¿Dentro de qué clase de moluscos se agrupan el mejillón, la almeja y la ostra, caracterizados por una concha de dos piezas articuladas y alimentación filtradora?",
    options: [
      "Gasterópodos",
      "Cefalópodos",
      "Bivalvos",
      "Miriápodos"
    ],
    correctIndex: 2,
    explanation: "Los bivalvos carecen de cabeza diferenciada, poseen dos valvas protectoras unidas por una charnela y filtran partículas nutritivas del agua con sus branquias."
  },
  {
    id: "1eso_bg_082",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "short",
    question: "¿A qué clase de artrópodos (insectos, arácnidos, crustáceos o miriápodos) pertenecen el cangrejo, la gamba y la langosta, en su mayoría marinos y con dos pares de antenas?",
    placeholder: "Escribe el grupo de artrópodos...",
    answer: "Crustáceos",
    acceptedAnswers: ["crustaceos", "crustáceos", "crustaceo", "crustáceo"],
    explanation: "Los crustáceos tienen el cuerpo dividido en cefalotórax y abdomen, dos pares de antenas y suelen poseer diez patas (decápodos)."
  },
  {
    id: "1eso_bg_083",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t2_invertebrados",
    type: "short",
    question: "¿Cómo se denomina el conjunto de cambios drásticos de forma y estructura que atraviesan insectos como la mariposa (desde oruga y crisálida hasta adulto) o anfibios como la rana?",
    placeholder: "Escribe el proceso...",
    answer: "Metamorfosis",
    acceptedAnswers: ["metamorfosis", "la metamorfosis"],
    explanation: "La metamorfosis transforma una larva adaptada a un modo de vida en un individuo adulto con anatomía y hábitos muy distintos."
  },
  {
    id: "1eso_bg_084",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Qué pareja de peces pertenece al grupo de los peces cartilaginosos (esqueleto de cartílago, hendiduras branquiales descubiertas sin opérculo y ausencia de vejiga natatoria)?",
    options: [
      "La trucha y la sardina",
      "El salmón y el atún",
      "La merluza y el bacalao",
      "El tiburón y la raya"
    ],
    correctIndex: 3,
    explanation: "Tiburones y rayas son condrictios (peces cartilaginosos), mientras que truchas, sardinas, salmones y atunes son peces óseos con opérculo y vejiga natatoria."
  },
  {
    id: "1eso_bg_085",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "¿Qué conjunto de adaptaciones corporales facilita el vuelo en la mayoría de las aves?",
    options: [
      "Huesos huecos y ligeros, plumas, alas, pico sin dientes y sacos aéreos conectados a los pulmones",
      "Escamas gruesas, branquias internas y piel húmeda sin plumas",
      "Esqueleto externo de quitina y respiración traqueal",
      "Aletas cartilaginosas y glándulas mamarias"
    ],
    correctIndex: 0,
    explanation: "Las aves reducen al mínimo su peso corporal gracias a huesos huecos y pico córneo ligero, a la vez que optimizan la aerodinámica y la oxigenación con alas y sacos aéreos."
  },
  {
    id: "1eso_bg_086",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "test",
    question: "Dentro del grupo de los mamíferos, ¿qué singularidad presenta el ornitorrinco (un monotrema) frente a los mamíferos placentarios como el lobo o el ser humano?",
    options: [
      "Respira bajo el agua mediante branquias",
      "Es ovíparo (pone huevos), aunque luego alimenta a sus crías con leche",
      "Carece de pelo y de columna vertebral",
      "Sufre metamorfosis pasando por fase de renacuajo"
    ],
    correctIndex: 1,
    explanation: "Los monotremas (ornitorrinco y equidnas) son los únicos mamíferos ovíparos; pese a poner huevos, tienen pelo, son endotermos y producen leche para sus crías."
  },
  {
    id: "1eso_bg_087",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "short",
    question: "¿Cómo se llama el órgano sensorial característico de los peces, visible a lo largo de sus flancos, que les permite detectar vibraciones y cambios de presión en el agua?",
    placeholder: "Escribe dos palabras...",
    answer: "Línea lateral",
    acceptedAnswers: ["linea lateral", "línea lateral", "la linea lateral", "la línea lateral"],
    explanation: "La línea lateral recorre ambos costados del pez y le ayuda a orientarse, localizar presas y evitar obstáculos incluso en aguas turbias."
  },
  {
    id: "1eso_bg_088",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_vertebrados",
    type: "short",
    question: "¿Qué estructura articulada interna que recorre la espalda y protege la médula espinal da nombre al grupo de los vertebrados?",
    placeholder: "Escribe dos palabras...",
    answer: "Columna vertebral",
    acceptedAnswers: ["columna vertebral", "la columna vertebral", "espina dorsal"],
    explanation: "La columna vertebral está formada por vértebras que sostienen el cuerpo, permiten flexibilidad y resguardan la médula espinal."
  },
  {
    id: "1eso_bg_089",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "En un hormiguero o una colmena de abejas existe una organización jerarquizada con reparto de funciones (reina, obreras y zánganos) e incluso diferencias anatómicas entre individuos de la misma especie. ¿Cómo se llama esta relación intraespecífica?",
    options: [
      "Parasitismo",
      "Depredación",
      "Asociación estatal (o sociedad)",
      "Comensalismo"
    ],
    correctIndex: 2,
    explanation: "En las asociaciones estatales los individuos de una misma especie se dividen el trabajo (reproducción, defensa, alimentación) formando sociedades muy organizadas."
  },
  {
    id: "1eso_bg_090",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "¿Qué relación interespecífica se establece entre una garrapata que se alimenta de sangre y el perro sobre el que vive, beneficiándose la primera y perjudicando al segundo?",
    options: [
      "Mutualismo",
      "Simbiosis",
      "Gregaria",
      "Parasitismo"
    ],
    correctIndex: 3,
    explanation: "En el parasitismo un organismo (parásito) obtiene alimento y cobijo a costa de otro (hospedador), causándole perjuicio sin buscar normalmente su muerte inmediata."
  },
  {
    id: "1eso_bg_091",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "En una cadena trófica terrestre (hierba → conejo → zorro → águila), ¿qué nivel trófico ocupa el conejo por alimentarse directamente de plantas?",
    options: [
      "Consumidor primario (herbívoro)",
      "Productor autótrofo",
      "Consumidor terciario",
      "Organismo descomponedor"
    ],
    correctIndex: 0,
    explanation: "Los herbívoros son consumidores primarios porque obtienen materia y energía directamente de los productores (plantas y algas)."
  },
  {
    id: "1eso_bg_092",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "test",
    question: "¿Cómo se comportan la materia y la energía a lo largo de un ecosistema?",
    options: [
      "La energía se recicla infinitamente y la materia desaparece en cada paso",
      "La materia recorre un ciclo cerrado (reciclada por descomponedores), mientras la energía fluye en un solo sentido y se disipa en parte como calor",
      "Ni la materia ni la energía pasan de unos seres vivos a otros",
      "Tanto la materia como la energía proceden del interior del núcleo terrestre"
    ],
    correctIndex: 1,
    explanation: "El ecosistema recibe energía solar continua que va disminuyendo de un nivel trófico al siguiente, mientras los elementos químicos se reciclan una y otra vez."
  },
  {
    id: "1eso_bg_093",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "short",
    question: "Como en la naturaleza un animal suele comer varias especies y ser presa de otras, varias cadenas tróficas se entrelazan formando una estructura más compleja. ¿Cómo se llama?",
    placeholder: "Escribe dos palabras...",
    answer: "Red trófica",
    acceptedAnswers: ["red trofica", "red trófica", "red alimentaria", "trama trofica", "trama trófica"],
    explanation: "Una red trófica representa de forma realista el conjunto de relaciones alimentarias interconectadas dentro de un ecosistema."
  },
  {
    id: "1eso_bg_094",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_ecosistemas",
    type: "short",
    question: "En ecología, ¿cómo se denomina el conjunto de individuos de la MISMA especie que viven en un mismo territorio al mismo tiempo y pueden reproducirse entre sí?",
    placeholder: "Escribe el término...",
    answer: "Población",
    acceptedAnswers: ["poblacion", "población", "una poblacion", "una población"],
    explanation: "Una población reúne a todos los ejemplares de una misma especie en un hábitat; el conjunto de todas las poblaciones de distintas especies forma la biocenosis o comunidad."
  },
  {
    id: "1eso_bg_095",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Cómo se define el concepto de «desarrollo sostenible»?",
    options: [
      "Consumir los recursos naturales al máximo ritmo posible para enriquecer la industria actual",
      "Prohibir completamente el uso de agua, agricultura y energía eléctrica",
      "Satisfacer las necesidades actuales sin agotar los recursos ni comprometer el bienestar de las generaciones futuras",
      "Sustituir todos los bosques naturales por zonas asfaltadas"
    ],
    correctIndex: 2,
    explanation: "El desarrollo sostenible busca equilibrar progreso económico, bienestar social y protección ambiental a largo plazo."
  },
  {
    id: "1eso_bg_096",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Por qué la introducción de especies exóticas invasoras (como el mejillón cebra o el cangrejo rojo americano) constituye una seria amenaza para los ecosistemas españoles?",
    options: [
      "Porque aumentan automáticamente el número de especies endémicas locales",
      "Porque impiden la formación de nubes en la troposfera",
      "Porque solo viven en laboratorios cerrados",
      "Porque compiten por recursos, depredan o transmiten enfermedades a las especies autóctonas, llegando a desplazarlas"
    ],
    correctIndex: 3,
    explanation: "Sin depredadores naturales que controlen su expansión, las especies invasoras alteran gravemente el equilibrio de los ecosistemas nativos."
  },
  {
    id: "1eso_bg_097",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Qué sucedería en la Tierra si NO existiera el efecto invernadero natural de la atmósfera?",
    options: [
      "La temperatura media del planeta rondaría los −18 °C, dificultando la existencia de agua líquida y vida tal como la conocemos",
      "Los océanos hervirían de forma constante a 100 °C",
      "La gravedad terrestre desaparecería por completo",
      "El día duraría solamente seis horas"
    ],
    correctIndex: 0,
    explanation: "El efecto invernadero natural mantiene una temperatura media habitable (~15 °C); el problema actual es su intensificación excesiva por las emisiones humanas de gases de efecto invernadero."
  },
  {
    id: "1eso_bg_098",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "En la recogida selectiva de residuos urbanos en España, ¿en qué contenedor deben depositarse los envases de plástico, las latas metálicas y los briks?",
    options: [
      "En el contenedor azul",
      "En el contenedor amarillo",
      "En el iglú verde",
      "En el contenedor marrón"
    ],
    correctIndex: 1,
    explanation: "El contenedor amarillo recoge envases ligeros (plásticos, latas y briks); el azul es para papel y cartón, el verde para envases de vidrio y el marrón para restos orgánicos."
  },
  {
    id: "1eso_bg_099",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "test",
    question: "¿Qué evalúa el indicador ambiental conocido como «huella ecológica»?",
    options: [
      "La profundidad media de los océanos del hemisferio norte",
      "El número de parques nacionales que existen en un continente",
      "La superficie de tierra y mar productiva necesaria para producir los recursos que consumimos y absorber los residuos generados",
      "La velocidad a la que giran los aerogeneradores eólicos"
    ],
    correctIndex: 2,
    explanation: "La huella ecológica permite comparar nuestro impacto de consumo con la biocapacidad real del planeta para regenerar recursos y asimilar residuos."
  },
  {
    id: "1eso_bg_100",
    courseId: "1eso",
    subjectId: "biologia_geologia",
    topicId: "bg1_t3_sostenibilidad",
    type: "short",
    question: "¿Cómo se llama la desaparición definitiva de todos los miembros de una especie en el planeta?",
    placeholder: "Escribe el término...",
    answer: "Extinción",
    acceptedAnswers: ["extincion", "extinción", "la extincion", "la extinción"],
    explanation: "La extinción es un proceso irreversible que reduce la biodiversidad terrestre cuando muere el último ejemplar de una especie."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 1º ESO · PRIMERA LENGUA EXTRANJERA: INGLÉS (Ampliación 051–100)
  // =========================================================================
  {
    id: "1eso_en_051",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Use the Saxon genitive correctly: «This acoustic guitar belongs to my sister, so it is _____ guitar.»",
    options: ["my sister's", "my sisters", "the sister guitar", "my sister"],
    correctIndex: 0,
    explanation: "El genitivo sajón («'s») se añade al poseedor singular antes del objeto poseído: «my sister's guitar» («la guitarra de mi hermana»)."
  },
  {
    id: "1eso_en_052",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Fill in the negative form of «have got»: «David wants to ring his mum, but he _____ any battery left on his mobile phone.»",
    options: ["haven't got", "hasn't got", "doesn't got", "isn't got"],
    correctIndex: 1,
    explanation: "Con la 3.ª persona del singular («he, she, it») la forma negativa de «have got» es «hasn't got» («has not got»)."
  },
  {
    id: "1eso_en_053",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Select the right object pronoun: «Paula is very friendly and helpful. Everybody in our class likes _____.»",
    options: ["she", "hers", "her", "herself"],
    correctIndex: 2,
    explanation: "Después de un verbo («likes») o preposición se utiliza un pronombre objeto: el pronombre objeto correspondiente a «she» es «her»."
  },
  {
    id: "1eso_en_054",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "test",
    question: "Choose the demonstrative that fits a plural noun far away: «Look up at _____ colourful birds flying high over the distant hills!»",
    options: ["this", "that", "these", "those"],
    correctIndex: 3,
    explanation: "«Those» es el demostrativo plural utilizado para señalar seres u objetos que se encuentran lejos del hablante («aquellos pájaros»)."
  },
  {
    id: "1eso_en_055",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "short",
    question: "Supply the single missing question word used to ask about age: «_____ old is your grandfather?» «He is seventy-two.»",
    placeholder: "One question word...",
    answer: "How",
    acceptedAnswers: ["how"],
    explanation: "En inglés la edad se pregunta con la fórmula «How old + to be + sujeto?» (literalmente «¿Cuán mayor es...?»)."
  },
  {
    id: "1eso_en_056",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_tobe_havegot",
    type: "short",
    question: "Type the possessive adjective that matches the subject «we»: «We love living in Madrid because _____ city has amazing parks.»",
    placeholder: "Possessive adjective...",
    answer: "our",
    acceptedAnswers: ["our"],
    explanation: "El adjetivo posesivo correspondiente a la 1.ª persona del plural («we») es «our» («nuestro / nuestra / nuestros / nuestras»)."
  },
  {
    id: "1eso_en_057",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Pick the grammatically accurate negative verb: «Laura is vegetarian, so she _____ meat or fish.»",
    options: ["doesn't eat", "don't eat", "doesn't eats", "isn't eat"],
    correctIndex: 0,
    explanation: "En negativa de Present Simple con 3.ª persona singular se usa «doesn't» seguido del verbo principal en infinitivo sin «-s»: «doesn't eat»."
  },
  {
    id: "1eso_en_058",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Finish the dialogue with a natural short answer: «Do your parents work on Sundays?» «No, _____.»",
    options: ["they aren't", "they don't", "they doesn't", "we don't"],
    correctIndex: 1,
    explanation: "Las respuestas breves en Present Simple repiten el pronombre sujeto («they») y el auxiliar correspondiente («don't»)."
  },
  {
    id: "1eso_en_059",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "After verbs of preference like «love, like, hate», use the -ing form: «My younger brother hates _____ early on cold winter mornings.»",
    options: ["get up", "gets up", "getting up", "to getting up"],
    correctIndex: 2,
    explanation: "Los verbos «like, love, don't mind, hate» van seguidos habitualmente de un verbo en forma «-ing» («hates getting up»)."
  },
  {
    id: "1eso_en_060",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "test",
    question: "Apply the 3rd person singular spelling rules (-es): «After dinner, our cat always _____ cartoons on the sofa and _____ to bed at ten.»",
    options: ["watchs / gos", "watch / go", "watching / going", "watches / goes"],
    correctIndex: 3,
    explanation: "Los verbos terminados en «-ch, -sh, -ss, -x, -o» añaden «-es» en 3.ª persona singular del Present Simple: «watches» y «goes»."
  },
  {
    id: "1eso_en_061",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_present_simple",
    type: "short",
    question: "Insert «don't» or «doesn't» to make the sentence negative: «My cousins live in Valencia; they _____ live in Bilbao.»",
    placeholder: "don't or doesn't...",
    answer: "don't",
    acceptedAnswers: ["don't", "dont", "do not"],
    explanation: "Con el sujeto plural «they» se emplea el auxiliar negativo «don't» («do not»)."
  },
  {
    id: "1eso_en_062",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "Family relationships: «Your mother's sister is your _____.»",
    options: ["aunt", "niece", "uncle", "granddaughter"],
    correctIndex: 0,
    explanation: "«Aunt» significa «tía» (la hermana de tu madre o de tu padre), mientras que «uncle» es «tío» y «niece» es «sobrina»."
  },
  {
    id: "1eso_en_063",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "Telling the time: the clock shows 08:45. How do you express this time in British English?",
    options: [
      "It's a quarter past eight.",
      "It's a quarter to nine.",
      "It's half past eight.",
      "It's a quarter to eight."
    ],
    correctIndex: 1,
    explanation: "Cuando faltan quince minutos para la hora siguiente (08:45 = las nueve menos cuarto) se dice «a quarter to nine»."
  },
  {
    id: "1eso_en_064",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "Which classroom item in your pencil case do you use to draw straight lines and measure centimetres?",
    options: ["A rubber", "A sharpener", "A ruler", "A stapler"],
    correctIndex: 2,
    explanation: "«Ruler» significa «regla»; «rubber» es goma de borrar, «sharpener» sacapuntas y «stapler» grapadora."
  },
  {
    id: "1eso_en_065",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "test",
    question: "Pick the natural verb for this hygiene routine: «Before going to sleep every night, remember to _____ your teeth for two minutes.»",
    options: ["wash", "make", "do", "brush"],
    correctIndex: 3,
    explanation: "En inglés la colocación correcta para «cepillarse los dientes» es «brush your teeth» (o «clean your teeth»)."
  },
  {
    id: "1eso_en_066",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "short",
    question: "Kenji was born in Tokyo, Japan. Write his nationality in English.",
    placeholder: "Nationality...",
    answer: "Japanese",
    acceptedAnswers: ["japanese"],
    explanation: "El gentilicio de Japón («Japan») en inglés es «Japanese», y las nacionalidades se escriben siempre con mayúscula inicial."
  },
  {
    id: "1eso_en_067",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t1_vocab_basics",
    type: "short",
    question: "Spell the English day of the week that comes immediately after Tuesday and before Thursday.",
    placeholder: "Day of the week...",
    answer: "Wednesday",
    acceptedAnswers: ["wednesday"],
    explanation: "Miércoles se escribe «Wednesday» (con la letra «d» muda en la pronunciación habitual y mayúscula inicial)."
  },
  {
    id: "1eso_en_068",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Form the negative Present Continuous accurately: «We _____ video games right now; we are tidying our bedrooms.»",
    options: ["aren't playing", "don't playing", "isn't playing", "not playing"],
    correctIndex: 0,
    explanation: "La negativa del Present Continuous con «we» se construye con «aren't» («are not») + verbo en «-ing»: «aren't playing»."
  },
  {
    id: "1eso_en_069",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Which time expression signals a regular habit (Present Simple) rather than an action happening at the moment of speaking?",
    options: ["right now", "twice a week", "at the moment", "Look!"],
    correctIndex: 1,
    explanation: "«Twice a week» («dos veces por semana») expresa frecuencia habitual y se usa con Present Simple, mientras que las demás expresiones acompañan al Present Continuous."
  },
  {
    id: "1eso_en_070",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Pick the correct short answer: «Is your dog sleeping under the kitchen table?» «Yes, _____.»",
    options: ["it does", "it sleeping", "it is", "there is"],
    correctIndex: 2,
    explanation: "En respuestas cortas afirmativas del Present Continuous se utiliza el pronombre y la forma sin contraer de «to be»: «Yes, it is.»"
  },
  {
    id: "1eso_en_071",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "test",
    question: "Combine a stative verb and an ongoing action: «I _____ what you mean, so please keep talking while I _____ notes.»",
    options: [
      "am knowing / take",
      "am knowing / am taking",
      "knows / take",
      "know / am taking"
    ],
    correctIndex: 3,
    explanation: "«Know» es un verbo de estado (stative verb) y no se usa en continuo; «take notes» describe la acción en progreso en este instante («am taking»)."
  },
  {
    id: "1eso_en_072",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "short",
    question: "Apply the consonant-doubling rule to form the -ing verb for «stop»: «Look, the red bus is _____ right outside the station.»",
    placeholder: "Verb ending in -ing...",
    answer: "stopping",
    acceptedAnswers: ["stopping"],
    explanation: "Al ser un verbo monosílabo acabado en consonante + vocal + consonante («stop»), duplica la «p» antes de añadir «-ing»: «stopping»."
  },
  {
    id: "1eso_en_073",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_present_continuous",
    type: "short",
    question: "Fill the blank with two words (Present Continuous of «read»): «At the moment, Sofía _____ an exciting mystery novel in the garden.»",
    placeholder: "Two words...",
    answer: "is reading",
    acceptedAnswers: ["is reading", "'s reading"],
    explanation: "Con «Sofía» (she) el Present Continuous se forma con «is» + gerundio: «is reading»."
  },
  {
    id: "1eso_en_074",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Choose the right indefinite articles («a» or «an»): «In my backpack I always carry _____ orange and _____ cheese sandwich.»",
    options: ["an / a", "a / an", "a / a", "an / an"],
    correctIndex: 0,
    explanation: "Se usa «an» delante de sonido vocálico («an orange») y «a» delante de sonido consonántico («a cheese sandwich»)."
  },
  {
    id: "1eso_en_075",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "Match countable plural and uncountable nouns in negative sentences: «I'm afraid _____ spare chairs in the room, and _____ cold water in the jug.»",
    options: [
      "there isn't any / there aren't any",
      "there aren't any / there isn't any",
      "there aren't some / there isn't some",
      "there isn't some / there aren't some"
    ],
    correctIndex: 1,
    explanation: "«Chairs» es contable plural («there aren't any»), mientras que «water» es incontable y concuerda en singular («there isn't any»)."
  },
  {
    id: "1eso_en_076",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "test",
    question: "When you politely offer food or drink to a guest, which question uses «some» naturally?",
    options: [
      "Would you like a orange juices?",
      "Do you have much biscuits?",
      "Would you like some orange juice?",
      "Are there any orange juice?"
    ],
    correctIndex: 2,
    explanation: "Aunque en preguntas generales se usa «any», en ofrecimientos y peticiones corteses («Would you like...?», «Can I have...?») se emplea «some»."
  },
  {
    id: "1eso_en_077",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "short",
    question: "Type «a» or «an» to complete the sentence: «Take _____ umbrella with you because the sky is completely grey.»",
    placeholder: "a or an...",
    answer: "an",
    acceptedAnswers: ["an"],
    explanation: "«Umbrella» comienza por sonido vocálico (/ʌ/), por lo que necesita el artículo indeterminado «an»."
  },
  {
    id: "1eso_en_078",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_quantifiers",
    type: "short",
    question: "Give the irregular plural noun for «child»: «There is one child in the pool, and three _____ on the grass.»",
    placeholder: "Plural of child...",
    answer: "children",
    acceptedAnswers: ["children"],
    explanation: "«Child» tiene un plural irregular en inglés: «children» (nunca *childs)."
  },
  {
    id: "1eso_en_079",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Express a strong safety rule: «Before crossing a busy road, pedestrians _____ always look both ways.»",
    options: ["mustn't", "can't", "doesn't must", "must"],
    correctIndex: 3,
    explanation: "El verbo modal «must» expresa obligación o norma importante y va seguido de infinitivo sin «to» («must look»)."
  },
  {
    id: "1eso_en_080",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Express ability and inability accurately: «Penguins have wings, so they _____ fly through the air; however, they _____ swim remarkably fast.»",
    options: ["can't / can", "can / can't", "must / mustn't", "can't to / can to"],
    correctIndex: 0,
    explanation: "«Can» expresa capacidad («pueden nadar») y «can't» incapacidad («no pueden volar»), siempre sin «to» delante del verbo principal."
  },
  {
    id: "1eso_en_081",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Apply comparative spelling rules for «big» and «heavy»: «An African elephant is much _____ and _____ than a lion.»",
    options: [
      "biger / heavyer",
      "bigger / heavier",
      "more big / more heavy",
      "biggest / heaviest"
    ],
    correctIndex: 1,
    explanation: "«Big» duplica la consonante final («bigger») y «heavy» cambia la «-y» precedida de consonante por «-ier» («heavier»)."
  },
  {
    id: "1eso_en_082",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "test",
    question: "Form the superlative of a long adjective («exciting»): «In my opinion, scuba diving is _____ water sport in the world.»",
    options: [
      "the excitingest",
      "more exciting than",
      "the most exciting",
      "most exciting"
    ],
    correctIndex: 2,
    explanation: "Los adjetivos largos forman el superlativo anteponiendo «the most»: «the most exciting» («el más emocionante»)."
  },
  {
    id: "1eso_en_083",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t2_modals_comparatives",
    type: "short",
    question: "Fill the blank with two words using the superlative of «good»: «Elena got full marks; her science project is _____ in the entire school.»",
    placeholder: "Two words...",
    answer: "the best",
    acceptedAnswers: ["the best", "best"],
    explanation: "El adjetivo irregular «good» tiene como comparativo «better» y como superlativo «the best» («el mejor»)."
  },
  {
    id: "1eso_en_084",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Choose the irregular Past Simple forms of «see» and «buy»: «Last Saturday we _____ a brilliant documentary and _____ some popcorn.»",
    options: ["seed / buyed", "seen / bought", "saw / buyed", "saw / bought"],
    correctIndex: 3,
    explanation: "En Past Simple los verbos irregulares «see» y «buy» se transforman en «saw» y «bought»."
  },
  {
    id: "1eso_en_085",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Use «there was / there were» to describe the past: «Fifty years ago, _____ only one tiny bakery in this village, and _____ no supermarkets.»",
    options: [
      "there was / there were",
      "there were / there was",
      "there is / there are",
      "it was / they were"
    ],
    correctIndex: 0,
    explanation: "En pasado se emplea «there was» con sustantivos singulares («one tiny bakery») y «there were» con plurales («supermarkets»)."
  },
  {
    id: "1eso_en_086",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "test",
    question: "Pick the Past Simple time word that means «hace» in Spanish: «My grandparents moved to Madrid thirty years _____.»",
    options: ["last", "ago", "yesterday", "before"],
    correctIndex: 1,
    explanation: "La palabra «ago» se coloca al final del periodo de tiempo para expresar «hace treinta años» («thirty years ago»)."
  },
  {
    id: "1eso_en_087",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "short",
    question: "Put the irregular verb «write» into the Past Simple (one word): «Miguel de Cervantes _____ Don Quixote over four centuries ago.»",
    placeholder: "Past Simple of write...",
    answer: "wrote",
    acceptedAnswers: ["wrote"],
    explanation: "El Past Simple del verbo irregular «write» es «wrote» (participio: «written»)."
  },
  {
    id: "1eso_en_088",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_past_simple",
    type: "short",
    question: "Give the negative Past Simple form of «to be» for a plural subject (contracted or full): «The village shops _____ open on Sunday afternoon.»",
    placeholder: "weren't or were not...",
    answer: "weren't",
    acceptedAnswers: ["weren't", "werent", "were not"],
    explanation: "Con un sujeto plural («The village shops» = they), el pasado negativo de «to be» es «weren't» («were not»)."
  },
  {
    id: "1eso_en_089",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Express a spontaneous offer made at the moment of speaking: «—This suitcase is really heavy! —Don't worry, I _____ carry it upstairs for you.»",
    options: ["am carrying", "carried", "'ll", "going to"],
    correctIndex: 2,
    explanation: "Para decisiones espontáneas u ofrecimientos en el momento de hablar se utiliza «will» (contraído habitualmente como «'ll»)."
  },
  {
    id: "1eso_en_090",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Make a prediction based on clear visible evidence right now: «Look at those black snow clouds and the freezing wind! It _____ snow very soon.»",
    options: ["won't", "goes to", "are going to", "is going to"],
    correctIndex: 3,
    explanation: "Cuando existe una evidencia visible en el presente se emplea «be going to» («It is going to snow»)."
  },
  {
    id: "1eso_en_091",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Build the negative future plan: «Pablo hurt his ankle yesterday, so he _____ play in Saturday's basketball final.»",
    options: ["isn't going to", "aren't going to", "doesn't going to", "not going to"],
    correctIndex: 0,
    explanation: "Con «he» la forma negativa de «be going to» es «isn't going to» seguida del infinitivo («play»)."
  },
  {
    id: "1eso_en_092",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Select the matching question and negative short answer with «will»: «_____ robots completely replace teachers by 2050?» «No, they _____.»",
    options: ["Do / don't", "Will / won't", "Are / aren't", "Will / willn't"],
    correctIndex: 1,
    explanation: "Las preguntas con «will» invierten auxiliar y sujeto («Will robots...?») y la respuesta breve negativa usa «won't» («No, they won't»)."
  },
  {
    id: "1eso_en_093",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "test",
    question: "Which sentence correctly expresses an already arranged holiday plan for next month?",
    options: [
      "We going to fly to Rome on 12th July.",
      "We are going fly to Rome on 12th July.",
      "We are going to fly to Rome on 12th July.",
      "We is going to flying to Rome on 12th July."
    ],
    correctIndex: 2,
    explanation: "La estructura «be going to» requiere el verbo «to be» conjugado («are») + «going to» + verbo en infinitivo («fly»)."
  },
  {
    id: "1eso_en_094",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_future",
    type: "short",
    question: "Finish the affirmative short answer with two words: «Are your cousins going to stay at a campsite this summer?» «Yes, _____.»",
    placeholder: "Two words...",
    answer: "they are",
    acceptedAnswers: ["they are"],
    explanation: "Para responder brevemente de forma afirmativa a «Are your cousins going to...?» se utiliza el pronombre plural «they» y «are» sin contraer: «Yes, they are.»"
  },
  {
    id: "1eso_en_095",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Pick the preposition of time used before months and seasons: «In Spain, secondary schools normally close for summer holidays _____ July and August.»",
    options: ["on", "at", "to", "in"],
    correctIndex: 3,
    explanation: "En inglés se utiliza «in» delante de meses («in July»), estaciones («in summer») y años («in 2026»)."
  },
  {
    id: "1eso_en_096",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Drivers must switch on their lights and drive slowly because thick grey mist covers the road and you can barely see ahead. The weather is very:",
    options: ["foggy", "sunny", "boiling", "dry"],
    correctIndex: 0,
    explanation: "«Foggy» significa «con niebla» (procede de «fog», niebla)."
  },
  {
    id: "1eso_en_097",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Places in town: which shop sells freshly baked bread, rolls, and cakes every morning?",
    options: ["The chemist's", "The baker's", "The newsagent's", "The butcher's"],
    correctIndex: 1,
    explanation: "«The baker's» (o «bakery») es la panadería; «chemist's» es farmacia, «newsagent's» quiosco y «butcher's» carnicería."
  },
  {
    id: "1eso_en_098",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "test",
    question: "Holiday vocabulary: what official identity booklet containing your photograph do you need to board an international flight outside Europe?",
    options: ["A postcard", "A guidebook", "A passport", "A rucksack"],
    correctIndex: 2,
    explanation: "«Passport» («pasaporte») es el documento oficial requerido para viajar a países fuera del espacio Schengen."
  },
  {
    id: "1eso_en_099",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "short",
    question: "What single preposition of place means the exact opposite of «in front of» (as in «The quiet garden is _____ the house»)?",
    placeholder: "One preposition...",
    answer: "behind",
    acceptedAnswers: ["behind"],
    explanation: "«Behind» significa «detrás de», lo opuesto a «in front of» («delante de»)."
  },
  {
    id: "1eso_en_100",
    courseId: "1eso",
    subjectId: "ingles",
    topicId: "en1_t3_vocab_travel",
    type: "short",
    question: "After summer ends in September, leaves turn orange and drop from the trees. Write the name of this season in English.",
    placeholder: "Name of the season...",
    answer: "autumn",
    acceptedAnswers: ["autumn", "fall"],
    explanation: "«Autumn» es la palabra habitual en inglés británico para «otoño» (en inglés estadounidense también se utiliza «fall»)."
  }
);
