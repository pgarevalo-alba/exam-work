/**
 * EXAM-WORK · Banco completo de preguntas de 3º ESO (Comunidad de Madrid · LOMLOE)
 *
 * 400 preguntas originales y rigurosas repartidas equitativamente en las 8 materias
 * obligatorias de 3º ESO (50 preguntas por asignatura: 35 tipo test y 15 de respuesta corta):
 * Lengua Castellana y Literatura, Matemáticas, Geografía, Historia, Biología y Geología,
 * Física y Química, Primera Lengua Extranjera (Inglés) y Tecnología y Digitalización.
 */
window.EXAM_WORK_QUESTIONS = window.EXAM_WORK_QUESTIONS || [];

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · LENGUA CASTELLANA Y LITERATURA (50 preguntas)
  // =========================================================================
  {
    id: "3eso_len_001",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Qué valor gramatical tiene el pronombre «se» en la oración «Se venden entradas para el concierto en la taquilla»?",
    options: [
      "Marca de pasiva refleja",
      "Marca de impersonalidad",
      "Pronombre reflexivo con función de CD",
      "Variante del pronombre «le» (CI)"
    ],
    correctIndex: 0,
    explanation: "«Entradas para el concierto» concuerda en plural con el verbo «venden» y recibe la acción, por lo que es el sujeto paciente de una oración pasiva refleja."
  },
  {
    id: "3eso_len_002",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "En la oración «Se lo devolví ayer por la mañana», ¿qué tipo de «se» aparece?",
    options: [
      "Pronombre recíproco",
      "Variante de «le/les» en función de complemento indirecto",
      "Morfema de verbo pronominal",
      "Dativo ético o de interés"
    ],
    correctIndex: 1,
    explanation: "Cuando el pronombre de CI «le/les» precede a un CD de tercera persona («lo, la, los, las»), se transforma en «se» para evitar la cacofonía (*le lo devolví)."
  },
  {
    id: "3eso_len_003",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Por qué la oración «En aquel pueblo se vive con mucha tranquilidad» es impersonal refleja?",
    options: [
      "Porque lleva un complemento directo de persona con la preposición «a»",
      "Porque el verbo está en tercera persona del singular y no admite sujeto léxico",
      "Porque tiene un sujeto paciente que concuerda con el verbo",
      "Porque el verbo «vivir» es siempre defectivo"
    ],
    correctIndex: 1,
    explanation: "En las impersonales reflejas el verbo inmovilizado en 3.ª persona del singular carece de sujeto gramatical y «se» bloquea la aparición de un agente concreto."
  },
  {
    id: "3eso_len_004",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "short",
    question: "En la oración «Siempre se acuerda de sus años de instituto», ¿qué complemento verbal es «de sus años de instituto»? (Puedes escribir el nombre o las siglas).",
    placeholder: "Ej.: Complemento de régimen / CRV",
    answer: "Complemento de régimen",
    acceptedAnswers: [
      "complemento de regimen",
      "complemento de régimen",
      "complemento de regimen verbal",
      "complemento de régimen verbal",
      "crv",
      "cr",
      "c. reg.",
      "suplemento"
    ],
    explanation: "El verbo pronominal «acordarse» exige necesariamente la preposición «de» para completar su significado, por lo que «de sus años de instituto» es un complemento de régimen verbal (CRV)."
  },
  {
    id: "3eso_len_005",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "Analiza el valor de «se» en «Los dos amigos se abrazaron al reencontrarse en la estación»:",
    options: [
      "Pronombre recíproco con función de complemento directo",
      "Pronombre recíproco con función de complemento indirecto",
      "Pronombre reflexivo con función de complemento directo",
      "Marca de pasiva refleja"
    ],
    correctIndex: 0,
    explanation: "La acción se realiza mutuamente (el uno abraza al otro) y el verbo «abrazar» es transitivo sin otro CD en la oración, de modo que «se» es pronombre recíproco en función de CD."
  },
  {
    id: "3eso_len_006",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "En la oración «Los excursionistas regresaron agotados de la sierra», ¿qué función desempeña el adjetivo «agotados»?",
    options: [
      "Atributo",
      "Complemento circunstancial de modo",
      "Complemento predicativo del sujeto",
      "Complemento agente"
    ],
    correctIndex: 2,
    explanation: "«Agotados» acompaña a un verbo predicativo («regresaron») y concuerda en género y número con el sujeto («los excursionistas»), lo que define al complemento predicativo."
  },
  {
    id: "3eso_len_007",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "short",
    question: "¿Qué función sintáctica desempeña «muy interesante» en la oración «El documental histórico pareció muy interesante al público»?",
    placeholder: "Escribe el nombre de la función...",
    answer: "Atributo",
    acceptedAnswers: ["atributo", "atr", "atr."],
    explanation: "Con el verbo copulativo «parecer», el sintagma adjetival «muy interesante» concuerda con el sujeto y puede sustituirse por el pronombre neutro «lo» («se lo pareció»), por lo que es atributo."
  },
  {
    id: "3eso_len_008",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Cuál de las siguientes oraciones es una pasiva perifrástica con complemento agente?",
    options: [
      "La novela se publicó en varias ediciones sucesivas.",
      "El puente se cruzó rápidamente al amanecer.",
      "El cuadro fue restaurado por dos especialistas del museo.",
      "Los bomberos extinguieron el incendio en dos horas."
    ],
    correctIndex: 2,
    explanation: "La pasiva perifrástica se construye con «ser + participio» («fue restaurado») y admite un complemento agente introducido por la preposición «por» («por dos especialistas del museo»)."
  },
  {
    id: "3eso_len_009",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué son las jarchas, consideradas las primeras manifestaciones de la lírica romance en la península ibérica?",
    options: [
      "Poemas épicos en gallego-portugués sobre batallas fronterizas",
      "Breves cancioncillas amorosas en mozárabe colocadas al final de las moaxajas árabes o hebreas",
      "Composiciones didácticas escritas por clérigos en cuaderna vía",
      "Debates alegóricos en prosa entre el alma y el cuerpo"
    ],
    correctIndex: 1,
    explanation: "Documentadas desde el siglo XI, las jarchas son breves estrofas de queja amorosa en boca de una mujer escritas en lengua mozárabe que cerraban poemas cultos llamados moaxajas."
  },
  {
    id: "3eso_len_010",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿En qué tres partes o cantares se divide el «Cantar de Mio Cid»?",
    options: [
      "Cantar del Destierro, Cantar de las Bodas y Cantar de la Afrenta de Corpes",
      "Cantar de la Batalla, Cantar de Valencia y Cantar de la Muerte",
      "Cantar del Honor, Cantar de los Infantes y Cantar de Castilla",
      "Cantar de Vivar, Cantar de Burgos y Cantar de Toledo"
    ],
    correctIndex: 0,
    explanation: "La trama del «Cantar de Mio Cid» articula la doble pérdida y recuperación de la honra del héroe en tres partes: el Destierro, las Bodas y la Afrenta de Corpes."
  },
  {
    id: "3eso_len_011",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "short",
    question: "¿Cómo se llama la estrofa de cuatro versos alejandrinos monorrimos con rima consonante (14A 14A 14A 14A) propia del mester de clerecía?",
    placeholder: "Nombre de la estrofa...",
    answer: "Cuaderna vía",
    acceptedAnswers: ["cuaderna via", "cuaderna vía", "la cuaderna via", "la cuaderna vía", "tetrastrofo monorrimo", "tetrástrofo monorrimo"],
    explanation: "Los autores cultos del mester de clerecía (siglos XIII y XIV) emplearon la cuaderna vía o tetrástrofo monorrimo como muestra de rigor métrico frente a la irregularidad juglaresca."
  },
  {
    id: "3eso_len_012",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué poeta riojano del siglo XIII, primer autor de nombre conocido en lengua castellana, escribió los «Milagros de Nuestra Señora»?",
    options: [
      "Don Juan Manuel",
      "Gonzalo de Berceo",
      "El Marqués de Santillana",
      "Alfonso X el Sabio"
    ],
    correctIndex: 1,
    explanation: "Gonzalo de Berceo, vinculado al monasterio de San Millán de la Cogolla, compuso los «Milagros de Nuestra Señora», colección de veinticinco relatos en cuaderna vía dedicados a la Virgen."
  },
  {
    id: "3eso_len_013",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Cuál es la estructura habitual de cada uno de los cincuenta y un cuentos de «El Conde Lucanor», de don Juan Manuel?",
    options: [
      "Un poema lírico seguido de una carta amorosa",
      "Una consulta del conde, un cuento ejemplar narrado por su consejero Patronio, la aplicación al caso y una moraleja en verso",
      "Un diálogo cómico entre criados y un monólogo trágico final",
      "Una crónica histórica sobre la conquista de Sevilla sin intención moral"
    ],
    correctIndex: 1,
    explanation: "Don Juan Manuel sigue un riguroso esquema didáctico en los exempla de «El Conde Lucanor» para instruir a los nobles en el buen gobierno y la prudencia."
  },
  {
    id: "3eso_len_014",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "short",
    question: "¿Quién escribió el «Libro de buen amor», obra maestra del mester de clerecía del siglo XIV?",
    placeholder: "Nombre o título del autor...",
    answer: "Juan Ruiz, Arcipreste de Hita",
    acceptedAnswers: ["juan ruiz", "arcipreste de hita", "el arcipreste de hita", "juan ruiz, arcipreste de hita", "juan ruiz arcipreste de hita"],
    explanation: "Juan Ruiz, Arcipreste de Hita, compuso el «Libro de buen amor», donde combina episodios amorosos autobiográficos ficticios, fábulas, serranillas y sátira social con ambigüedad intencionada."
  },
  {
    id: "3eso_len_015",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué rasgo métrico y temático caracteriza las «Coplas por la muerte de su padre» de Jorge Manrique?",
    options: [
      "Están escritas en sonetos y celebran exclusivamente el amor cortés",
      "Emplean coplas de pie quebrado y reflexionan sobre la fugacidad de la vida, la igualdad ante la muerte y la fama",
      "Utilizan romances octosílabos para narrar batallas contra el Imperio otomano",
      "Están redactadas en prosa latina como tratado teológico"
    ],
    correctIndex: 1,
    explanation: "Manrique emplea la copla de pie quebrado (8a 8b 4c 8a 8b 4c...) en una elegía que une el tópico del «tempus fugit» y del «ubi sunt?» con la exaltación serena de su padre don Rodrigo."
  },
  {
    id: "3eso_len_016",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Por qué se considera «La Celestina» (1499), de Fernando de Rojas, una obra de transición entre la Edad Media y el Renacimiento?",
    options: [
      "Porque está escrita mitad en verso latino y mitad en catalán",
      "Porque une una intención moralizante medieval con personajes individualizados movidos por pasiones terrenales, codicia y deseo",
      "Porque relata la conquista de América desde el punto de vista de un caballero feudal",
      "Porque elimina por completo los personajes populares y los criados"
    ],
    correctIndex: 1,
    explanation: "«La Celestina» refleja la crisis de los valores feudales: criados y señores persiguen el placer y el dinero sin frenos, lo que desencadena la tragedia final con una advertencia moral."
  },
  {
    id: "3eso_len_017",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "short",
    question: "¿Cómo se llaman los dos jóvenes enamorados protagonistas de «La Celestina»?",
    placeholder: "Nombre y nombre...",
    answer: "Calisto y Melibea",
    acceptedAnswers: ["calisto y melibea", "melibea y calisto"],
    explanation: "El título original de la obra de Fernando de Rojas es precisamente «Comedia» (y luego «Tragicomedia») «de Calisto y Melibea», aunque el personaje de la alcahueta Celestina acabó dándole nombre popular."
  },
  {
    id: "3eso_len_018",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Qué cambio de mentalidad define al Humanismo y al Renacimiento frente a la Edad Media?",
    options: [
      "El paso del antropocentrismo al teocentrismo absoluto",
      "El paso del teocentrismo medieval al antropocentrismo y la valoración de la cultura clásica grecolatina",
      "El rechazo completo de la naturaleza y de la razón humana",
      "La prohibición de escribir literatura en lenguas vernáculas"
    ],
    correctIndex: 1,
    explanation: "El Humanismo sitúa al ser humano y su razón en el centro del universo (antropocentrismo) y recupera los modelos estéticos y filosóficos de Grecia y Roma."
  },
  {
    id: "3eso_len_019",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Qué verso y estrofas de origen italiano adaptaron con éxito Juan Boscán y Garcilaso de la Vega a la poesía castellana?",
    options: [
      "El verso alejandrino y la cuaderna vía",
      "El verso endecasílabo y estrofas como el soneto, la lira y la octava real",
      "El verso hexadecasílabo y el romance épico",
      "El verso decasílabo y la seguidilla"
    ],
    correctIndex: 1,
    explanation: "Garcilaso de la Vega consolidó en castellano el ritmo del endecasílabo italiano (y su combinación con el heptasílabo) en sonetos, canciones, églogas y liras."
  },
  {
    id: "3eso_len_020",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "short",
    question: "¿Qué expresión latina designa el tópico renacentista que invita a disfrutar de la juventud y el presente antes de que el tiempo los marchite (como en el soneto XXIII de Garcilaso)?",
    placeholder: "Dos palabras en latín...",
    answer: "Carpe diem",
    acceptedAnswers: ["carpe diem"],
    explanation: "Tomado del poeta romano Horacio, «carpe diem» («aprovecha el día») anima a gozar de la belleza juvenil antes de que llegue la vejez."
  },
  {
    id: "3eso_len_021",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "En las «Églogas» de Garcilaso de la Vega, ¿quiénes protagonizan los lamentos amorosos en medio de una naturaleza idealizada («locus amoenus»)?",
    options: [
      "Caballeros cruzados que regresan de Jerusalén",
      "Pastores cultos y refinados como Salicio y Nemoroso",
      "Pícaros que recorren las calles de Salamanca y Toledo",
      "Reyes medievales en conflicto por la sucesión"
    ],
    correctIndex: 1,
    explanation: "Siguiendo a Virgilio y Sannazaro, las églogas presentan a pastores estilizados (trasuntos del propio poeta) que expresan su dolor por el desdén o la muerte de la amada."
  },
  {
    id: "3eso_len_022",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Qué diferencia fundamental existe entre la literatura ascética y la mística en el segundo Renacimiento español?",
    options: [
      "La ascética trata de política y la mística únicamente de mitología pagana",
      "La ascética se centra en el esfuerzo moral por purificar el alma, mientras que la mística intenta expresar la unión inefable del alma con Dios",
      "La ascética se escribe solo en prosa y la mística solo en teatro",
      "La ascética pertenece al Barroco y la mística a la Edad Media"
    ],
    correctIndex: 1,
    explanation: "Autores ascéticos como fray Luis de León buscan la paz espiritual mediante la virtud, mientras que místicos como san Juan de la Cruz y santa Teresa describen la unión extática con la divinidad."
  },
  {
    id: "3eso_len_023",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "short",
    question: "¿Cómo se llama la estrofa de cinco versos heptasílabos y endecasílabos (7a 11B 7a 7b 11B) que empleó fray Luis de León en su «Oda a la vida retirada»?",
    placeholder: "Nombre de la estrofa...",
    answer: "Lira",
    acceptedAnswers: ["lira", "la lira"],
    explanation: "La lira debe su nombre al primer verso de la Canción V de Garcilaso («Si de mi baja lira...») y fue la estrofa predilecta de fray Luis de León y san Juan de la Cruz."
  },
  {
    id: "3eso_len_024",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Cuál de los siguientes rasgos NO corresponde a la novela picaresca inaugurada por «El Lazarillo de Tormes» (1554)?",
    options: [
      "Narración autobiográfica ficticia en primera persona",
      "Protagonista de origen humilde que actúa como antihéroe para sobrevivir",
      "Idealización caballeresca y escenarios fantásticos llenos de magos",
      "Crítica irónica a la hipocresía y a los estamentos sociales de la época"
    ],
    correctIndex: 2,
    explanation: "La novela picaresca introduce el realismo moderno frente a la idealización de los libros de caballerías o las novelas pastoriles, retratando el hambre y el engaño cotidiano."
  },
  {
    id: "3eso_len_025",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "En el Tratado I de «El Lazarillo de Tormes», ¿qué episodio marca el despertar definitivo de Lázaro a la malicia del mundo?",
    options: [
      "El golpe contra el toro de piedra a la salida de Salamanca propinado por el ciego",
      "El robo de las monedas del arca del clérigo de Maqueda",
      "El servicio al escudero arruinado en Toledo",
      "El nombramiento como pregonero de vinos"
    ],
    correctIndex: 0,
    explanation: "Al estrellar su cabeza contra el toro de piedra del puente de Salamanca, el ciego enseña brutalmente a Lázaro que «el mozo del ciego un punto ha de saber más que el diablo»."
  },
  {
    id: "3eso_len_026",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "short",
    question: "¿A qué destinatario ficticio dirige Lázaro su carta autobiográfica para explicar «el caso» en «El Lazarillo de Tormes»?",
    placeholder: "Tratamiento del destinatario...",
    answer: "Vuestra Merced",
    acceptedAnswers: ["vuestra merced", "a vuestra merced"],
    explanation: "La novela adopta la forma de una epístola dirigida a un superior llamado «Vuestra Merced», que ha pedido a Lázaro explicaciones sobre las habladurías en torno a su matrimonio."
  },
  {
    id: "3eso_len_027",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿En qué años se publicaron respectivamente la Primera y la Segunda Parte de «El ingenioso hidalgo don Quijote de la Mancha»?",
    options: [
      "1554 y 1565",
      "1605 y 1615",
      "1610 y 1620",
      "1599 y 1616"
    ],
    correctIndex: 1,
    explanation: "Miguel de Cervantes publicó la Primera Parte en 1605 (en la imprenta madrileña de Juan de la Cuesta) y la Segunda Parte diez años después, en 1615."
  },
  {
    id: "3eso_len_028",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Qué propósito explícito declara Cervantes en el prólogo y al final del «Quijote»?",
    options: [
      "Escribir una biografía rigurosa del rey Felipe III",
      "Poner en aborrecimiento y parodiar los inverosímiles libros de caballerías",
      "Traducir al castellano las tragedias griegas de Sófocles",
      "Defender el estilo oscuro del culteranismo barroco"
    ],
    correctIndex: 1,
    explanation: "Aunque la obra supera con creces ese objetivo inicial para convertirse en la primera novela moderna, Cervantes parte de la parodia de los libros de caballerías."
  },
  {
    id: "3eso_len_029",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "short",
    question: "¿Cuál es el nombre verdadero que recupera don Quijote al recobrar la cordura antes de morir?",
    placeholder: "Nombre y apellido...",
    answer: "Alonso Quijano",
    acceptedAnswers: ["alonso quijano", "alonso quijano el bueno"],
    explanation: "Tras ser derrotado por el Caballero de la Blanca Luna y volver a su aldea, el protagonista abjura de los libros de caballerías y muere como Alonso Quijano «el Bueno»."
  },
  {
    id: "3eso_len_030",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Qué fenómeno resume la evolución psicológica de los dos protagonistas a lo largo del «Quijote»?",
    options: [
      "Ambos personajes permanecen completamente planos e idénticos de principio a fin",
      "La quijotización de Sancho (que adopta ideales caballerescos) y la sanchificación de don Quijote (que percibe la realidad con mayor lucidez)",
      "La transformación de don Quijote en un rey poderoso y de Sancho en un ermitaño",
      "La desaparición de Sancho al comienzo de la Segunda Parte"
    ],
    correctIndex: 1,
    explanation: "A través del diálogo constante, ambos se influyen mutuamente: Sancho muestra sabiduría e idealismo al gobernar la ínsula Barataria, mientras don Quijote se desengaña progresivamente."
  },
  {
    id: "3eso_len_031",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Qué acontecimiento editorial de 1614 impulsó a Cervantes a acelerar la Segunda Parte y cambiar el rumbo de don Quijote hacia Barcelona en lugar de Zaragoza?",
    options: [
      "La publicación de una continuación falsa o apócrifa firmada por Alonso Fernández de Avellaneda",
      "La prohibición real de imprimir novelas en Castilla",
      "El incendio de la imprenta de Juan de la Cuesta",
      "La traducción del Quijote al japonés"
    ],
    correctIndex: 0,
    explanation: "Cervantes incorporó el «Quijote de Avellaneda» dentro de su propia ficción para desacreditarlo y demostró la autenticidad de su héroe llevándolo a Barcelona y narrando su muerte."
  },
  {
    id: "3eso_len_032",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Quién es Cide Hamete Benengeli dentro del juego narrativo del «Quijote»?",
    options: [
      "El gigante con el que don Quijote lucha en los molinos de viento",
      "El supuesto historiador arábigo autor de los manuscritos que Cervantes finge mandar traducir",
      "El barbero del pueblo que quema los libros del protagonista",
      "El duque que acoge a don Quijote y a Sancho en Aragón"
    ],
    correctIndex: 1,
    explanation: "Con el recurso del manuscrito encontrado de Cide Hamete Benengeli, Cervantes multiplica los narradores y crea un magistral juego de perspectivismo e ironía."
  },
  {
    id: "3eso_len_033",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "short",
    question: "¿Con qué nombre caballeresco bautiza don Quijote a la labradora Aldonza Lorenzo para convertirla en la dama de sus pensamientos?",
    placeholder: "Nombre de la dama...",
    answer: "Dulcinea del Toboso",
    acceptedAnswers: ["dulcinea", "dulcinea del toboso"],
    explanation: "Todo caballero andante necesitaba una dama a quien ofrecer sus hazañas, así que don Quijote transfigura a Aldonza Lorenzo en la incomparable Dulcinea del Toboso."
  },
  {
    id: "3eso_len_034",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "Además del «Quijote», ¿qué célebre colección de doce relatos breves publicó Cervantes en 1613, incluyendo títulos como «Rinconete y Cortadillo» y «La gitanilla»?",
    options: [
      "Novelas ejemplares",
      "Los sueños",
      "Fuenteovejuna",
      "El Criticón"
    ],
    correctIndex: 0,
    explanation: "Con las «Novelas ejemplares» (1613), Cervantes fue el primero en cultivar en castellano la novela corta de inspiración italiana con originalidad y profundidad moral."
  },
  {
    id: "3eso_len_035",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué actitud vital y estética caracteriza a la literatura española del Barroco en el siglo XVII?",
    options: [
      "El optimismo vitalista y la búsqueda de sencillez equilibrada",
      "El desengaño, el pesimismo ante la crisis histórica, los contrastes violentos y la complejidad formal",
      "La imitación fría de normas racionales ilustradas",
      "El predominio absoluto de la épica juglaresca oral"
    ],
    correctIndex: 1,
    explanation: "La decadencia política y económica del siglo XVII impulsó una estética basada en el desengaño, el paso inexorable del tiempo, el claroscuro y la exhibición del ingenio."
  },
  {
    id: "3eso_len_036",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué rasgos estilísticos definen al culteranismo de Luis de Góngora en poemas como «Soledades» y la «Fábula de Polifemo y Galatea»?",
    options: [
      "Lenguaje coloquial, ausencia de metáforas y brevedad periodística",
      "Uso abundante de cultismos latinos, hipérbatos complejos, alusiones mitológicas y metáforas sensoriales",
      "Exclusivo empleo del verso libre sin rima",
      "Predominio de refranes populares y moralejas infantiles"
    ],
    correctIndex: 1,
    explanation: "El culteranismo persigue la belleza sensorial y aristocrática del lenguaje mediante una sintaxis latinizante y una riqueza léxica y metafórica extraordinaria."
  },
  {
    id: "3eso_len_037",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "short",
    question: "¿Cómo se llama la corriente literaria barroca encabezada por Francisco de Quevedo que se basa en la agudeza de ingenio, los juegos de palabras y la densidad conceptual?",
    placeholder: "Nombre de la corriente...",
    answer: "Conceptismo",
    acceptedAnswers: ["conceptismo", "el conceptismo"],
    explanation: "Frente a la ornamentación formal culterana, el conceptismo condensa múltiples sentidos en pocas palabras mediante dilogías, antítesis, paradojas e hipérboles."
  },
  {
    id: "3eso_len_038",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué novela picaresca de tono mordaz y caricaturesco, protagonizada por Pablos de Segovia, escribió Francisco de Quevedo?",
    options: [
      "Guzmán de Alfarache",
      "Historia de la vida del Buscón",
      "El diablo cojuelo",
      "La pícara Justina"
    ],
    correctIndex: 1,
    explanation: "En «El Buscón», Quevedo despliega una prosa satírica y grotesca llena de juegos conceptuales para retratar las desventuras de Pablos y su fracaso al intentar ascender socialmente."
  },
  {
    id: "3eso_len_039",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué novedad teatral defendió Lope de Vega en su «Arte nuevo de hacer comedias» (1609)?",
    options: [
      "El respeto estricto de las tres unidades clásicas de lugar, tiempo y acción",
      "La mezcla de lo trágico y lo cómico, la polimetría y el rechazo de las unidades de lugar y tiempo para deleitar al público",
      "La representación exclusiva de obras en latín dentro de las universidades",
      "La supresión de los personajes femeninos en escena"
    ],
    correctIndex: 1,
    explanation: "Lope creó la «comedia nueva» de los corrales de comedias, rompiendo los preceptos clasicistas para ofrecer un teatro dinámico, variado métricamente y cercano al público."
  },
  {
    id: "3eso_len_040",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "short",
    question: "¿En cuántos actos o jornadas dividía Lope de Vega sus comedias barrocas (correspondientes a planteamiento, nudo y desenlace)?",
    placeholder: "Escribe un número...",
    answer: "3",
    acceptedAnswers: ["3", "tres", "3 actos", "tres actos", "3 jornadas", "tres jornadas"],
    explanation: "Frente a los cinco actos del teatro clásico grecolatino, la comedia nueva de Lope estableció la división en tres actos o jornadas, manteniendo la intriga hasta el final."
  },
  {
    id: "3eso_len_041",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué conflicto filosófico encarna el príncipe Segismundo en «La vida es sueño», de Pedro Calderón de la Barca?",
    options: [
      "La rivalidad económica entre gremios de artesanos",
      "El enfrentamiento entre el destino anunciado por los astros y el libre albedrío humano, junto a la fugacidad ilusoria de la vida",
      "El rechazo del amor cortés en la corte medieval",
      "La búsqueda científica de una ruta hacia las Indias"
    ],
    correctIndex: 1,
    explanation: "Encerrado en una torre por su padre Basilio a causa de un horóscopo, Segismundo demuestra que la razón y la libertad moral permiten vencer a las estrellas y obrar el bien."
  },
  {
    id: "3eso_len_042",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "short",
    question: "¿Cómo se denomina el personaje tipo del teatro barroco español —criado del galán— que introduce el humor, el pragmatismo y el contrapunto cómico?",
    placeholder: "Nombre del personaje tipo...",
    answer: "Gracioso",
    acceptedAnswers: ["gracioso", "el gracioso", "donaire", "figura del donaire"],
    explanation: "El gracioso o «figura del donaire» es una creación esencial de la comedia nueva que equilibra el idealismo del galán con su ingenio cómico y sentido práctico."
  },
  {
    id: "3eso_len_043",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Cuáles son las tres partes básicas que suelen estructurar un texto argumentativo?",
    options: [
      "Planteamiento, clímax y acotación",
      "Introducción con presentación del tema/tesis, cuerpo argumentativo y conclusión",
      "Estrofa, métrica y rima",
      "Encabezamiento, bibliografía y colofón"
    ],
    correctIndex: 1,
    explanation: "En un texto argumentativo se introduce el tema y se formula la tesis, se aportan razones y pruebas en el cuerpo argumentativo y se cierra reafirmando la postura en la conclusión."
  },
  {
    id: "3eso_len_044",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "Si un artículo sobre el sueño juvenil afirma: «Según la Asociación Española de Pediatría, los adolescentes necesitan dormir entre ocho y diez horas diarias», ¿qué tipo de argumento utiliza?",
    options: [
      "Argumento de autoridad",
      "Argumento de analogía",
      "Argumento de experiencia personal",
      "Falacia de generalización precipitada"
    ],
    correctIndex: 0,
    explanation: "El argumento de autoridad respalda una afirmación citando el criterio de expertos, investigadores o instituciones de reconocido prestigio."
  },
  {
    id: "3eso_len_045",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿En qué consiste la falacia «ad hominem» en un debate o texto argumentativo?",
    options: [
      "En aportar demasiados datos estadísticos verificados",
      "En descalificar personalmente a quien sostiene una idea en lugar de rebatir sus razones",
      "En citar a un autor clásico de prestigio",
      "En resumir fielmente la postura del interlocutor antes de responder"
    ],
    correctIndex: 1,
    explanation: "La falacia «ad hominem» (contra la persona) desvía la discusión atacando el carácter o la vida del oponente sin demostrar la falsedad de su argumento."
  },
  {
    id: "3eso_len_046",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Cómo se llama la estructura de un texto argumentativo en la que la tesis aparece formulada explícitamente al principio y luego se desarrollan los argumentos que la justifican?",
    options: [
      "Estructura inductiva o sintetizante",
      "Estructura deductiva o analizante",
      "Estructura circular o repetitiva sin tesis",
      "Estructura puramente descriptiva"
    ],
    correctIndex: 1,
    explanation: "En la estructura deductiva (analizante) se parte de la tesis general al inicio y se deducen o exponen a continuación los argumentos concretos; en la inductiva la tesis llega al final."
  },
  {
    id: "3eso_len_047",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "short",
    question: "¿Con qué término se designa la postura, opinión o idea principal que el emisor defiende y pretende demostrar en un texto argumentativo?",
    placeholder: "Una palabra...",
    answer: "Tesis",
    acceptedAnswers: ["tesis", "la tesis"],
    explanation: "La tesis es el eje central de cualquier argumentación: expresa la idea defendida por el autor y todos los argumentos sirven para sostenerla."
  },
  {
    id: "3eso_len_048",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Qué criterio sintáctico distingue una oración compuesta de una oración simple?",
    options: [
      "Que la oración compuesta tiene siempre más de quince palabras",
      "Que la oración compuesta contiene dos o más verbos que forman distintos predicados",
      "Que la oración simple nunca puede llevar complementos circunstanciales",
      "Que la oración compuesta carece siempre de sujeto"
    ],
    correctIndex: 1,
    explanation: "Una oración simple posee un único núcleo verbal (o perífrasis verbal), mientras que la oración compuesta integra dos o más predicados unidos por yuxtaposición, coordinación o subordinación."
  },
  {
    id: "3eso_len_049",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Qué tipo de oración compuesta coordinada es «Ensayamos mucho la obra, pero el telón se atascó en el estreno»?",
    options: [
      "Coordinada copulativa",
      "Coordinada disyuntiva",
      "Coordinada adversativa",
      "Coordinada explicativa"
    ],
    correctIndex: 2,
    explanation: "El nexo «pero» enlaza dos proposiciones sintácticamente independientes estableciendo oposición o contraste entre ellas, lo que caracteriza a las coordinadas adversativas."
  },
  {
    id: "3eso_len_050",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "short",
    question: "¿Cómo se denomina la relación entre proposiciones de una oración compuesta que se unen únicamente mediante signos de puntuación (coma, punto y coma o dos puntos) sin ningún nexo?",
    placeholder: "Tipo de relación u oración...",
    answer: "Yuxtaposición",
    acceptedAnswers: ["yuxtaposicion", "yuxtaposición", "yuxtapuesta", "oracion yuxtapuesta", "oración yuxtapuesta"],
    explanation: "En la yuxtaposición (por ejemplo, «Llegó tarde, no encontró sitio») las proposiciones se enlazan directamente por pausas gráficas sin conjunciones ni nexos subordinantes."
  },
  // =========================================================================
  // 3º ESO · MATEMÁTICAS (50 preguntas)
  // =========================================================================
  {
    id: "3eso_mat_001",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "¿Cuál es la fracción generatriz irreducible del número decimal periódico mixto 0,2777... (0,27̂)?",
    options: ["5/18", "27/100", "25/99", "3/11"],
    correctIndex: 0,
    explanation: "Llamando x = 0,2777..., tenemos 100x = 27,777... y 10x = 2,777... Al restar: 90x = 25, de donde x = 25/90 = 5/18."
  },
  {
    id: "3eso_mat_002",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "¿Cuál de los siguientes números reales es irracional?",
    options: ["3,141414...", "√49", "−7/3", "√20"],
    correctIndex: 3,
    explanation: "3,141414... es periódico puro (racional), √49 = 7 (entero) y −7/3 es una fracción. En cambio, 20 no es cuadrado perfecto, por lo que √20 = 2√5 tiene infinitas cifras decimales no periódicas."
  },
  {
    id: "3eso_mat_003",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "¿Qué desigualdad corresponde exactamente al intervalo semiabierto (−2, 5]?",
    options: [
      "−2 ≤ x ≤ 5",
      "−2 < x ≤ 5",
      "−2 ≤ x < 5",
      "−2 < x < 5"
    ],
    correctIndex: 1,
    explanation: "El paréntesis «(» excluye el extremo inferior (−2 < x) y el corchete «]» incluye el extremo superior (x ≤ 5)."
  },
  {
    id: "3eso_mat_004",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "short",
    question: "Calcula el valor exacto de la potencia de exponente negativo (2/3)⁻² expresado como fracción irreducible (usa /).",
    placeholder: "Ej.: 9/4",
    answer: "9/4",
    acceptedAnswers: ["9/4", "2,25", "2.25"],
    explanation: "Un exponente negativo invierte la fracción: (2/3)⁻² = (3/2)² = 3² / 2² = 9/4."
  },
  {
    id: "3eso_mat_005",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "Calcula el producto (4 · 10⁵) · (3 · 10⁻²) y exprésalo correctamente en notación científica:",
    options: [
      "12 · 10³",
      "1,2 · 10⁴",
      "1,2 · 10³",
      "7 · 10³"
    ],
    correctIndex: 1,
    explanation: "Multiplicamos coeficientes (4 · 3 = 12) y sumamos exponentes (5 + (−2) = 3), obteniendo 12 · 10³. Para que la mantisa quede entre 1 y 10, ajustamos a 1,2 · 10⁴."
  },
  {
    id: "3eso_mat_006",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "Al aproximar el valor exacto 1,25 mediante 1,2, ¿cuál es el error relativo cometido?",
    options: ["0,05 (5 %)", "0,04 (4 %)", "0,25 (25 %)", "0,02 (2 %)"],
    correctIndex: 1,
    explanation: "El error absoluto es |1,25 − 1,2| = 0,05. El error relativo es el cociente entre el error absoluto y el valor exacto: 0,05 / 1,25 = 0,04 (4 %)."
  },
  {
    id: "3eso_mat_007",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "short",
    question: "Simplifica en una sola potencia de base 5 la expresión (5⁶ · 5⁻²) / (5²)³ = 5ⁿ. ¿Cuál es el valor entero del exponente n?",
    placeholder: "Escribe un número entero...",
    answer: "-2",
    acceptedAnswers: ["-2", "−2"],
    explanation: "En el numerador sumamos exponentes: 6 + (−2) = 4. En el denominador multiplicamos exponentes: 2 · 3 = 6. Al dividir restamos: 4 − 6 = −2."
  },
  {
    id: "3eso_mat_008",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "¿Qué expresión resulta al extraer todos los factores posibles del radical √72?",
    options: ["3√8", "6√2", "2√6", "8√3"],
    correctIndex: 1,
    explanation: "Factorizando 72 = 36 · 2 = 6² · 2, el factor 6 sale fuera de la raíz cuadrada y queda √72 = 6√2."
  },
  {
    id: "3eso_mat_009",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "¿Cuál es el término general aₙ de la progresión aritmética 4, 7, 10, 13, ...?",
    options: ["aₙ = 3n + 1", "aₙ = 4n + 3", "aₙ = 3n + 4", "aₙ = n + 3"],
    correctIndex: 0,
    explanation: "Con a₁ = 4 y diferencia d = 3, aplicamos aₙ = a₁ + (n − 1) · d = 4 + 3n − 3 = 3n + 1."
  },
  {
    id: "3eso_mat_010",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "short",
    question: "En una progresión aritmética cuyo primer término es a₁ = 5 y cuya diferencia es d = 4, calcula el valor del duodécimo término (a₁₂).",
    placeholder: "Escribe el número...",
    answer: "49",
    acceptedAnswers: ["49"],
    explanation: "Aplicamos la fórmula del término general: a₁₂ = a₁ + (12 − 1) · d = 5 + 11 · 4 = 5 + 44 = 49."
  },
  {
    id: "3eso_mat_011",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "¿Cuánto vale la suma de los 20 primeros términos de la progresión aritmética 2, 5, 8, 11, ...?",
    options: ["590", "610", "620", "640"],
    correctIndex: 1,
    explanation: "Hallamos a₂₀ = 2 + 19 · 3 = 59. Luego aplicamos S₂₀ = (a₁ + a₂₀) · 20 / 2 = (2 + 59) · 10 = 610."
  },
  {
    id: "3eso_mat_012",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "En una progresión geométrica sabemos que a₁ = 3 y a₄ = 24. ¿Cuál es la razón r de la progresión?",
    options: ["r = 2", "r = 3", "r = 4", "r = 8"],
    correctIndex: 0,
    explanation: "Como a₄ = a₁ · r³, tenemos 24 = 3 · r³, de donde r³ = 8 y por tanto r = 2 (la progresión es 3, 6, 12, 24...)."
  },
  {
    id: "3eso_mat_013",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "short",
    question: "Calcula el sexto término (a₆) de la progresión geométrica 2, 6, 18, 54, ...",
    placeholder: "Escribe el número...",
    answer: "486",
    acceptedAnswers: ["486"],
    explanation: "La razón es r = 3, por lo que a₆ = a₁ · r⁵ = 2 · 3⁵ = 2 · 243 = 486."
  },
  {
    id: "3eso_mat_014",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "¿Cuánto suman los 5 primeros términos de la progresión geométrica 3, 6, 12, 24, 48?",
    options: ["90", "93", "96", "99"],
    correctIndex: 1,
    explanation: "Aplicando Sₙ = a₁ · (rⁿ − 1) / (r − 1) con a₁ = 3, r = 2 y n = 5: S₅ = 3 · (32 − 1) / 1 = 3 · 31 = 93."
  },
  {
    id: "3eso_mat_015",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "La progresión geométrica decreciente 8, 4, 2, 1, 1/2, ... tiene razón r = 1/2. ¿Cuál es la suma de sus infinitos términos (S∞)?",
    options: ["12", "15", "16", "Infinito"],
    correctIndex: 2,
    explanation: "Cuando |r| < 1, la suma de todos los términos converge a S∞ = a₁ / (1 − r) = 8 / (1 − 1/2) = 8 / (1/2) = 16."
  },
  {
    id: "3eso_mat_016",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "short",
    question: "Dada la sucesión definida por la fórmula aₙ = n² − 2n, ¿cuál es el valor del término a₇?",
    placeholder: "Escribe el número...",
    answer: "35",
    acceptedAnswers: ["35"],
    explanation: "Sustituimos n = 7 en la expresión general: a₇ = 7² − 2 · 7 = 49 − 14 = 35."
  },
  {
    id: "3eso_mat_017",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "¿Qué polinomio se obtiene al desarrollar la identidad notable (2x − 3)²?",
    options: [
      "4x² − 9",
      "4x² − 6x + 9",
      "4x² − 12x + 9",
      "2x² − 12x + 9"
    ],
    correctIndex: 2,
    explanation: "Aplicando (a − b)² = a² − 2ab + b² con a = 2x y b = 3: (2x)² − 2(2x)(3) + 3² = 4x² − 12x + 9."
  },
  {
    id: "3eso_mat_018",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "¿Cómo se factoriza la diferencia de cuadrados 25x² − 16?",
    options: [
      "(5x − 4)²",
      "(5x + 4)(5x − 4)",
      "(25x + 4)(x − 4)",
      "(5x + 8)(5x − 2)"
    ],
    correctIndex: 1,
    explanation: "Como 25x² = (5x)² y 16 = 4², aplicamos suma por diferencia: a² − b² = (a + b)(a − b) = (5x + 4)(5x − 4)."
  },
  {
    id: "3eso_mat_019",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "short",
    question: "Calcula el valor numérico del polinomio P(x) = 2x³ − 3x² + x − 5 para x = 2.",
    placeholder: "Escribe un número entero...",
    answer: "1",
    acceptedAnswers: ["1", "+1"],
    explanation: "Sustituimos x = 2: P(2) = 2(8) − 3(4) + 2 − 5 = 16 − 12 + 2 − 5 = 1."
  },
  {
    id: "3eso_mat_020",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "Aplicando el teorema del resto, ¿cuál es el resto de dividir P(x) = x³ − 4x² + 2x + 7 entre (x − 3)?",
    options: ["0", "4", "10", "−2"],
    correctIndex: 1,
    explanation: "El teorema del resto afirma que el resto de dividir P(x) entre (x − a) es P(a). Aquí P(3) = 27 − 36 + 6 + 7 = 4."
  },
  {
    id: "3eso_mat_021",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "Al aplicar la regla de Ruffini para dividir (x³ − 2x² − 5x + 6) entre (x − 1), ¿qué cociente exacto se obtiene?",
    options: [
      "x² − x − 6",
      "x² + x − 6",
      "x² − 3x − 2",
      "x² − x + 6"
    ],
    correctIndex: 0,
    explanation: "Con coeficientes 1, −2, −5, 6 y raíz 1: bajamos 1; 1·1 + (−2) = −1; 1·(−1) + (−5) = −6; 1·(−6) + 6 = 0. El cociente es x² − x − 6."
  },
  {
    id: "3eso_mat_022",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "short",
    question: "¿Qué valor debe tomar k para que el polinomio P(x) = x² + kx − 12 sea divisible exactamente entre (x − 3)?",
    placeholder: "Valor de k...",
    answer: "1",
    acceptedAnswers: ["1", "+1", "k=1", "k = 1"],
    explanation: "Para que sea divisible entre (x − 3) debe cumplirse P(3) = 0: 3² + 3k − 12 = 0 ⇒ 3k − 3 = 0 ⇒ k = 1."
  },
  {
    id: "3eso_mat_023",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "¿Cuál es la factorización completa del polinomio P(x) = x³ − 9x?",
    options: [
      "x(x − 9)",
      "x(x − 3)²",
      "x(x − 3)(x + 3)",
      "(x − 3)(x + 3)"
    ],
    correctIndex: 2,
    explanation: "Primero extraemos factor común x: x(x² − 9). Después factorizamos la diferencia de cuadrados: x(x − 3)(x + 3)."
  },
  {
    id: "3eso_mat_024",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "Extrae el máximo factor común posible del polinomio 6x⁴ − 9x³ + 12x²:",
    options: [
      "3x(2x³ − 3x² + 4x)",
      "3x²(2x² − 3x + 4)",
      "6x²(x² − 3x + 2)",
      "x²(6x² − 9x + 12)"
    ],
    correctIndex: 1,
    explanation: "El máximo común divisor de los coeficientes (6, 9 y 12) es 3 y la menor potencia de x es x², por lo que el factor común máximo es 3x²."
  },
  {
    id: "3eso_mat_025",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "short",
    question: "¿Cuál es el grado del polinomio que resulta de multiplicar (3x² − x + 1) · (2x³ + 4x)?",
    placeholder: "Escribe un número entero...",
    answer: "5",
    acceptedAnswers: ["5", "grado 5", "quinto"],
    explanation: "El grado del producto de dos polinomios no nulos es la suma de sus grados: 2 + 3 = 5 (el término principal es 6x⁵)."
  },
  {
    id: "3eso_mat_026",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "¿Cuál es la solución de la ecuación de primer grado (x + 2)/3 − (x − 1)/2 = 1?",
    options: ["x = −1", "x = 1", "x = 3", "x = 5"],
    correctIndex: 1,
    explanation: "Multiplicando toda la ecuación por m.c.m.(3, 2) = 6 queda 2(x + 2) − 3(x − 1) = 6 ⇒ 2x + 4 − 3x + 3 = 6 ⇒ −x = −1 ⇒ x = 1."
  },
  {
    id: "3eso_mat_027",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "¿Cuáles son las dos soluciones de la ecuación de segundo grado x² − 7x + 10 = 0?",
    options: [
      "x = −2 y x = −5",
      "x = 2 y x = 5",
      "x = 1 y x = 10",
      "x = −2 y x = 5"
    ],
    correctIndex: 1,
    explanation: "Aplicando la fórmula general: x = (7 ± √(49 − 40)) / 2 = (7 ± 3) / 2, lo que da x₁ = 5 y x₂ = 2."
  },
  {
    id: "3eso_mat_028",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "short",
    question: "Resuelve la ecuación de segundo grado incompleta 3x² − 27 = 0 e indica su solución positiva.",
    placeholder: "Escribe el número positivo...",
    answer: "3",
    acceptedAnswers: ["3", "+3", "x=3", "x = 3"],
    explanation: "Despejamos x²: 3x² = 27 ⇒ x² = 9 ⇒ x = ±3. La solución positiva es 3."
  },
  {
    id: "3eso_mat_029",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "Calculando el discriminante Δ = b² − 4ac de la ecuación 2x² − 4x + 5 = 0, ¿cuántas soluciones reales tiene?",
    options: [
      "Dos soluciones reales distintas",
      "Una solución real doble",
      "Ninguna solución real",
      "Infinitas soluciones reales"
    ],
    correctIndex: 2,
    explanation: "El discriminante es Δ = (−4)² − 4 · 2 · 5 = 16 − 40 = −24. Como Δ < 0, no existe √(−24) en los números reales y la ecuación carece de soluciones reales."
  },
  {
    id: "3eso_mat_030",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "¿Cuáles son las soluciones de la ecuación cuadrática incompleta 4x² − 12x = 0?",
    options: [
      "x = 0 y x = 3",
      "x = 0 y x = −3",
      "x = 2 y x = −2",
      "x = 4 y x = 12"
    ],
    correctIndex: 0,
    explanation: "Sacando factor común 4x: 4x(x − 3) = 0. Un producto es cero si alguno de sus factores lo es, luego x = 0 o x = 3."
  },
  {
    id: "3eso_mat_031",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "Resuelve el sistema lineal { 2x + y = 11 ; x − y = 4 }:",
    options: [
      "x = 4, y = 3",
      "x = 5, y = 1",
      "x = 6, y = 2",
      "x = 3, y = 5"
    ],
    correctIndex: 1,
    explanation: "Sumando ambas ecuaciones por reducción se elimina y: 3x = 15 ⇒ x = 5. Sustituyendo en x − y = 4 obtenemos y = 1."
  },
  {
    id: "3eso_mat_032",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "short",
    question: "En el sistema de ecuaciones { 3x + 2y = 16 ; x = 2y }, ¿cuál es el valor de y?",
    placeholder: "Valor de y...",
    answer: "2",
    acceptedAnswers: ["2", "y=2", "y = 2"],
    explanation: "Sustituimos x = 2y en la primera ecuación: 3(2y) + 2y = 16 ⇒ 8y = 16 ⇒ y = 2 (y x = 4)."
  },
  {
    id: "3eso_mat_033",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "En una granja hay 20 animales entre gallinas (2 patas) y conejos (4 patas). Si en total se cuentan 54 patas, ¿cuántos conejos hay?",
    options: ["6 conejos", "7 conejos", "8 conejos", "13 conejos"],
    correctIndex: 1,
    explanation: "Planteamos g + c = 20 y 2g + 4c = 54. Dividiendo la segunda por 2: g + 2c = 27. Restando la primera: c = 7 conejos (y 13 gallinas)."
  },
  {
    id: "3eso_mat_034",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "short",
    question: "Un número natural sumado a su propio cuadrado da 42. ¿Qué número es?",
    placeholder: "Escribe un número natural...",
    answer: "6",
    acceptedAnswers: ["6"],
    explanation: "La ecuación x + x² = 42 equivale a x² + x − 42 = 0, cuyas soluciones son x = 6 y x = −7. Al pedir un número natural, la respuesta es 6 (6 + 36 = 42)."
  },
  {
    id: "3eso_mat_035",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "Dada la función afín f(x) = −3x + 7, ¿qué afirmación es verdadera?",
    options: [
      "Es creciente y corta al eje Y en (0, −3)",
      "Es decreciente con pendiente m = −3 y corta al eje Y en (0, 7)",
      "Pasa por el origen de coordenadas (0, 0)",
      "Es una función constante paralela al eje X"
    ],
    correctIndex: 1,
    explanation: "En y = mx + n, la pendiente es m = −3 (al ser negativa, la recta es decreciente) y la ordenada en el origen es n = 7, punto de corte (0, 7)."
  },
  {
    id: "3eso_mat_036",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿Cuál es la ecuación explícita de la recta que pasa por los puntos A(1, 3) y B(3, 9)?",
    options: [
      "y = 3x",
      "y = 2x + 1",
      "y = 3x + 1",
      "y = x + 2"
    ],
    correctIndex: 0,
    explanation: "La pendiente es m = (9 − 3) / (3 − 1) = 6 / 2 = 3. Con el punto (1, 3): 3 = 3(1) + n ⇒ n = 0, por lo que la recta es y = 3x."
  },
  {
    id: "3eso_mat_037",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "short",
    question: "¿Cuál es la coordenada x (abscisa) del vértice de la parábola y = x² − 6x + 5?",
    placeholder: "Valor de x...",
    answer: "3",
    acceptedAnswers: ["3", "x=3", "x = 3"],
    explanation: "La abscisa del vértice de y = ax² + bx + c se calcula con xᵥ = −b / (2a) = −(−6) / (2 · 1) = 3."
  },
  {
    id: "3eso_mat_038",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿En qué puntos corta al eje de abscisas (eje X) la parábola y = x² − 5x + 6?",
    options: [
      "(0, 6) y (6, 0)",
      "(2, 0) y (3, 0)",
      "(−2, 0) y (−3, 0)",
      "(1, 0) y (6, 0)"
    ],
    correctIndex: 1,
    explanation: "Los cortes con el eje X cumplen y = 0: x² − 5x + 6 = 0 ⇒ (x − 2)(x − 3) = 0, dando los puntos (2, 0) y (3, 0)."
  },
  {
    id: "3eso_mat_039",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "Observando el coeficiente principal de la función cuadrática y = −2x² + 4x + 1, ¿cómo es su parábola?",
    options: [
      "Sus ramas se abren hacia arriba y el vértice es un mínimo",
      "Sus ramas se abren hacia abajo y el vértice es un máximo",
      "Es una recta con pendiente −2",
      "No tiene vértice ni eje de simetría"
    ],
    correctIndex: 1,
    explanation: "Cuando el coeficiente a es negativo (a = −2 < 0), la parábola es convexa hacia abajo (∩) y su vértice constituye el máximo absoluto de la función."
  },
  {
    id: "3eso_mat_040",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿Qué gráfica representa a la función de proporcionalidad inversa y = 12 / x?",
    options: [
      "Una recta que pasa por el origen de coordenadas",
      "Una parábola con vértice en (0, 12)",
      "Una hipérbola con dos ramas en el primer y tercer cuadrante que no corta a los ejes",
      "Una circunferencia de radio 12"
    ],
    correctIndex: 2,
    explanation: "Las funciones y = k/x (k ≠ 0) describen hipérbolas equiláteras con asíntotas en los ejes coordenados; al ser k = 12 > 0, las ramas ocupan los cuadrantes I y III."
  },
  {
    id: "3eso_mat_041",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "short",
    question: "Si una recta r es paralela a la recta y = 4x − 5 y pasa por el origen de coordenadas, ¿cuál es la pendiente de la recta r?",
    placeholder: "Escribe el número...",
    answer: "4",
    acceptedAnswers: ["4", "m=4", "m = 4"],
    explanation: "Dos rectas paralelas tienen exactamente la misma pendiente. Como la recta dada tiene pendiente 4, la recta paralela r también tiene pendiente m = 4."
  },
  {
    id: "3eso_mat_042",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿Cuál es el dominio de definición de la función racional f(x) = 5 / (x − 4)?",
    options: [
      "Todos los números reales (ℝ)",
      "Todos los números reales excepto x = 4",
      "Todos los números reales excepto x = 0",
      "Solo los números mayores que 4"
    ],
    correctIndex: 1,
    explanation: "No se puede dividir entre cero, así que debemos excluir el valor que anula el denominador: x − 4 = 0 ⇒ x = 4. El dominio es ℝ − {4}."
  },
  {
    id: "3eso_mat_043",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "¿Cuánto mide la diagonal de un rectángulo cuyos lados miden 6 cm y 8 cm?",
    options: ["10 cm", "12 cm", "14 cm", "√48 cm"],
    correctIndex: 0,
    explanation: "Por el teorema de Pitágoras, la diagonal es la hipotenusa del triángulo rectángulo de catetos 6 y 8: d = √(6² + 8²) = √(36 + 64) = √100 = 10 cm."
  },
  {
    id: "3eso_mat_044",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "¿Cuál es el volumen exacto de un cilindro recto de radio r = 3 cm y altura h = 10 cm?",
    options: ["30π cm³", "60π cm³", "90π cm³", "120π cm³"],
    correctIndex: 2,
    explanation: "El volumen del cilindro es V = π · r² · h = π · 3² · 10 = 90π cm³."
  },
  {
    id: "3eso_mat_045",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "short",
    question: "Calcula el volumen (en cm³) de una pirámide cuadrangular regular cuya base mide 6 cm de lado y cuya altura es de 10 cm.",
    placeholder: "Escribe el número en cm³...",
    answer: "120",
    acceptedAnswers: ["120", "120 cm3", "120 cm³"],
    explanation: "El área de la base cuadrada es 6² = 36 cm². El volumen de la pirámide es V = (1/3) · A_base · h = (1/3) · 36 · 10 = 120 cm³."
  },
  {
    id: "3eso_mat_046",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Dos triángulos son semejantes con razón de semejanza k = 3. Si el área del triángulo pequeño es 10 cm², ¿cuál es el área del triángulo grande?",
    options: ["30 cm²", "60 cm²", "90 cm²", "270 cm²"],
    correctIndex: 2,
    explanation: "En figuras semejantes, la razón entre sus áreas es el cuadrado de la razón de semejanza (k²): A' = 3² · 10 = 9 · 10 = 90 cm²."
  },
  {
    id: "3eso_mat_047",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Para el conjunto de datos {4, 6, 6, 8, 10}, ¿cuáles son su media aritmética y su mediana?",
    options: [
      "Media = 6,8 y mediana = 6",
      "Media = 6 y mediana = 6,8",
      "Media = 7 y mediana = 6",
      "Media = 6,8 y mediana = 8"
    ],
    correctIndex: 0,
    explanation: "La media es (4 + 6 + 6 + 8 + 10) / 5 = 34 / 5 = 6,8. Al estar los cinco datos ordenados, el valor central (tercera posición) es la mediana: 6."
  },
  {
    id: "3eso_mat_048",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "short",
    question: "En una urna opaca hay 5 bolas rojas, 3 verdes y 2 azules. Si se saca una bola al azar, ¿cuál es la probabilidad de obtener una bola verde, expresada en porcentaje?",
    placeholder: "Ej.: 30%",
    answer: "30%",
    acceptedAnswers: ["30%", "30 %", "30", "0,3", "0.3", "3/10"],
    explanation: "Hay 10 bolas en total y 3 casos favorables. Por la regla de Laplace, P(verde) = 3/10 = 0,3 = 30 %."
  },
  {
    id: "3eso_mat_049",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Al lanzar un dado cúbico equilibrado numerado del 1 al 6, ¿cuál es la probabilidad de sacar un número primo?",
    options: ["1/3", "1/2", "2/3", "1/6"],
    correctIndex: 1,
    explanation: "Los números primos entre 1 y 6 son 2, 3 y 5 (el 1 no se considera primo). Por tanto hay 3 casos favorables de 6 posibles: P = 3/6 = 1/2."
  },
  {
    id: "3eso_mat_050",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Si se lanzan dos monedas equilibradas al aire simultáneamente, ¿cuál es la probabilidad de obtener al menos una cara?",
    options: ["1/4", "1/2", "3/4", "2/3"],
    correctIndex: 2,
    explanation: "El espacio muestral tiene 4 resultados equiprobables: {CC, CX, XC, XX}. Tres de ellos contienen al menos una cara (CC, CX, XC), luego P = 3/4."
  },
  // =========================================================================
  // 3º ESO · GEOGRAFÍA (50 preguntas)
  // =========================================================================
  {
    id: "3eso_geo_001",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Cómo se calcula la tasa de crecimiento natural o vegetativo de una población?",
    options: [
      "Sumando la tasa de natalidad y la tasa de inmigración",
      "Restando la tasa de mortalidad a la tasa de natalidad",
      "Dividiendo el total de habitantes entre la superficie del país",
      "Restando las emigraciones a las inmigraciones"
    ],
    correctIndex: 1,
    explanation: "El crecimiento natural o vegetativo mide la evolución biológica de la población sin contar las migraciones: TCN = Tasa de natalidad − Tasa de mortalidad."
  },
  {
    id: "3eso_geo_002",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué indica una pirámide de población con forma de urna o bulbo (base estrecha y cúspide ancha), como la actual de España o Japón?",
    options: [
      "Una población muy joven con altísima natalidad y baja esperanza de vida",
      "Una población regresiva y envejecida, con baja natalidad y elevada esperanza de vida",
      "Una población afectada por una guerra reciente que solo redujo a los ancianos",
      "Una población en rápido crecimiento natural por encima del 3 % anual"
    ],
    correctIndex: 1,
    explanation: "La base estrecha refleja pocos nacimientos recientes, mientras que la parte superior ancha muestra una alta esperanza de vida y un acusado envejecimiento demográfico."
  },
  {
    id: "3eso_geo_003",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "short",
    question: "¿Cómo se denomina el indicador demográfico que relaciona el número total de habitantes de un territorio con su superficie (hab./km²)?",
    placeholder: "Nombre del indicador...",
    answer: "Densidad de población",
    acceptedAnswers: ["densidad de poblacion", "densidad de población", "densidad demografica", "densidad demográfica", "densidad"],
    explanation: "La densidad de población se calcula dividiendo la población absoluta entre la superficie en kilómetros cuadrados, permitiendo analizar la concentración o dispersión espacial."
  },
  {
    id: "3eso_geo_004",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "Según el modelo de transición demográfica, ¿qué ocurre durante la fase de mayor explosión demográfica?",
    options: [
      "Aumenta bruscamente la mortalidad y desciende la natalidad",
      "La mortalidad desciende rápidamente gracias a mejoras higiénicas y médicas, mientras la natalidad sigue siendo elevada",
      "Tanto la natalidad como la mortalidad se mantienen en mínimos históricos",
      "La emigración supera a los nacimientos en todo el planeta"
    ],
    correctIndex: 1,
    explanation: "Al caer primero la mortalidad (por avances sanitarios, vacunas y mejor alimentación) y tardar más en bajar la natalidad, se abre una amplia brecha que dispara el crecimiento natural."
  },
  {
    id: "3eso_geo_005",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "Si un país recibe en un año 420 000 inmigrantes y registra 270 000 emigrantes, ¿cómo es su saldo migratorio?",
    options: [
      "Negativo (−150 000 personas)",
      "Positivo (+150 000 personas)",
      "Nulo (0 personas)",
      "Equivalente a su tasa de fecundidad"
    ],
    correctIndex: 1,
    explanation: "El saldo migratorio es la diferencia entre inmigrantes y emigrantes: 420 000 − 270 000 = +150 000 personas, lo que indica una ganancia neta de población por migraciones."
  },
  {
    id: "3eso_geo_006",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "short",
    question: "¿Con qué expresión se conoce la migración interior masiva desde el campo hacia las ciudades industriales ocurrida en España sobre todo entre 1950 y 1975?",
    placeholder: "Dos palabras...",
    answer: "Éxodo rural",
    acceptedAnswers: ["exodo rural", "éxodo rural", "el exodo rural", "el éxodo rural"],
    explanation: "El éxodo rural vació amplias áreas agrarias del interior peninsular (hoy parte de la llamada «España vaciada») y concentró a millones de personas en Madrid, Cataluña, País Vasco y el litoral."
  },
  {
    id: "3eso_geo_007",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué es un área metropolitana en geografía urbana?",
    options: [
      "Un conjunto de aldeas agrícolas aisladas en alta montaña",
      "Una gran ciudad central rodeada por municipios periféricos con los que mantiene intensas relaciones económicas, laborales y de transporte",
      "El casco histórico amurallado de una ciudad medieval",
      "Una frontera política entre dos continentes"
    ],
    correctIndex: 1,
    explanation: "El área metropolitana (como la de Madrid) funciona como una unidad socioeconómica y funcional que integra la metrópoli central y las ciudades dormitorio o polos industriales de su corona."
  },
  {
    id: "3eso_geo_008",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué tipo de plano urbano presenta calles rectilíneas que se cortan en ángulo recto formando manzanas regulares, típico de los ensanches españoles del siglo XIX como el barrio de Salamanca en Madrid o el Eixample de Barcelona?",
    options: [
      "Plano irregular",
      "Plano radiocéntrico",
      "Plano ortogonal o en damero",
      "Plano lineal"
    ],
    correctIndex: 2,
    explanation: "El plano ortogonal o en cuadrícula facilita el ordenamiento urbano, la circulación y la parcelación, heredando la tradición hipodámica clásica y el diseño de los ensanches burgueses."
  },
  {
    id: "3eso_geo_009",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué tasa de fecundidad media se considera necesaria para garantizar el relevo o reemplazo generacional de una población sin contar con la inmigración?",
    options: [
      "1,0 hijo por mujer",
      "2,1 hijos por mujer",
      "3,8 hijos por mujer",
      "0,5 hijos por mujer"
    ],
    correctIndex: 1,
    explanation: "Se necesitan aproximadamente 2,1 hijos por mujer para sustituir a los dos progenitores y compensar la ligera mortalidad infantil y juvenil."
  },
  {
    id: "3eso_geo_010",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "short",
    question: "¿Cómo se denominan los desplazamientos diarios de ida y vuelta entre el municipio de residencia y el lugar de trabajo o estudio?",
    placeholder: "Ej.: Movimientos ...",
    answer: "Movimientos pendulares",
    acceptedAnswers: [
      "movimientos pendulares",
      "movimiento pendular",
      "desplazamientos pendulares",
      "migraciones pendulares",
      "pendulares"
    ],
    explanation: "Los movimientos pendulares son propios de las áreas metropolitanas, donde miles de trabajadores viajan cada día desde la periferia residencial hacia el centro urbano o parques empresariales."
  },
  {
    id: "3eso_geo_011",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Cuáles son los tres grandes agentes económicos que intervienen en el flujo circular de la renta?",
    options: [
      "Agricultura, industria y comercio",
      "Familias (economías domésticas), empresas y sector público (Estado)",
      "Bancos, sindicatos y partidos políticos",
      "Exportadores, turistas y aduanas"
    ],
    correctIndex: 1,
    explanation: "Las familias consumen bienes y aportan trabajo, las empresas producen bienes y servicios, y el sector público regula la economía, recauda impuestos y provee servicios públicos."
  },
  {
    id: "3eso_geo_012",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Qué conjunto agrupa correctamente los factores de producción necesarios para elaborar bienes y servicios?",
    options: [
      "Recursos naturales (tierra), trabajo, capital y tecnología/conocimiento",
      "Impuestos, multas, salarios y aranceles",
      "Natalidad, mortalidad, migración y urbanización",
      "Oferta, inflación, deflación y deuda"
    ],
    correctIndex: 0,
    explanation: "Para producir cualquier bien o servicio se combinan materias primas y energía (tierra), esfuerzo humano (trabajo), maquinaria y recursos financieros (capital) y saber técnico (tecnología)."
  },
  {
    id: "3eso_geo_013",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "short",
    question: "¿Con qué siglas se conoce el indicador económico que mide el valor monetario total de todos los bienes y servicios finales producidos en el interior de un país durante un año?",
    placeholder: "Tres letras...",
    answer: "PIB",
    acceptedAnswers: ["pib", "producto interior bruto", "el pib"],
    explanation: "El Producto Interior Bruto (PIB) permite medir el tamaño económico de un país y, dividido entre su población (PIB per cápita), estimar su nivel medio de riqueza generada."
  },
  {
    id: "3eso_geo_014",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿En qué principio fundamental se basa la fijación de precios en un sistema de economía de mercado (capitalista)?",
    options: [
      "En planes quinquenales dictados obligatoriamente por el Gobierno",
      "En la interacción entre la oferta y la demanda en el mercado",
      "En el trueque directo sin utilización de moneda",
      "En precios fijados permanentemente por los gremios medievales"
    ],
    correctIndex: 1,
    explanation: "En una economía de mercado predominan la propiedad privada y la libertad empresarial, de modo que la escasez o abundancia (ley de la oferta y la demanda) determina los precios."
  },
  {
    id: "3eso_geo_015",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Por qué se afirma que España y la mayoría de los países de la Unión Europea tienen un sistema de economía mixta?",
    options: [
      "Porque prohíben la existencia de empresas privadas en el sector servicios",
      "Porque combinan la economía de mercado y la iniciativa privada con la intervención reguladora y redistributiva del Estado",
      "Porque utilizan dos monedas oficiales al mismo tiempo",
      "Porque dependen al 50 % de la agricultura y al 50 % de la minería"
    ],
    correctIndex: 1,
    explanation: "En una economía mixta el mercado asigna gran parte de los recursos, pero el Estado corrige fallos de mercado, protege derechos laborales y garantiza sanidad, educación y pensiones."
  },
  {
    id: "3eso_geo_016",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "short",
    question: "¿Cómo se llama el aumento generalizado y sostenido de los precios de los bienes y servicios en una economía durante un periodo de tiempo?",
    placeholder: "Una palabra...",
    answer: "Inflación",
    acceptedAnswers: ["inflacion", "inflación", "la inflacion", "la inflación"],
    explanation: "La inflación reduce el poder adquisitivo del dinero (con la misma cantidad de euros se compran menos bienes) y se mide habitualmente mediante el Índice de Precios de Consumo (IPC)."
  },
  {
    id: "3eso_geo_017",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Qué colectivos integran la población activa de un país?",
    options: [
      "Exclusivamente las personas que tienen un contrato indefinido",
      "Tanto la población ocupada (con empleo) como la población parada que busca empleo activamente",
      "Todos los residentes mayores de 16 años, incluidos estudiantes y jubilados",
      "Únicamente los trabajadores del sector industrial"
    ],
    correctIndex: 1,
    explanation: "La población activa agrupa a quienes trabajan (ocupados) y a quienes están en edad legal de trabajar y buscan empleo activamente (desempleados o parados); estudiantes y jubilados son población inactiva."
  },
  {
    id: "3eso_geo_018",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿En qué consiste la deslocalización industrial asociada a la globalización económica?",
    options: [
      "En cerrar definitivamente todas las fábricas de un sector sin volver a producir",
      "En trasladar centros de producción desde países con costes elevados hacia otros países con salarios, impuestos o exigencias ambientales menores",
      "En prohibir las importaciones de productos extranjeros mediante aranceles",
      "En situar todas las fábricas exclusivamente dentro de cascos históricos"
    ],
    correctIndex: 1,
    explanation: "Las multinacionales deslocalizan fases productivas para reducir costes y aumentar su competitividad global, manteniendo a menudo sus sedes y centros de diseño en países desarrollados."
  },
  {
    id: "3eso_geo_019",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Qué factores técnicos han sido determinantes para impulsar la globalización económica contemporánea?",
    options: [
      "La desaparición del transporte marítimo y el aislamiento aduanero",
      "El abaratamiento del transporte (como el uso de contenedores) y la revolución de las telecomunicaciones e Internet",
      "El retorno a las monedas de oro y plata en el comercio local",
      "La reducción del número de empresas multinacionales en el mundo"
    ],
    correctIndex: 1,
    explanation: "El transporte marítimo intermodal en contenedores, la aviación comercial y las redes digitales permiten coordinar cadenas de suministro y flujos financieros a escala planetaria en tiempo real."
  },
  {
    id: "3eso_geo_020",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "short",
    question: "¿Qué organismo internacional con sede en Ginebra establece las normas del comercio mundial y media en disputas comerciales entre países? (Puedes indicar sus siglas).",
    placeholder: "Siglas o nombre...",
    answer: "OMC",
    acceptedAnswers: ["omc", "organizacion mundial del comercio", "organización mundial del comercio", "wto"],
    explanation: "La Organización Mundial del Comercio (OMC), fundada en 1995, promueve la reducción de barreras comerciales y vigila el cumplimiento de los acuerdos comerciales internacionales."
  },
  {
    id: "3eso_geo_021",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué caracteriza a la agricultura intensiva moderna, como los cultivos bajo plástico del poniente almeriense?",
    options: [
      "El aprovechamiento de enormes latifundios con muy escasa inversión y bajos rendimientos por hectárea",
      "La obtención de altos rendimientos en superficies reducidas mediante gran inversión en riego localizado, fertilizantes y tecnología",
      "El uso exclusivo de herramientas manuales y técnicas de rozas tradicionales",
      "La dependencia absoluta del agua de lluvia sin ningún sistema de riego"
    ],
    correctIndex: 1,
    explanation: "La agricultura intensiva maximiza la productividad por unidad de superficie mediante tecnificación (invernaderos, riego por goteo, selección de semillas) orientada al mercado."
  },
  {
    id: "3eso_geo_022",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué tres cultivos conforman tradicionalmente la llamada «trilogía mediterránea» de secano en España?",
    options: [
      "Arroz, maíz y patata",
      "Cereales (trigo y cebada), vid y olivo",
      "Plátano, caña de azúcar y café",
      "Algodón, tabaco y soja"
    ],
    correctIndex: 1,
    explanation: "Cereales, vid y olivo están perfectamente adaptados a los veranos secos y calurosos del clima mediterráneo y ocupan gran parte del paisaje agrario de la España interior y meridional."
  },
  {
    id: "3eso_geo_023",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "short",
    question: "¿Cómo se llama la modalidad de pesca que se realiza en alta mar, lejos de la costa, durante semanas o meses con grandes buques dotados de congeladores?",
    placeholder: "Tipo de pesca...",
    answer: "Pesca de altura",
    acceptedAnswers: ["pesca de altura", "de altura", "altura", "pesca de gran altura", "gran altura"],
    explanation: "Frente a la pesca de bajura (cerca de la costa y en jornadas diarias), la pesca de altura y gran altura faena en caladeros lejanos con flota industrial y barcos factoría."
  },
  {
    id: "3eso_geo_024",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Cuál de los siguientes grupos está formado exclusivamente por fuentes de energía renovables?",
    options: [
      "Energía solar, eólica, hidráulica y geotérmica",
      "Gas natural, energía solar, petróleo y biomasa",
      "Energía nuclear, carbón, energía eólica y mareomotriz",
      "Petróleo, carbón, gas natural y uranio"
    ],
    correctIndex: 0,
    explanation: "Las energías renovables proceden de fuentes naturales inagotables a escala humana (sol, viento, agua, calor interno de la Tierra), a diferencia de los combustibles fósiles y el uranio."
  },
  {
    id: "3eso_geo_025",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué distingue a la industria ligera (o de bienes de consumo) de la industria pesada?",
    options: [
      "La industria ligera consume cantidades masivas de hierro y carbón para producir acero bruto",
      "La industria ligera elabora productos destinados directamente al consumidor final (textil, alimentaria, electrónica) con menor consumo energético",
      "La industria ligera solo puede instalarse junto a yacimientos mineros",
      "La industria pesada fabrica exclusivamente alimentos frescos y ropa"
    ],
    correctIndex: 1,
    explanation: "Mientras la industria pesada (siderurgia, petroquímica) transforma grandes volúmenes de materias primas en productos semielaborados, la ligera fabrica bienes de uso y consumo directo."
  },
  {
    id: "3eso_geo_026",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "short",
    question: "¿A qué sector económico pertenecen actividades como el comercio, el transporte, la banca, la educación, la sanidad y el turismo?",
    placeholder: "Ej.: Sector ...",
    answer: "Sector terciario",
    acceptedAnswers: ["sector terciario", "terciario", "servicios", "sector servicios"],
    explanation: "El sector terciario o de servicios agrupa las actividades que no producen bienes materiales tangibles, sino prestaciones dirigidas a la población y a otras empresas."
  },
  {
    id: "3eso_geo_027",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué rasgo estructural define actualmente la distribución del empleo y del PIB en España y en la Comunidad de Madrid?",
    options: [
      "El predominio mayoritario de la población ocupada en el sector primario",
      "Una fuerte terciarización, con más de tres cuartas partes del empleo y del PIB generados por el sector servicios",
      "Una economía basada casi al 90 % en la minería del carbón",
      "Un reparto exactamente idéntico de un tercio para cada sector económico"
    ],
    correctIndex: 1,
    explanation: "Como economía postindustrial avanzada, España (y en especial Madrid, centro financiero, administrativo y logístico) concentra más del 75 % de su empleo y riqueza en los servicios."
  },
  {
    id: "3eso_geo_028",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Cuándo se dice que un país presenta un déficit en su balanza comercial?",
    options: [
      "Cuando el valor de sus exportaciones de mercancías supera al de sus importaciones",
      "Cuando el valor de sus importaciones de mercancías supera al de sus exportaciones",
      "Cuando no mantiene ningún intercambio comercial con el exterior",
      "Cuando sus bancos conceden préstamos a bajo interés"
    ],
    correctIndex: 1,
    explanation: "La balanza comercial compara exportaciones e importaciones de bienes: si se importa por mayor valor del que se exporta, el saldo es negativo (déficit comercial)."
  },
  {
    id: "3eso_geo_029",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Cuáles constituyen las principales áreas y ejes industriales de España?",
    options: [
      "Las áreas metropolitanas de Madrid y Barcelona, el País Vasco y los ejes del valle del Ebro y del litoral mediterráneo",
      "Exclusivamente los archipiélagos balear y canario",
      "Únicamente las zonas montañosas de los Pirineos y Sierra Nevada",
      "La frontera terrestre con Portugal en toda su extensión"
    ],
    correctIndex: 0,
    explanation: "La industria española se concentra históricamente en Madrid, Cataluña y el País Vasco, expandiéndose a lo largo de corredores bien comunicados como el eje del Ebro y el arco mediterráneo."
  },
  {
    id: "3eso_geo_030",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "short",
    question: "¿Cómo denominan muchos geógrafos y economistas al subsector altamente cualificado basado en la investigación científica, el desarrollo tecnológico (I+D+i) y la gestión de la información?",
    placeholder: "Ej.: Sector ...",
    answer: "Sector cuaternario",
    acceptedAnswers: ["sector cuaternario", "cuaternario"],
    explanation: "El sector cuaternario desgaja del terciario aquellas actividades intensivas en conocimiento, innovación tecnológica, consultoría estratégica e inteligencia artificial."
  },
  {
    id: "3eso_geo_031",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Cómo se organiza territorialmente España según la Constitución de 1978?",
    options: [
      "En 15 regiones administrativas sin parlamento propio",
      "En 17 comunidades autónomas y 2 ciudades autónomas (Ceuta y Melilla), integradas por municipios y provincias",
      "En 20 estados federales independientes con monedas distintas",
      "En 10 departamentos centralizados dependientes directamente del Gobierno"
    ],
    correctIndex: 1,
    explanation: "El Estado de las Autonomías español se articula en municipios, provincias, 17 comunidades autónomas y 2 ciudades autónomas con autonomía política y administrativa."
  },
  {
    id: "3eso_geo_032",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "short",
    question: "¿Cuántas provincias integran el territorio de España (sin contar las dos ciudades autónomas)?",
    placeholder: "Escribe el número...",
    answer: "50",
    acceptedAnswers: ["50", "cincuenta", "50 provincias"],
    explanation: "España se divide en 50 provincias (herederas en lo esencial de la reforma territorial de Javier de Burgos en 1833), además de las ciudades autónomas de Ceuta y Melilla."
  },
  {
    id: "3eso_geo_033",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué norma institucional básica regula el autogobierno, las instituciones y las competencias de cada comunidad autónoma española dentro de la Constitución?",
    options: [
      "El Tratado de Schengen",
      "El Estatuto de Autonomía",
      "La ordenanza municipal",
      "El código mercantil europeo"
    ],
    correctIndex: 1,
    explanation: "El Estatuto de Autonomía es la ley orgánica fundamental de cada comunidad autónoma, subordinada a la Constitución, que fija su territorio, parlamento, gobierno y competencias."
  },
  {
    id: "3eso_geo_034",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Cuál de las siguientes listas contiene ÚNICAMENTE comunidades autónomas uniprovinciales de España?",
    options: [
      "Comunidad de Madrid, Principado de Asturias, Cantabria y La Rioja",
      "Comunidad de Madrid, Castilla y León, Galicia y Andalucía",
      "Cataluña, País Vasco, Extremadura y Aragón",
      "Comunidad Valenciana, Castilla-La Mancha, Canarias y Murcia"
    ],
    correctIndex: 0,
    explanation: "Las siete comunidades autónomas uniprovinciales son Madrid, Asturias, Cantabria, La Rioja, Navarra, Región de Murcia e Illes Balears."
  },
  {
    id: "3eso_geo_035",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué tratado firmado en 1957 por seis países europeos (Francia, RFA, Italia, Bélgica, Países Bajos y Luxemburgo) creó la Comunidad Económica Europea (CEE)?",
    options: [
      "El Tratado de Lisboa",
      "El Tratado de Roma",
      "El Tratado de Utrecht",
      "El Tratado de Versalles"
    ],
    correctIndex: 1,
    explanation: "El 25 de marzo de 1957 los seis Estados fundadores firmaron los Tratados de Roma, creando la CEE (mercado común) y la Euratom, pilares de la actual Unión Europea."
  },
  {
    id: "3eso_geo_036",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "short",
    question: "¿En qué año pasó España a ser oficialmente miembro de pleno derecho de la Comunidad Económica Europea (actual Unión Europea)?",
    placeholder: "Año (4 cifras)...",
    answer: "1986",
    acceptedAnswers: ["1986", "el 1 de enero de 1986", "1 de enero de 1986"],
    explanation: "Tras firmar el Acta de Adhesión en junio de 1985, España y Portugal ingresaron oficialmente en la CEE el 1 de enero de 1986."
  },
  {
    id: "3eso_geo_037",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué tratado firmado en 1992 creó oficialmente la Unión Europea, estableció la ciudadanía europea y fijó las condiciones para la moneda única (el euro)?",
    options: [
      "El Tratado de París",
      "El Tratado de Maastricht",
      "El Tratado de Westfalia",
      "El Tratado de Tordesillas"
    ],
    correctIndex: 1,
    explanation: "El Tratado de Maastricht (Tratado de la Unión Europea, 1992) dio un paso decisivo hacia la integración política y la Unión Económica y Monetaria."
  },
  {
    id: "3eso_geo_038",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué institución de la Unión Europea es elegida directamente por los ciudadanos europeos cada cinco años y comparte la función legislativa y presupuestaria con el Consejo de la UE?",
    options: [
      "El Tribunal de Cuentas",
      "El Banco Central Europeo",
      "El Parlamento Europeo",
      "El Comité de las Regiones"
    ],
    correctIndex: 2,
    explanation: "El Parlamento Europeo representa directamente a los ciudadanos de la Unión Europea mediante elecciones por sufragio universal directo cada cinco años."
  },
  {
    id: "3eso_geo_039",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué permite principalmente el espacio Schengen dentro de Europa?",
    options: [
      "Usar el mismo idioma oficial en todos los parlamentos nacionales",
      "La libre circulación de personas sin controles sistemáticos de pasaporte en las fronteras interiores de los países participantes",
      "La unificación de los ejércitos nacionales bajo un único mando",
      "La eliminación de las lenguas cooficiales regionales"
    ],
    correctIndex: 1,
    explanation: "El espacio Schengen suprime los controles fronterizos interiores entre los Estados participantes mientras refuerza la cooperación policial y el control en las fronteras exteriores."
  },
  {
    id: "3eso_geo_040",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "short",
    question: "¿En qué ciudad alemana tiene su sede el Banco Central Europeo (BCE), encargado de gestionar el euro y velar por la estabilidad de precios?",
    placeholder: "Nombre de la ciudad...",
    answer: "Fráncfort",
    acceptedAnswers: ["francfort", "fráncfort", "frankfurt", "francfort del meno", "fráncfort del meno", "frankfurt am main"],
    explanation: "El Banco Central Europeo tiene su sede en Fráncfort del Meno (Alemania), donde dirige la política monetaria de los países de la eurozona."
  },
  {
    id: "3eso_geo_041",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué tres dimensiones fundamentales combina el Índice de Desarrollo Humano (IDH) calculado anualmente por el PNUD de la ONU?",
    options: [
      "Superficie territorial, población total y número de aeropuertos",
      "Salud (esperanza de vida), educación (años de escolarización) y nivel de vida digno (RNB per cápita)",
      "Número de fábricas, reservas de petróleo y exportaciones militares",
      "Tasa de natalidad, superficie forestal y número de turistas"
    ],
    correctIndex: 1,
    explanation: "El IDH supera la medición puramente económica del PIB al integrar la longevidad, el acceso a la educación y el ingreso por habitante en una escala de 0 a 1."
  },
  {
    id: "3eso_geo_042",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "short",
    question: "¿Qué significan las siglas ODS, referidas a las 17 grandes metas adoptadas por la ONU dentro de la Agenda 2030?",
    placeholder: "Nombre completo...",
    answer: "Objetivos de Desarrollo Sostenible",
    acceptedAnswers: ["objetivos de desarrollo sostenible", "los objetivos de desarrollo sostenible"],
    explanation: "Los 17 Objetivos de Desarrollo Sostenible (ODS) marcan una agenda global para erradicar la pobreza, reducir desigualdades, proteger el planeta y fomentar la paz."
  },
  {
    id: "3eso_geo_043",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Para qué se utiliza el coeficiente o índice de Gini en geografía económica y social?",
    options: [
      "Para medir la altitud media de las cordilleras de un país",
      "Para medir el grado de desigualdad en la distribución de la renta o riqueza dentro de una población",
      "Para calcular la velocidad de crecimiento de una ciudad",
      "Para evaluar la contaminación acústica de las autopistas"
    ],
    correctIndex: 1,
    explanation: "El índice de Gini oscila entre 0 (igualdad total) y 1 o 100 (desigualdad máxima), mostrando cuán equitativamente se reparte el ingreso entre los habitantes de un país."
  },
  {
    id: "3eso_geo_044",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Cuál de los siguientes factores explica en gran medida la persistencia del subdesarrollo en muchos países de bajos ingresos?",
    options: [
      "El intercambio comercial desigual (exportar materias primas baratas e importar tecnología cara), la deuda externa y la debilidad institucional",
      "El exceso de inversión en investigación científica y universidades públicas",
      "La ausencia absoluta de recursos naturales en África y América Latina",
      "La existencia de demasiadas infraestructuras ferroviarias de alta velocidad"
    ],
    correctIndex: 0,
    explanation: "Muchos países en desarrollo poseen abundantes recursos naturales, pero sufren dependencia económica, deterioro de los términos de intercambio, deuda externa y conflictos o corrupción."
  },
  {
    id: "3eso_geo_045",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Cómo define el Informe Brundtland (1987) el concepto de desarrollo sostenible?",
    options: [
      "Aquel que maximiza la extracción de recursos hoy sin preocuparse por su agotamiento",
      "Aquel que satisface las necesidades del presente sin comprometer la capacidad de las generaciones futuras para satisfacer las suyas",
      "Aquel que prohíbe cualquier tipo de actividad industrial o comercial",
      "Aquel que busca únicamente el crecimiento del PIB financiero a corto plazo"
    ],
    correctIndex: 1,
    explanation: "El desarrollo sostenible busca equilibrar el bienestar social, la viabilidad económica y la conservación ecológica a largo plazo."
  },
  {
    id: "3eso_geo_046",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "short",
    question: "¿Cómo se denomina el proceso de degradación y pérdida de fertilidad del suelo en zonas áridas y semiáridas causado por el cambio climático y la sobreexplotación humana (muy preocupante en el sureste de España)?",
    placeholder: "Una palabra...",
    answer: "Desertificación",
    acceptedAnswers: ["desertificacion", "desertificación", "la desertificacion", "la desertificación"],
    explanation: "La desertificación combina sequías prolongadas, deforestación, erosión y sobrepastoreo o sobreexplotación de acuíferos, convirtiendo tierras fértiles en suelos degradados."
  },
  {
    id: "3eso_geo_047",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Cuál es la principal causa del calentamiento global observado desde la Revolución Industrial?",
    options: [
      "El aumento de la actividad volcánica en la Antártida",
      "La emisión masiva de gases de efecto invernadero (como CO₂ y metano) derivada de la quema de combustibles fósiles y la deforestación",
      "El enfriamiento gradual del núcleo solar",
      "La instalación de parques eólicos marinos"
    ],
    correctIndex: 1,
    explanation: "La combustión de carbón, petróleo y gas natural libera grandes cantidades de CO₂ que intensifican el efecto invernadero natural y elevan la temperatura media planetaria."
  },
  {
    id: "3eso_geo_048",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué propone el modelo de economía circular frente al modelo tradicional lineal de «extraer, producir y tirar»?",
    options: [
      "Aumentar la obsolescencia programada para fabricar más residuos",
      "Prolongar al máximo la vida útil de materiales y productos mediante la reducción, reutilización, reparación y reciclaje",
      "Trasladar todos los vertederos a regiones oceánicas deshabitadas",
      "Sustituir las energías renovables por combustibles fósiles baratos"
    ],
    correctIndex: 1,
    explanation: "La economía circular diseña productos duraderos y reparables para reintroducir los materiales en el ciclo productivo y minimizar tanto la extracción de materias primas como los residuos."
  },
  {
    id: "3eso_geo_049",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué objetivo central establece el Acuerdo de París sobre el cambio climático firmado en 2015?",
    options: [
      "Limitar el aumento de la temperatura media mundial muy por debajo de 2 °C (y proseguir los esfuerzos para limitarlo a 1,5 °C) respecto a los niveles preindustriales",
      "Prohibir completamente la pesca en todos los océanos del hemisferio sur",
      "Duplicar la producción mundial de carbón antes de 2030",
      "Crear una moneda ambiental única para todos los continentes"
    ],
    correctIndex: 0,
    explanation: "El Acuerdo de París compromete a los países firmantes a reducir progresivamente sus emisiones de gases de efecto invernadero para frenar el calentamiento global."
  },
  {
    id: "3eso_geo_050",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "short",
    question: "¿Con qué siglas se conoce la organización internacional fundada en 1945 tras la Segunda Guerra Mundial con sede en Nueva York para preservar la paz y la cooperación global?",
    placeholder: "Siglas o nombre...",
    answer: "ONU",
    acceptedAnswers: ["onu", "la onu", "organizacion de las naciones unidas", "organización de las naciones unidas", "naciones unidas"],
    explanation: "La Organización de las Naciones Unidas (ONU) agrupa actualmente a 193 Estados miembros y coordina agencias clave como la UNESCO, la OMS, UNICEF y el ACNUR."
  },
  // =========================================================================
  // 3º ESO · HISTORIA (50 preguntas)
  // =========================================================================
  {
    id: "3eso_his_001",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué tres rasgos estructurales definían al Antiguo Régimen europeo entre los siglos XVI y XVIII?",
    options: [
      "Democracia parlamentaria, sociedad de clases e industria mecanizada",
      "Monarquía absoluta, sociedad estamental privilegiada y economía predominantemente agraria de base señorial",
      "Repúblicas federales, sufragio universal y economía planificada",
      "Feudalismo descentralizado sin reyes, economía digital y ausencia de comercio"
    ],
    correctIndex: 1,
    explanation: "El término Antiguo Régimen (acuñado por los revolucionarios franceses) describe el orden político absolutista, la división jurídica en estamentos y la primacía económica de la agricultura señorial."
  },
  {
    id: "3eso_his_002",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Cómo se dividía jurídicamente la sociedad estamental del Antiguo Régimen?",
    options: [
      "En clase alta, clase media y clase trabajadora según su renta anual",
      "En dos estamentos privilegiados (nobleza y clero) y un estamento no privilegiado (Tercer Estado o estado llano)",
      "En ciudadanos con voto y extranjeros sin derechos",
      "En industriales, funcionarios y campesinos propietarios por igual"
    ],
    correctIndex: 1,
    explanation: "Nobleza y clero disfrutaban de privilegios legales y fiscales (no pagaban impuestos directos), mientras que el Tercer Estado —más del 90 % de la población— sostenía económicamente al Estado."
  },
  {
    id: "3eso_his_003",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "short",
    question: "¿Cómo se denominaba el tributo obligatorio por el cual los campesinos debían entregar la décima parte de sus cosechas y ganado a la Iglesia durante el Antiguo Régimen?",
    placeholder: "Nombre del tributo...",
    answer: "Diezmo",
    acceptedAnswers: ["diezmo", "el diezmo"],
    explanation: "El diezmo constituía una de las principales fuentes de ingresos del clero y suponía una pesada carga fiscal sobre el campesinado, junto con las rentas señoriales y los impuestos reales."
  },
  {
    id: "3eso_his_004",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué rasgo fundamental caracterizaba la movilidad social en la sociedad estamental?",
    options: [
      "La igualdad plena ante la ley de todos los súbditos desde su nacimiento",
      "El inmovilismo social, ya que la pertenencia a un estamento venía determinada por el nacimiento (salvo en el clero)",
      "El acceso libre de cualquier campesino a los altos cargos militares y cortesanos",
      "La rotación obligatoria de privilegios cada diez años"
    ],
    correctIndex: 1,
    explanation: "La sociedad estamental era cerrada y jurídicamente desigual: nacer noble otorgaba privilegios permanentes, mientras que un burgués rico seguía perteneciendo al estado llano."
  },
  {
    id: "3eso_his_005",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿En qué principio ideológico se justificaba la monarquía absoluta de los siglos XVII y XVIII?",
    options: [
      "En la soberanía nacional expresada en unas elecciones libres",
      "En el origen divino del poder real, por el cual el monarca concentraba todos los poderes y solo respondía ante Dios",
      "En la subordinación del rey a una constitución escrita y a tribunales independientes",
      "En la elección periódica del rey por los gremios artesanales"
    ],
    correctIndex: 1,
    explanation: "Teóricos como Bossuet defendieron el absolutismo de derecho divino: el rey dictaba leyes, gobernaba, administraba justicia y recaudaba impuestos sin límites constitucionales."
  },
  {
    id: "3eso_his_006",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "short",
    question: "¿Qué monarca francés, apodado el «Rey Sol» y constructor del Palacio de Versalles, representó el máximo exponente del absolutismo europeo?",
    placeholder: "Nombre y numeral romano...",
    answer: "Luis XIV",
    acceptedAnswers: ["luis xiv", "luis 14", "luis catorce", "rey luis xiv"],
    explanation: "Luis XIV de Francia (1643–1715) sometió a la nobleza en la corte de Versalles, centralizó la administración y encarnó el absolutismo resumido en la frase atribuida «El Estado soy yo»."
  },
  {
    id: "3eso_his_007",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Cómo evolucionaba la población bajo el régimen demográfico antiguo?",
    options: [
      "Con baja natalidad, muy baja mortalidad y una esperanza de vida superior a los 75 años",
      "Con elevadas natalidad y mortalidad, escaso crecimiento vegetativo y periódicas crisis de subsistencia y epidemias",
      "Con crecimiento explosivo constante superior al 4 % anual sin hambrunas",
      "Con tasas nulas de mortalidad infantil gracias a la vacunación masiva"
    ],
    correctIndex: 1,
    explanation: "Las malas cosechas disparaban el precio del grano y provocaban hambrunas y epidemias que diezmaban periódicamente a una población con esperanza de vida en torno a los 30-35 años."
  },
  {
    id: "3eso_his_008",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué eran las tierras amortizadas (o de «manos muertas») y los mayorazgos nobiliarios en el Antiguo Régimen?",
    options: [
      "Tierras comunales recién repartidas entre los jornaleros más pobres",
      "Propiedades vinculadas a la Iglesia, a la nobleza o a los municipios que no podían venderse, dividirse ni salir al mercado libre",
      "Parcelas estériles abandonadas tras la conquista romana",
      "Fincas hipotecadas por bancos modernos para financiar ferrocarriles"
    ],
    correctIndex: 1,
    explanation: "Al quedar gran parte de la tierra fuera del mercado (amortizada), se frenaban la inversión, la modernización agrícola y el acceso a la propiedad de nuevos agricultores."
  },
  {
    id: "3eso_his_009",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué papel desempeñaban los gremios en las ciudades del Antiguo Régimen?",
    options: [
      "Eran partidos políticos que competían en elecciones municipales",
      "Eran asociaciones de artesanos de un mismo oficio que monopolizaban la producción y regulaban precios, calidad, salarios y acceso al oficio",
      "Eran compañías navieras especializadas únicamente en el comercio con China",
      "Eran tribunales militares encargados de defender las fronteras marítimas"
    ],
    correctIndex: 1,
    explanation: "Los gremios garantizaban la calidad artesanal y protegían a sus miembros, pero su rigidez frenaba la innovación técnica y la libre competencia, por lo que fueron criticados por los ilustrados."
  },
  {
    id: "3eso_his_010",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "short",
    question: "¿Qué grupo social urbano perteneciente al Tercer Estado —integrado por comerciantes, financieros, profesionales liberales y propietarios— acumuló riqueza y encabezó la oposición a los privilegios estamentales?",
    placeholder: "Una palabra...",
    answer: "Burguesía",
    acceptedAnswers: ["burguesia", "burguesía", "la burguesia", "la burguesía"],
    explanation: "La burguesía poseía creciente poder económico y formación cultural, pero carecía de participación política y sufría las trabas fiscales y jurídicas del sistema estamental."
  },
  {
    id: "3eso_his_011",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Cuáles fueron los principios fundamentales del movimiento intelectual de la Ilustración en el siglo XVIII?",
    options: [
      "La defensa del dogmatismo, la censura y los privilegios feudales",
      "La primacía de la razón, la fe en el progreso, la educación, la tolerancia y la crítica al absolutismo y a la sociedad estamental",
      "El retorno a la teocracia medieval y el rechazo de las ciencias experimentales",
      "La exaltación exclusiva del sentimiento irracional sobre el pensamiento crítico"
    ],
    correctIndex: 1,
    explanation: "Conocido como el «Siglo de las Luces», el movimiento ilustrado propuso iluminar la sociedad mediante la razón crítica, el conocimiento científico y la defensa de los derechos naturales."
  },
  {
    id: "3eso_his_012",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué monumental obra colectiva dirigida por Denis Diderot y Jean le Rond d'Alembert entre 1751 y 1772 recopiló el saber científico, técnico y filosófico de la Ilustración?",
    options: [
      "La Utopía",
      "La Enciclopedia (Encyclopédie)",
      "El Príncipe",
      "La Suma Teológica"
    ],
    correctIndex: 1,
    explanation: "La «Enciclopedia o Diccionario razonado de las ciencias, las artes y los oficios» difundió las ideas ilustradas por toda Europa y América pese a la oposición de la censura absolutista."
  },
  {
    id: "3eso_his_013",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "short",
    question: "¿Qué pensador ilustrado francés defendió la división de poderes (legislativo, ejecutivo y judicial) para evitar la tiranía en su obra «El espíritu de las leyes» (1748)?",
    placeholder: "Apellido o título...",
    answer: "Montesquieu",
    acceptedAnswers: ["montesquieu", "baron de montesquieu", "barón de montesquieu", "charles-louis de secondat"],
    explanation: "Montesquieu argumentó que la libertad política solo se preserva cuando el poder frena al poder mediante órganos independientes encargados de legislar, gobernar y juzgar."
  },
  {
    id: "3eso_his_014",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué concepto político revolucionario formuló Jean-Jacques Rousseau en «El contrato social» (1762)?",
    options: [
      "El derecho divino indiscutible de las dinastías reales",
      "La soberanía popular o nacional, según la cual el poder reside en la comunidad de ciudadanos y las leyes expresan la voluntad general",
      "La necesidad de restablecer la servidumbre campesina en toda Europa",
      "La concentración de todos los cargos públicos en manos de la nobleza"
    ],
    correctIndex: 1,
    explanation: "Rousseau sostuvo que la legitimidad política nace de un pacto libre entre ciudadanos iguales, rompiendo con el origen divino de la autoridad monárquica."
  },
  {
    id: "3eso_his_015",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué buscaban los monarcas del Despotismo Ilustrado (como Federico II de Prusia, Catalina II de Rusia o Carlos III de España), sintetizado en el lema «Todo para el pueblo, pero sin el pueblo»?",
    options: [
      "Establecer el sufragio universal y renunciar voluntariamente al trono",
      "Modernizar la economía, la administración y la educación aplicando reformas ilustradas sin renunciar a su poder absoluto",
      "Abolir inmediatamente la nobleza y repartir el palacio real",
      "Ceder el gobierno completo a los parlamentos elegidos por los campesinos"
    ],
    correctIndex: 1,
    explanation: "El Despotismo Ilustrado combinó reformas racionalizadoras «desde arriba» para fortalecer el Estado y mejorar el bienestar material, pero mantuvo intacto el absolutismo político."
  },
  {
    id: "3eso_his_016",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "short",
    question: "¿Qué rey Borbón español (1759–1788), recordado popularmente como «el mejor alcalde de Madrid», representó el apogeo del Despotismo Ilustrado en España?",
    placeholder: "Nombre y numeral romano...",
    answer: "Carlos III",
    acceptedAnswers: ["carlos iii", "carlos 3", "carlos tercero", "rey carlos iii"],
    explanation: "Carlos III gobernó apoyado por ministros ilustrados como Floridablanca, Campomanes y Aranda, impulsando reformas económicas, educativas y la gran transformación urbanística de Madrid."
  },
  {
    id: "3eso_his_017",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué supusieron los Decretos de Nueva Planta promulgados por Felipe V entre 1707 y 1716?",
    options: [
      "La concesión de nuevos fueros independientes a cada provincia",
      "La abolición de los fueros, Cortes e instituciones propias de los territorios de la Corona de Aragón y la imposición de un modelo centralizado inspirado en Castilla",
      "La independencia inmediata de las colonias americanas",
      "La prohibición de construir edificios públicos en estilo barroco"
    ],
    correctIndex: 1,
    explanation: "Como castigo por haber apoyado al archiduque Carlos en la Guerra de Sucesión y siguiendo el modelo centralista francés, Felipe V unificó jurídica y administrativamente casi toda España (manteniendo los fueros vascos y navarros)."
  },
  {
    id: "3eso_his_018",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Cuál de las siguientes medidas reformistas corresponde al reinado de Carlos III en España?",
    options: [
      "La conquista del Imperio azteca y la fundación del Virreinato de Nueva España",
      "La colonización de Sierra Morena, la declaración de honestidad de los oficios manuales y la apertura del comercio americano a trece puertos españoles",
      "La aprobación de la Constitución democrática de 1978",
      "La expulsión de los moriscos en 1609"
    ],
    correctIndex: 1,
    explanation: "Bajo Carlos III se promovieron las Nuevas Poblaciones de Sierra Morena (dirigidas por Olavide), se dignificó legalmente el trabajo artesanal en 1783 y se liberalizó el comercio con Indias en 1778."
  },
  {
    id: "3eso_his_019",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué figura destacada de la Ilustración española escribió el «Informe sobre la Ley Agraria» (1795), donde diagnosticó los obstáculos que frenaban el campo español?",
    options: [
      "Gaspar Melchor de Jovellanos",
      "Miguel de Cervantes",
      "Francisco Pizarro",
      "Lope de Vega"
    ],
    correctIndex: 0,
    explanation: "Jovellanos fue uno de los más lúcidos ilustrados españoles: defendió la desamortización gradual, la mejora de la educación técnica y las reformas económicas frente al inmovilismo."
  },
  {
    id: "3eso_his_020",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "short",
    question: "¿Cómo se conoce la revuelta popular ocurrida en Madrid en marzo de 1766 contra el ministro de Hacienda de Carlos III, desencadenada por la carestía del pan y el bando que prohibía capas largas y sombreros chambergo?",
    placeholder: "Nombre del motín...",
    answer: "Motín de Esquilache",
    acceptedAnswers: ["motin de esquilache", "motín de esquilache", "el motin de esquilache", "el motín de esquilache"],
    explanation: "El Motín de Esquilache obligó a Carlos III a destituir a su ministro italiano, rebajar el precio de los alimentos básicos y nombrar ministros españoles ilustrados; además precedió a la expulsión de los jesuitas (1767)."
  },
  {
    id: "3eso_his_021",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué hecho desencadenó la Guerra de Sucesión Española (1701–1714)?",
    options: [
      "La invasión napoleónica de la península ibérica",
      "La muerte sin descendencia en 1700 de Carlos II, último monarca español de la dinastía de los Austrias",
      "La derrota de la Armada Invencible frente a Inglaterra",
      "El descubrimiento del océano Pacífico"
    ],
    correctIndex: 1,
    explanation: "El testamento de Carlos II designó heredero a Felipe de Anjou (nieto de Luis XIV), pero las potencias europeas temieron una unión franco-española y apoyaron al candidato austriaco."
  },
  {
    id: "3eso_his_022",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué dos bandos se enfrentaron en la dimensión civil e internacional de la Guerra de Sucesión Española?",
    options: [
      "Felipe de Anjou (apoyado por Francia y la mayoría de Castilla) frente al archiduque Carlos de Habsburgo (apoyado por la Gran Alianza europea y la Corona de Aragón)",
      "Portugal y Rusia frente a Suecia y el Imperio otomano",
      "Los comuneros de Castilla frente a Carlos I",
      "Los colonos norteamericanos frente a la Corona española"
    ],
    correctIndex: 0,
    explanation: "La Corona de Aragón temía el centralismo borbónico y apoyó al archiduque Carlos, mientras la Gran Alianza (Gran Bretaña, Austria, Provincias Unidas y Portugal) buscaba preservar el equilibrio europeo."
  },
  {
    id: "3eso_his_023",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "short",
    question: "¿Qué tratado firmado en 1713 (completado en Rastatt en 1714) puso fin a la Guerra de Sucesión Española, reconoció a Felipe V como rey de España y cedió Gibraltar y Menorca a Gran Bretaña?",
    placeholder: "Nombre del tratado...",
    answer: "Tratado de Utrecht",
    acceptedAnswers: ["tratado de utrecht", "paz de utrecht", "utrecht", "tratados de utrecht"],
    explanation: "En el Tratado de Utrecht España perdió sus posesiones europeas (Países Bajos españoles, Nápoles, Milán, Cerdeña, Sicilia, Gibraltar y Menorca) y Gran Bretaña se consolidó como potencia marítima."
  },
  {
    id: "3eso_his_024",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué sistema político quedó consolidado en Inglaterra tras la Revolución Gloriosa de 1688 y la firma de la Declaración de Derechos («Bill of Rights») de 1689?",
    options: [
      "Una monarquía absoluta de derecho divino sin parlamento",
      "Una monarquía parlamentaria en la que el rey estaba sometido a las leyes y el Parlamento controlaba los impuestos y la legislación",
      "Una dictadura militar vitalicia",
      "Un imperio teocrático dirigido por el papado"
    ],
    correctIndex: 1,
    explanation: "El parlamentarismo británico se convirtió en el principal modelo político admirado por ilustrados como Montesquieu y Voltaire frente al absolutismo continental."
  },
  {
    id: "3eso_his_025",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué motivo central provocó el descontento de las Trece Colonias norteamericanas contra la Corona británica a partir de la década de 1760?",
    options: [
      "La decisión británica de conceder independencia inmediata a Canadá",
      "La imposición de nuevos impuestos sobre el timbre, el papel y el té sin que las colonias tuvieran representación en el Parlamento de Londres",
      "La prohibición británica de hablar inglés en Norteamérica",
      "El envío de ayuda económica británica gratuita a los colonos"
    ],
    correctIndex: 1,
    explanation: "Tras la Guerra de los Siete Años, Londres quiso recaudar impuestos en América; los colonos respondieron con el principio ilustrado «no taxation without representation» (ningún impuesto sin representación)."
  },
  {
    id: "3eso_his_026",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "short",
    question: "¿En qué año firmaron los representantes de las Trece Colonias la Declaración de Independencia de los Estados Unidos de América?",
    placeholder: "Año (4 cifras)...",
    answer: "1776",
    acceptedAnswers: ["1776", "4 de julio de 1776", "el 4 de julio de 1776"],
    explanation: "El 4 de julio de 1776 el Segundo Congreso Continental aprobó en Filadelfia la Declaración de Independencia, redactada en lo esencial por Thomas Jefferson con principios ilustrados."
  },
  {
    id: "3eso_his_027",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué famoso acto de protesta tuvo lugar en diciembre de 1773 cuando colonos disfrazados arrojaron al mar cargamentos de la Compañía Británica de las Indias Orientales?",
    options: [
      "La toma de la Bastilla",
      "El Motín del Té de Boston (Boston Tea Party)",
      "El Pacto de Familia",
      "El Sitio de Zaragoza"
    ],
    correctIndex: 1,
    explanation: "La dura represalia británica tras el Motín del Té (las llamadas Leyes Intolerables) unió a las Trece Colonias y precipitó el inicio de la guerra en 1775."
  },
  {
    id: "3eso_his_028",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué papel desempeñaron España y Francia en la Guerra de Independencia de los Estados Unidos (1775–1783)?",
    options: [
      "Lucharon aliadas con Gran Bretaña para aplastar la rebelión colonial",
      "Apoyaron con dinero, suministros y tropas a los rebeldes estadounidenses frente a Gran Bretaña, lo que permitió a España recuperar Menorca y las Floridas en 1783",
      "Se mantuvieron completamente neutrales durante todo el conflicto",
      "Anexionaron Nueva York y Boston a sus respectivos imperios"
    ],
    correctIndex: 1,
    explanation: "La intervención francesa (Lafayette, Rochambeau) y española (suministros y campañas victoriosas de Bernardo de Gálvez en el Misisipi y Pensacola) resultó decisiva para la derrota británica."
  },
  {
    id: "3eso_his_029",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Por qué constituyó un hito histórico la Constitución de los Estados Unidos aprobada en 1787?",
    options: [
      "Porque instauró la primera monarquía absoluta de América",
      "Porque fue la primera constitución liberal escrita que organizó una república federal basada en la soberanía popular y la división de poderes",
      "Porque abolió inmediatamente todas las fronteras entre América y Europa",
      "Porque entregó todo el poder ejecutivo al rey de Inglaterra"
    ],
    correctIndex: 1,
    explanation: "La Constitución de 1787 plasmó por primera vez en un texto legal las teorías ilustradas de Montesquieu y Locke, aunque inicialmente excluyó del voto a mujeres, población indígena y personas esclavizadas."
  },
  {
    id: "3eso_his_030",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "short",
    question: "¿Quién dirigió el Ejército Continental durante la Guerra de Independencia estadounidense y se convirtió en 1789 en el primer presidente de los Estados Unidos?",
    placeholder: "Nombre y apellido...",
    answer: "George Washington",
    acceptedAnswers: ["george washington", "washington"],
    explanation: "George Washington condujo a las tropas coloniales a la victoria definitiva en Yorktown (1781) y presidió la Convención Constitucional antes de ser elegido primer presidente."
  },
  {
    id: "3eso_his_031",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Cuál era el principio básico de la doctrina económica mercantilista aplicada por las monarquías absolutas de los siglos XVII y XVIII?",
    options: [
      "La eliminación total de los aranceles y la no intervención del Estado",
      "Que la riqueza de una nación depende de acumular metales preciosos (oro y plata), promoviendo exportaciones y restringiendo importaciones mediante proteccionismo",
      "Que únicamente el trabajo campesino genera valor y la industria es estéril",
      "Que todos los bienes deben repartirse sin uso de moneda"
    ],
    correctIndex: 1,
    explanation: "El mercantilismo (impulsado en Francia por Colbert) defendía la intervención estatal, las compañías comerciales privilegiadas, los aranceles proteccionistas y el fomento de manufacturas nacionales."
  },
  {
    id: "3eso_his_032",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué eran las Reales Fábricas (o manufacturas reales) creadas en España durante el siglo XVIII, como la de Tapices de Santa Bárbara en Madrid o la de Cristales de La Granja?",
    options: [
      "Fábricas textiles movidas por motores eléctricos y robots",
      "Grandes talleres promovidos y financiados por la Corona para elaborar artículos de lujo y reducir las importaciones del extranjero",
      "Mercados rurales semanales libres de impuestos",
      "Astillero exclusivos de piratas del Caribe"
    ],
    correctIndex: 1,
    explanation: "Siguiendo el modelo mercantilista francés, los Borbones crearon Reales Fábricas de tapices, porcelana, vidrio o paños para abastecer a la Corte y evitar la salida de metales preciosos."
  },
  {
    id: "3eso_his_033",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "short",
    question: "¿Cómo se denomina la teoría económica francesa del siglo XVIII, fundada por François Quesnay, que consideraba la agricultura como única fuente de riqueza y defendía la libertad económica («laissez faire»)?",
    placeholder: "Una palabra...",
    answer: "Fisiocracia",
    acceptedAnswers: ["fisiocracia", "la fisiocracia"],
    explanation: "La fisiocracia se opuso al intervencionismo mercantilista defendiendo la propiedad privada de la tierra, la libertad de comercio de granos y las leyes naturales de la economía."
  },
  {
    id: "3eso_his_034",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué defendió el economista escocés Adam Smith en «La riqueza de las naciones» (1776), obra fundacional del liberalismo económico?",
    options: [
      "El control estatal estricto de todos los precios y la conservación de los gremios",
      "La libertad económica, la división del trabajo y la autorregulación del mercado guiada por la oferta, la demanda y el interés propio («mano invisible»)",
      "La prohibición total del comercio exterior para conservar el oro",
      "La supresión de la propiedad privada de talleres y empresas"
    ],
    correctIndex: 1,
    explanation: "Adam Smith sostuvo que la riqueza procede del trabajo humano productivo y que la libre competencia, sin trabas gremiales ni monopolios estatales, impulsa la prosperidad general."
  },
  {
    id: "3eso_his_035",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué intercambios componían el denominado «comercio triangular» atlántico de los siglos XVII y XVIII?",
    options: [
      "Europa enviaba trigo a Asia, Asia enviaba carbón a Oceanía y Oceanía enviaba hierro a Europa",
      "Europa enviaba manufacturas a África; de África se transportaban personas esclavizadas a América; y de América llegaban azúcar, algodón, tabaco, café y metales preciosos a Europa",
      "América enviaba barcos de vapor a África a cambio de porcelana china",
      "Solo participaban barcos sin fines lucrativos entre España, Italia y Grecia"
    ],
    correctIndex: 1,
    explanation: "El comercio triangular generó enormes beneficios para puertos europeos como Liverpool, Nantes o Bristol a costa del sufrimiento y la trata forzada de millones de personas africanas."
  },
  {
    id: "3eso_his_036",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Por qué recurrieron muchos comerciantes europeos del siglo XVIII al sistema de trabajo a domicilio («domestic system»)?",
    options: [
      "Para eludir las rígidas normas y altos precios de los gremios urbanos entregando materias primas a familias campesinas para que hilaran o tejieran en sus casas",
      "Porque las ciudades habían prohibido la presencia de comerciantes",
      "Para instalar grandes máquinas de vapor dentro de cada vivienda rural",
      "Para garantizar vacaciones pagadas a los aprendices gremiales"
    ],
    correctIndex: 0,
    explanation: "El trabajo a domicilio permitió abaratar costes, aumentar la producción textil y complementar los ingresos campesinos en épocas de menor faena agrícola, antecediendo al sistema fabril."
  },
  {
    id: "3eso_his_037",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "short",
    question: "¿Cómo se llamó la concesión comercial otorgada a Gran Bretaña en el Tratado de Utrecht que le autorizaba a enviar cada año un barco cargado de mercancías a las colonias españolas de América?",
    placeholder: "Tres palabras...",
    answer: "Navío de permiso",
    acceptedAnswers: ["navio de permiso", "navío de permiso", "el navio de permiso", "el navío de permiso"],
    explanation: "Junto con el asiento de negros (trata de esclavos), el navío de permiso rompió el monopolio comercial español en América y sirvió de tapadera para un intenso contrabando británico."
  },
  {
    id: "3eso_his_038",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué transformó el Reglamento de Libre Comercio de 1778 aprobado durante el reinado de Carlos III?",
    options: [
      "Prohibió por completo la navegación entre España y América",
      "Puso fin al monopolio de Cádiz y autorizó a trece puertos españoles y veinticuatro americanos a comerciar directamente entre sí",
      "Regaló las flotas mercantes españolas a Holanda",
      "Sustituyó el comercio marítimo por rutas terrestres a través de Siberia"
    ],
    correctIndex: 1,
    explanation: "La liberalización del tráfico imperial reactivó puertos periféricos como Barcelona, Málaga, Santander o La Coruña e incrementó notablemente los intercambios coloniales y la recaudación."
  },
  {
    id: "3eso_his_039",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Cuál era el objetivo principal de las Sociedades Económicas de Amigos del País fundadas en la España del siglo XVIII (como la Real Sociedad Bascongada o la Matritense)?",
    options: [
      "Organizar ejércitos privados para invadir Portugal",
      "Promover el desarrollo económico mediante la difusión de mejoras agrícolas, técnicas industriales, escuelas de oficios e ideas ilustradas",
      "Recaudar el diezmo eclesiástico en las parroquias rurales",
      "Impedir la impresión de libros científicos en español"
    ],
    correctIndex: 1,
    explanation: "Impulsadas por nobles, eclesiásticos y burgueses ilustrados con apoyo de Carlos III, estas sociedades actuaron como focos de modernización económica y educativa en toda España."
  },
  {
    id: "3eso_his_040",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "short",
    question: "¿Qué institución financiera nacional —antecedente directo del actual Banco de España— se fundó en 1782 bajo el reinado de Carlos III para emitir vales reales y financiar al Estado?",
    placeholder: "Nombre del banco...",
    answer: "Banco de San Carlos",
    acceptedAnswers: ["banco de san carlos", "banco nacional de san carlos", "el banco de san carlos", "real banco de san carlos"],
    explanation: "Promovido por Francisco Cabarrús, el Banco Nacional de San Carlos (1782) fue el primer banco central moderno de España, luego transformado en Banco de San Fernando y Banco de España."
  },
  {
    id: "3eso_his_041",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué principios estéticos definieron al arte neoclásico de la segunda mitad del siglo XVIII frente al Barroco y el Rococó?",
    options: [
      "La ornamentación excesiva, las líneas curvas recargadas y el dramatismo emocional extremo",
      "La sobriedad, la armonía, la simetría, la claridad racional y la imitación de los modelos de la Antigüedad clásica grecorromana",
      "La abstracción geométrica pura sin figuras humanas ni referencias históricas",
      "El uso exclusivo de vidrio y acero en rascacielos urbanos"
    ],
    correctIndex: 1,
    explanation: "Impulsado por la Ilustración y el hallazgo arqueológico de Pompeya y Herculano, el Neoclasicismo recuperó columnas, frontones, proporciones equilibradas y temas cívicos y morales."
  },
  {
    id: "3eso_his_042",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué gran proyecto urbanístico ilustrado transformó el borde oriental de Madrid bajo Carlos III en un bulevar científico y monumental?",
    options: [
      "La construcción de la Gran Vía y la Plaza de España",
      "El Salón del Prado (actual Paseo del Prado), con el Real Jardín Botánico, el edificio del Museo del Prado y las fuentes de Cibeles, Neptuno y Apolo",
      "El trazado medieval de la muralla árabe de la Almudena",
      "La construcción de las Cuatro Torres Business Area"
    ],
    correctIndex: 1,
    explanation: "Carlos III impulsó en el Prado un gran espacio público de paseo, ciencia y cultura que reflejaba el ideal ilustrado de higiene, belleza urbana y utilidad pública."
  },
  {
    id: "3eso_his_043",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "short",
    question: "¿Qué gran arquitecto neoclásico madrileño diseñó el edificio del actual Museo del Prado (proyectado originalmente como Real Gabinete de Historia Natural) y el Real Observatorio Astronómico de Madrid?",
    placeholder: "Nombre y apellido...",
    answer: "Juan de Villanueva",
    acceptedAnswers: ["juan de villanueva", "villanueva"],
    explanation: "Juan de Villanueva (1739–1811) fue el máximo exponente de la arquitectura neoclásica española; también trazó la fachada actual de la Plaza Mayor de Madrid y el Real Jardín Botánico."
  },
  {
    id: "3eso_his_044",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué arquitecto italiano al servicio de Carlos III diseñó la emblemática Puerta de Alcalá de Madrid (inaugurada en 1778)?",
    options: [
      "Gian Lorenzo Bernini",
      "Francesco Sabatini",
      "Antoni Gaudí",
      "Juan de Herrera"
    ],
    correctIndex: 1,
    explanation: "Francesco Sabatini proyectó la Puerta de Alcalá en estilo neoclásico con cinco vanos en granito y piedra caliza blanca, además de la Real Casa de la Aduana y los jardines que llevan su nombre."
  },
  {
    id: "3eso_his_045",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué pintor francés es el principal representante de la pintura neoclásica gracias a obras de contenido cívico y dibujo preciso como «El juramento de los Horacios» (1784)?",
    options: [
      "Diego Velázquez",
      "Jacques-Louis David",
      "Claude Monet",
      "El Greco"
    ],
    correctIndex: 1,
    explanation: "Jacques-Louis David empleó composiciones sobrias, dibujo firme y episodios de la Roma republicana para exaltar la virtud cívica, el deber y el sacrificio por la patria."
  },
  {
    id: "3eso_his_046",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "short",
    question: "¿Qué pintor aragonés (1746–1828), pintor de cámara de la corte borbónica, retrató las fiestas madrileñas en sus cartones para tapices y abrió camino al arte contemporáneo con sus «Pinturas negras»?",
    placeholder: "Nombre y apellido...",
    answer: "Francisco de Goya",
    acceptedAnswers: ["francisco de goya", "goya", "francisco goya", "francisco de goya y lucientes"],
    explanation: "Francisco de Goya transitó desde el luminoso Rococó de los cartones para la Real Fábrica de Tapices hasta la crítica ilustrada, el drama de la Guerra de la Independencia y el expresionismo visionario de la Quinta del Sordo."
  },
  {
    id: "3eso_his_047",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué objetivo crítico perseguía Francisco de Goya en su célebre serie de 80 grabados titulada «Los Caprichos» (1799), donde figura «El sueño de la razón produce monstruos»?",
    options: [
      "Alabar sin matices las supersticiones y privilegios del Antiguo Régimen",
      "Satirizar desde una mirada ilustrada la ignorancia, la superstición, la hipocresía y los vicios de la sociedad española",
      "Ilustrar un manual militar sobre tácticas navales británicas",
      "Copiar fielmente retratos de emperadores romanos"
    ],
    correctIndex: 1,
    explanation: "En «Los Caprichos», Goya combinó aguafuerte y aguatinta para denunciar los abusos sociales, la corrupción, los matrimonios de conveniencia y el fanatismo cuando la razón duerme."
  },
  {
    id: "3eso_his_048",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Por qué resulta excepcional el retrato colectivo «La familia de Carlos IV» (1800), pintado por Goya y conservado en el Museo del Prado?",
    options: [
      "Porque presenta a los reyes idealizados como dioses griegos rodeados de nubes",
      "Porque retrata a los miembros de la familia real con extraordinaria sinceridad psicológica y pincelada suelta, evitando la adulación cortesana",
      "Porque está pintado completamente en blanco y negro sin color",
      "Porque representa una batalla naval en el estrecho de Gibraltar"
    ],
    correctIndex: 1,
    explanation: "Inspirándose en el juego espacial de «Las Meninas» de Velázquez (incluso Goya se autorretrata al fondo), el pintor capta el brillo de las telas y la personalidad sin filtros de cada retratado."
  },
  {
    id: "3eso_his_049",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué conjunto histórico-cultural madrileño, estrechamente ligado a las reformas ilustradas del siglo XVIII, fue inscrito en 2021 en la Lista del Patrimonio Mundial de la UNESCO con el nombre de «Paisaje de la Luz»?",
    options: [
      "El Paseo del Prado y el parque del Buen Retiro",
      "El estadio Santiago Bernabéu y el Paseo de la Castellana norte",
      "El aeropuerto Adolfo Suárez Madrid-Barajas y el parque Juan Carlos I",
      "La Casa de Campo y la estación de Chamartín"
    ],
    correctIndex: 0,
    explanation: "La UNESCO reconoció el valor universal del Paseo del Prado (primer gran paseo urbano arbolado europeo unido a ciencia y museos) y los jardines históricos del Buen Retiro."
  },
  {
    id: "3eso_his_050",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "short",
    question: "¿Qué palacio monumental de Madrid mandó construir Felipe V en 1738 tras el incendio del antiguo Alcázar de los Austrias, según proyectos de Filippo Juvarra y Giovanni Battista Sacchetti?",
    placeholder: "Nombre del palacio...",
    answer: "Palacio Real de Madrid",
    acceptedAnswers: ["palacio real", "palacio real de madrid", "el palacio real", "palacio de oriente", "el palacio de oriente"],
    explanation: "El Palacio Real de Madrid (o Palacio de Oriente) fue concebido como símbolo dinástico de los Borbones en piedra de granito y caliza para evitar futuros incendios y fue habitado por primera vez por Carlos III en 1764."
  },
  // =========================================================================
  // 3º ESO · BIOLOGÍA Y GEOLOGÍA (50 preguntas)
  // =========================================================================
  {
    id: "3eso_bg_001",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Qué secuencia ordena correctamente los niveles de organización biológica del cuerpo humano de menor a mayor complejidad?",
    options: [
      "Tejido → célula → órgano → aparato → organismo",
      "Célula → tejido → órgano → aparato o sistema → organismo",
      "Célula → órgano → tejido → sistema → organismo",
      "Órgano → célula → tejido → organismo → sistema"
    ],
    correctIndex: 1,
    explanation: "Las células especializadas se agrupan en tejidos, varios tejidos forman órganos, los órganos cooperan en aparatos y sistemas, y su integración constituye el organismo completo."
  },
  {
    id: "3eso_bg_002",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Qué función vital desempeñan las mitocondrias en las células eucariotas humanas?",
    options: [
      "Almacenar el ADN cromosómico nuclear de la célula",
      "Realizar la respiración celular para obtener energía química aprovechable (ATP) a partir de nutrientes y oxígeno",
      "Ejecutar la fotosíntesis usando luz solar",
      "Regular exclusivamente la entrada de agua en el exterior celular"
    ],
    correctIndex: 1,
    explanation: "Las mitocondrias actúan como las centrales energéticas celulares: oxidan glucosa y otros sustratos en presencia de oxígeno para producir ATP."
  },
  {
    id: "3eso_bg_003",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "short",
    question: "¿Qué diminutos orgánulos celulares no membranosos —presentes libres en el citoplasma o adheridos al retículo endoplasmático rugoso— se encargan de sintetizar las proteínas?",
    placeholder: "Nombre de los orgánulos...",
    answer: "Ribosomas",
    acceptedAnswers: ["ribosomas", "ribosoma", "los ribosomas"],
    explanation: "Los ribosomas leen la información genética del ARN mensajero y ensamblan aminoácidos en el orden preciso para construir cada proteína."
  },
  {
    id: "3eso_bg_004",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Cuál es la misión principal del aparato de Golgi dentro de la célula humana?",
    options: [
      "Destruir el núcleo durante la división celular",
      "Modificar, madurar y empaquetar en vesículas proteínas y lípidos procedentes del retículo endoplasmático para su secreción o destino celular",
      "Generar impulsos nerviosos eléctricos hacia los músculos",
      "Producir glóbulos rojos en el interior de la membrana plasmática"
    ],
    correctIndex: 1,
    explanation: "El aparato de Golgi es un conjunto de sacos membranosos aplanados (dictiosomas) que procesa y distribuye moléculas hacia el exterior celular o hacia otros orgánulos como los lisosomas."
  },
  {
    id: "3eso_bg_005",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Cuáles son los cuatro grandes grupos básicos de tejidos que componen el cuerpo humano?",
    options: [
      "Óseo, sanguíneo, respiratorio y digestivo",
      "Epitelial, conectivo, muscular y nervioso",
      "Dérmico, cardíaco, hormonal e inmunitario",
      "Meristemático, vascular, parenquimático y epidérmico"
    ],
    correctIndex: 1,
    explanation: "Todos los órganos humanos resultan de la combinación de tejido epitelial (revestimiento y glándulas), conectivo (conjuntivo, adiposo, cartilaginoso, óseo y sangre), muscular y nervioso."
  },
  {
    id: "3eso_bg_006",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Qué caracteriza al tejido muscular liso, presente en las paredes del estómago, el intestino y los vasos sanguíneos?",
    options: [
      "Células estriadas de contracción rápida y voluntaria",
      "Células fusiformes sin estriaciones visibles, de contracción lenta e involuntaria",
      "Células ramificadas estriadas exclusivas del corazón",
      "Ausencia total de capacidad contráctil"
    ],
    correctIndex: 1,
    explanation: "El músculo liso funciona de manera involuntaria (controlado por el sistema nervioso autónomo), a diferencia del músculo esquelético (estriado y voluntario) y del cardíaco (estriado e involuntario)."
  },
  {
    id: "3eso_bg_007",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "short",
    question: "¿Cómo se denomina la capacidad del organismo para mantener estables las condiciones de su medio interno (como la temperatura corporal, el pH o la glucemia) pese a los cambios del entorno?",
    placeholder: "Una palabra...",
    answer: "Homeostasis",
    acceptedAnswers: ["homeostasis", "la homeostasis"],
    explanation: "La homeostasis asegura un medio interno constante necesario para que las células sobrevivan y funcionen correctamente, coordinada por los sistemas nervioso, endocrino y excretor."
  },
  {
    id: "3eso_bg_008",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Cómo define la Organización Mundial de la Salud (OMS) el concepto de salud?",
    options: [
      "Únicamente como la ausencia de fiebre o infecciones bacterianas",
      "Como un estado de completo bienestar físico, mental y social, y no solamente la ausencia de afecciones o enfermedades",
      "Como la práctica exclusiva de deporte de competición diario",
      "Como el resultado único de la herencia genética sin influencia ambiental"
    ],
    correctIndex: 1,
    explanation: "La definición integral de la OMS contempla la dimensión biológica (física), psicológica (mental) y relacional o comunitaria (social) de la salud."
  },
  {
    id: "3eso_bg_009",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Qué diferencia esencial existe entre alimentación y nutrición?",
    options: [
      "Son sinónimos exactos que designan el mismo proceso celular",
      "La alimentación es un proceso voluntario y consciente de elegir e ingerir alimentos, mientras que la nutrición es el conjunto involuntario de procesos por los que el organismo obtiene y usa los nutrientes",
      "La nutrición depende de los gustos culturales y la alimentación ocurre solo dentro de las mitocondrias",
      "La alimentación solo ocurre en animales y la nutrición solo en plantas"
    ],
    correctIndex: 1,
    explanation: "Podemos educar y modificar nuestra alimentación (hábitos dietéticos), mientras que la nutrición integra automáticamente la digestión, respiración, circulación y excreción."
  },
  {
    id: "3eso_bg_010",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Cuál de los siguientes nutrientes aporta aproximadamente 9 kcal por gramo (más del doble que glúcidos y proteínas) y constituye nuestra principal reserva energética a largo plazo?",
    options: [
      "Los lípidos (grasas)",
      "Las vitaminas hidrosolubles",
      "Las sales minerales",
      "La fibra vegetal insoluble"
    ],
    correctIndex: 0,
    explanation: "Los lípidos aportan alrededor de 9 kcal/g (frente a unas 4 kcal/g de glúcidos y proteínas), actúan como reserva energética, aislante térmico y componente esencial de las membranas celulares."
  },
  {
    id: "3eso_bg_011",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "short",
    question: "¿Qué biomoléculas orgánicas están formadas por largas cadenas de aminoácidos y cumplen funciones estructurales (plásticas), enzimáticas, transportadoras y defensivas?",
    placeholder: "Nombre de los nutrientes...",
    answer: "Proteínas",
    acceptedAnswers: ["proteinas", "proteínas", "las proteinas", "las proteínas"],
    explanation: "Las proteínas son imprescindibles para construir y reparar tejidos (colágeno, queratina, actina), catalizar reacciones (enzimas) y defender el organismo (anticuerpos)."
  },
  {
    id: "3eso_bg_012",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Cuál de los siguientes hábitos se corresponde fielmente con el patrón saludable de la dieta mediterránea?",
    options: [
      "Sustituir frutas y verduras por bollería industrial y refrescos azucarados",
      "Emplear aceite de oliva virgen extra como grasa principal y consumir abundantemente frutas, verduras, legumbres, cereales integrales, frutos secos y pescado",
      "Basar el 80 % de las calorías diarias en carnes procesadas y mantequilla",
      "Eliminar completamente los glúcidos complejos y el agua de las comidas"
    ],
    correctIndex: 1,
    explanation: "La dieta mediterránea tradicional se asocia con menor riesgo cardiovascular y metabólico gracias a su riqueza en grasas insaturadas saludables, fibra, antioxidantes y proteínas de calidad."
  },
  {
    id: "3eso_bg_013",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Cuál es el orden anatómico correcto que sigue el alimento a lo largo del tubo digestivo humano?",
    options: [
      "Boca → laringe → tráquea → estómago → intestino grueso → intestino delgado",
      "Boca → faringe → esófago → estómago → intestino delgado → intestino grueso → ano",
      "Boca → esófago → faringe → hígado → estómago → ano",
      "Boca → faringe → esófago → páncreas → intestino delgado → recto"
    ],
    correctIndex: 1,
    explanation: "El tubo digestivo comienza en la boca y continúa por faringe, esófago, estómago, intestino delgado (duodeno, yeyuno, íleon) e intestino grueso (ciego, colon, recto) hasta el ano; hígado y páncreas son glándulas anejas."
  },
  {
    id: "3eso_bg_014",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "short",
    question: "¿Qué glándula aneja del aparato digestivo fabrica la bilis —que se almacena en la vesícula biliar y se vierte al duodeno para emulsionar las grasas—?",
    placeholder: "Nombre del órgano...",
    answer: "Hígado",
    acceptedAnswers: ["higado", "hígado", "el higado", "el hígado"],
    explanation: "El hígado produce la bilis, cuyas sales biliares fragmentan las grasas en diminutas gotas para facilitar la acción de las enzimas lipasas pancreáticas."
  },
  {
    id: "3eso_bg_015",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Qué proceso fundamental ocurre en el estómago cuando el bolo alimenticio se mezcla con el jugo gástrico?",
    options: [
      "El ácido clorhídrico elimina microorganismos y activa la enzima pepsina, que inicia la digestión de las proteínas formando el quimo",
      "Se absorbe el 95 % del agua y se forman las heces sólidas",
      "Se realiza la hematosis y el intercambio de dióxido de carbono",
      "Las amilasas salivales terminan de digerir completamente todas las grasas"
    ],
    correctIndex: 0,
    explanation: "El ambiente fuertemente ácido del estómago (protegido internamente por mucosa) desnaturaliza proteínas y permite actuar a la pepsina, convirtiendo el bolo en una papilla ácida llamada quimo."
  },
  {
    id: "3eso_bg_016",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿En qué tramo del tubo digestivo se produce la mayor parte de la absorción de nutrientes hacia la sangre y qué adaptación anatómica la hace tan eficiente?",
    options: [
      "En el esófago, gracias a sus anillos cartilaginosos",
      "En el intestino delgado, gracias a sus pliegues internos, vellosidades y microvellosidades intestinales muy vascularizadas",
      "En el estómago, gracias a la bilis producida por sus paredes",
      "En la faringe, gracias a la epiglotis"
    ],
    correctIndex: 1,
    explanation: "Las vellosidades y microvellosidades multiplican enormemente la superficie de absorción del intestino delgado (equivalente a una pista de tenis) para el paso de monosacáridos, aminoácidos, ácidos grasos, vitaminas y minerales."
  },
  {
    id: "3eso_bg_017",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "short",
    question: "¿Cómo se llaman las contracciones ondulatorias involuntarias de la musculatura lisa del esófago y el intestino que hacen avanzar el alimento a lo largo del tubo digestivo?",
    placeholder: "Nombre de los movimientos...",
    answer: "Movimientos peristálticos",
    acceptedAnswers: ["movimientos peristalticos", "movimientos peristálticos", "peristaltismo", "peristalsis", "peristalticos", "peristálticos"],
    explanation: "El peristaltismo permite incluso tragar en contra de la gravedad y mezcla progresivamente el alimento con los jugos digestivos."
  },
  {
    id: "3eso_bg_018",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿En qué estructuras microscópicas del aparato respiratorio ocurre el intercambio de oxígeno (O₂) y dióxido de carbono (CO₂) entre el aire y la sangre?",
    options: [
      "En las fosas nasales",
      "En los anillos de la tráquea",
      "En los alvéolos pulmonares rodeados de capilares sanguíneos",
      "En las cuerdas vocales de la laringe"
    ],
    correctIndex: 2,
    explanation: "Los millones de alvéolos pulmonares poseen paredes finísimas y húmedas en contacto directo con capilares, donde el O₂ pasa a la sangre y el CO₂ sale al aire por difusión simple."
  },
  {
    id: "3eso_bg_019",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Qué sucede durante el movimiento activo de inspiración pulmonar?",
    options: [
      "El diafragma se relaja y sube, reduciendo el volumen de la caja torácica y expulsando el aire",
      "El diafragma se contrae y desciende mientras los músculos intercostales elevan las costillas, aumentando el volumen torácico y haciendo entrar aire a los pulmones",
      "Los pulmones se contraen de forma autónoma gracias a sus propios huesos",
      "La epiglotis se cierra completamente sobre la laringe"
    ],
    correctIndex: 1,
    explanation: "Al expandirse la caja torácica disminuye la presión intrapulmonar respecto a la atmosférica, lo que provoca la entrada de aire por las vías respiratorias."
  },
  {
    id: "3eso_bg_020",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "short",
    question: "¿Qué proteína rica en hierro presente en el interior de los glóbulos rojos (eritrocitos) se encarga de transportar el oxígeno en la sangre y le confiere su color rojo?",
    placeholder: "Nombre de la proteína...",
    answer: "Hemoglobina",
    acceptedAnswers: ["hemoglobina", "la hemoglobina"],
    explanation: "La hemoglobina se combina reversiblemente con el oxígeno en los pulmones (formando oxihemoglobina) y lo libera en los tejidos con menor concentración de O₂."
  },
  {
    id: "3eso_bg_021",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Cuál es la diferencia estructural y funcional clave entre arterias y venas?",
    options: [
      "Las arterias siempre llevan sangre desoxigenada y las venas sangre oxigenada",
      "Las arterias salen del corazón con paredes gruesas y elásticas que soportan alta presión, mientras que las venas devuelven la sangre al corazón y cuentan con válvulas antirretorno",
      "Las venas tienen paredes más gruesas que las arterias y carecen de válvulas",
      "Solo las arterias contienen glóbulos rojos y plasma"
    ],
    correctIndex: 1,
    explanation: "Las arterias conducen sangre desde el corazón hacia los órganos (soportando el impulso sistólico) y las venas la retornan al corazón a menor presión ayudadas por válvulas semilunares."
  },
  {
    id: "3eso_bg_022",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Por qué se afirma que el aparato circulatorio humano es doble, cerrado y completo?",
    options: [
      "Porque tiene dos corazones independientes situados en cada pulmón",
      "Porque la sangre circula siempre dentro de vasos (cerrada), recorre dos circuitos —pulmonar y general— (doble) y la sangre oxigenada no se mezcla con la pobre en oxígeno (completa)",
      "Porque solo bombea sangre durante el día y se detiene durante el sueño",
      "Porque la sangre se mezcla libremente en una única cavidad ventricular"
    ],
    correctIndex: 1,
    explanation: "El tabique interauricular e interventricular separa completamente la mitad derecha (sangre desoxigenada) de la izquierda (sangre oxigenada), garantizando un transporte muy eficiente."
  },
  {
    id: "3eso_bg_023",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "short",
    question: "¿Cómo se llaman las dos cavidades inferiores del corazón humano, de paredes musculares muy gruesas, encargadas de impulsar la sangre hacia las arterias pulmonar y aorta?",
    placeholder: "Nombre de las cavidades...",
    answer: "Ventrículos",
    acceptedAnswers: ["ventriculos", "ventrículos", "los ventriculos", "los ventrículos", "ventriculo", "ventrículo"],
    explanation: "El ventrículo derecho bombea sangre a los pulmones por la arteria pulmonar y el ventrículo izquierdo —el de pared más gruesa— la impulsa al resto del cuerpo por la arteria aorta."
  },
  {
    id: "3eso_bg_024",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Qué función desempeñan las plaquetas (o trombocitos) en la sangre?",
    options: [
      "Transportar el oxígeno desde los alvéolos hasta el cerebro",
      "Intervenir en la coagulación sanguínea para taponar heridas y detener hemorragias",
      "Digerir el almidón en el plasma sanguíneo",
      "Filtrar la urea directamente en la vejiga urinaria"
    ],
    correctIndex: 1,
    explanation: "Las plaquetas son fragmentos celulares que se adhieren a la zona lesionada de un vaso y desencadenan la formación de la red de fibrina que constituye el coágulo."
  },
  {
    id: "3eso_bg_025",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Qué trayecto sigue la sangre en la circulación menor o pulmonar?",
    options: [
      "Ventrículo izquierdo → arteria aorta → órganos del cuerpo → venas cavas → aurícula derecha",
      "Ventrículo derecho → arteria pulmonar → pulmones (oxigenación) → venas pulmonares → aurícula izquierda",
      "Aurícula izquierda → arteria pulmonar → riñones → vena cava → ventrículo derecho",
      "Ventrículo derecho → vena aorta → cerebro → venas pulmonares → aurícula derecha"
    ],
    correctIndex: 1,
    explanation: "La circulación menor lleva sangre cargada de CO₂ desde el ventrículo derecho hasta los capilares alveolares para oxigenarla y devolverla a la aurícula izquierda por las venas pulmonares."
  },
  {
    id: "3eso_bg_026",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "short",
    question: "¿Cómo se denomina la unidad estructural y funcional microscópica del riñón (existen alrededor de un millón por cada riñón) encargada de filtrar la sangre y formar la orina?",
    placeholder: "Una palabra...",
    answer: "Nefrona",
    acceptedAnswers: ["nefrona", "la nefrona", "nefronas"],
    explanation: "Cada nefrona consta de un corpúsculo renal (glomérulo y cápsula de Bowman) y un túbulo renal donde se realizan la filtración, la reabsorción de sustancias útiles y la secreción."
  },
  {
    id: "3eso_bg_027",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿En qué sentido habitual viaja el impulso nervioso a lo largo de una neurona?",
    options: [
      "Axón → cuerpo celular (soma) → dendritas",
      "Dendritas → cuerpo celular (soma) → axón",
      "Núcleo → mielina → únicamente hacia el exterior sin entrar por dendritas",
      "En ambos sentidos indistintamente en la misma fibra nerviosa"
    ],
    correctIndex: 1,
    explanation: "Las dendritas reciben señales de receptores u otras neuronas, las integran en el cuerpo celular o soma y el impulso eléctrico se propaga unidireccionalmente a lo largo del axón."
  },
  {
    id: "3eso_bg_028",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "short",
    question: "¿Cómo se llama la zona de unión funcional y comunicación entre dos neuronas (o entre una neurona y una célula muscular o glandular), normalmente mediada por neurotransmisores?",
    placeholder: "Una palabra...",
    answer: "Sinapsis",
    acceptedAnswers: ["sinapsis", "la sinapsis"],
    explanation: "En la sinapsis química, la llegada del impulso nervioso al extremo del axón libera neurotransmisores al espacio sináptico, que se unen a receptores de la célula siguiente."
  },
  {
    id: "3eso_bg_029",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Qué región del encéfalo se ocupa fundamentalmente de mantener el equilibrio corporal, la postura y la coordinación precisa de los movimientos?",
    options: [
      "El bulbo raquídeo",
      "El cerebelo",
      "La hipófisis",
      "La médula espinal"
    ],
    correctIndex: 1,
    explanation: "Situado en la parte posterior e inferior del encéfalo, el cerebelo integra información sensorial y motora para que movimientos como caminar, escribir o montar en bicicleta sean precisos y fluidos."
  },
  {
    id: "3eso_bg_030",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿En qué capa interna del globo ocular se localizan las células fotorreceptoras (conos y bastones) que transforman la luz en señales nerviosas?",
    options: [
      "En la córnea",
      "En el iris",
      "En la retina",
      "En el cristalino"
    ],
    correctIndex: 2,
    explanation: "La retina tapiza el fondo del ojo y contiene bastones (visión con poca luz) y conos (visión en color y detalle), que envían señales al cerebro por el nervio óptico."
  },
  {
    id: "3eso_bg_031",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Cómo se diferencian la coordinación nerviosa y la coordinación endocrina en el ser humano?",
    options: [
      "El sistema nervioso actúa mediante hormonas lentas y el endocrino mediante impulsos eléctricos instantáneos",
      "El sistema nervioso transmite impulsos eléctricos rápidos y de efecto breve y localizado, mientras que el endocrino libera hormonas a la sangre con respuestas más lentas y duraderas",
      "El sistema endocrino solo funciona en la infancia y desaparece en adultos",
      "Ambos sistemas funcionan exactamente a la misma velocidad sin usar mensajeros químicos"
    ],
    correctIndex: 1,
    explanation: "Ambos sistemas colaboran en la relación y homeostasis (conectados por el eje hipotálamo-hipófisis), pero con tiempos y alcance complementarios."
  },
  {
    id: "3eso_bg_032",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "short",
    question: "¿Qué glándula mixta segrega las hormonas insulina y glucagón hacia la sangre para mantener regulada la concentración de glucosa (glucemia)?",
    placeholder: "Nombre del órgano...",
    answer: "Páncreas",
    acceptedAnswers: ["pancreas", "páncreas", "el pancreas", "el páncreas"],
    explanation: "Los islotes de Langerhans del páncreas liberan insulina para bajar la glucosa en sangre tras las comidas y glucagón para elevarla en ayuno; su alteración causa diabetes mellitus."
  },
  {
    id: "3eso_bg_033",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Qué estructuras del oído interno intervienen respectivamente en la audición y en el sentido del equilibrio?",
    options: [
      "El tímpano para el equilibrio y la trompa de Eustaquio para la audición",
      "El caracol (cóclea) para la audición y los canales semicirculares (junto al vestíbulo) para el equilibrio",
      "La cadena de huesecillos para el equilibrio y el pabellón auricular para los impulsos nerviosos",
      "El nervio óptico para la audición y el martillo para el equilibrio"
    ],
    correctIndex: 1,
    explanation: "En el oído interno, las vibraciones sonoras estimulan células ciliadas de la cóclea, mientras que el movimiento de la endolinfa en los canales semicirculares informa sobre giros y posición de la cabeza."
  },
  {
    id: "3eso_bg_034",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "short",
    question: "¿Cómo se denominan los cordones fibrosos de tejido conjuntivo muy resistente que unen los músculos esqueléticos a los huesos para transmitir la fuerza de la contracción?",
    placeholder: "Una palabra...",
    answer: "Tendones",
    acceptedAnswers: ["tendones", "tendon", "tendón", "los tendones"],
    explanation: "Los tendones (como el tendón de Aquiles) anclan el músculo al hueso, a diferencia de los ligamentos, que unen huesos entre sí en las articulaciones."
  },
  {
    id: "3eso_bg_035",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿En qué estructura del aparato reproductor femenino tiene lugar normalmente la fecundación del óvulo por un espermatozoide?",
    options: [
      "En el interior del ovario",
      "En las trompas de Falopio (oviductos)",
      "En la vagina",
      "En la uretra"
    ],
    correctIndex: 1,
    explanation: "Tras la ovulación, el óvulo recorre la trompa de Falopio donde suele producirse la fecundación; posteriormente el embrión desciende e implanta en el endometrio del útero."
  },
  {
    id: "3eso_bg_036",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Qué función fundamental cumple la placenta durante el embarazo?",
    options: [
      "Mezclar directamente la sangre materna y fetal en una sola arteria",
      "Permitir el intercambio de oxígeno, nutrientes, anticuerpos y desechos entre la madre y el feto a través del cordón umbilical sin mezclar sus sangres",
      "Fabricar los espermatozoides del futuro recién nacido",
      "Impedir la respiración del feto hasta el parto"
    ],
    correctIndex: 1,
    explanation: "La placenta actúa como órgano temporal de nutrición, respiración, excreción y producción hormonal que conecta al feto con la circulación materna mediante vasos en el cordón umbilical."
  },
  {
    id: "3eso_bg_037",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "short",
    question: "¿Cómo se llama la primera célula diploide (con 46 cromosomas en el ser humano) que se forma inmediatamente al fusionarse los núcleos del óvulo y del espermatozoide?",
    placeholder: "Una palabra...",
    answer: "Cigoto",
    acceptedAnswers: ["cigoto", "zigoto", "el cigoto", "célula huevo", "celula huevo"],
    explanation: "La unión de dos gametos haploides (23 + 23 cromosomas) origina el cigoto diploide, que mediante sucesivas divisiones mitóticas desarrollará el embrión."
  },
  {
    id: "3eso_bg_038",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Qué dos hormonas producidas principalmente por los ovarios regulan el ciclo menstrual y el desarrollo de los caracteres sexuales secundarios femeninos?",
    options: [
      "Insulina y adrenalina",
      "Estrógenos y progesterona",
      "Testosterona y tiroxina",
      "Melatonina y calcitonina"
    ],
    correctIndex: 1,
    explanation: "Los estrógenos promueven la maduración folicular y los caracteres sexuales femeninos, mientras que la progesterona prepara y mantiene el endometrio uterino ante una posible gestación."
  },
  {
    id: "3eso_bg_039",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Qué método anticonceptivo de barrera es además el único que protege de forma eficaz frente a la mayoría de las infecciones de transmisión sexual (ITS)?",
    options: [
      "La píldora anticonceptiva hormonal",
      "El dispositivo intrauterino (DIU)",
      "El preservativo (masculino o femenino)",
      "El método del calendario o Ogino"
    ],
    correctIndex: 2,
    explanation: "Los anticonceptivos hormonales o el DIU previenen embarazos pero no bloquean el contacto de fluidos; solo el preservativo proporciona doble protección frente a embarazos no deseados e ITS."
  },
  {
    id: "3eso_bg_040",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Por qué los antibióticos NO sirven para curar una gripe ni un resfriado común?",
    options: [
      "Porque las bacterias de la gripe son demasiado grandes para el fármaco",
      "Porque la gripe y el resfriado están causados por virus, mientras que los antibióticos solo actúan contra bacterias",
      "Porque los antibióticos únicamente funcionan como vacunas preventivas",
      "Porque el estómago destruye siempre todos los antibióticos antes de actuar"
    ],
    correctIndex: 1,
    explanation: "Los antibióticos bloquean procesos propios de las bacterias (como su pared celular o ribosomas); usarlos frente a infecciones víricas es ineficaz y fomenta resistencias bacterianas peligrosas."
  },
  {
    id: "3eso_bg_041",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "short",
    question: "¿Qué tipo de glóbulos blancos (leucocitos) de la inmunidad adaptativa fabrican anticuerpos específicos para neutralizar a un antígeno concreto?",
    placeholder: "Nombre de las células...",
    answer: "Linfocitos B",
    acceptedAnswers: ["linfocitos b", "linfocito b", "linfocitos", "los linfocitos b", "celulas b", "células b"],
    explanation: "Los linfocitos B (que se diferencian en células plasmáticas) producen anticuerpos específicos y generan células de memoria que aceleran la respuesta ante futuros encuentros con el patógeno."
  },
  {
    id: "3eso_bg_042",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Cuál de las siguientes enfermedades es una enfermedad NO infecciosa?",
    options: [
      "La tuberculosis (causada por una bacteria)",
      "La malaria (causada por un protozoo)",
      "La diabetes tipo 1 o la hipertensión arterial",
      "El sarampión (causado por un virus)"
    ],
    correctIndex: 2,
    explanation: "Las enfermedades no infecciosas no las transmiten microorganismos patógenos; se deben a causas genéticas, autoinmunes, metabólicas, degenerativas, traumáticas o ambientales."
  },
  {
    id: "3eso_bg_043",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Cuál es la diferencia fundamental entre meteorización y erosión en el modelado del relieve terrestre?",
    options: [
      "La meteorización altera y fragmenta la roca en el mismo lugar (in situ) sin desplazarla, mientras que la erosión implica desgaste y retirada de los fragmentos por un agente móvil",
      "La erosión solo ocurre en otros planetas y la meteorización solo en volcanes",
      "La meteorización deposita sedimentos en el mar y la erosión crea montañas tectónicas",
      "No existe diferencia: ambos términos describen exclusivamente terremotos"
    ],
    correctIndex: 0,
    explanation: "La meteorización (física, química o biológica) debilita y rompe la roca sin transporte; una vez que el agua, viento, hielo o gravedad movilizan esos fragmentos hablamos de erosión y transporte."
  },
  {
    id: "3eso_bg_044",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Qué orden describe habitualmente la secuencia de los procesos geológicos externos impulsados por la energía solar y la gravedad?",
    options: [
      "Sedimentación → transporte → erosión → meteorización",
      "Meteorización → erosión → transporte → sedimentación",
      "Vulcanismo → metamorfismo → erosión → fusión",
      "Transporte → meteorización → sedimentación → erosión"
    ],
    correctIndex: 1,
    explanation: "Primero se alteran las rocas superficiales (meteorización), después se desgastan (erosión), los clastos viajan (transporte) y finalmente se depositan en cuencas sedimentarias (sedimentación)."
  },
  {
    id: "3eso_bg_045",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "short",
    question: "¿Qué forma característica en sección transversal presentan los valles excavados por el paso de una lengua glaciar (frente a la forma en «V» típica de los ríos de montaña)?",
    placeholder: "Letra o expresión...",
    answer: "En U",
    acceptedAnswers: ["u", "en u", "forma de u", "en forma de u", "valle en u", "valle en forma de u"],
    explanation: "El hielo glaciar erosiona con gran potencia tanto el fondo como las paredes laterales del cauce, tallando valles amplios de perfil en artesa o en «U»."
  },
  {
    id: "3eso_bg_046",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Cómo se origina el modelado kárstico (dolinas, cuevas, simas, estalactitas y estalagmitas), muy presente en la Serranía de Cuenca o la Ciudad Encantada?",
    options: [
      "Por la erosión del viento cargado de arena sobre basaltos volcánicos",
      "Por la disolución química de rocas calizas (carbonato de calcio) mediante agua ligeramente acidificada con CO₂",
      "Por el impacto sucesivo de meteoritos en zonas costeras",
      "Por el congelamiento rápido de lava submarina"
    ],
    correctIndex: 1,
    explanation: "El agua de lluvia cargada de CO₂ forma ácido carbónico débil que disuelve lentamente el carbonato cálcico de las calizas (carbonatación), excavando galerías y formando espeleotemas al precipitar de nuevo."
  },
  {
    id: "3eso_bg_047",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Qué formas de relieve son características de los cursos medio y bajo de un río, donde la pendiente disminuye y predominan el transporte y la sedimentación?",
    options: [
      "Cañones profundos, cascadas y marmitas de gigante exclusivamente",
      "Meandros, amplias llanuras de inundación y deltas o estuarios en la desembocadura",
      "Circos glaciares, ibones y horns piramidales",
      "Dunas barjanoides y reg desértico"
    ],
    correctIndex: 1,
    explanation: "Al perder pendiente y velocidad, el río ensancha su valle formando curvas sinuosas (meandros), deposita aluviones en su vega y construye deltas cuando la sedimentación supera la acción marina."
  },
  {
    id: "3eso_bg_048",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Cómo se denomina el proceso de meteorización física típico de alta montaña (como la Sierra de Guadarrama) en el que el agua se filtra en las grietas, se congela aumentando de volumen y fractura la roca?",
    options: [
      "Gelifracción (o crioclastia)",
      "Oxidación química",
      "Hidrólisis biológica",
      "Sedimentación eólica"
    ],
    correctIndex: 0,
    explanation: "Al congelarse, el agua aumenta aproximadamente un 9 % su volumen y ejerce una enorme presión en cuña sobre las diaclasas de la roca, formando acumulaciones de fragmentos angulosos llamadas canchales."
  },
  {
    id: "3eso_bg_049",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "short",
    question: "¿Cómo se denominan los depósitos de sedimentos heterogéneos y sin seleccionar (desde enormes bloques hasta arcillas) transportados y abandonados por un glaciar?",
    placeholder: "Nombre de los depósitos...",
    answer: "Morrenas",
    acceptedAnswers: ["morrenas", "morrena", "las morrenas", "tills", "till"],
    explanation: "El hielo arrastra todo tipo de fragmentos sin clasificarlos por tamaño y los acumula formando morrenas laterales, centrales, de fondo y terminales (frontales)."
  },
  {
    id: "3eso_bg_050",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Cuál es la medida preventiva más eficaz para reducir el riesgo de daños humanos y materiales frente a inundaciones fluviales o avenidas torrenciales?",
    options: [
      "Construir viviendas e infraestructuras directamente dentro del cauce seco de ramblas y llanuras de inundación",
      "Ordenar el territorio prohibiendo edificar en zonas inundables, conservar la vegetación de ribera y disponer de sistemas de alerta temprana",
      "Talar los bosques de las cabeceras de montaña para acelerar la escorrentía",
      "Tapar con hormigón todos los cauces naturales sin dejar desagües"
    ],
    correctIndex: 1,
    explanation: "Reducir la exposición (no ocupar llanuras de inundación ni ramblas) y la vulnerabilidad, junto con reforestar cuencas para frenar la escorrentía, es la clave de la prevención ante riesgos geológicos."
  },
  // =========================================================================
  // 3º ESO · FÍSICA Y QUÍMICA (50 preguntas)
  // =========================================================================
  {
    id: "3eso_fq_001",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "Dentro del método científico, ¿qué caracteriza a una buena hipótesis científica?",
    options: [
      "Es una opinión personal indiscutible que no necesita comprobarse",
      "Es una explicación provisional y razonada del fenómeno observado que debe poder comprobarse o refutarse mediante experimentos",
      "Es siempre una ley matemática definitiva antes de realizar cualquier medición",
      "Es un resumen de los resultados obtenidos tras finalizar el experimento"
    ],
    correctIndex: 1,
    explanation: "La hipótesis orienta el diseño experimental: debe formular predicciones verificables y falsables con datos objetivos."
  },
  {
    id: "3eso_fq_002",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "¿Cuál de las siguientes magnitudes es una magnitud DERIVADA en el Sistema Internacional de Unidades (SI)?",
    options: [
      "Masa (kg)",
      "Longitud (m)",
      "Velocidad (m/s)",
      "Temperatura (K)"
    ],
    correctIndex: 2,
    explanation: "Longitud, masa, tiempo, temperatura, intensidad eléctrica, cantidad de sustancia e intensidad luminosa son magnitudes fundamentales; la velocidad deriva de combinar longitud y tiempo (m/s)."
  },
  {
    id: "3eso_fq_003",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "short",
    question: "Convierte una velocidad de 72 km/h a unidades del Sistema Internacional (m/s). Escribe solo el número (o con m/s).",
    placeholder: "Ej.: 20",
    answer: "20",
    acceptedAnswers: ["20", "20 m/s", "20m/s"],
    explanation: "Para pasar de km/h a m/s dividimos entre 3,6 (ya que 1000 m / 3600 s = 1 / 3,6): 72 / 3,6 = 20 m/s."
  },
  {
    id: "3eso_fq_004",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "Según la ley de Boyle-Mariotte (a temperatura constante), si un gas ocupa 4 L a una presión de 2 atm y se comprime hasta reducir su volumen a 1 L, ¿qué presión alcanzará?",
    options: ["0,5 atm", "4 atm", "6 atm", "8 atm"],
    correctIndex: 3,
    explanation: "A temperatura constante se cumple P₁ · V₁ = P₂ · V₂. Por tanto: 2 · 4 = P₂ · 1 ⇒ P₂ = 8 atm (al reducirse el volumen a la cuarta parte, la presión se cuadruplica)."
  },
  {
    id: "3eso_fq_005",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "Aplicando la ley de Charles (a presión constante), un gas ocupa 2 L a 300 K. Si se calienta hasta 600 K manteniendo constante la presión, ¿cuál será su nuevo volumen?",
    options: ["1 L", "3 L", "4 L", "6 L"],
    correctIndex: 2,
    explanation: "A presión constante el volumen es directamente proporcional a la temperatura absoluta: V₁ / T₁ = V₂ / T₂ ⇒ 2 / 300 = V₂ / 600 ⇒ V₂ = 4 L."
  },
  {
    id: "3eso_fq_006",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "short",
    question: "Expresa una temperatura de 27 °C en la escala absoluta Kelvin (usando la equivalencia T(K) = t(°C) + 273).",
    placeholder: "Temperatura en K...",
    answer: "300",
    acceptedAnswers: ["300", "300 k", "300k", "300,15", "300.15", "300,15 k", "300.15 k"],
    explanation: "Sumamos 273 a la temperatura en grados Celsius: T = 27 + 273 = 300 K (con mayor precisión, 300,15 K)."
  },
  {
    id: "3eso_fq_007",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "¿Cómo explica la teoría cinético-molecular la ley de Gay-Lussac (aumento de la presión de un gas al calentarlo dentro de un recipiente rígido de volumen constante)?",
    options: [
      "Al calentar el gas aumenta el número total de moléculas creándose materia nueva",
      "Al subir la temperatura aumenta la energía cinética media de las partículas, que chocan con más frecuencia y mayor fuerza contra las paredes",
      "Al aumentar la temperatura las partículas se detienen y se pegan a las paredes",
      "El calor hace encoger las paredes metálicas del recipiente"
    ],
    correctIndex: 1,
    explanation: "La presión de un gas resulta de los choques de sus partículas contra las paredes; a mayor temperatura absoluta, mayor velocidad media y choques más intensos y frecuentes."
  },
  {
    id: "3eso_fq_008",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "En el laboratorio, una balanza digital está mal calibrada y marca siempre 2 gramos de más en todas las pesadas. ¿Qué tipo de error introduce?",
    options: [
      "Error aleatorio o accidental",
      "Error sistemático",
      "Error de paralaje óptico",
      "Incertidumbre cuántica"
    ],
    correctIndex: 1,
    explanation: "Un error sistemático se repite siempre con la misma magnitud y signo por un defecto de calibración o método, y se corrige recalibrando el instrumento (no promediando medidas)."
  },
  {
    id: "3eso_fq_009",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué conclusión revolucionaria dedujo Ernest Rutherford (1911) al comprobar que casi todas las partículas alfa atravesaban una finísima lámina de oro sin desviarse, pero unas pocas rebotaban?",
    options: [
      "Que el átomo es una esfera maciza e indivisible sin carga eléctrica",
      "Que el átomo está casi vacío y concentra casi toda su masa y su carga positiva en un núcleo central diminuto y muy denso",
      "Que los electrones ocupan todo el volumen del núcleo y los protones giran por fuera",
      "Que el oro no está formado por átomos sino por un fluido continuo"
    ],
    correctIndex: 1,
    explanation: "El experimento de la lámina de oro desmontó el modelo del «pudín de pasas» de Thomson e inauguró el modelo nuclear del átomo."
  },
  {
    id: "3eso_fq_010",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué aportación introdujo el modelo atómico de Niels Bohr (1913) para explicar los espectros atómicos discontinuos?",
    options: [
      "Que los electrones pueden girar a cualquier distancia arbitraria del núcleo",
      "Que los electrones solo ocupan órbitas permitidas con niveles cuantizados de energía y absorben o emiten fotones al saltar de un nivel a otro",
      "Que el núcleo atómico carece completamente de protones",
      "Que los átomos solo existen en estado sólido"
    ],
    correctIndex: 1,
    explanation: "Al cuantizar las órbitas electrónicas, Bohr explicó por qué los átomos no colapsan y por qué emiten líneas espectrales de frecuencias muy concretas."
  },
  {
    id: "3eso_fq_011",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "short",
    question: "¿Cómo se denomina el número de protones que posee el núcleo de un átomo (simbolizado por la letra Z) y que identifica de manera única a cada elemento químico?",
    placeholder: "Dos palabras...",
    answer: "Número atómico",
    acceptedAnswers: ["numero atomico", "número atómico", "el numero atomico", "el número atómico"],
    explanation: "El número atómico Z determina la identidad química del elemento: todos los átomos con Z = 6 son carbono, todos los de Z = 8 son oxígeno, etc."
  },
  {
    id: "3eso_fq_012",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Cuántos protones, neutrones y electrones tiene un átomo neutro de sodio con número atómico Z = 11 y número másico A = 23?",
    options: [
      "11 protones, 23 neutrones y 11 electrones",
      "11 protones, 12 neutrones y 11 electrones",
      "12 protones, 11 neutrones y 12 electrones",
      "23 protones, 11 neutrones y 23 electrones"
    ],
    correctIndex: 1,
    explanation: "El número de protones es Z = 11; por ser eléctricamente neutro tiene también 11 electrones; el número de neutrones es A − Z = 23 − 11 = 12."
  },
  {
    id: "3eso_fq_013",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué tienen en común y en qué se diferencian dos isótopos de un mismo elemento, como el carbono-12 y el carbono-14?",
    options: [
      "Tienen igual número de neutrones pero distinto número de protones",
      "Tienen el mismo número de protones (Z), pero distinto número de neutrones y, por tanto, distinto número másico (A)",
      "Tienen distinto número de protones pero exactamente la misma masa atómica",
      "Son elementos diferentes pertenecientes a grupos distintos de la tabla periódica"
    ],
    correctIndex: 1,
    explanation: "Los isótopos comparten Z (mismas propiedades químicas esenciales), pero difieren en la cantidad de neutrones del núcleo (el C-12 tiene 6 neutrones y el C-14 tiene 8)."
  },
  {
    id: "3eso_fq_014",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "short",
    question: "El magnesio tiene número atómico Z = 12. ¿Cuántos electrones tiene el catión Mg²⁺?",
    placeholder: "Escribe el número...",
    answer: "10",
    acceptedAnswers: ["10", "10 electrones", "diez"],
    explanation: "Un átomo neutro de magnesio tiene 12 electrones; al formar el catión Mg²⁺ cede 2 electrones de su última capa, quedándose con 12 − 2 = 10 electrones (configuración del neón)."
  },
  {
    id: "3eso_fq_015",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Cómo se forma el anión cloruro (Cl⁻) a partir de un átomo neutro de cloro (Z = 17)?",
    options: [
      "Perdiendo un protón del núcleo",
      "Ganando un electrón en su capa de valencia, pasando a tener 18 electrones y carga neta −1",
      "Perdiendo un electrón de su capa interna",
      "Ganando un neutrón en el núcleo"
    ],
    correctIndex: 1,
    explanation: "Los átomos no metálicos como el cloro tienden a captar electrones para completar su octeto, formando iones negativos llamados aniones."
  },
  {
    id: "3eso_fq_016",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Cuál es la configuración electrónica fundamental del átomo neutro de oxígeno (Z = 8)?",
    options: [
      "1s² 2s² 2p⁴",
      "1s² 2s² 2p⁶",
      "1s² 2s⁴ 2p²",
      "1s² 2s² 2p³ 3s¹"
    ],
    correctIndex: 0,
    explanation: "Siguiendo el diagrama de Moeller y la capacidad máxima de cada subnivel (s: 2, p: 6), los 8 electrones del oxígeno se distribuyen como 1s² 2s² 2p⁴ (6 electrones de valencia)."
  },
  {
    id: "3eso_fq_017",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "short",
    question: "¿Cuántos neutrones contiene el núcleo del isótopo radiactivo carbono-14 (Z = 6, A = 14)?",
    placeholder: "Escribe un número entero...",
    answer: "8",
    acceptedAnswers: ["8", "8 neutrones", "ocho"],
    explanation: "El número de neutrones es la diferencia entre el número másico y el número atómico: N = A − Z = 14 − 6 = 8 neutrones."
  },
  {
    id: "3eso_fq_018",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Según qué criterio fundamental están ordenados los elementos en la tabla periódica actual?",
    options: [
      "Por orden alfabético de sus nombres en latín",
      "Por orden creciente de número atómico (Z), agrupando en columnas (grupos) a los que tienen igual número de electrones de valencia",
      "Por orden decreciente de densidad a temperatura ambiente",
      "Por fecha histórica de descubrimiento"
    ],
    correctIndex: 1,
    explanation: "La ley periódica moderna ordena los elementos según su número atómico Z, de modo que las propiedades químicas se repiten periódicamente en cada grupo."
  },
  {
    id: "3eso_fq_019",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Qué familia química corresponde al Grupo 18 de la tabla periódica (He, Ne, Ar, Kr, Xe, Rn) y por qué apenas reaccionan con otros elementos?",
    options: [
      "Los metales alcalinos, porque solo tienen un electrón de valencia",
      "Los gases nobles, porque ya poseen su última capa electrónica completa (gran estabilidad energética)",
      "Los halógenos, porque captan con violencia un electrón",
      "Los lantánidos, porque son líquidos a temperatura ambiente"
    ],
    correctIndex: 1,
    explanation: "Los gases nobles presentan 8 electrones en su capa de valencia (2 en el helio), configuración sumamente estable que sirve de referencia en la regla del octeto."
  },
  {
    id: "3eso_fq_020",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "short",
    question: "¿Cuál es el símbolo químico del elemento potasio en la tabla periódica?",
    placeholder: "Símbolo químico...",
    answer: "K",
    acceptedAnswers: ["k", "K"],
    explanation: "El símbolo del potasio es K, procedente de su nombre en latín moderno «kalium» (pertenece al grupo 1, metales alcalinos, con Z = 19)."
  },
  {
    id: "3eso_fq_021",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Qué caracteriza a un compuesto con enlace iónico como el cloruro de sodio (NaCl)?",
    options: [
      "Se forma entre dos gases nobles compartiendo electrones y es gaseoso a temperatura ambiente",
      "Se produce por transferencia de electrones de un metal a un no metal formando redes cristalinas de iones con altos puntos de fusión que conducen la electricidad fundidos o disueltos en agua",
      "Está formado por moléculas individuales blandas insolubles en agua",
      "Conduce perfectamente la electricidad en estado sólido gracias a electrones libres"
    ],
    correctIndex: 1,
    explanation: "En estado sólido los iones están fijos en la red cristalina (no conducen), pero al fundirse o disolverse en agua quedan libres para transportar carga eléctrica."
  },
  {
    id: "3eso_fq_022",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Qué tipo de enlace químico mantiene unidos a los átomos en las moléculas de agua (H₂O), metano (CH₄) y oxígeno gaseoso (O₂)?",
    options: [
      "Enlace iónico",
      "Enlace metálico",
      "Enlace covalente (compartición de pares de electrones entre no metales)",
      "Fuerza nuclear fuerte entre protones de distintos átomos"
    ],
    correctIndex: 2,
    explanation: "Cuando dos átomos no metálicos con alta tendencia a atraer electrones se enlazan, comparten uno o varios pares de electrones formando enlaces covalentes."
  },
  {
    id: "3eso_fq_023",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Por qué los metales como el cobre o el aluminio son excelentes conductores eléctricos y resultan maleables y dúctiles?",
    options: [
      "Porque sus moléculas covalentes se deslizan sin electrones",
      "Porque en el enlace metálico los cationes forman una red rodeada por una nube o «mar» de electrones de valencia deslocalizados y móviles",
      "Porque carecen de núcleos atómicos ordenados",
      "Porque están formados por iones negativos que se repelen al aplicar voltaje"
    ],
    correctIndex: 1,
    explanation: "Los electrones deslocalizados se desplazan fácilmente bajo una diferencia de potencial (conductividad) y permiten que los planos de cationes se deformen sin fracturar el cristal (maleabilidad)."
  },
  {
    id: "3eso_fq_024",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "short",
    question: "Escribe la fórmula química del dióxido de carbono.",
    placeholder: "Ej.: H2O",
    answer: "CO2",
    acceptedAnswers: ["co2", "CO2", "co₂", "CO₂"],
    explanation: "El prefijo «di-» indica dos átomos de oxígeno unidos a un átomo de carbono: CO₂."
  },
  {
    id: "3eso_fq_025",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Cuál es la fórmula química correcta del trióxido de dihierro (también llamado óxido de hierro(III))?",
    options: ["FeO", "Fe₂O₃", "Fe₃O₂", "FeO₃"],
    correctIndex: 1,
    explanation: "Dos átomos de hierro con número de oxidación +3 aportan +6, equilibrados por tres átomos de oxígeno con −2 (−6): Fe₂O₃."
  },
  {
    id: "3eso_fq_026",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "short",
    question: "Escribe la fórmula química del hidróxido de sodio (conocido comúnmente como sosa cáustica).",
    placeholder: "Fórmula química...",
    answer: "NaOH",
    acceptedAnswers: ["naoh", "NaOH"],
    explanation: "El ion sodio (Na⁺) y el ion hidróxido (OH⁻) se combinan en proporción 1:1 formando la base fuerte NaOH."
  },
  {
    id: "3eso_fq_027",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Qué establece la ley de conservación de la masa formulada por Antoine Lavoisier?",
    options: [
      "Que en una reacción química siempre se pierde masa al liberarse calor",
      "Que en toda reacción química realizada en un sistema cerrado, la masa total de los reactivos es exactamente igual a la masa total de los productos",
      "Que el volumen de los gases productos es siempre igual al de los sólidos reactivos",
      "Que los átomos cambian de elemento químico durante una combustión"
    ],
    correctIndex: 1,
    explanation: "En una reacción química los átomos simplemente rompen enlaces antiguos y forman enlaces nuevos: el número de átomos de cada elemento se conserva intacto."
  },
  {
    id: "3eso_fq_028",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "short",
    question: "En un recipiente cerrado, 12 g de carbono reaccionan por completo con 32 g de oxígeno formando únicamente dióxido de carbono (C + O₂ → CO₂). ¿Cuántos gramos de CO₂ se obtienen?",
    placeholder: "Masa en gramos...",
    answer: "44",
    acceptedAnswers: ["44", "44 g", "44g", "44 gramos"],
    explanation: "Por la ley de conservación de la masa de Lavoisier: masa(CO₂) = 12 g + 32 g = 44 g."
  },
  {
    id: "3eso_fq_029",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Cuál es la ecuación química correctamente ajustada con los coeficientes enteros mínimos para la síntesis del amoniaco (N₂ + H₂ → NH₃)?",
    options: [
      "N₂ + H₂ → 2 NH₃",
      "N₂ + 3 H₂ → 2 NH₃",
      "2 N₂ + 3 H₂ → 2 NH₃",
      "N₂ + 2 H₂ → NH₃"
    ],
    correctIndex: 1,
    explanation: "Con N₂ + 3 H₂ → 2 NH₃ tenemos 2 átomos de nitrógeno y 6 átomos de hidrógeno tanto en los reactivos como en los productos."
  },
  {
    id: "3eso_fq_030",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "short",
    question: "En la combustión ajustada del metano: CH₄ + a O₂ → CO₂ + 2 H₂O, ¿qué valor debe tomar el coeficiente estequiométrico «a» delante del oxígeno (O₂)?",
    placeholder: "Escribe el número...",
    answer: "2",
    acceptedAnswers: ["2", "a=2", "a = 2"],
    explanation: "En los productos hay 2 átomos de oxígeno en CO₂ y 2 en 2 H₂O (4 átomos de O en total), por lo que se necesitan 2 moléculas de O₂ en los reactivos."
  },
  {
    id: "3eso_fq_031",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Cómo se clasifica energéticamente una reacción de combustión (como quemar madera o gas natural) que desprende calor y luz hacia el entorno?",
    options: [
      "Reacción endotérmica",
      "Reacción exotérmica",
      "Cambio físico reversible",
      "Reacción isotérmica neutra"
    ],
    correctIndex: 1,
    explanation: "Las reacciones exotérmicas liberan energía al entorno (los productos tienen menor energía interna que los reactivos), mientras que las endotérmicas absorben energía para producirse."
  },
  {
    id: "3eso_fq_032",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "Si medimos el pH de tres disoluciones acuosas y obtenemos: zumo de limón (pH = 2,3), agua pura (pH = 7,0) y amoniaco doméstico (pH = 11,5), ¿cómo se clasifica cada una?",
    options: [
      "Limón: básica; agua: ácida; amoniaco: neutra",
      "Limón: ácida; agua: neutra; amoniaco: básica (alcalina)",
      "Las tres son ácidas porque contienen agua",
      "Limón: neutra; agua: básica; amoniaco: ácida"
    ],
    correctIndex: 1,
    explanation: "A 25 °C, un pH menor que 7 indica carácter ácido, pH = 7 corresponde a una disolución neutra y pH mayor que 7 (hasta 14) indica carácter básico o alcalino."
  },
  {
    id: "3eso_fq_033",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "Según la teoría de colisiones, ¿por qué se disuelve y reacciona mucho más rápido una pastilla efervescente pulverizada en agua caliente que entera en agua fría?",
    options: [
      "Porque el agua fría cambia la fórmula química de la pastilla",
      "Porque aumentar la superficie de contacto y la temperatura incrementa tanto la frecuencia como la energía de los choques eficaces entre partículas",
      "Porque al pulverizarla aumenta la masa total de los reactivos",
      "Porque el agua caliente elimina el oxígeno del aire"
    ],
    correctIndex: 1,
    explanation: "Mayor temperatura implica partículas más rápidas (superan antes la energía de activación) y mayor grado de división expone más partículas reactivas simultáneamente."
  },
  {
    id: "3eso_fq_034",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "short",
    question: "¿Cómo se llaman las sustancias (como las enzimas en los seres vivos o el platino en los tubos de escape) que aumentan la velocidad de una reacción química sin consumirse al final del proceso?",
    placeholder: "Una palabra...",
    answer: "Catalizadores",
    acceptedAnswers: ["catalizadores", "catalizador", "los catalizadores", "un catalizador"],
    explanation: "Los catalizadores ofrecen un camino de reacción alternativo con menor energía de activación, acelerando la reacción sin alterar el resultado final ni gastarse."
  },
  {
    id: "3eso_fq_035",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Un atleta completa exactamente una vuelta a una pista de atletismo de 400 m regresando al mismo punto de salida. ¿Cuánto valen su distancia recorrida y el módulo de su desplazamiento?",
    options: [
      "Distancia recorrida = 400 m; desplazamiento = 400 m",
      "Distancia recorrida = 400 m; desplazamiento = 0 m",
      "Distancia recorrida = 0 m; desplazamiento = 400 m",
      "Distancia recorrida = 200 m; desplazamiento = 200 m"
    ],
    correctIndex: 1,
    explanation: "La distancia recorrida mide la longitud total de la trayectoria (400 m), mientras que el desplazamiento solo depende de la diferencia entre posición final e inicial (aquí coinciden, luego 0 m)."
  },
  {
    id: "3eso_fq_036",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Un tren circula con movimiento rectilíneo uniforme (MRU) a una velocidad constante de 108 km/h (30 m/s). ¿Qué distancia recorre en 20 segundos?",
    options: ["300 m", "540 m", "600 m", "2160 m"],
    correctIndex: 2,
    explanation: "En un MRU aplicamos Δx = v · t con unidades coherentes del SI: Δx = 30 m/s · 20 s = 600 m."
  },
  {
    id: "3eso_fq_037",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "short",
    question: "Un ciclista avanza en línea recta a velocidad constante y recorre 450 m en 30 s. ¿Cuál es su velocidad en m/s?",
    placeholder: "Velocidad en m/s...",
    answer: "15",
    acceptedAnswers: ["15", "15 m/s", "15m/s"],
    explanation: "Aplicamos v = Δx / t = 450 m / 30 s = 15 m/s."
  },
  {
    id: "3eso_fq_038",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Un automóvil parte del reposo (v₀ = 0) y alcanza una velocidad de 20 m/s en 5 segundos con aceleración constante. ¿Cuánto vale su aceleración?",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "100 m/s²"],
    correctIndex: 1,
    explanation: "La aceleración es la variación de velocidad por unidad de tiempo: a = (v − v₀) / t = (20 − 0) / 5 = 4 m/s²."
  },
  {
    id: "3eso_fq_039",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "En una gráfica posición-tiempo (x–t) de un movimiento rectilíneo, ¿qué representa un tramo horizontal paralelo al eje del tiempo?",
    options: [
      "Que el móvil se desplaza a velocidad constante muy elevada",
      "Que el móvil acelera uniformemente",
      "Que el móvil está en reposo (su posición no cambia con el tiempo)",
      "Que el móvil retrocede hacia el origen"
    ],
    correctIndex: 2,
    explanation: "En una gráfica x–t la pendiente equivale a la velocidad: pendiente cero (recta horizontal) significa velocidad nula, es decir, reposo."
  },
  {
    id: "3eso_fq_040",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "short",
    question: "Un coche que circula a 24 m/s frena uniformemente con una aceleración de −3 m/s² hasta detenerse (v = 0). ¿Cuántos segundos tarda en parar por completo?",
    placeholder: "Tiempo en segundos...",
    answer: "8",
    acceptedAnswers: ["8", "8 s", "8s", "8 segundos"],
    explanation: "Usando v = v₀ + a · t: 0 = 24 − 3t ⇒ 3t = 24 ⇒ t = 8 s."
  },
  {
    id: "3eso_fq_041",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Un móvil parte del reposo y mantiene una aceleración constante de a = 2 m/s² durante 6 segundos. ¿Qué distancia recorre en ese intervalo?",
    options: ["12 m", "24 m", "36 m", "72 m"],
    correctIndex: 2,
    explanation: "En un MRUA con v₀ = 0, la distancia recorrida es Δx = (1/2) · a · t² = (1/2) · 2 · 6² = 36 m."
  },
  {
    id: "3eso_fq_042",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "¿Qué forma tiene la gráfica velocidad-tiempo (v–t) de un movimiento rectilíneo uniformemente acelerado (MRUA) con aceleración positiva constante?",
    options: [
      "Una recta horizontal paralela al eje del tiempo",
      "Una recta inclinada ascendente cuya pendiente equivale a la aceleración",
      "Una curva parabólica que vuelve a bajar a cero",
      "Un punto fijo en el origen"
    ],
    correctIndex: 1,
    explanation: "Como v = v₀ + a · t es una función lineal del tiempo, la gráfica v–t de un MRUA es una línea recta cuya pendiente es exactamente la aceleración a."
  },
  {
    id: "3eso_fq_043",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "Según la segunda ley de Newton (F = m · a), ¿qué fuerza neta hay que aplicar a un carrito de 15 kg de masa para comunicarle una aceleración de 3 m/s²?",
    options: ["5 N", "18 N", "45 N", "60 N"],
    correctIndex: 2,
    explanation: "Aplicamos el principio fundamental de la dinámica: F = m · a = 15 kg · 3 m/s² = 45 N."
  },
  {
    id: "3eso_fq_044",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "¿Qué diferencia fundamental existe entre la masa y el peso de un astronauta que viaja de la Tierra a la Luna?",
    options: [
      "Su peso permanece igual y su masa se divide entre seis",
      "Su masa (en kg) permanece invariable, mientras que su peso (fuerza gravitatoria en newtons) disminuye aproximadamente a una sexta parte",
      "Tanto su masa como su peso se reducen exactamente a cero en la superficie lunar",
      "Masa y peso son la misma magnitud expresada en distintas escalas"
    ],
    correctIndex: 1,
    explanation: "La masa mide la cantidad de materia e inercia (propiedad intrínseca), mientras que el peso P = m · g depende de la aceleración de la gravedad local."
  },
  {
    id: "3eso_fq_045",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "short",
    question: "Calcula el peso en newtons (N) de una mochila de 5 kg de masa sobre la superficie de la Tierra (usa g = 9,8 m/s²).",
    placeholder: "Peso en N...",
    answer: "49",
    acceptedAnswers: ["49", "49 n", "49n", "49 newtons"],
    explanation: "El peso se calcula con P = m · g = 5 kg · 9,8 m/s² = 49 N."
  },
  {
    id: "3eso_fq_046",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "Un resorte elástico tiene una constante recuperadora k = 200 N/m. Aplicando la ley de Hooke (F = k · Δx), ¿qué fuerza hay que ejercer para estirarlo 0,15 m (15 cm)?",
    options: ["15 N", "30 N", "133 N", "300 N"],
    correctIndex: 1,
    explanation: "Multiplicamos la constante elástica por el alargamiento en metros: F = 200 N/m · 0,15 m = 30 N."
  },
  {
    id: "3eso_fq_047",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "De acuerdo con la Ley de Gravitación Universal de Newton (F = G · m₁ · m₂ / r²), si se duplica la distancia r entre dos planetas manteniendo iguales sus masas, ¿qué ocurre con la fuerza gravitatoria entre ellos?",
    options: [
      "Se duplica",
      "Se reduce a la mitad",
      "Se reduce a la cuarta parte",
      "Permanece inalterada"
    ],
    correctIndex: 2,
    explanation: "La fuerza gravitatoria es inversamente proporcional al cuadrado de la distancia: al multiplicar r por 2, el denominador r² se multiplica por 2² = 4, dividiendo la fuerza entre 4."
  },
  {
    id: "3eso_fq_048",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "short",
    question: "Aplicando la ley de Ohm (V = I · R), ¿qué intensidad de corriente eléctrica (en amperios, A) circula por una resistencia de 6 Ω conectada a una pila de 12 V?",
    placeholder: "Intensidad en A...",
    answer: "2",
    acceptedAnswers: ["2", "2 a", "2a", "2 amperios"],
    explanation: "Despejamos la intensidad: I = V / R = 12 V / 6 Ω = 2 A."
  },
  {
    id: "3eso_fq_049",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "Si conectamos dos resistencias de 4 Ω y 6 Ω EN SERIE en un circuito eléctrico, ¿cuál es la resistencia equivalente y cómo es la intensidad que pasa por cada una?",
    options: [
      "Resistencia equivalente = 2,4 Ω y distinta intensidad en cada resistencia",
      "Resistencia equivalente = 10 Ω y circula la misma intensidad por ambas resistencias",
      "Resistencia equivalente = 24 Ω y la intensidad es cero en la segunda",
      "Resistencia equivalente = 5 Ω y el voltaje es idéntico en ambas"
    ],
    correctIndex: 1,
    explanation: "En serie hay un único camino para la corriente (I es igual en todos los elementos) y las resistencias se suman directamente: R_eq = 4 Ω + 6 Ω = 10 Ω."
  },
  {
    id: "3eso_fq_050",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "¿Qué descubrió Hans Christian Oersted en 1820 al acercar una brújula a un cable por el que circulaba corriente eléctrica?",
    options: [
      "Que los imanes destruyen permanentemente las baterías",
      "Que toda corriente eléctrica genera un campo magnético a su alrededor (base del electromagnetismo)",
      "Que la gravedad anula los campos magnéticos terrestres",
      "Que la luz no puede atravesar un conductor metálico"
    ],
    correctIndex: 1,
    explanation: "La desviación de la aguja imantada demostró la íntima conexión entre electricidad y magnetismo, dando origen a electroimanes, motores y generadores eléctricos."
  },
  // =========================================================================
  // 3º ESO · PRIMERA LENGUA EXTRANJERA: INGLÉS (50 preguntas)
  // =========================================================================
  {
    id: "3eso_en_001",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the correct verb form: «I _____ what you mean, so you don't need to repeat the instructions.»",
    options: ["understand", "am understanding", "understands", "understanding"],
    correctIndex: 0,
    explanation: "«Understand» es un verbo estativo (stative verb) que expresa un estado mental y no suele emplearse en tiempos continuos; por tanto, usamos Present Simple: «understand»."
  },
  {
    id: "3eso_en_002",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Complete the sentence with the right tense: «Normally Marta takes the metro, but this week she _____ to school because her bike has been repaired.»",
    options: ["cycles", "is cycling", "cycled", "was cycling"],
    correctIndex: 1,
    explanation: "Para acciones temporales que se desvían de la rutina habitual («this week») se utiliza el Present Continuous: «is cycling»."
  },
  {
    id: "3eso_en_003",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "short",
    question: "Complete the sentence with the Past Continuous form of «study»: «At 9 p.m. last night, my brother _____ for his history test.»",
    placeholder: "Two words (was/were + -ing)...",
    answer: "was studying",
    acceptedAnswers: ["was studying"],
    explanation: "El Past Continuous expresa una acción en progreso en un momento concreto del pasado («at 9 p.m. last night»): sujeto singular + «was» + «studying»."
  },
  {
    id: "3eso_en_004",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the correct option for an interrupted past action: «We _____ basketball in the playground when it suddenly started to hail.»",
    options: ["played", "were playing", "are playing", "have played"],
    correctIndex: 1,
    explanation: "La acción larga en desarrollo que queda interrumpida va en Past Continuous («were playing») y la acción breve que interrumpe va en Past Simple («started»)."
  },
  {
    id: "3eso_en_005",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Complete the sentence with the best connector: «_____ I was walking home from the library, I bumped into my primary school teacher.»",
    options: ["During", "While", "Until", "Ago"],
    correctIndex: 1,
    explanation: "«While» introduce una oración con verbo en Past Continuous («While I was walking...»), mientras que «during» va seguido de un sustantivo («during the walk»)."
  },
  {
    id: "3eso_en_006",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the grammatically correct question about a past habit:",
    options: [
      "Did your grandparents used to live near Toledo?",
      "Did your grandparents use to live near Toledo?",
      "Were your grandparents use to live near Toledo?",
      "Do your grandparents used to live near Toledo?"
    ],
    correctIndex: 1,
    explanation: "En interrogativas y negativas con el auxiliar «did», «used to» pierde la «-d» final porque el pasado ya lo marca «did»: «Did ... use to ...?»."
  },
  {
    id: "3eso_en_007",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "short",
    question: "Write the Past Simple form of the irregular verb «catch»:",
    placeholder: "Past Simple of 'catch'...",
    answer: "caught",
    acceptedAnswers: ["caught"],
    explanation: "El verbo irregular «catch» (atrapar, coger) tiene las formas «catch – caught – caught»."
  },
  {
    id: "3eso_en_008",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the right option for two simultaneous actions in the past: «While Clara was cooking dinner, her parents _____ the evening news.»",
    options: ["watch", "were watching", "have watched", "are watching"],
    correctIndex: 1,
    explanation: "Cuando dos acciones prolongadas ocurren simultáneamente en el pasado unidas por «while», ambas se expresan en Past Continuous."
  },
  {
    id: "3eso_en_009",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Complete the sentence: «My cousin has lived in Edinburgh _____ 2019.»",
    options: ["for", "since", "ago", "from"],
    correctIndex: 1,
    explanation: "Usamos «since» delante de un punto concreto de inicio en el tiempo («since 2019», «since Monday») y «for» delante de un periodo de duración."
  },
  {
    id: "3eso_en_010",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "short",
    question: "Complete with «for» or «since»: «I have known my best friend _____ more than eight years.»",
    placeholder: "for or since...",
    answer: "for",
    acceptedAnswers: ["for"],
    explanation: "«More than eight years» expresa una duración o cantidad de tiempo, por lo que corresponde «for»."
  },
  {
    id: "3eso_en_011",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Choose the correct adverb for the end of this Present Perfect question: «Have you handed in your biology essay _____?»",
    options: ["already", "just", "yet", "ever"],
    correctIndex: 2,
    explanation: "«Yet» se coloca al final de preguntas («¿ya...?») y oraciones negativas («todavía no») en Present Perfect."
  },
  {
    id: "3eso_en_012",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Complete the reply: «Don't worry about washing the dishes — I have _____ done them!»",
    options: ["yet", "already", "ever", "since"],
    correctIndex: 1,
    explanation: "«Already» se usa en oraciones afirmativas entre el auxiliar «have/has» y el participio para indicar que algo ya ha ocurrido antes de lo esperado."
  },
  {
    id: "3eso_en_013",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "short",
    question: "Write the Past Participle (3rd form) of the irregular verb «choose»:",
    placeholder: "Past Participle of 'choose'...",
    answer: "chosen",
    acceptedAnswers: ["chosen"],
    explanation: "Las tres formas del verbo irregular «choose» (elegir) son «choose – chose – chosen»."
  },
  {
    id: "3eso_en_014",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Choose the correct tense: «Last July our class _____ to Dublin on a language exchange programme.»",
    options: ["has gone", "went", "have been", "goes"],
    correctIndex: 1,
    explanation: "La expresión «Last July» sitúa la acción en un tiempo pasado acabado y concreto, lo que exige Past Simple («went») y no Present Perfect."
  },
  {
    id: "3eso_en_015",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Choose the right option: «Laura isn't at home right now; she has _____ the sports centre.»",
    options: ["been to", "gone to", "went to", "being in"],
    correctIndex: 1,
    explanation: "«Has gone to» significa que la persona se ha ido a ese lugar y todavía está allí; «has been to» indica que fue y ya ha regresado."
  },
  {
    id: "3eso_en_016",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "short",
    question: "Complete the sentence using the Present Perfect Simple of «write»: «Daniel _____ three short stories this term.»",
    placeholder: "has/have + past participle...",
    answer: "has written",
    acceptedAnswers: ["has written", "'s written"],
    explanation: "Con un periodo no acabado («this term») usamos Present Perfect: tercera persona singular «has» + participio irregular «written»."
  },
  {
    id: "3eso_en_017",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Choose the most natural future form for a fixed personal arrangement: «We _____ the dentist at 5:30 tomorrow — the appointment is already booked.»",
    options: ["will see", "are seeing", "saw", "see"],
    correctIndex: 1,
    explanation: "El Present Continuous («are seeing») se emplea para citas y planes futuros ya confirmados y organizados con fecha u hora fija."
  },
  {
    id: "3eso_en_018",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete this spontaneous offer: «Those boxes look really heavy! Wait a second, I _____ help you carry them upstairs.»",
    options: ["am going to", "will", "am helping", "would"],
    correctIndex: 1,
    explanation: "Para decisiones tomadas en el momento de hablar, ofertas y promesas espontáneas se emplea «will» («I'll help you»)."
  },
  {
    id: "3eso_en_019",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete the prediction based on clear present evidence: «Look at those dark storm clouds! It _____ rain any minute now.»",
    options: ["is going to", "will", "rains", "rained"],
    correctIndex: 0,
    explanation: "Cuando una predicción se basa en pruebas visibles en el presente («Look at those dark storm clouds!»), usamos «be going to»."
  },
  {
    id: "3eso_en_020",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete this Zero Conditional sentence expressing a scientific fact: «If you heat ice above 0 °C, it _____ into liquid water.»",
    options: ["melted", "melts", "would melt", "is melting"],
    correctIndex: 1,
    explanation: "El Zero Conditional (If + Present Simple, Present Simple) expresa leyes científicas y verdades generales siempre ciertas."
  },
  {
    id: "3eso_en_021",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "short",
    question: "Complete this First Conditional sentence using the verb «miss»: «If we don't leave right now, we _____ the last train.»",
    placeholder: "Future form of 'miss'...",
    answer: "will miss",
    acceptedAnswers: ["will miss", "'ll miss"],
    explanation: "El First Conditional sigue el esquema «If + Present Simple, will + infinitivo» para consecuencias reales o probables en el futuro."
  },
  {
    id: "3eso_en_022",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Choose the correct conjunction (meaning «if ... not»): «You won't improve your pronunciation _____ you practise speaking aloud.»",
    options: ["if", "unless", "although", "because"],
    correctIndex: 1,
    explanation: "«Unless» equivale a «if ... not» («a menos que / si no») y va siempre seguido de verbo en forma afirmativa."
  },
  {
    id: "3eso_en_023",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete this Second Conditional sentence about an imaginary situation: «If I _____ a million euros, I would donate part of it to medical research.»",
    options: ["win", "won", "will win", "have won"],
    correctIndex: 1,
    explanation: "El Second Conditional emplea «If + Past Simple, would + infinitivo» para expresar situaciones hipotéticas o improbables en el presente o futuro."
  },
  {
    id: "3eso_en_024",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "short",
    question: "Complete the standard Second Conditional expression for giving advice using the verb «be»: «If I _____ you, I would apologise immediately.»",
    placeholder: "One word...",
    answer: "were",
    acceptedAnswers: ["were", "was"],
    explanation: "En el Second Conditional para dar consejos la forma estándar y recomendada con todos los sujetos es «If I were you...»."
  },
  {
    id: "3eso_en_025",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "short",
    question: "Complete the result clause of this Second Conditional with the verb «travel»: «If she had more free time, she _____ around Japan.»",
    placeholder: "Two words...",
    answer: "would travel",
    acceptedAnswers: ["would travel", "'d travel"],
    explanation: "En la cláusula principal del Second Conditional usamos «would + infinitivo sin to»: «would travel»."
  },
  {
    id: "3eso_en_026",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Choose the correct modal expression: «Entry to the museum is free on Sunday evenings, so visitors _____ buy a ticket.»",
    options: ["mustn't", "don't have to", "shouldn't", "can't"],
    correctIndex: 1,
    explanation: "«Don't have to» indica ausencia de obligación («no es necesario pagar»), mientras que «mustn't» significa prohibición («está prohibido»)."
  },
  {
    id: "3eso_en_027",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Give sensible advice by completing the sentence: «You look exhausted. You _____ stay up past midnight on school nights.»",
    options: ["must", "shouldn't", "have to", "might"],
    correctIndex: 1,
    explanation: "«Should» y «shouldn't» son los verbos modales habituales para dar consejos y recomendaciones («no deberías trasnochar»)."
  },
  {
    id: "3eso_en_028",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Complete this logical deduction: «All the lights are off and their car isn't in the driveway. They _____ be at home.»",
    options: ["must", "can't", "should", "needn't"],
    correctIndex: 1,
    explanation: "Para expresar la certeza lógica negativa de que algo es imposible («no pueden estar en casa») se utiliza «can't» (nunca *mustn't)."
  },
  {
    id: "3eso_en_029",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "short",
    question: "Write ONE modal verb expressing strong logical certainty: «He has been running for two hours in this heat; he _____ be extremely thirsty.»",
    placeholder: "One modal verb...",
    answer: "must",
    acceptedAnswers: ["must"],
    explanation: "El modal «must» seguido de infinitivo expresa una deducción lógica afirmativa casi segura («debe de tener muchísima sed»)."
  },
  {
    id: "3eso_en_030",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Choose the correct modal of past ability: «When Mozart was only five years old, he _____ already play the harpsichord and compose short pieces.»",
    options: ["can", "could", "must", "may"],
    correctIndex: 1,
    explanation: "«Could» expresa habilidad o capacidad general en el pasado («sabía / podía tocar»)."
  },
  {
    id: "3eso_en_031",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Complete the sentence expressing future possibility: «Take a light jumper just in case; it _____ get chilly after sunset.»",
    options: ["must", "might", "has to", "can't"],
    correctIndex: 1,
    explanation: "«Might» (y «may» o «could») indica una posibilidad incierta («puede que refresque»)."
  },
  {
    id: "3eso_en_032",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "short",
    question: "Complete this sentence expressing past obligation with the past form of «have to»: «Yesterday my bus broke down, so I _____ walk three kilometres home.»",
    placeholder: "Two words...",
    answer: "had to",
    acceptedAnswers: ["had to"],
    explanation: "El verbo modal «must» no tiene pasado propio para obligaciones pasadas, por lo que siempre se usa «had to» («tuve que»)."
  },
  {
    id: "3eso_en_033",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Choose the correct modal for a strict airport safety rule: «Passengers _____ leave their luggage unattended in the terminal.»",
    options: ["don't have to", "mustn't", "might not", "couldn't"],
    correctIndex: 1,
    explanation: "«Mustn't» expresa una prohibición estricta («está terminantemente prohibido dejar el equipaje desatendido»)."
  },
  {
    id: "3eso_en_034",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Complete the Present Simple Passive sentence: «Over a million tonnes of olive oil _____ in Spain every year.»",
    options: ["produce", "are produced", "is producing", "were produce"],
    correctIndex: 1,
    explanation: "La pasiva en Present Simple se construye con «am/is/are + participio pasado». Como el sujeto («Over a million tonnes...») es plural, corresponde «are produced»."
  },
  {
    id: "3eso_en_035",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Complete the Past Simple Passive sentence: «The masterpiece 'Guernica' _____ by Pablo Picasso in 1937.»",
    options: ["painted", "was painted", "is painted", "were painted"],
    correctIndex: 1,
    explanation: "La acción ocurrió en un año concreto del pasado (1937) y el sujeto es singular, por lo que usamos Past Simple Passive: «was painted»."
  },
  {
    id: "3eso_en_036",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "short",
    question: "Complete the Past Simple Passive form of the verb «invent»: «The World Wide Web _____ by Tim Berners-Lee in 1989.»",
    placeholder: "was/were + past participle...",
    answer: "was invented",
    acceptedAnswers: ["was invented"],
    explanation: "«The World Wide Web» es singular y el hecho pertenece a 1989, de modo que la pasiva en pasado es «was invented»."
  },
  {
    id: "3eso_en_037",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Which sentence correctly transforms «Someone stole my bicycle outside the station» into the Passive Voice?",
    options: [
      "My bicycle was stole outside the station.",
      "My bicycle was stolen outside the station.",
      "My bicycle is stolen outside the station.",
      "My bicycle stole outside the station."
    ],
    correctIndex: 1,
    explanation: "El objeto directo activo («my bicycle») pasa a sujeto paciente y el verbo se conjuga en «was + participio irregular» («steal – stole – stolen»); el agente indefinido «someone» se omite."
  },
  {
    id: "3eso_en_038",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Choose the correct preposition to introduce the agent in Passive Voice: «The first electric battery was built _____ Alessandro Volta in 1800.»",
    options: ["for", "from", "by", "with"],
    correctIndex: 2,
    explanation: "En voz pasiva inglesa, el complemento agente (quien realiza la acción) se introduce siempre con la preposición «by»."
  },
  {
    id: "3eso_en_039",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Complete the defining relative clause: «The Scottish scientist _____ discovered penicillin in 1928 was Alexander Fleming.»",
    options: ["which", "who", "where", "whose"],
    correctIndex: 1,
    explanation: "Para referirse a personas en una oración de relativo especificativa (defining relative clause) se utiliza «who» (o «that»)."
  },
  {
    id: "3eso_en_040",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "short",
    question: "Complete the defining relative clause with the possessive relative pronoun: «That is the student _____ sister plays for the national basketball team.»",
    placeholder: "One relative pronoun...",
    answer: "whose",
    acceptedAnswers: ["whose"],
    explanation: "«Whose» equivale a «cuyo/cuya» e indica posesión antes de un sustantivo («whose sister» = cuya hermana)."
  },
  {
    id: "3eso_en_041",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Choose the correct relative adverb: «This is the quiet café _____ we met for the first time.»",
    options: ["who", "where", "which", "whose"],
    correctIndex: 1,
    explanation: "«Where» sustituye a un complemento circunstancial de lugar («in that café») en una oración de relativo."
  },
  {
    id: "3eso_en_042",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "short",
    question: "Complete with a relative pronoun used for objects or things: «The laptop _____ I bought last week is already running slowly.»",
    placeholder: "which or that...",
    answer: "which",
    acceptedAnswers: ["which", "that"],
    explanation: "Para objetos o cosas en una defining relative clause se utilizan los pronombres relativos «which» o «that»."
  },
  {
    id: "3eso_en_043",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Transform into Reported Speech: «I love hiking in the Pyrenees,» said Ana. → Ana said that she _____ hiking in the Pyrenees.",
    options: ["loves", "loved", "will love", "is loving"],
    correctIndex: 1,
    explanation: "En estilo indirecto introducido por un verbo en pasado («said»), el Present Simple retrocede un tiempo (backshift) a Past Simple: «love» → «loved»."
  },
  {
    id: "3eso_en_044",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Complete the Reported Speech sentence: «I will call you tomorrow,» Tom promised. → Tom promised he _____ call me the next day.",
    options: ["will", "would", "can", "did"],
    correctIndex: 1,
    explanation: "Al pasar a estilo indirecto con verbo introductor en pasado, «will» cambia a «would» y «tomorrow» pasa a «the next day / the following day»."
  },
  {
    id: "3eso_en_045",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Choose the correct reporting verb: «The teacher _____ us that the museum trip had been rescheduled.»",
    options: ["said", "told", "spoke", "talked"],
    correctIndex: 1,
    explanation: "«Tell» va seguido directamente de un complemento indirecto de persona sin «to» («told us that...»), mientras que «say» requeriría «said to us» o ningún objeto de persona."
  },
  {
    id: "3eso_en_046",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "short",
    question: "Complete the Reported Speech backshift: «We are preparing a robotics presentation,» they said. → They said that they _____ preparing a robotics presentation.",
    placeholder: "One word...",
    answer: "were",
    acceptedAnswers: ["were"],
    explanation: "En estilo indirecto, el Present Continuous («are preparing») cambia a Past Continuous («were preparing»)."
  },
  {
    id: "3eso_en_047",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Choose the phrasal verb meaning «to stop trying / surrender»: «Even though the maths problem was tough, Sofía refused to _____ and solved it in the end.»",
    options: ["give up", "turn on", "pick up", "take off"],
    correctIndex: 0,
    explanation: "«Give up» significa rendirse o abandonar un intento o hábito («refused to give up» = se negó a rendirse)."
  },
  {
    id: "3eso_en_048",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Complete the sentence with the correct expression: «I am really _____ seeing my friends at summer camp next month.»",
    options: [
      "looking forward to",
      "looking after",
      "running out of",
      "getting off"
    ],
    correctIndex: 0,
    explanation: "«Look forward to + -ing / sustantivo» significa «tener muchas ganas de / esperar con ilusión»."
  },
  {
    id: "3eso_en_049",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Watch out for the false friend! What does «actually» mean in the sentence «He looks quite strict, but actually he is very kind»?",
    options: [
      "Actualmente (en este momento)",
      "En realidad / de hecho",
      "Casi nunca",
      "Rápidamente"
    ],
    correctIndex: 1,
    explanation: "«Actually» es un famoso «false friend»: significa «en realidad / de hecho». Para decir «actualmente» en inglés se usa «currently» o «nowadays»."
  },
  {
    id: "3eso_en_050",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "short",
    question: "Write the missing particle to complete the phrasal verb meaning «to search for information in a dictionary or online»: «If you don't know that word, look it _____ in the dictionary.»",
    placeholder: "One short word...",
    answer: "up",
    acceptedAnswers: ["up"],
    explanation: "«Look up» significa consultar o buscar un dato concreto (una palabra, un teléfono o una dirección) en un diccionario o base de datos."
  },
  // =========================================================================
  // 3º ESO · TECNOLOGÍA Y DIGITALIZACIÓN (50 preguntas)
  // =========================================================================
  {
    id: "3eso_td_001",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Qué diferencia fundamental distingue a los plásticos termoplásticos (como el PET, el PVC o el PLA) de los plásticos termoestables (como la baquelita o la melamina)?",
    options: [
      "Los termoplásticos arden sin fundirse y los termoestables se derriten fácilmente al calentarlos",
      "Los termoplásticos se ablandan con el calor y pueden fundirse y moldearse repetidas veces (facilitando su reciclaje), mientras que los termoestables solo pueden moldearse una vez",
      "Los termoplásticos son siempre elásticos como el caucho y los termoestables son líquidos",
      "Los termoplásticos proceden únicamente de metales y los termoestables de madera"
    ],
    correctIndex: 1,
    explanation: "Las cadenas poliméricas de los termoplásticos no están entrecruzadas químicamente, por lo que pueden ablandarse y remodelarse con calor; los termoestables forman redes rígidas permanentes."
  },
  {
    id: "3eso_td_002",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Qué técnica industrial de conformación de plásticos se emplea habitualmente para fabricar envases huecos como botellas de agua o garrafas?",
    options: [
      "Moldeo por soplado",
      "Forjado en frío",
      "Soldadura por arco eléctrico",
      "Torneado manual"
    ],
    correctIndex: 0,
    explanation: "En el moldeo por soplado se introduce aire a presión dentro de una preforma de plástico caliente colocada en un molde hueco para que adopte exactamente la forma de sus paredes."
  },
  {
    id: "3eso_td_003",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "short",
    question: "¿Qué significan las siglas CAD en el ámbito del diseño técnico y modelado 3D (como en programas como FreeCAD, Tinkercad o AutoCAD)?",
    placeholder: "Significado en español o inglés...",
    answer: "Diseño Asistido por Ordenador",
    acceptedAnswers: [
      "diseno asistido por ordenador",
      "diseño asistido por ordenador",
      "diseno asistido por computadora",
      "diseño asistido por computadora",
      "computer-aided design",
      "computer aided design"
    ],
    explanation: "CAD («Computer-Aided Design» o Diseño Asistido por Ordenador) engloba el software empleado para crear planos precisos y modelos tridimensionales digitales."
  },
  {
    id: "3eso_td_004",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Por qué el PLA (ácido poliláctico) es el filamento más utilizado en impresoras 3D escolares?",
    options: [
      "Porque necesita temperaturas superiores a 600 °C y libera gases muy tóxicos",
      "Porque es un bioplástico de origen vegetal fácil de imprimir a temperaturas moderadas (~190–210 °C), apenas se deforma al enfriarse y no desprende olores molestos",
      "Porque es un metal superconductor transparente",
      "Porque solo puede imprimirse en el vacío espacial"
    ],
    correctIndex: 1,
    explanation: "El PLA se obtiene a partir de almidón de maíz o caña de azúcar, presenta muy bajo «warping» (alabeo) y no requiere necesariamente cámara cerrada calefactada."
  },
  {
    id: "3eso_td_005",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿En qué se basa la fabricación aditiva mediante impresión 3D de tipo FDM / FFF (Modelado por Deposición Fundida)?",
    options: [
      "En tallar y arrancar virutas de un bloque macizo de acero hasta darle forma",
      "En depositar sucesivamente finas capas horizontales de filamento termoplástico fundido a través de una boquilla móvil hasta construir la pieza",
      "En fundir arena del desierto mediante explosiones controladas",
      "En prensar láminas de cartón húmedo con rodillos"
    ],
    correctIndex: 1,
    explanation: "A diferencia de la fabricación sustractiva (fresado o torneado), la impresión 3D FDM añade material capa sobre capa siguiendo las coordenadas X, Y y Z del diseño."
  },
  {
    id: "3eso_td_006",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "short",
    question: "¿Qué extensión de archivo estándar (de tres letras, basada en una malla de triángulos) se exporta habitualmente desde un programa CAD para cargarlo en un laminador de impresión 3D?",
    placeholder: "Tres letras...",
    answer: "STL",
    acceptedAnswers: ["stl", ".stl", "archivo stl"],
    explanation: "El formato STL («Standard Tessellation Language» o estereolitografía) describe la geometría superficial de un objeto 3D mediante triángulos y es aceptado por prácticamente todos los laminadores."
  },
  {
    id: "3eso_td_007",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Cuál es la función del programa laminador o «slicer» (como UltiMaker Cura o PrusaSlicer) en el flujo de trabajo de impresión 3D?",
    options: [
      "Dibujar planos eléctricos de instalaciones domésticas",
      "Cortar el modelo 3D en capas horizontales, configurar relleno y soportes, y generar las instrucciones en código G-code que entiende la impresora",
      "Conectar el teclado del ordenador al router Wi-Fi",
      "Reciclar automáticamente las piezas defectuosas en bobinas nuevas"
    ],
    correctIndex: 1,
    explanation: "La impresora 3D no interpreta directamente un archivo STL: necesita el archivo G-code producido por el laminador con trayectorias, alturas de capa, temperaturas y velocidades."
  },
  {
    id: "3eso_td_008",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Por qué se utilizan materiales compuestos como los polímeros reforzados con fibra de carbono en aeronáutica, bicicletas de competición y palas eólicas?",
    options: [
      "Porque pesan mucho más que el acero macizo y se oxidan rápidamente",
      "Porque combinan una matriz plástica y un refuerzo fibroso consiguiendo una resistencia mecánica altísima con un peso muy reducido",
      "Porque son líquidos a temperatura ambiente",
      "Porque son más baratos que la madera de pino en cualquier aplicación"
    ],
    correctIndex: 1,
    explanation: "Los materiales compuestos suman las mejores propiedades de sus constituyentes (sin disolverse entre sí) logrando excelente relación resistencia-peso y gran resistencia a la corrosión."
  },
  {
    id: "3eso_td_009",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Qué es el grafeno, uno de los nuevos nanomateriales más investigados en el siglo XXI?",
    options: [
      "Una aleación pesada de plomo y estaño para soldadura tradicional",
      "Una lámina bidimensional de un solo átomo de espesor formada por átomos de carbono en red hexagonal, extremadamente resistente, ligera y gran conductora",
      "Un tipo de plástico termoestable derivado exclusivamente del petróleo crudo",
      "Un vidrio opaco que bloquea completamente la corriente eléctrica"
    ],
    correctIndex: 1,
    explanation: "Aislado a partir del grafito en 2004, el grafeno destaca por su altísima conductividad eléctrica y térmica, flexibilidad, transparencia y resistencia mecánica extraordinaria."
  },
  {
    id: "3eso_td_010",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "short",
    question: "En el código internacional de identificación de plásticos para reciclaje (triángulo de flechas numerado del 1 al 7), ¿qué número corresponde al PET (tereftalato de polietileno, usado en botellas de agua)?",
    placeholder: "Número del 1 al 7...",
    answer: "1",
    acceptedAnswers: ["1", "uno", "numero 1", "número 1"],
    explanation: "El código 1 identifica al PET (tereftalato de polietileno), uno de los termoplásticos más reciclados (contenedor amarillo) para fabricar nuevos envases y fibras textiles."
  },
  {
    id: "3eso_td_011",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "Aplicando la ley de la palanca (F · d_F = R · d_R), queremos levantar una carga de R = 200 N situada a 0,5 m del punto de apoyo ejerciendo fuerza a una distancia de 2 m del apoyo. ¿Qué fuerza mínima F necesitamos?",
    options: ["25 N", "50 N", "100 N", "400 N"],
    correctIndex: 1,
    explanation: "Despejamos la potencia F: F = (R · d_R) / d_F = (200 N · 0,5 m) / 2 m = 100 / 2 = 50 N (ganancia mecánica de 4)."
  },
  {
    id: "3eso_td_012",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿A qué género de palanca pertenecen una carretilla de obra y un cascanueces, y qué ventaja presentan siempre?",
    options: [
      "Primer género, porque el punto de apoyo está en el centro",
      "Segundo género, porque la resistencia se sitúa entre el punto de apoyo y la potencia, proporcionando siempre ventaja mecánica (F < R)",
      "Tercer género, porque la potencia está más cerca del apoyo que la resistencia",
      "No son palancas sino planos inclinados"
    ],
    correctIndex: 1,
    explanation: "En toda palanca de segundo género el brazo de potencia es siempre mayor que el brazo de resistencia, por lo que permite vencer cargas grandes aplicando una fuerza menor."
  },
  {
    id: "3eso_td_013",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "short",
    question: "Un polipasto factorial tiene 2 poleas fijas y 2 poleas móviles (n = 2, con fórmula F = R / (2n)). ¿Qué fuerza mínima en newtons (N) hay que aplicar para levantar una carga de 400 N?",
    placeholder: "Fuerza en N...",
    answer: "100",
    acceptedAnswers: ["100", "100 n", "100n", "100 newtons"],
    explanation: "En un polipasto factorial la carga se reparte entre 2n ramales de cuerda: F = R / (2 · 2) = 400 / 4 = 100 N."
  },
  {
    id: "3eso_td_014",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "En una transmisión por poleas y correa (N₁ · D₁ = N₂ · D₂), la polea motriz tiene un diámetro de 10 cm y gira a 600 rpm. Si la polea conducida mide 30 cm de diámetro, ¿a qué velocidad gira esta última?",
    options: ["1800 rpm", "300 rpm", "200 rpm", "100 rpm"],
    correctIndex: 2,
    explanation: "Despejamos N₂ = (N₁ · D₁) / D₂ = (600 · 10) / 30 = 200 rpm. Al ser mayor la polea conducida, el sistema actúa como reductor de velocidad."
  },
  {
    id: "3eso_td_015",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "Dos engranajes engranan directamente: el piñón motor tiene Z₁ = 15 dientes y gira a 400 rpm en sentido horario; la rueda conducida tiene Z₂ = 60 dientes. ¿Cuál es la velocidad y el sentido de giro de la rueda conducida?",
    options: [
      "1600 rpm en sentido horario",
      "100 rpm en sentido antihorario (contrario al motor)",
      "100 rpm en el mismo sentido horario",
      "200 rpm en sentido antihorario"
    ],
    correctIndex: 1,
    explanation: "Por N₁ · Z₁ = N₂ · Z₂, N₂ = (400 · 15) / 60 = 100 rpm. Además, dos ruedas dentadas en contacto directo invierten siempre el sentido de giro."
  },
  {
    id: "3eso_td_016",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "short",
    question: "Un engranaje motor de 20 dientes gira a 300 rpm y mueve directamente a un engranaje conducido de 10 dientes. ¿A cuántas revoluciones por minuto (rpm) gira el engranaje conducido?",
    placeholder: "Velocidad en rpm...",
    answer: "600",
    acceptedAnswers: ["600", "600 rpm", "600rpm"],
    explanation: "Aplicando N₁ · Z₁ = N₂ · Z₂: N₂ = (300 · 20) / 10 = 600 rpm (sistema multiplicador de velocidad)."
  },
  {
    id: "3eso_td_017",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Qué tipo de transformación del movimiento realiza el mecanismo piñón-cremallera, presente en la dirección de automóviles y en puertas correderas automáticas?",
    options: [
      "Transforma movimiento rectilíneo alternativo en movimiento oscilante sin contacto",
      "Transforma movimiento circular continuo en movimiento rectilíneo (y es reversible)",
      "Transmite únicamente movimiento circular entre ejes a varios metros de distancia",
      "Aumenta la corriente eléctrica sin partes móviles"
    ],
    correctIndex: 1,
    explanation: "Al girar el engranaje circular (piñón), sus dientes empujan la barra dentada recta (cremallera) desplazándola en línea recta."
  },
  {
    id: "3eso_td_018",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Qué mecanismo transforma el movimiento rectilíneo alternativo de los pistones en el movimiento circular continuo del cigüeñal dentro de un motor de combustión?",
    options: [
      "Sistema de poleas con correa plana",
      "Mecanismo biela-manivela",
      "Tornillo sin fin y corona",
      "Ruedas de fricción exteriores"
    ],
    correctIndex: 1,
    explanation: "El mecanismo biela-manivela es reversible y enlaza un movimiento lineal de vaivén (émbolo/pistón) con una rotación continua (manivela/cigüeñal)."
  },
  {
    id: "3eso_td_019",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Por qué se utiliza el mecanismo de tornillo sin fin y corona en las clavijas afinadoras de una guitarra o en limpiaparabrisas y elevadores?",
    options: [
      "Porque multiplica enormemente la velocidad de giro sin reducir el par",
      "Porque ofrece una gran reducción de velocidad entre ejes perpendiculares y es irreversible (la corona no puede arrastrar al tornillo, actuando como freno de seguridad)",
      "Porque permite deslizar la correa cuando hay demasiada carga",
      "Porque solo funciona con ejes paralelos situados a gran distancia"
    ],
    correctIndex: 1,
    explanation: "Por cada vuelta completa del tornillo sin fin la corona avanza un solo diente (gran reducción y fuerza) y el rozamiento impide que la cuerda destense la clavija al soltarla."
  },
  {
    id: "3eso_td_020",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "short",
    question: "¿Cómo se llama el mecanismo de transmisión circular entre ejes separados —usado en bicicletas y motocicletas— formado por ruedas dentadas (plato y piñón) unidas por eslabones metálicos que evita el deslizamiento?",
    placeholder: "Nombre del mecanismo...",
    answer: "Transmisión por cadena",
    acceptedAnswers: ["transmision por cadena", "transmisión por cadena", "cadena", "cadena y pinones", "cadena y piñones", "sistema de cadena", "engranajes con cadena"],
    explanation: "La transmisión por cadena transmite grandes esfuerzos a distancia manteniendo la relación de transmisión exacta sin patinar y conservando el mismo sentido de giro en ambas ruedas."
  },
  {
    id: "3eso_td_021",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "Un secador de pelo conectado a la red doméstica de 230 V consume una intensidad de corriente de 5 A. ¿Cuál es su potencia eléctrica (P = V · I)?",
    options: ["46 W", "235 W", "1150 W", "2300 W"],
    correctIndex: 2,
    explanation: "La potencia eléctrica es el producto de la tensión por la intensidad: P = 230 V · 5 A = 1150 W (1,15 kW)."
  },
  {
    id: "3eso_td_022",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "short",
    question: "Un horno eléctrico de 2 kW de potencia funciona durante 3 horas seguidas. ¿Cuántos kilovatios-hora (kWh) de energía eléctrica consume?",
    placeholder: "Energía en kWh...",
    answer: "6",
    acceptedAnswers: ["6", "6 kwh", "6kwh"],
    explanation: "La energía eléctrica consumida se calcula multiplicando potencia por tiempo: E = P · t = 2 kW · 3 h = 6 kWh."
  },
  {
    id: "3eso_td_023",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Cuál es la resistencia equivalente de dos resistencias iguales de 10 Ω conectadas EN PARALELO?",
    options: ["20 Ω", "10 Ω", "5 Ω", "100 Ω"],
    correctIndex: 2,
    explanation: "En paralelo sumamos inversos: 1/R_eq = 1/10 + 1/10 = 2/10 = 1/5, por lo que R_eq = 5 Ω (siempre menor que la resistencia individual más pequeña)."
  },
  {
    id: "3eso_td_024",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Qué diferencia esencial existe entre la corriente continua (CC) de una batería y la corriente alterna (CA) de los enchufes domésticos?",
    options: [
      "La corriente continua cambia de sentido 50 veces por segundo y la alterna es constante",
      "En la corriente continua los electrones circulan siempre en el mismo sentido con voltaje constante, mientras que en la alterna su sentido y valor varían periódicamente (50 Hz en Europa)",
      "La corriente alterna no puede encender bombillas ni alimentar motores",
      "La corriente continua solo existe en centrales nucleares y nunca en dispositivos portátiles"
    ],
    correctIndex: 1,
    explanation: "La corriente alterna permite elevar y reducir fácilmente la tensión con transformadores para transportarla a largas distancias con mínimas pérdidas; los cargadores la rectifican después a CC."
  },
  {
    id: "3eso_td_025",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Por qué suele colocarse siempre una resistencia de protección en serie con un diodo LED al conectarlo a una pila de 9 V o a una salida de 5 V?",
    options: [
      "Para invertir la polaridad del diodo y hacerlo funcionar al revés",
      "Para limitar la intensidad de corriente que atraviesa el LED y evitar que se sobrecaliente y se funda",
      "Para almacenar corriente alterna cuando se apaga la pila",
      "Para multiplicar por diez el voltaje de la pila"
    ],
    correctIndex: 1,
    explanation: "Un LED estándar funciona con caídas de tensión de ~1,8–3,3 V y corrientes de ~15–20 mA; sin resistencia limitadora circularía una corriente excesiva que lo destruiría al instante."
  },
  {
    id: "3eso_td_026",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "short",
    question: "¿Cómo se llama el componente electrónico pasivo capaz de almacenar carga eléctrica temporalmente entre dos placas conductoras separadas por un aislante (dieléctrico), cuya capacidad se mide en faradios (F)?",
    placeholder: "Nombre del componente...",
    answer: "Condensador",
    acceptedAnswers: ["condensador", "el condensador", "capacitor", "el capacitor"],
    explanation: "Los condensadores se utilizan en temporizadores, filtros de fuentes de alimentación y circuitos de estabilización de voltaje al cargarse y descargarse de forma controlada."
  },
  {
    id: "3eso_td_027",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Cuáles son las dos funciones esenciales que puede desempeñar un transistor bipolar (base, colector y emisor) en un circuito electrónico?",
    options: [
      "Medir la temperatura ambiente y emitir luz infrarroja",
      "Actuar como interruptor electrónico (corte/saturación) o como amplificador de señales eléctricas",
      "Generar energía eléctrica a partir del viento",
      "Almacenar gigabytes de vídeo sin alimentación eléctrica"
    ],
    correctIndex: 1,
    explanation: "Una diminuta corriente en la base controla el paso de una corriente mucho mayor entre colector y emisor; millones de transistores miniaturizados forman los microprocesadores actuales."
  },
  {
    id: "3eso_td_028",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Cómo se comporta una resistencia dependiente de la luz (LDR o fotorresistencia), muy empleada en el encendido automático de farolas?",
    options: [
      "Su resistencia eléctrica disminuye notablemente cuando aumenta la intensidad de luz que recibe, y aumenta en la oscuridad",
      "Su resistencia permanece siempre fija en 100 Ω independientemente de la luz",
      "Emite luz láser cuando se conecta a una resistencia fija",
      "Solo varía su resistencia cuando cambia la humedad del aire"
    ],
    correctIndex: 0,
    explanation: "Al incidir fotones sobre el semiconductor de la LDR se liberan portadores de carga que facilitan el paso de corriente (baja resistencia con luz, alta resistencia a oscuras)."
  },
  {
    id: "3eso_td_029",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "En electrónica digital, ¿a qué número decimal equivale el número binario 10110₂?",
    options: ["18", "20", "22", "26"],
    correctIndex: 2,
    explanation: "Sumamos los pesos de las potencias de 2 donde hay un 1: 1·2⁴ + 0·2³ + 1·2² + 1·2¹ + 0·2⁰ = 16 + 0 + 4 + 2 + 0 = 22."
  },
  {
    id: "3eso_td_030",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "short",
    question: "Convierte el número decimal 13 al sistema binario (escribe únicamente los dígitos 0 y 1).",
    placeholder: "Ej.: 1010",
    answer: "1101",
    acceptedAnswers: ["1101", "01101", "00001101"],
    explanation: "Dividiendo sucesivamente entre 2 (o descomponiendo en potencias de 2: 8 + 4 + 1 = 13) obtenemos 1101₂."
  },
  {
    id: "3eso_td_031",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué es un algoritmo en pensamiento computacional y programación?",
    options: [
      "Una pieza física metálica situada dentro de la placa base",
      "Una secuencia finita, ordenada y sin ambigüedades de pasos o instrucciones diseñada para resolver un problema",
      "Un virus informático que bloquea la memoria RAM",
      "Un lenguaje exclusivo para diseñar páginas web sin lógica"
    ],
    correctIndex: 1,
    explanation: "Todo programa informático implementa uno o varios algoritmos que transforman unos datos de entrada en una salida esperada siguiendo reglas bien definidas."
  },
  {
    id: "3eso_td_032",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "En un diagrama de flujo (ordinograma) estándar, ¿qué figura geométrica se emplea para representar una bifurcación condicional o toma de decisión (sí / no)?",
    options: [
      "Un rectángulo",
      "Un rombo",
      "Un óvalo",
      "Un triángulo equilátero"
    ],
    correctIndex: 1,
    explanation: "Los óvalos indican inicio y fin, los rectángulos representan procesos u operaciones, los paralelogramos entrada/salida y el rombo representa una condición con dos ramas (Verdadero/Falso)."
  },
  {
    id: "3eso_td_033",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "short",
    question: "En lenguajes de programación textual como Python o JavaScript, ¿cómo se denomina el espacio de memoria identificado con un nombre donde se guarda un dato cuyo valor puede modificarse durante la ejecución?",
    placeholder: "Una palabra...",
    answer: "Variable",
    acceptedAnswers: ["variable", "una variable", "la variable"],
    explanation: "Las variables permiten almacenar, leer y actualizar números, textos o valores booleanos a lo largo del programa (a diferencia de las constantes, cuyo valor no cambia)."
  },
  {
    id: "3eso_td_034",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué valor final tiene la variable «total» tras ejecutar este fragmento en Python?\n\ntotal = 0\nfor i in range(1, 5):\n    total = total + i",
    options: ["6", "10", "15", "5"],
    correctIndex: 1,
    explanation: "En Python «range(1, 5)» recorre los enteros 1, 2, 3 y 4 (el extremo superior 5 no se incluye). Por tanto: 0 + 1 + 2 + 3 + 4 = 10."
  },
  {
    id: "3eso_td_035",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Cuándo resulta más adecuado utilizar un bucle «while» en lugar de un bucle «for»?",
    options: [
      "Cuando nunca queremos evaluar ninguna condición booleana",
      "Cuando no conocemos de antemano cuántas repeticiones serán necesarias y el bloque debe repetirse mientras siga cumpliéndose una condición",
      "Cuando solo queremos ejecutar una instrucción una única vez sin repetición",
      "Únicamente cuando trabajamos con números decimales negativos"
    ],
    correctIndex: 1,
    explanation: "El bucle «while» repite el bloque mientras la condición sea verdadera (por ejemplo, hasta que el usuario introduzca una contraseña correcta o un sensor detecte un obstáculo)."
  },
  {
    id: "3eso_td_036",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué valor booleano devuelve la expresión lógica en Python «(5 > 3) and (4 == 9)»?",
    options: [
      "True (Verdadero)",
      "False (Falso)",
      "9",
      "Produce un error de sintaxis"
    ],
    correctIndex: 1,
    explanation: "El operador lógico «and» solo devuelve True cuando ambas condiciones son verdaderas. Como 5 > 3 es True pero 4 == 9 es False, el resultado es False."
  },
  {
    id: "3eso_td_037",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "short",
    question: "Si en Python ejecutamos: «nota = 7» y a continuación «if nota >= 5: estado = 'Aprobado' else: estado = 'Suspenso'», ¿qué palabra queda almacenada en la variable «estado»?",
    placeholder: "Escribe la palabra...",
    answer: "Aprobado",
    acceptedAnswers: ["aprobado", "'aprobado'", "\"aprobado\""],
    explanation: "Como 7 >= 5 se evalúa como True, se ejecuta la rama del «if» y la variable «estado» almacena la cadena «Aprobado»."
  },
  {
    id: "3eso_td_038",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué tres bloques funcionales principales integran la arquitectura básica de un robot programable (por ejemplo, basado en Arduino o micro:bit)?",
    options: [
      "Teclado, impresora y papel",
      "Sensores (entrada de información del entorno), controlador/microcontrolador (procesamiento) y actuadores (acción física)",
      "Batería, antena parabólica y fusible exclusivamente",
      "Router, navegador web y hoja de cálculo"
    ],
    correctIndex: 1,
    explanation: "Los sensores miden magnitudes del entorno (distancia, luz, temperatura), la placa controladora ejecuta el programa y los actuadores (motores, servos, zumbadores) responden físicamente."
  },
  {
    id: "3eso_td_039",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué distingue a un sistema de control en lazo cerrado (como un termostato de calefacción) frente a un sistema en lazo abierto (como una tostadora con temporizador fijo)?",
    options: [
      "El sistema en lazo cerrado nunca utiliza electricidad",
      "El sistema en lazo cerrado incorpora realimentación mediante sensores que miden la salida real y corrigen automáticamente la acción para mantener el valor deseado",
      "El sistema en lazo abierto corrige siempre cualquier perturbación externa",
      "El sistema en lazo cerrado solo puede funcionar durante diez segundos"
    ],
    correctIndex: 1,
    explanation: "La realimentación (feedback) permite al sistema en lazo cerrado comparar la temperatura actual con la consigna y encender o apagar la caldera automáticamente."
  },
  {
    id: "3eso_td_040",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "short",
    question: "¿Cómo se denominan los dispositivos de un robot o sistema automático —como motores eléctricos, servomotores, válvulas o relés— que ejecutan una acción física siguiendo las órdenes del controlador?",
    placeholder: "Una palabra...",
    answer: "Actuadores",
    acceptedAnswers: ["actuadores", "actuador", "los actuadores"],
    explanation: "Los actuadores transforman las señales eléctricas de control en movimiento, sonido, luz o calor para actuar sobre el entorno."
  },
  {
    id: "3eso_td_041",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Cuál es la principal diferencia entre una red LAN y una red WAN?",
    options: [
      "Una LAN solo funciona sin cables y una WAN solo con cables de cobre",
      "Una LAN (Local Area Network) cubre un área reducida como una vivienda o un instituto, mientras que una WAN (Wide Area Network) interconecta redes a escala regional, nacional o mundial",
      "Una WAN es siempre más pequeña que una red Bluetooth personal",
      "Una LAN no permite compartir impresoras ni acceso a Internet"
    ],
    correctIndex: 1,
    explanation: "Las redes se clasifican según su alcance geográfico: PAN (personal), LAN (local), MAN (metropolitana) y WAN (área extensa, cuyo mayor ejemplo es Internet)."
  },
  {
    id: "3eso_td_042",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Qué función esencial desempeña el sistema DNS (Domain Name System) cuando escribes el nombre de una página web en tu navegador?",
    options: [
      "Cifrar todos los archivos locales del disco duro",
      "Traducir el nombre de dominio legible por personas en la dirección IP numérica del servidor correspondiente",
      "Aumentar físicamente la velocidad de la fibra óptica",
      "Eliminar automáticamente todos los anuncios del navegador"
    ],
    correctIndex: 1,
    explanation: "El DNS funciona como la guía telefónica de Internet: permite recordar nombres sencillos en vez de largas direcciones numéricas IPv4 o IPv6."
  },
  {
    id: "3eso_td_043",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "short",
    question: "¿Qué significan las siglas IP en el ámbito de las redes informáticas (como en «dirección IP»)?",
    placeholder: "Nombre completo en español o inglés...",
    answer: "Internet Protocol",
    acceptedAnswers: ["internet protocol", "protocolo de internet", "protocolo internet"],
    explanation: "El Protocolo de Internet (IP) asigna identificadores numéricos únicos a los dispositivos conectados a una red para encaminar correctamente los paquetes de datos."
  },
  {
    id: "3eso_td_044",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿En qué consiste un ciberataque de «phishing»?",
    options: [
      "En sobrecalentar el procesador abriendo demasiadas pestañas",
      "En suplantar la identidad de una entidad fiable (banco, mensajería, red social) mediante correos, mensajes o webs falsas para engañar a la víctima y robar sus credenciales o datos",
      "En crear copias de seguridad cifradas en un disco externo",
      "En actualizar el sistema operativo desde la tienda oficial"
    ],
    correctIndex: 1,
    explanation: "El phishing se apoya en la ingeniería social (urgencia falsa, premios o supuestos bloqueos de cuenta) para inducir al usuario a introducir contraseñas o datos bancarios en sitios fraudulentos."
  },
  {
    id: "3eso_td_045",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Cómo actúa el tipo de malware conocido como «ransomware»?",
    options: [
      "Acelera el rendimiento gráfico de los videojuegos sin permiso",
      "Cifra los archivos o bloquea el sistema del equipo infectado y exige el pago de un rescate económico para recuperar el acceso",
      "Borra únicamente el historial de navegación para mejorar la privacidad",
      "Se limita a mostrar el icono del antivirus en la barra de tareas"
    ],
    correctIndex: 1,
    explanation: "La mejor defensa frente al ransomware combina mantener actualizado el software, desconfiar de adjuntos sospechosos y disponer de copias de seguridad (backups) desconectadas de la red."
  },
  {
    id: "3eso_td_046",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "short",
    question: "¿Cómo se denomina la medida de seguridad que, además de la contraseña, requiere una segunda prueba de identidad (como un código temporal en el teléfono o una llave biométrica) para acceder a una cuenta? (Nombre o siglas).",
    placeholder: "Ej.: 2FA / Autenticación...",
    answer: "Autenticación en dos factores",
    acceptedAnswers: [
      "autenticacion en dos factores",
      "autenticación en dos factores",
      "autenticacion de dos factores",
      "autenticación de dos factores",
      "verificacion en dos pasos",
      "verificación en dos pasos",
      "doble factor",
      "2fa",
      "mfa"
    ],
    explanation: "La autenticación en dos factores (2FA) protege la cuenta incluso si alguien roba o adivina la contraseña, al exigir algo que el usuario tiene o es."
  },
  {
    id: "3eso_td_047",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Qué ventaja de seguridad aporta el protocolo HTTPS frente al antiguo HTTP al navegar por Internet?",
    options: [
      "Garantiza que ningún sitio web pueda tener errores ortográficos",
      "Cifra la comunicación entre el navegador y el servidor (mediante TLS/SSL) y verifica la identidad del servidor para evitar interceptaciones",
      "Elimina la necesidad de utilizar contraseñas robustas",
      "Impide que el proveedor de Internet asigne una dirección IP"
    ],
    correctIndex: 1,
    explanation: "HTTPS protege la confidencialidad e integridad de los datos transmitidos (como contraseñas o formularios), evitando que terceros en una Wi-Fi pública puedan leerlos en claro."
  },
  {
    id: "3eso_td_048",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "Si descargas una fotografía escolar publicada bajo la licencia Creative Commons «CC BY-NC», ¿qué condiciones debes respetar?",
    options: [
      "Puedes vender camisetas con la foto sin mencionar al autor",
      "Puedes compartirla y adaptarla siempre que reconozcas la autoría (BY) y no la utilices con fines comerciales (NC)",
      "No puedes usarla ni siquiera en un trabajo escolar gratuito",
      "Debes pagar obligatoriamente una licencia mensual al navegador"
    ],
    correctIndex: 1,
    explanation: "En Creative Commons, «BY» exige atribución al autor original y «NC» («NonCommercial») prohíbe usos con ánimo de lucro."
  },
  {
    id: "3eso_td_049",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Qué define al software libre y de código abierto (como GNU/Linux, LibreOffice o GIMP) frente al software propietario?",
    options: [
      "Que siempre está prohibido utilizarlo en empresas o centros educativos",
      "Que concede a los usuarios libertades para ejecutarlo, estudiar su código fuente, modificarlo y redistribuir copias",
      "Que carece totalmente de licencia legal",
      "Que solo funciona en ordenadores sin conexión a Internet"
    ],
    correctIndex: 1,
    explanation: "El software libre se define por las cuatro libertades del usuario respecto al programa y su código fuente, independientemente de si se distribuye gratuitamente o no."
  },
  {
    id: "3eso_td_050",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "short",
    question: "¿Con qué expresión de dos palabras se conoce el rastro de información, publicaciones, comentarios, fotografías y metadatos que dejamos al interactuar en Internet y redes sociales?",
    placeholder: "Dos palabras...",
    answer: "Huella digital",
    acceptedAnswers: ["huella digital", "la huella digital", "rastro digital", "el rastro digital"],
    explanation: "Gestionar responsablemente nuestra huella digital (configuración de privacidad, cuidado con lo que se publica) es clave para proteger nuestra reputación y bienestar digital."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · LENGUA CASTELLANA Y LITERATURA — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_len_051",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "En la oración «Paula se cepilló el cabello antes de salir de casa», ¿qué función sintáctica desempeña el pronombre reflexivo «se»?",
    options: [
      "Complemento directo (CD), porque sustituye a «el cabello»",
      "Complemento indirecto (CI), porque el complemento directo ya está expresado («el cabello»)",
      "Marca de pasiva refleja, porque «el cabello» es el sujeto paciente",
      "Atributo del sujeto «Paula»"
    ],
    correctIndex: 1,
    explanation: "En una oración reflexiva, el pronombre «se» funciona como CD si no hay otro CD («Paula se peinó»), pero pasa a ser CI cuando aparece un CD explícito como «el cabello»."
  },
  {
    id: "3eso_len_052",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Qué valor tiene el pronombre «se» en «El joven se arrepintió enseguida de haber mentido»?",
    options: [
      "Pronombre recíproco, ya que la acción es mutua",
      "Marca de oración impersonal refleja",
      "Morfema verbal de un verbo pronominal («arrepentirse»), sin función sintáctica independiente",
      "Variante del pronombre «le» ante «lo»"
    ],
    correctIndex: 2,
    explanation: "«Arrepentirse» es un verbo estrictamente pronominal que se conjuga siempre con el pronombre átono como parte del núcleo del predicado, sin desempeñar función sintáctica propia."
  },
  {
    id: "3eso_len_053",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "short",
    question: "En la oración «Entregué el paquete certificado a su prima en el portal», ¿qué función sintáctica desempeña el sintagma preposicional «a su prima»? (Nombre completo o siglas).",
    placeholder: "Nombre de la función o siglas...",
    answer: "Complemento indirecto",
    acceptedAnswers: ["complemento indirecto", "ci", "c.i.", "c i", "el complemento indirecto"],
    explanation: "«A su prima» designa al destinatario de la entrega y puede sustituirse por el pronombre átono «le» («Le entregué el paquete»), prueba característica del complemento indirecto."
  },
  {
    id: "3eso_len_054",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Por qué es gramaticalmente incorrecto decir «*Hubieron muchos aplausos al acabar la función»?",
    options: [
      "Porque el verbo «haber» impersonal carece de sujeto, se conjuga solo en 3.ª persona del singular («Hubo») y «muchos aplausos» es su complemento directo",
      "Porque «muchos aplausos» exige siempre el verbo «estar» en lugar de «haber»",
      "Porque el pretérito perfecto simple de «haber» no admite complementos en plural",
      "Porque en español las oraciones impersonales deben llevar siempre el pronombre «se»"
    ],
    correctIndex: 0,
    explanation: "En las oraciones impersonales con «haber» existencial, el grupo nominal que acompaña al verbo es complemento directo («Los hubo»), por lo que el verbo permanece inmovilizado en singular: «Hubo muchos aplausos»."
  },
  {
    id: "3eso_len_055",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Cuál de las siguientes oraciones es una impersonal de fenómeno meteorológico?",
    options: [
      "Se busca pianista con experiencia para coro juvenil",
      "Es demasiado temprano para abrir las ventanas",
      "Hace bastante viento en lo alto del puerto",
      "Granizó con intensidad durante toda la tarde en la sierra"
    ],
    correctIndex: 3,
    explanation: "Los verbos referidos a fenómenos atmosféricos («llover», «nevar», «granizar», «amanecer») en sentido literal forman oraciones impersonales unipersonales sin sujeto gramatical."
  },
  {
    id: "3eso_len_056",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "short",
    question: "¿Cómo se denominan los verbos como «ser», «estar» y «parecer» que sirven de enlace entre el sujeto y un atributo formando un predicado nominal?",
    placeholder: "Verbos...",
    answer: "Verbos copulativos",
    acceptedAnswers: ["copulativos", "verbos copulativos", "copulativo", "verbo copulativo"],
    explanation: "Los verbos copulativos («ser», «estar» y «parecer») aportan fundamentalmente contenido gramatical (persona, número, tiempo) y requieren un atributo para completar el sentido del predicado nominal."
  },
  {
    id: "3eso_len_057",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "¿Qué valor posee el pronombre «se» en la oración «El jarrón de cerámica se rompió al caer al suelo»?",
    options: [
      "Marca de voz media (o intransitivizador), ya que expresa un proceso que ocurre al sujeto sin agente voluntario",
      "Pronombre reflexivo de complemento directo, porque el jarrón realiza la acción voluntariamente sobre sí mismo",
      "Variante del pronombre «les» en función de complemento indirecto",
      "Marca de impersonalidad sin sujeto léxico"
    ],
    correctIndex: 0,
    explanation: "En la voz media, «se» acompaña a verbos transitivos («romper», «hundir», «secar») para indicar un cambio de estado experimentado por el sujeto («el jarrón») sin que exista intención ni agente expreso."
  },
  {
    id: "3eso_len_058",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "test",
    question: "Compara «Las jugadoras celebraron el triunfo contentas» y «Las jugadoras celebraron el triunfo ruidosamente». ¿Qué diferencia sintáctica existe entre «contentas» y «ruidosamente»?",
    options: [
      "Ambos son complementos circunstanciales de modo porque modifican al verbo",
      "«Contentas» es complemento predicativo (adjetivo que concuerda con el sujeto) y «ruidosamente» es complemento circunstancial de modo (adverbio invariable)",
      "«Contentas» es atributo y «ruidosamente» es complemento de régimen",
      "«Contentas» es complemento directo y «ruidosamente» es complemento predicativo"
    ],
    correctIndex: 1,
    explanation: "El complemento predicativo es habitualmente un adjetivo que concuerda en género y número con el sujeto o el CD («contentas» / «contentos»), mientras que el adverbio «ruidosamente» es invariable y funciona como CC de modo."
  },
  {
    id: "3eso_len_059",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_oracion",
    type: "short",
    question: "¿Qué función extraoracional —siempre aislada por comas y usada para llamar la atención del interlocutor— desempeña «Marta» en «Marta, devuélveme el cuaderno cuando termines»?",
    placeholder: "Una palabra...",
    answer: "Vocativo",
    acceptedAnswers: ["vocativo", "el vocativo", "funcion de vocativo"],
    explanation: "El vocativo nombra al destinatario del mensaje para apelar a él; no forma parte ni del sujeto ni del predicado y se separa ortográficamente mediante comas."
  },
  {
    id: "3eso_len_060",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué rasgo distingue a las «cantigas de amigo» de la lírica medieval galaico-portuguesa?",
    options: [
      "Están escritas en versos alejandrinos y narran hazañas de caballeros cruzados",
      "Expresan el lamento de un caballero por el desdén de una dama cortesana",
      "Ponen voz a una joven enamorada que confía sus penas a la naturaleza (el mar, los pinos, las fuentes) mediante estrofas paralelísticas",
      "Son tratados en prosa escritos por monjes benedictinos para enseñar latín"
    ],
    correctIndex: 2,
    explanation: "Las cantigas de amigo comparten la voz lírica femenina con las jarchas y villancicos, y se caracterizan por el uso del paralelismo, el estribillo y el simbolismo natural."
  },
  {
    id: "3eso_len_061",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué diferencia esencial opone el mester de juglaría al mester de clerecía en la Edad Media castellana?",
    options: [
      "El mester de juglaría era anónimo, oral, de rima asonante y métrica irregular; el de clerecía era culto, escrito por autores formados, con fin didáctico y métrica regular consonante",
      "El mester de juglaría empleaba exclusivamente el latín y el de clerecía el gallego",
      "El mester de juglaría se dedicaba a obras de teatro y el de clerecía únicamente a canciones amorosas",
      "Ambos utilizaban exactamente la misma estrofa de cuatro versos alejandrinos monorrimos"
    ],
    correctIndex: 0,
    explanation: "Los juglares recitaban de memoria cantares de gesta en verso irregular para entretener al pueblo, mientras que los clérigos componían poemas cultos en cuaderna vía para instruir moral y religiosamente."
  },
  {
    id: "3eso_len_062",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "short",
    question: "¿Cómo se llama la fórmula expresiva fija que el juglar repite junto al nombre del héroe en el «Cantar de Mio Cid» —como «el que en buena hora nació» o «el de la barba vellida»— para ensalzarlo y facilitar la memorización?",
    placeholder: "Dos palabras...",
    answer: "Epíteto épico",
    acceptedAnswers: ["epiteto epico", "el epiteto epico", "epiteto"],
    explanation: "El epíteto épico es un recurso formular propio de la épica oral que caracteriza de forma constante al protagonista y ayuda al juglar a mantener el ritmo y recordar los versos."
  },
  {
    id: "3eso_len_063",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué métrica define a los poemas del Romancero viejo medieval?",
    options: [
      "Estrofas de cuatro versos de catorce sílabas con rima consonante",
      "Tirada indefinida de versos octosílabos con rima asonante en los pares y versos impares sueltos",
      "Sonetos de catorce versos endecasílabos",
      "Coplas de pie quebrado que combinan octosílabos y tetrasílabos"
    ],
    correctIndex: 1,
    explanation: "Muchos romances viejos nacieron al desgajarse los episodios más célebres de los cantares de gesta, conservando series de octosílabos con rima asonante únicamente en los versos pares."
  },
  {
    id: "3eso_len_064",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Por qué la figura del rey Alfonso X el Sabio resulta decisiva para la historia de la prosa castellana en el siglo XIII?",
    options: [
      "Porque prohibió la traducción de textos árabes y hebreos en toda la península",
      "Porque escribió los primeros dramas barrocos en verso castellano",
      "Porque consolidó el castellano como lengua de cultura, derecho, historia y ciencia gracias al impulso de la Escuela de Traductores de Toledo",
      "Porque introdujo la imprenta mecánica en Sevilla en el año 1252"
    ],
    correctIndex: 2,
    explanation: "Bajo Alfonso X se redactaron en castellano obras monumentales como las «Siete Partidas» y la «Estoria de España», fijando la ortografía y ampliando enormemente el léxico del idioma."
  },
  {
    id: "3eso_len_065",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "En el «Libro de buen amor», ¿qué célebre personaje secundario ayuda al protagonista en sus conquistas amorosas y se considera antecedente directo de Celestina?",
    options: [
      "Doña Endrina",
      "Patronio",
      "Don Carnal",
      "La alcahueta Trotaconventos"
    ],
    correctIndex: 3,
    explanation: "Trotaconventos, la vieja mediadora que intercede en los amores del Arcipreste (como en el episodio de don Melón y doña Endrina), prefigura la astucia y el oficio de Celestina."
  },
  {
    id: "3eso_len_066",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "short",
    question: "¿Qué expresión latina designa el célebre tópico literario empleado por Jorge Manrique en sus «Coplas» al preguntar por el paradero de reyes, damas y glorias pasadas («¿Qué se hizo el rey don Juan?»)?",
    placeholder: "Dos palabras en latín...",
    answer: "Ubi sunt",
    acceptedAnswers: ["ubi sunt", "ubi sunt?", "el ubi sunt"],
    explanation: "«Ubi sunt?» («¿Dónde están?») es el tópico elegíaco que interroga por la desaparición de los poderosos y de los placeres terrenales para subrayar la fugacidad de la vida."
  },
  {
    id: "3eso_len_067",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_edad_media",
    type: "test",
    question: "¿Qué revelan las acciones de los criados Pármeno y Sempronio en «La Celestina» sobre la sociedad de finales del siglo XV?",
    options: [
      "La crisis del orden feudal tradicional, pues la antigua fidelidad del criado al señor es sustituida por el interés egoísta y la codicia del dinero",
      "El triunfo absoluto de la lealtad caballeresca desinteresada hacia el amo",
      "La ausencia total de conflictos económicos entre nobles y sirvientes",
      "El rechazo completo al amor terrenal en favor de la vida monástica"
    ],
    correctIndex: 0,
    explanation: "Pármeno y Sempronio se alían con Celestina para explotar la pasión de Calisto y acaban asesinándola al disputar el reparto de una cadena de oro, reflejando el auge del materialismo urbano."
  },
  {
    id: "3eso_len_068",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Qué defiende el tópico horaciano del «beatus ille», eje de la «Oda a la vida retirada» de fray Luis de León?",
    options: [
      "La necesidad de alcanzar la fama militar a través de las batallas",
      "La felicidad de quien se aparta del bullicio, las envidias y las ambiciones de la corte para vivir en paz y armonía en la naturaleza",
      "El dolor inevitable provocado por la muerte de un familiar ilustre",
      "La obligación de los poetas de utilizar metáforas oscuras e inaccesibles"
    ],
    correctIndex: 1,
    explanation: "«Beatus ille» («dichoso aquel») exalta la vida sencilla, serena y retirada en el campo frente a las intrigas y preocupaciones mundanas."
  },
  {
    id: "3eso_len_069",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Mediante qué gran metáfora expresa san Juan de la Cruz la unión mística del alma con Dios en obras como «Noche oscura del alma» y «Cántico espiritual»?",
    options: [
      "A través de una batalla épica entre ejércitos medievales",
      "Mediante la sátira burlesca de los oficios urbanos del siglo XVI",
      "A través de la búsqueda apasionada y el encuentro amoroso entre la Amada (el alma) y el Amado (Dios)",
      "Mediante tratados científicos en prosa sobre astronomía y geografía"
    ],
    correctIndex: 2,
    explanation: "Para comunicar una experiencia espiritual que desborda el lenguaje común, san Juan de la Cruz recurre al simbolismo del amor humano (inspirado en el «Cantar de los Cantares» bíblico)."
  },
  {
    id: "3eso_len_070",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "short",
    question: "¿Qué escritora mística abulense del siglo XVI, reformadora de la orden carmelita, compuso «Las moradas» (o «Castillo interior») y el «Libro de la vida» con un estilo llano y expresivo?",
    placeholder: "Nombre de la escritora...",
    answer: "Santa Teresa de Jesús",
    acceptedAnswers: ["santa teresa de jesus", "teresa de jesus", "santa teresa de avila", "teresa de avila", "santa teresa", "teresa de cepeda y ahumada"],
    explanation: "Santa Teresa de Jesús (1515–1582) es una de las grandes prosistas de la mística española; en «Las moradas» compara el alma con un castillo de diamante con siete estancias hasta llegar a Dios."
  },
  {
    id: "3eso_len_071",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿En qué consiste el tópico renacentista de la «descriptio puellae» presente en numerosos sonetos de Garcilaso de la Vega?",
    options: [
      "En el retrato idealizado y descendente de la belleza femenina siguiendo el canon petrarquista (cabello rubio como oro, piel blanca, mejillas rosadas, cuello erguido)",
      "En la caricatura grotesca de los defectos físicos de una anciana avara",
      "En la enumeración cronológica de las batallas ganadas por un emperador",
      "En la explicación filosófica de las leyes que rigen el movimiento de los astros"
    ],
    correctIndex: 0,
    explanation: "La «descriptio puellae» sigue un orden clásico desde la cabeza hacia el pecho asociando los rasgos de la amada a elementos luminosos y puros de la naturaleza (oro, nieve, rosa, lirio)."
  },
  {
    id: "3eso_len_072",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "¿Qué critica el autor anónimo de «El Lazarillo de Tormes» a través del escudero de Toledo en el Tratado III?",
    options: [
      "La corrupción de los comerciantes extranjeros llegados de América",
      "La obsesión de la baja nobleza por aparentar una honra vacía y despreciar el trabajo manual aunque pase hambre en secreto",
      "El exceso de lujos materiales de los campesinos de Salamanca",
      "La severidad de los profesores universitarios renacentistas"
    ],
    correctIndex: 1,
    explanation: "El escudero camina con porte elegante y finge haber comido mientras su casa está vacía y es Lázaro quien debe mendigar para alimentar a ambos, denunciando la hipocresía del honor basado solo en apariencias."
  },
  {
    id: "3eso_len_073",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "short",
    question: "¿Cómo se llama la composición poética de origen italiano formada por catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos (ABBA ABBA CDC DCD) que perfeccionó Garcilaso de la Vega?",
    placeholder: "Nombre de la forma poética...",
    answer: "Soneto",
    acceptedAnswers: ["soneto", "el soneto"],
    explanation: "El soneto, popularizado por Petrarca en Italia y aclimatado al español por Boscán y Garcilaso, se convirtió en la estrofa por excelencia de la lírica del Siglo de Oro."
  },
  {
    id: "3eso_len_074",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "test",
    question: "Frente al crudo realismo de la novela picaresca, ¿qué subgéneros narrativos idealistas gozaron de enorme popularidad en la España del siglo XVI?",
    options: [
      "La novela policiaca, la ciencia ficción y el microrrelato",
      "La novela naturalista y el folletín industrial",
      "La novela de caballerías («Amadís de Gaula»), la pastoril («La Diana»), la bizantina y la morisca",
      "El ensayo ilustrado y las epístolas neoclásicas"
    ],
    correctIndex: 2,
    explanation: "Durante el Renacimiento convivieron las novelas idealistas (caballerescas, pastoriles, bizantinas y moriscas), pobladas de héroes virtuosos y espacios embellecidos, con la irrupción realista del «Lazarillo»."
  },
  {
    id: "3eso_len_075",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_renacimiento",
    type: "short",
    question: "¿Cómo se llaman los dos pastores protagonistas de la «Égloga I» de Garcilaso de la Vega —uno dolido por el rechazo de Galatea y otro por la muerte de Elisa—?",
    placeholder: "Nombre y Nombre...",
    answer: "Salicio y Nemoroso",
    acceptedAnswers: ["salicio y nemoroso", "nemoroso y salicio"],
    explanation: "En la «Égloga I», Salicio y Nemoroso funcionan como desdoblamientos poéticos del propio Garcilaso lamentando el desdén y la pérdida definitiva de la mujer amada (Isabel Freyre)."
  },
  {
    id: "3eso_len_076",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Qué gran diferencia narrativa y estructural distingue la Segunda Parte del «Quijote» (1615) respecto a la Primera Parte (1605)?",
    options: [
      "En la Segunda Parte desaparece Sancho Panza y la obra está escrita íntegramente en verso",
      "En la Primera Parte la acción transcurre en América y en la Segunda únicamente en Sevilla",
      "En la Segunda Parte no hay novelas intercaladas ajenas a la trama y muchos personajes ya conocen a los protagonistas por haber leído la Primera Parte",
      "La Segunda Parte es mucho más breve y se limita a repetir las mismas ventas manchegas de 1605"
    ],
    correctIndex: 2,
    explanation: "En 1615 Cervantes introduce un juego metaficcional genial: los personajes (como los duques o Sansón Carrasco) ya han leído el libro de 1605 y montan burlas teatrales para engañar a don Quijote."
  },
  {
    id: "3eso_len_077",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Qué simboliza el célebre episodio de los molinos de viento en el capítulo VIII de la Primera Parte del «Quijote»?",
    options: [
      "El rechazo de Cervantes al avance tecnológico de la agricultura manchega",
      "El contraste entre la mirada idealista de don Quijote (que transforma molinos en gigantes) y la percepción realista y práctica de Sancho Panza",
      "La alianza definitiva entre los nobles y los campesinos contra el emperador",
      "La recuperación momentánea de la cordura de Alonso Quijano"
    ],
    correctIndex: 1,
    explanation: "Mientras Sancho ve simples molinos con aspas movidas por el viento, don Quijote proyecta sobre el mundo real las fantasías de los libros de caballerías y atribuye su derrota al encantador Frestón."
  },
  {
    id: "3eso_len_078",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "short",
    question: "¿Con qué sonoro y paradójico nombre bautiza don Quijote a su viejo y flaco caballo antes de emprender sus aventuras?",
    placeholder: "Nombre del caballo...",
    answer: "Rocinante",
    acceptedAnswers: ["rocinante"],
    explanation: "Alonso Quijano tarda cuatro días en idear «Rocinante», nombre que juega con la idea de que fue «antes» rocín (caballo de mala traza) y ahora aspira a ser el primero de todos los rocines del mundo."
  },
  {
    id: "3eso_len_079",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Por qué se afirma que el «Quijote» destaca por su riqueza lingüística y su perspectivismo (polifonía de voces)?",
    options: [
      "Porque todos los personajes hablan con un único estilo elevado lleno de cultismos latinos",
      "Porque está redactado simultáneamente en cuatro idiomas distintos",
      "Porque el narrador nunca reproduce diálogos directos de los personajes",
      "Porque cada personaje se expresa según su condición y momento (arcaísmos caballerescos, refranes populares de Sancho, habla culta de letrados) ofreciendo múltiples puntos de vista sobre la realidad"
    ],
    correctIndex: 3,
    explanation: "El principio del decoro y la variedad de registros convierten el «Quijote» en un mosaico vivo de la lengua española del Siglo de Oro y de la pluralidad de perspectivas humanas."
  },
  {
    id: "3eso_len_080",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Cómo se comporta Sancho Panza cuando los duques le conceden en broma el gobierno de la falsa «ínsula Barataria» en la Segunda Parte?",
    options: [
      "Sorprende a todos dictando sentencias llenas de sentido común y justicia, pero termina renunciando voluntariamente al cargo para recuperar su libertad y dignidad",
      "Se convierte en un tirano cruel que condena injustamente a todos los vecinos",
      "Se niega a pronunciar una sola palabra y huye el primer día sin juzgar ningún caso",
      "Expulsa a los duques de su palacio y funda un reino independiente"
    ],
    correctIndex: 0,
    explanation: "El gobierno de Barataria demuestra la sabiduría popular y la honestidad moral de Sancho, quien comprueba que el poder trae zozobras y elige volver junto a su asno y su señor."
  },
  {
    id: "3eso_len_081",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Quién derrota definitivamente a don Quijote en la playa de Barcelona bajo el disfraz del Caballero de la Blanca Luna, obligándolo a regresar a su aldea durante un año?",
    options: [
      "El cura de la aldea, Pero Pérez",
      "El ventero Juan Palomeque",
      "El bandolero catalán Roque Guinart",
      "El bachiller Sansón Carrasco, vecino de su propio lugar"
    ],
    correctIndex: 3,
    explanation: "Tras un primer intento fallido como Caballero de los Espejos, el bachiller Sansón Carrasco vence a don Quijote en Barcelona con la intención de devolverlo a casa para curar su locura."
  },
  {
    id: "3eso_len_082",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "short",
    question: "¿En qué ciudad universitaria de la actual Comunidad de Madrid nació Miguel de Cervantes en 1547?",
    placeholder: "Nombre de la ciudad...",
    answer: "Alcalá de Henares",
    acceptedAnswers: ["alcala de henares", "alcala"],
    explanation: "Miguel de Cervantes fue bautizado el 9 de octubre de 1547 en Alcalá de Henares, ciudad declarada Patrimonio Mundial de la UNESCO y sede cada 23 de abril de la entrega del Premio Cervantes."
  },
  {
    id: "3eso_len_083",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_quijote",
    type: "test",
    question: "¿Qué tipo de obras teatrales breves —como «El retablo de las maravillas» o «La cueva de Salamanca»— escribió Cervantes con gran maestría satírica?",
    options: [
      "Autos sacramentales alegóricos de tema eucarístico",
      "Entremeses: piezas cómicas en un acto que se representaban en los descansos entre las jornadas de una comedia",
      "Tragedias históricas en cinco actos en verso alejandrino",
      "Óperas musicales italianas representadas en la corte"
    ],
    correctIndex: 1,
    explanation: "Los «Ocho entremeses nuevos nunca representados» (1615) revelan el extraordinario talento cómico de Cervantes para retratar tipos populares y burlarse de los prejuicios sociales de su tiempo."
  },
  {
    id: "3eso_len_084",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué temas dominan la poesía moral, filosófica y amorosa de Francisco de Quevedo (como en el célebre soneto «Cerrar podrá mis ojos la postrera»)?",
    options: [
      "La armonía serena de los pastores en una naturaleza eternamente primaveral",
      "La fugacidad del tiempo («tempus fugit»), el desengaño ante la decadencia, la cercanía de la muerte y la pasión amorosa que vence incluso al olvido",
      "La exaltación optimista de la razón ilustrada y el progreso científico",
      "El relato objetivo de las conquistas de la Antigüedad griega"
    ],
    correctIndex: 1,
    explanation: "La lírica seria de Quevedo condensa la angustia existencial barroca ante el paso implacable del tiempo, junto a sonetos amorosos donde el sentimiento trasciende a la muerte («polvo serán, mas polvo enamorado»)."
  },
  {
    id: "3eso_len_085",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "Además de sus complejos poemas culteranos («Soledades» y «Polifemo»), ¿qué otra faceta poética cultivó con brillantez Luis de Góngora?",
    options: [
      "Los romances y letrillas en metro popular octosílabo, llenos de gracia, musicalidad e ironía satírica (como «Ándeme yo caliente y ríase la gente»)",
      "Únicamente tratados gramaticales escritos en prosa latina",
      "Novelas de caballerías en prosa extensa",
      "Fábulas neoclásicas para la educación de príncipes"
    ],
    correctIndex: 0,
    explanation: "Góngora dominó tanto la poesía de arte menor (romances moriscos, pastoriles y letrillas burlescas) como los grandes poemas cultos, demostrando un virtuosismo verbal incomparable en ambos registros."
  },
  {
    id: "3eso_len_086",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "short",
    question: "¿Cómo se llamaban los recintos teatrales populares del Siglo de Oro instalados en patios interiores de casas de vecinos —con escenario, patio para «mosqueteros» y «cazuela» para mujeres—, como el de Almagro o los de Madrid?",
    placeholder: "Nombre de los recintos...",
    answer: "Corrales de comedias",
    acceptedAnswers: ["corrales de comedias", "corral de comedias", "los corrales de comedias", "corral"],
    explanation: "En los corrales de comedias (como el Corral de la Cruz o el del Príncipe en Madrid) acudían espectadores de todos los estamentos sociales, distribuidos en gradas, aposentos, cazuela y patio."
  },
  {
    id: "3eso_len_087",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "En el drama «Fuenteovejuna» de Lope de Vega, ¿qué responde unánimemente toda la villa al juez cuando pregunta quién dio muerte al tiránico Comendador Fernán Gómez?",
    options: [
      "«El rey don Fernando en persona»",
      "«El gracioso Mengo sin ayuda de nadie»",
      "«¡Fuenteovejuna, señor!» — asumiendo una responsabilidad solidaria y colectiva que defiende el honor de todo el pueblo",
      "«Los soldados extranjeros que cruzaban el camino»"
    ],
    correctIndex: 2,
    explanation: "La famosa respuesta «Fuenteovejuna lo hizo» convierte al pueblo entero en un protagonista colectivo que se levanta unido frente al abuso de poder señorial y acaba recibiendo el perdón de los Reyes Católicos."
  },
  {
    id: "3eso_len_088",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Cómo trata la comedia nueva de Lope de Vega las tres unidades clásicas del teatro (acción, tiempo y lugar)?",
    options: [
      "Mantiene estrictamente las tres unidades clásicas sin ninguna excepción",
      "Conserva la unidad de acción, pero rompe las unidades de tiempo y de lugar para dar dinamismo y variedad a la historia",
      "Elimina la unidad de acción pero obliga a que todo ocurra en una sola habitación",
      "Sustituye los diálogos en verso por monólogos en prosa"
    ],
    correctIndex: 1,
    explanation: "En su «Arte nuevo de hacer comedias» (1609), Lope defiende mantener la unidad de acción (aunque suele introducir una intriga secundaria paralela entre los criados) y prescindir de los límites rígidos de un solo día y un único escenario."
  },
  {
    id: "3eso_len_089",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué son los «autos sacramentales», género dramático que llevó a su máxima perfección Pedro Calderón de la Barca con títulos como «El gran teatro del mundo»?",
    options: [
      "Comedias de enredo amoroso representadas únicamente en palacios reales por la noche",
      "Entremeses breves sobre las aventuras de pícaros y estudiantes",
      "Crónicas históricas en prosa que resumían las leyes de las Cortes",
      "Piezas alegóricas en un solo acto de tema religioso-eucarístico protagonizadas por abstracciones (el Mundo, la Hermosura, la Muerte) y representadas en el Corpus Christi"
    ],
    correctIndex: 3,
    explanation: "Calderón perfeccionó el auto sacramental combinando profundidad teológica y filosofía barroca con una escenografía espectacular sobre carros adornados durante la fiesta del Corpus."
  },
  {
    id: "3eso_len_090",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "short",
    question: "¿Qué dramaturgo del Siglo de Oro (seudónimo de fray Gabriel Téllez), perteneciente a la escuela de Lope de Vega, dio origen al mito literario universal de don Juan en «El burlador de Sevilla»?",
    placeholder: "Nombre del autor...",
    answer: "Tirso de Molina",
    acceptedAnswers: ["tirso de molina", "gabriel tellez", "fray gabriel tellez"],
    explanation: "Tirso de Molina creó en «El burlador de Sevilla y convidado de piedra» al seductor rebelde don Juan Tenorio, personaje que luego reinterpretarían Molière, Mozart y José Zorrilla."
  },
  {
    id: "3eso_len_091",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "test",
    question: "¿Qué figura retórica consistente en contraponer dos términos o ideas de significado opuesto («es hielo abrasador, es fuego helado») refleja de manera especial la visión contrastada del Barroco?",
    options: [
      "Antítesis (junto con el oxímoron y la paradoja)",
      "Onomatopeya",
      "Aliteración pura",
      "Eufemismo"
    ],
    correctIndex: 0,
    explanation: "El arte barroco se nutre de los contrastes violentos (luz y tiniebla, vida y muerte, placer y dolor), expresados literariamente mediante antítesis, paradojas y oxímoros."
  },
  {
    id: "3eso_len_092",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_barroco",
    type: "short",
    question: "¿Qué figura retórica sintáctica —muy abundante en los poemas culteranos de Góngora, a imitación del latín— consiste en alterar notablemente el orden habitual de las palabras en la oración (como en «Pasos de un peregrino son errante»)?",
    placeholder: "Nombre de la figura retórica...",
    answer: "Hipérbaton",
    acceptedAnswers: ["hiperbaton", "el hiperbaton"],
    explanation: "El hipérbaton invierte el orden lógico de los constituyentes oracionales para realzar determinados vocablos, lograr efectos rítmicos y aproximar la sintaxis castellana a la elegancia del latín clásico."
  },
  {
    id: "3eso_len_093",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Cómo se organiza un texto argumentativo que presenta una estructura inductiva (o sintetizante)?",
    options: [
      "Comienza con la tesis en el primer párrafo y termina sin conclusiones",
      "Expone primero los datos, ejemplos y argumentos concretos, y formula la tesis al final a modo de conclusión",
      "No incluye argumentos, sino únicamente una enumeración de definiciones de diccionario",
      "Repite exactamente la misma frase al comienzo de cada párrafo sin variar el contenido"
    ],
    correctIndex: 1,
    explanation: "A diferencia de la estructura deductiva (de la tesis general a los argumentos), la estructura inductiva guía al lector a través de las pruebas particulares hasta desembocar en la tesis final."
  },
  {
    id: "3eso_len_094",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Qué rasgo distingue a un texto expositivo divulgativo frente a un texto expositivo especializado?",
    options: [
      "El divulgativo está dirigido a un público amplio no experto, por lo que emplea un lenguaje claro, aclaraciones y ejemplos accesibles; el especializado exige conocimientos previos y usa abundantes tecnicismos",
      "El divulgativo carece de rigor informativo y siempre es de carácter humorístico",
      "El especializado nunca utiliza gráficos, fórmulas ni bibliografía",
      "El divulgativo se escribe exclusivamente en primera persona del singular y con exclamaciones"
    ],
    correctIndex: 0,
    explanation: "La exposición divulgativa (artículos de prensa científica, libros de texto, enciclopedias escolares) adapta el saber a receptores generales, mientras que la especializada (artículos de investigación, tesis) se dirige a especialistas de la disciplina."
  },
  {
    id: "3eso_len_095",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Qué estrategia argumentativa emplea un autor cuando introduce en su artículo una objeción posible de quienes piensan distinto para rebatirla a continuación con datos sólidos?",
    options: [
      "Argumento de experiencia personal",
      "Descripción subjetiva",
      "Contraargumentación y refutación",
      "Yuxtaposición asindética"
    ],
    correctIndex: 2,
    explanation: "Anticipar los contraargumentos del adversario y refutarlos razonadamente demuestra conocimiento del debate y hace la tesis propia mucho más convincente."
  },
  {
    id: "3eso_len_096",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "short",
    question: "¿Con qué expresión latina de dos palabras se denomina la falacia argumentativa que pretende validar una idea únicamente porque «la defiende la mayoría» o «todo el mundo lo hace»?",
    placeholder: "Dos palabras en latín...",
    answer: "Ad populum",
    acceptedAnswers: ["ad populum", "falacia ad populum", "argumentum ad populum"],
    explanation: "La falacia «ad populum» apela a la popularidad o a las emociones de la mayoría en lugar de aportar pruebas lógicas; que mucha gente crea algo no lo convierte automáticamente en verdadero."
  },
  {
    id: "3eso_len_097",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Qué clase de oración compuesta coordinada es «¿Visitamos mañana el Museo del Prado o preferís ir al Retiro?»?",
    options: [
      "Coordinada copulativa",
      "Coordinada adversativa",
      "Coordinada explicativa",
      "Coordinada disyuntiva"
    ],
    correctIndex: 3,
    explanation: "Las coordinadas disyuntivas utilizan los nexos «o», «u» u «o bien» para presentar opciones o alternativas que a menudo se excluyen entre sí."
  },
  {
    id: "3eso_len_098",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "Analiza la oración compuesta «Esta novela es muy verosímil, es decir, resulta totalmente creíble para el lector». ¿Qué tipo de coordinación vincula ambas proposiciones?",
    options: [
      "Coordinada adversativa",
      "Coordinada disyuntiva",
      "Coordinada explicativa",
      "Subordinada causal"
    ],
    correctIndex: 2,
    explanation: "Los nexos «es decir», «o sea» y «esto es» unen proposiciones coordinadas explicativas en las que la segunda aclara o reformula el significado de la primera."
  },
  {
    id: "3eso_len_099",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "test",
    question: "¿Qué diferencia sintáctica fundamental existe entre una oración compuesta por coordinación y una oración compuesta por subordinación?",
    options: [
      "En la coordinación solo hay un verbo y en la subordinación hay al menos tres",
      "En la coordinación nunca se utilizan conjunciones y en la subordinación solo se usan comas",
      "En la coordinación las proposiciones tienen la misma jerarquía y son sintácticamente independientes; en la subordinación una proposición depende de otra y desempeña una función dentro de ella",
      "La coordinación solo aparece en textos narrativos y la subordinación únicamente en poemas"
    ],
    correctIndex: 2,
    explanation: "Mientras las coordinadas se encuentran al mismo nivel jerárquico («Llegó tarde, pero trajo los apuntes»), una subordinada funciona como parte integrante de la oración principal («Dijo que llegaría tarde»)."
  },
  {
    id: "3eso_len_100",
    courseId: "3eso",
    subjectId: "lengua",
    topicId: "l3_argumentacion",
    type: "short",
    question: "¿Qué tipo de oración compuesta coordinada se construye con las conjunciones «y», «e» o «ni» para sumar o añadir informaciones (como en «Escribió el borrador y revisó la ortografía»)?",
    placeholder: "Una o dos palabras...",
    answer: "Coordinada copulativa",
    acceptedAnswers: ["copulativa", "coordinada copulativa", "oracion coordinada copulativa", "copulativas"],
    explanation: "Las oraciones coordinadas copulativas expresan adición o suma mediante los nexos «y» (su variante «e» ante «i-/hi-») y «ni» para sumar negaciones."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · MATEMÁTICAS — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_mat_051",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "Sin hacer la división completa, ¿cuál de estas fracciones irreducibles da lugar a un número decimal EXACTO (y no periódico) al analizar los factores primos de su denominador?",
    options: [
      "7/20",
      "5/12",
      "4/15",
      "2/7"
    ],
    correctIndex: 0,
    explanation: "Una fracción irreducible genera un decimal exacto únicamente cuando su denominador solo tiene como factores primos el 2 y/o el 5; como 20 = 2² · 5, resulta exacto (7/20 = 0,35), mientras 12, 15 y 7 contienen factores 3 o 7."
  },
  {
    id: "3eso_mat_052",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "¿Cómo se expresa en notación de intervalo la semirrecta formada por todos los números reales tales que x ≥ −4?",
    options: [
      "(−4, +∞)",
      "[−4, +∞)",
      "(−∞, −4]",
      "[−4, 0]"
    ],
    correctIndex: 1,
    explanation: "El símbolo ≥ incluye el extremo −4 (corchete cerrado «[») y se extiende sin límite hacia los números positivos (+∞ lleva siempre paréntesis abierto): [−4, +∞)."
  },
  {
    id: "3eso_mat_053",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "short",
    question: "Si aproximamos el número exacto 2,75 por truncamiento a las décimas (2,7), ¿cuál es el error absoluto cometido?",
    placeholder: "Número decimal (ej. 0,05)...",
    answer: "0,05",
    acceptedAnswers: ["0,05", "0.05", "1/20"],
    explanation: "El error absoluto es el valor absoluto de la diferencia entre el valor exacto y el aproximado: Ea = |2,75 − 2,7| = 0,05."
  },
  {
    id: "3eso_mat_054",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "Calcula el cociente (6 · 10⁸) / (1,5 · 10³) y exprésalo en notación científica:",
    options: [
      "4 · 10¹¹",
      "4,5 · 10⁵",
      "4 · 10⁵",
      "0,4 · 10⁶"
    ],
    correctIndex: 2,
    explanation: "Se dividen las mantisas (6 / 1,5 = 4) y se restan los exponentes de las potencias de base 10 (10⁸⁻³ = 10⁵), obteniendo 4 · 10⁵."
  },
  {
    id: "3eso_mat_055",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "Simplifica al máximo la operación con radicales 3√5 + 2√20 − √45:",
    options: [
      "10√5",
      "2√5",
      "5√5",
      "4√5"
    ],
    correctIndex: 3,
    explanation: "Extrayendo factores: √20 = 2√5 (luego 2√20 = 4√5) y √45 = 3√5. Así, 3√5 + 4√5 − 3√5 = (3 + 4 − 3)√5 = 4√5."
  },
  {
    id: "3eso_mat_056",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "short",
    question: "Calcula el valor numérico exacto de la potencia con exponente fraccionario 27^(2/3).",
    placeholder: "Número entero...",
    answer: "9",
    acceptedAnswers: ["9"],
    explanation: "Un exponente fraccionario m/n equivale a la raíz n-ésima elevada a m: 27^(2/3) = (³√27)² = 3² = 9."
  },
  {
    id: "3eso_mat_057",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "¿Qué expresión equivalente se obtiene al racionalizar el denominador de la fracción 6 / √3?",
    options: [
      "2√3",
      "6√3",
      "3√2",
      "√18 / 3"
    ],
    correctIndex: 0,
    explanation: "Multiplicando numerador y denominador por √3 se obtiene (6√3) / (√3 · √3) = (6√3) / 3 = 2√3."
  },
  {
    id: "3eso_mat_058",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "test",
    question: "Dados los intervalos A = [−1, 4] y B = (2, 7), ¿cuál es su intersección A ∩ B?",
    options: [
      "[−1, 7)",
      "(2, 4]",
      "[2, 4]",
      "(−1, 2)"
    ],
    correctIndex: 1,
    explanation: "La intersección reúne los números que pertenecen simultáneamente a A y a B: deben ser estrictamente mayores que 2 y menores o iguales que 4, es decir, (2, 4]."
  },
  {
    id: "3eso_mat_059",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_reales",
    type: "short",
    question: "Calcula el valor exacto de la operación con potencias 2⁴ − 3² + 5⁰.",
    placeholder: "Número entero...",
    answer: "8",
    acceptedAnswers: ["8"],
    explanation: "Evaluando cada potencia (recordando que todo número distinto de cero elevado a 0 vale 1): 16 − 9 + 1 = 8."
  },
  {
    id: "3eso_mat_060",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "En una progresión aritmética conocemos los términos a₃ = 11 y a₇ = 23. ¿Cuáles son su diferencia d y su primer término a₁?",
    options: [
      "d = 4 y a₁ = 3",
      "d = 2 y a₁ = 7",
      "d = 3 y a₁ = 5",
      "d = 3 y a₁ = 2"
    ],
    correctIndex: 2,
    explanation: "Como a₇ − a₃ = 4d, resulta 23 − 11 = 12 = 4d, luego d = 3. A partir de a₃ = a₁ + 2d se despeja a₁ = 11 − 6 = 5."
  },
  {
    id: "3eso_mat_061",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "Un cultivo de bacterias duplica su población cada hora siguiendo una progresión geométrica. Si en el instante inicial hay 500 bacterias, ¿cuántas habrá al cabo de 4 horas?",
    options: [
      "2000 bacterias",
      "4000 bacterias",
      "16 000 bacterias",
      "8000 bacterias"
    ],
    correctIndex: 3,
    explanation: "Cada hora la población se multiplica por 2: tras 4 horas habrá 500 · 2⁴ = 500 · 16 = 8000 bacterias."
  },
  {
    id: "3eso_mat_062",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "short",
    question: "En la progresión aritmética cuyo primer término es a₁ = 3 y cuya diferencia es d = 5, ¿qué lugar (valor de n) ocupa el término igual a 48?",
    placeholder: "Número natural...",
    answer: "10",
    acceptedAnswers: ["10", "decimo", "10o"],
    explanation: "Planteando aₙ = 3 + 5(n − 1) = 48, obtenemos 5(n − 1) = 45, por lo que n − 1 = 9 y n = 10 (a₁₀ = 48)."
  },
  {
    id: "3eso_mat_063",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "Un capital de 1000 € se coloca en un producto financiero al 10 % de interés compuesto anual durante 2 años. ¿Qué capital final se acumula?",
    options: [
      "1210 €",
      "1200 €",
      "1110 €",
      "1220 €"
    ],
    correctIndex: 0,
    explanation: "En el interés compuesto el capital crece en progresión geométrica de razón (1 + r): C₂ = 1000 · (1,10)² = 1000 · 1,21 = 1210 €."
  },
  {
    id: "3eso_mat_064",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "¿Qué fórmula define el término general aₙ de la progresión geométrica alternante 4, −8, 16, −32, ...?",
    options: [
      "aₙ = 4 · 2ⁿ⁻¹",
      "aₙ = 4 · (−2)ⁿ⁻¹",
      "aₙ = −2 · 4ⁿ⁻¹",
      "aₙ = 4 − 2n"
    ],
    correctIndex: 1,
    explanation: "El primer término es a₁ = 4 y cada término se multiplica por la razón r = −2, de modo que aₙ = a₁ · rⁿ⁻¹ = 4 · (−2)ⁿ⁻¹."
  },
  {
    id: "3eso_mat_065",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "short",
    question: "En la sucesión recurrente de Fibonacci 1, 1, 2, 3, 5, 8, 13, 21, ... (donde cada término es la suma de los dos anteriores), ¿cuál es el décimo término (a₁₀)?",
    placeholder: "Número entero...",
    answer: "55",
    acceptedAnswers: ["55"],
    explanation: "Siguiendo la regla de recurrencia aₙ = aₙ₋₁ + aₙ₋₂: a₈ = 21, a₉ = 13 + 21 = 34 y a₁₀ = 21 + 34 = 55."
  },
  {
    id: "3eso_mat_066",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "La primera fila de un auditorio escolar cuenta con 16 butacas y cada fila siguiente tiene 2 butacas más que la anterior. ¿Cuántas butacas hay en total en las 10 primeras filas?",
    options: [
      "180 butacas",
      "340 butacas",
      "250 butacas",
      "220 butacas"
    ],
    correctIndex: 2,
    explanation: "La décima fila tiene a₁₀ = 16 + 9 · 2 = 34 butacas. La suma de la progresión aritmética es S₁₀ = (16 + 34) · 10 / 2 = 250 butacas."
  },
  {
    id: "3eso_mat_067",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "test",
    question: "¿Cuál de las siguientes sucesiones NO es una progresión aritmética ni tampoco una progresión geométrica?",
    options: [
      "−7, −2, 3, 8, 13, ...",
      "100, 50, 25, 12,5, ...",
      "5, 5, 5, 5, 5, ...",
      "1, 4, 9, 16, 25, ..."
    ],
    correctIndex: 3,
    explanation: "La sucesión de los cuadrados perfectos (aₙ = n²) no mantiene una diferencia constante (3, 5, 7, 9...) ni una razón constante (4, 2,25, 1,78...), por lo que no es aritmética ni geométrica."
  },
  {
    id: "3eso_mat_068",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_sucesiones",
    type: "short",
    question: "Una pelota se deja caer desde 64 metros de altura y, en cada rebote contra el suelo, asciende exactamente a la mitad de la altura anterior. ¿Qué altura en metros alcanza en su cuarto rebote?",
    placeholder: "Número entero (en metros)...",
    answer: "4",
    acceptedAnswers: ["4", "4 m", "4m", "4 metros"],
    explanation: "Las alturas forman una progresión geométrica de razón r = 1/2: 1.er rebote = 32 m, 2.º = 16 m, 3.º = 8 m y 4.º = 64 · (1/2)⁴ = 4 m."
  },
  {
    id: "3eso_mat_069",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "¿Qué expresión resulta al aplicar la identidad notable suma por diferencia en el producto (3x + 5)(3x − 5)?",
    options: [
      "9x² − 25",
      "9x² − 30x + 25",
      "3x² − 25",
      "9x² + 25"
    ],
    correctIndex: 0,
    explanation: "Por la identidad (a + b)(a − b) = a² − b², se eleva cada término al cuadrado: (3x)² − 5² = 9x² − 25."
  },
  {
    id: "3eso_mat_070",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "¿Qué cuadrado perfecto corresponde exactamente a la factorización del polinomio 4x² + 12x + 9?",
    options: [
      "(4x + 3)²",
      "(2x + 3)²",
      "(2x − 3)²",
      "(2x + 9)²"
    ],
    correctIndex: 1,
    explanation: "Comprobando el desarrollo de (2x + 3)²: (2x)² + 2 · (2x) · 3 + 3² = 4x² + 12x + 9."
  },
  {
    id: "3eso_mat_071",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "short",
    question: "Dados los polinomios P(x) = 5x² − 3x + 4 y Q(x) = 2x² − 7x + 1, ¿cuál es el coeficiente del término de grado 1 (término en x) en la resta P(x) − Q(x)?",
    placeholder: "Número entero...",
    answer: "4",
    acceptedAnswers: ["4", "+4"],
    explanation: "Al restar Q(x) cambian todos sus signos: (5x² − 3x + 4) − (2x² − 7x + 1) = 3x² + (−3 + 7)x + 3 = 3x² + 4x + 3, cuyo coeficiente en x es 4."
  },
  {
    id: "3eso_mat_072",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "Simplifica al máximo la fracción algebraica (x² − 4) / (x² − 4x + 4) (para x ≠ 2):",
    options: [
      "1 / (x − 2)",
      "(x − 2) / (x + 2)",
      "(x + 2) / (x − 2)",
      "−1 / x"
    ],
    correctIndex: 2,
    explanation: "Factorizando numerador y denominador con identidades notables: [(x − 2)(x + 2)] / (x − 2)² = (x + 2) / (x − 2)."
  },
  {
    id: "3eso_mat_073",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "Según el teorema del factor, si comprobamos que P(x) = x³ − 6x² + 11x − 6 se anula para x = 1, x = 2 y x = 3, ¿cómo queda descompuesto en factores irreducibles?",
    options: [
      "(x + 1)(x + 2)(x + 3)",
      "(x − 1)(x − 2)(x + 3)",
      "(x − 6)(x − 1)²",
      "(x − 1)(x − 2)(x − 3)"
    ],
    correctIndex: 3,
    explanation: "Por el teorema del factor, cada raíz r de un polinomio aporta un factor (x − r); al tener coeficiente principal 1 y raíces 1, 2 y 3 resulta (x − 1)(x − 2)(x − 3)."
  },
  {
    id: "3eso_mat_074",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "¿Qué polinomio se obtiene al efectuar la división (12x⁵ − 8x⁴ + 4x²) : (4x²)?",
    options: [
      "3x³ − 2x² + 1",
      "3x³ − 2x²",
      "8x³ − 4x² + 1",
      "3x⁷ − 2x⁶ + x⁴"
    ],
    correctIndex: 0,
    explanation: "Se divide cada término del polinomio entre el monomio 4x² restando los exponentes de x: 12x⁵/(4x²) = 3x³, −8x⁴/(4x²) = −2x² y 4x²/(4x²) = 1."
  },
  {
    id: "3eso_mat_075",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "short",
    question: "Utilizando el teorema del resto, calcula el resto de dividir P(x) = 2x³ + x² − 5x + 3 entre el binomio (x + 1).",
    placeholder: "Número entero...",
    answer: "7",
    acceptedAnswers: ["7"],
    explanation: "El resto de dividir P(x) entre (x + 1) = (x − (−1)) es P(−1) = 2(−1)³ + (−1)² − 5(−1) + 3 = −2 + 1 + 5 + 3 = 7."
  },
  {
    id: "3eso_mat_076",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_algebra",
    type: "test",
    question: "Desarrolla correctamente el cuadrado del binomio con dos variables (x + 4y)²:",
    options: [
      "x² + 16y²",
      "x² + 8xy + 16y²",
      "x² + 4xy + 16y²",
      "x² + 8xy + 8y²"
    ],
    correctIndex: 1,
    explanation: "Aplicando (a + b)² = a² + 2ab + b² con a = x y b = 4y se obtiene x² + 2 · x · 4y + (4y)² = x² + 8xy + 16y²."
  },
  {
    id: "3eso_mat_077",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "¿Qué ecuación cuadrática con coeficiente principal igual a 1 tiene exactamente por raíces x₁ = 3 y x₂ = −4?",
    options: [
      "x² − x − 12 = 0",
      "x² + 7x + 12 = 0",
      "x² + x − 12 = 0",
      "x² − 7x + 12 = 0"
    ],
    correctIndex: 2,
    explanation: "A partir de la forma factorizada (x − x₁)(x − x₂) = 0 se obtiene (x − 3)(x + 4) = x² + 4x − 3x − 12 = x² + x − 12 = 0."
  },
  {
    id: "3eso_mat_078",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "¿Qué valor positivo debe tomar el parámetro m para que la ecuación x² − mx + 16 = 0 tenga una única solución real (solución doble)?",
    options: [
      "m = 4",
      "m = 16",
      "m = 32",
      "m = 8"
    ],
    correctIndex: 3,
    explanation: "Una ecuación cuadrática tiene solución doble cuando su discriminante es cero: Δ = (−m)² − 4 · 1 · 16 = m² − 64 = 0, luego el valor positivo es m = 8."
  },
  {
    id: "3eso_mat_079",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "short",
    question: "Resuelve la ecuación de primer grado con paréntesis 3(2x − 1) − 2(x + 4) = 9 e indica el valor de x.",
    placeholder: "Número entero...",
    answer: "5",
    acceptedAnswers: ["5", "x=5", "x = 5"],
    explanation: "Quitando paréntesis: 6x − 3 − 2x − 8 = 9 → 4x − 11 = 9 → 4x = 20 → x = 5."
  },
  {
    id: "3eso_mat_080",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "Analiza el sistema de ecuaciones lineales { 2x − 3y = 6 ; 4x − 6y = 10 }. ¿Cómo se clasifica según su número de soluciones?",
    options: [
      "Sistema incompatible (no tiene ninguna solución; representa dos rectas paralelas)",
      "Sistema compatible determinado (una única solución)",
      "Sistema compatible indeterminado (infinitas soluciones)",
      "Sistema cuadrático con dos soluciones reales"
    ],
    correctIndex: 0,
    explanation: "Al comparar coeficientes se cumple 2/4 = (−3)/(−6) = 1/2, pero 6/10 = 3/5 ≠ 1/2; la primera ecuación multiplicada por 2 da 4x − 6y = 12, lo que contradice 4x − 6y = 10."
  },
  {
    id: "3eso_mat_081",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "Ana tiene actualmente 14 años y su madre tiene 42 años. ¿Dentro de cuántos años la edad de la madre será exactamente el doble que la de Ana?",
    options: [
      "Dentro de 7 años",
      "Dentro de 14 años",
      "Dentro de 21 años",
      "Dentro de 28 años"
    ],
    correctIndex: 1,
    explanation: "Si llamamos x a los años transcurridos, 42 + x = 2(14 + x) → 42 + x = 28 + 2x → x = 14 años (cuando Ana tenga 28 y su madre 56)."
  },
  {
    id: "3eso_mat_082",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "short",
    question: "En un cine, dos entradas y un cubo de palomitas cuestan 19 €, mientras que una entrada y un cubo de palomitas cuestan 12 €. ¿Cuántos euros cuesta una entrada?",
    placeholder: "Número entero...",
    answer: "7",
    acceptedAnswers: ["7", "7 euros", "7 €"],
    explanation: "Planteando { 2e + p = 19 ; e + p = 12 } y restando ambas ecuaciones miembro a miembro se despeja directamente e = 19 − 12 = 7 €."
  },
  {
    id: "3eso_mat_083",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "test",
    question: "La base de un rectángulo mide 3 cm más que su altura y su área total es de 40 cm². ¿Cuánto mide la altura del rectángulo?",
    options: [
      "4 cm",
      "8 cm",
      "5 cm",
      "6 cm"
    ],
    correctIndex: 2,
    explanation: "Planteando h(h + 3) = 40 → h² + 3h − 40 = 0, cuyas soluciones son h = 5 y h = −8. Descartando la longitud negativa, la altura es 5 cm (y la base 8 cm)."
  },
  {
    id: "3eso_mat_084",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_ecuaciones",
    type: "short",
    question: "Resuelve por el método de reducción el sistema lineal { 3x + y = 17 ; 2x − y = 8 } e indica únicamente el valor de x.",
    placeholder: "Número entero...",
    answer: "5",
    acceptedAnswers: ["5", "x=5", "x = 5"],
    explanation: "Al sumar las dos ecuaciones se elimina la incógnita y: (3x + 2x) + (y − y) = 17 + 8 → 5x = 25 → x = 5."
  },
  {
    id: "3eso_mat_085",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿Cuál de las siguientes funciones presenta simetría par respecto al eje de ordenadas (eje Y), es decir, cumple f(−x) = f(x) para todo x?",
    options: [
      "f(x) = x³ − x",
      "f(x) = 2x + 1",
      "f(x) = 5 / x",
      "f(x) = x² + 3"
    ],
    correctIndex: 3,
    explanation: "Al sustituir x por −x en f(x) = x² + 3 resulta f(−x) = (−x)² + 3 = x² + 3 = f(x), lo que demuestra que es una función par simétrica respecto al eje Y."
  },
  {
    id: "3eso_mat_086",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿En qué punto del plano cartesiano se cortan las rectas y = 2x + 1 e y = −x + 7?",
    options: [
      "(2, 5)",
      "(3, 4)",
      "(1, 3)",
      "(4, 3)"
    ],
    correctIndex: 0,
    explanation: "Igualando ambas expresiones: 2x + 1 = −x + 7 → 3x = 6 → x = 2. Sustituyendo en cualquiera de las rectas se obtiene y = 2(2) + 1 = 5; punto (2, 5)."
  },
  {
    id: "3eso_mat_087",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "short",
    question: "Dada la función cuadrática f(x) = 2x² − 3x + 1, calcula la imagen f(−2).",
    placeholder: "Número entero...",
    answer: "15",
    acceptedAnswers: ["15"],
    explanation: "Sustituyendo x = −2 con cuidado en los signos: f(−2) = 2 · (−2)² − 3 · (−2) + 1 = 2 · 4 + 6 + 1 = 8 + 6 + 1 = 15."
  },
  {
    id: "3eso_mat_088",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿Cuáles son las coordenadas del vértice de la parábola y = x² + 4x + 7 y qué tipo de extremo representa?",
    options: [
      "Vértice en (2, 19), que es un máximo absoluto",
      "Vértice en (−2, 3), que es un mínimo absoluto",
      "Vértice en (−4, 7), que es un mínimo absoluto",
      "Vértice en (2, −3), que es un máximo absoluto"
    ],
    correctIndex: 1,
    explanation: "La abscisa del vértice es xᵥ = −b / (2a) = −4 / 2 = −2 y su ordenada yᵥ = (−2)² + 4(−2) + 7 = 3. Como a = 1 > 0, las ramas se abren hacia arriba y (−2, 3) es un mínimo absoluto."
  },
  {
    id: "3eso_mat_089",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "Un servicio urbano de bicicletas cobra una cuota fija de desbloqueo de 2 € más 0,30 € por cada minuto de recorrido. ¿Qué función afín modela el coste total y (en euros) en función de los x minutos usados?",
    options: [
      "y = 2x + 0,30",
      "y = 0,30x − 2",
      "y = 0,30x + 2",
      "y = 2,30x"
    ],
    correctIndex: 2,
    explanation: "La tarifa por minuto es la pendiente (m = 0,30) y la cuota inicial fija es la ordenada en el origen (n = 2), de modo que y = 0,30x + 2."
  },
  {
    id: "3eso_mat_090",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "¿Cómo es la gráfica de la función constante f(x) = 6?",
    options: [
      "Una recta vertical que pasa por (6, 0) con pendiente infinita",
      "Una parábola con vértice en (0, 6)",
      "Una recta creciente que pasa por el origen con pendiente 6",
      "Una recta horizontal paralela al eje X con pendiente m = 0 que corta al eje Y en (0, 6)"
    ],
    correctIndex: 3,
    explanation: "Una función constante asigna el mismo valor y = 6 a cualquier valor de x, por lo que su representación gráfica es una recta horizontal de pendiente cero."
  },
  {
    id: "3eso_mat_091",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "short",
    question: "Un tren cubre un trayecto en 4 horas viajando a 90 km/h constantes. Si relacionamos el tiempo t (h) y la velocidad v (km/h) mediante la función de proporcionalidad inversa t = k / v, ¿cuánto vale la constante k?",
    placeholder: "Número entero...",
    answer: "360",
    acceptedAnswers: ["360", "360 km"],
    explanation: "En una relación de proporcionalidad inversa el producto de ambas magnitudes es constante: k = v · t = 90 · 4 = 360 (que corresponde a los 360 km del trayecto)."
  },
  {
    id: "3eso_mat_092",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_funciones",
    type: "test",
    question: "Si comparamos la función g(x) = x² − 5 con la parábola básica f(x) = x², ¿qué cambio geométrico se observa en su gráfica?",
    options: [
      "Se traslada 5 unidades hacia abajo en vertical, pasando su vértice a (0, −5)",
      "Se traslada 5 unidades hacia la derecha en horizontal",
      "Se invierte mirando hacia abajo con vértice en (0, 5)",
      "Se estrecha multiplicando por 5 todas sus ordenadas"
    ],
    correctIndex: 0,
    explanation: "Restar una constante positiva c fuera de x² produce una traslación vertical descendente de c unidades; por eso el vértice de g(x) = x² − 5 está en (0, −5)."
  },
  {
    id: "3eso_mat_093",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "A cierta hora del día, un árbol proyecta una sombra de 12 m mientras que una farola vertical de 2 m proyecta una sombra de 1,5 m. Aplicando el teorema de Tales, ¿qué altura tiene el árbol?",
    options: [
      "9 m",
      "16 m",
      "18 m",
      "14 m"
    ],
    correctIndex: 1,
    explanation: "Por semejanza de triángulos rectángulos: h / 12 = 2 / 1,5 → h = (12 · 2) / 1,5 = 24 / 1,5 = 16 m."
  },
  {
    id: "3eso_mat_094",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "¿Cuál es el volumen exacto de una esfera de radio r = 3 cm? (Recuerda que V = (4/3) · π · r³).",
    options: [
      "12π cm³",
      "27π cm³",
      "36π cm³",
      "108π cm³"
    ],
    correctIndex: 2,
    explanation: "Sustituyendo r = 3 cm en la fórmula de la esfera: V = (4/3) · π · 3³ = (4/3) · π · 27 = 36π cm³."
  },
  {
    id: "3eso_mat_095",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "short",
    question: "Calcula el área total (en cm²) de un cubo cuya arista mide 5 cm.",
    placeholder: "Número entero (en cm²)...",
    answer: "150",
    acceptedAnswers: ["150", "150 cm2", "150 cm²"],
    explanation: "Un cubo tiene 6 caras cuadradas idénticas de área a² = 5² = 25 cm² cada una, de modo que su área total es 6 · 25 = 150 cm²."
  },
  {
    id: "3eso_mat_096",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Para el conjunto de cuatro datos {2, 4, 6, 8}, cuya media aritmética es x̄ = 5, ¿cuál es el valor de su varianza poblacional (σ²)?",
    options: [
      "2",
      "10",
      "4",
      "5"
    ],
    correctIndex: 3,
    explanation: "Las desviaciones respecto a la media 5 son −3, −1, 1 y 3. Sus cuadrados suman 9 + 1 + 1 + 9 = 20, y al dividir entre 4 datos resulta σ² = 20 / 4 = 5."
  },
  {
    id: "3eso_mat_097",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Dadas las calificaciones de un grupo en un examen {5, 7, 7, 8, 9, 7, 4, 10}, ¿cuáles son respectivamente su moda y su rango (recorrido)?",
    options: [
      "Moda = 7 y rango = 6",
      "Moda = 7 y rango = 5",
      "Moda = 8 y rango = 6",
      "Moda = 10 y rango = 7"
    ],
    correctIndex: 0,
    explanation: "El valor con mayor frecuencia absoluta es 7 (aparece 3 veces) y el rango es la diferencia entre el dato mayor y el menor: 10 − 4 = 6."
  },
  {
    id: "3eso_mat_098",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Una bolsa opaca contiene 3 bolas blancas y 2 negras. Si se extraen dos bolas al azar CON devolución (reponiendo la primera antes de sacar la segunda), ¿cuál es la probabilidad de que ambas sean blancas?",
    options: [
      "6/25",
      "9/25",
      "3/10",
      "6/10"
    ],
    correctIndex: 1,
    explanation: "Al haber devolución, ambas extracciones son sucesos independientes con probabilidad 3/5 cada una: P(B y B) = (3/5) · (3/5) = 9/25."
  },
  {
    id: "3eso_mat_099",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "test",
    question: "Si la previsión meteorológica asigna una probabilidad P(L) = 0,35 a que llueva mañana en Madrid, ¿cuál es la probabilidad del suceso contrario (que NO llueva)?",
    options: [
      "0,35",
      "0,55",
      "0,65",
      "0,75"
    ],
    correctIndex: 2,
    explanation: "La suma de probabilidades de un suceso y su contrario es siempre 1: P(no L) = 1 − 0,35 = 0,65."
  },
  {
    id: "3eso_mat_100",
    courseId: "3eso",
    subjectId: "matematicas",
    topicId: "m3_probabilidad",
    type: "short",
    question: "Se extrae una carta al azar de una baraja española de 40 cartas (que contiene 4 reyes). ¿Cuál es la probabilidad de obtener un rey, expresada en porcentaje?",
    placeholder: "Porcentaje (ej. 10%)...",
    answer: "10%",
    acceptedAnswers: ["10%", "10 %", "10", "10 por ciento"],
    explanation: "Aplicando la regla de Laplace: P(rey) = 4 / 40 = 1/10 = 0,10, que equivale exactamente al 10 %."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · GEOGRAFÍA — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_geo_051",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué estructura demográfica refleja una pirámide de población progresiva o triangular (con una base muy ancha y una cúspide muy estrecha), habitual en países del África subsahariana?",
    options: [
      "Una población muy joven con altas tasas de natalidad, rápido crecimiento y menor esperanza de vida",
      "Una población muy envejecida con natalidad por debajo del relevo generacional",
      "Una población estancada sin apenas nacimientos ni defunciones",
      "Una población formada mayoritariamente por personas jubiladas procedentes de la inmigración"
    ],
    correctIndex: 0,
    explanation: "La base ancha indica un gran porcentaje de niños y jóvenes (natalidad elevada), mientras que el rápido estrechamiento hacia la cima muestra una baja proporción de ancianos."
  },
  {
    id: "3eso_geo_052",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué mide exactamente el indicador demográfico denominado «esperanza de vida al nacer»?",
    options: [
      "El número medio de hijos que tiene cada mujer a lo largo de su vida fértil",
      "El número medio de años que se espera que viva una persona recién nacida si se mantienen las condiciones sanitarias y de mortalidad vigentes",
      "La diferencia entre la tasa de natalidad y la tasa de mortalidad infantil",
      "La edad mínima legal para acceder al mercado laboral en un país"
    ],
    correctIndex: 1,
    explanation: "La esperanza de vida al nacer sintetiza el nivel sanitario, nutricional y socioeconómico de un territorio; en España supera los 83 años, situándose entre las más altas del mundo."
  },
  {
    id: "3eso_geo_053",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "short",
    question: "¿Cómo se denomina el tipo de plano urbano sin trazado geométrico ordenado, de calles estrechas, laberínticas y sinuosas, característico de los cascos históricos medievales españoles como Toledo o Córdoba?",
    placeholder: "Plano...",
    answer: "Plano irregular",
    acceptedAnswers: ["plano irregular", "irregular", "el plano irregular", "trazado irregular"],
    explanation: "El plano irregular surgió de forma espontánea durante la Edad Media en torno a murallas, mezquitas o catedrales sin una planificación previa, adaptándose al relieve y al crecimiento orgánico."
  },
  {
    id: "3eso_geo_054",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué zonas del planeta concentran hoy los mayores focos de población mundial debido a factores climáticos, históricos y económicos favorables?",
    options: [
      "Las regiones polares, la cuenca amazónica y el desierto del Sáhara",
      "Las cordilleras de más de 4000 metros de altitud y los archipiélagos subantárticos",
      "Asia oriental y meridional, Europa occidental y central, y la costa noreste de América del Norte",
      "Únicamente las islas del océano Pacífico y el interior árido de Australia"
    ],
    correctIndex: 2,
    explanation: "Más de la mitad de la humanidad habita en llanuras templadas, valles fluviales fértiles y franjas costeras de Asia meridional y oriental, Europa y la fachada atlántica norteamericana."
  },
  {
    id: "3eso_geo_055",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Cómo se denominan los envíos de dinero que los emigrantes transfieren periódicamente a sus familias en sus países de origen?",
    options: [
      "Aranceles aduaneros",
      "Cuotas demográficas",
      "Subvenciones agrarias",
      "Remesas de emigrantes"
    ],
    correctIndex: 3,
    explanation: "Las remesas son transferencias de ingresos enviadas por trabajadores emigrados a sus países de origen y constituyen una fuente clave de divisas y sustento familiar en muchas economías en desarrollo."
  },
  {
    id: "3eso_geo_056",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "short",
    question: "¿Con qué siglas se conoce el organismo oficial español encargado de elaborar los censos de población, el padrón y las grandes estadísticas demográficas y económicas del país?",
    placeholder: "Tres siglas...",
    answer: "INE",
    acceptedAnswers: ["ine", "instituto nacional de estadistica", "el ine"],
    explanation: "El Instituto Nacional de Estadística (INE) coordina las estadísticas demográficas, laborales (como la EPA) y económicas (como el IPC y el PIB) oficiales de España."
  },
  {
    id: "3eso_geo_057",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Qué rasgo geométrico define un plano urbano radiocéntrico (visible en ciudades como Vitoria-Gasteiz, Pamplona o París)?",
    options: [
      "Un conjunto de avenidas radiales que parten desde un núcleo central y son cortadas por rondas o calles concéntricas",
      "Una única calle larga y recta a lo largo de una carretera comarcal",
      "Manzanas cuadradas idénticas cortadas exclusivamente en ángulos de 90 grados",
      "Edificios dispersos aislados sin red de calles conectadas"
    ],
    correctIndex: 0,
    explanation: "En el plano radiocéntrico las calles salen como radios desde un punto central (antigua plaza, fortaleza o casco histórico) cruzándose con vías circulares que facilitan el rodeo del centro."
  },
  {
    id: "3eso_geo_058",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿Por qué ciudades como Nueva York, Londres o Tokio se sitúan en la cúspide de la jerarquía urbana mundial como «metrópolis globales»?",
    options: [
      "Porque poseen la menor densidad de edificios de sus respectivos continentes",
      "Porque concentran grandes bolsas financieras, sedes de multinacionales, innovación cultural y nodos de transporte que influyen en todo el planeta",
      "Porque su economía depende casi por completo de la agricultura cerealista tradicional",
      "Porque carecen de áreas metropolitanas y de población inmigrante"
    ],
    correctIndex: 1,
    explanation: "Las metrópolis globales actúan como centros de decisión económica, política, financiera y cultural a escala planetaria, articulando los flujos de capital, información y comercio internacionales."
  },
  {
    id: "3eso_geo_059",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "test",
    question: "¿En qué se diferencia el poblamiento rural disperso (típico de Galicia o la cornisa cantábrica) del poblamiento rural concentrado (predominante en ambas Castillas o Andalucía)?",
    options: [
      "El disperso se compone de grandes rascacielos y el concentrado solo de fincas aisladas",
      "El disperso aparece exclusivamente en zonas desérticas y el concentrado en costas tropicales",
      "En el disperso las viviendas (aldeas, caseríos) están diseminadas entre los campos de cultivo y pastos, mientras que en el concentrado las casas se agrupan en pueblos compactos rodeados por las tierras agrarias",
      "No existe ninguna diferencia espacial entre ambos modelos de poblamiento"
    ],
    correctIndex: 2,
    explanation: "El relieve montañoso, la abundancia de agua y el minifundio favorecieron el hábitat disperso en el norte atlántico español, frente a los pueblos agrupados de la Meseta y el valle del Guadalquivir."
  },
  {
    id: "3eso_geo_060",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_poblacion",
    type: "short",
    question: "¿Cómo se denomina a las personas que se ven obligadas a huir de su país debido a guerras, violencia generalizada o persecución política, religiosa o étnica, y que tienen derecho a solicitar protección internacional?",
    placeholder: "Una palabra (en plural o singular)...",
    answer: "Refugiados",
    acceptedAnswers: ["refugiados", "refugiado", "poblacion refugiada", "personas refugiadas", "los refugiados"],
    explanation: "La Convención de Ginebra de 1951 y el ACNUR (agencia de la ONU) protegen el estatuto jurídico de las personas refugiadas que no pueden regresar con seguridad a su país de origen."
  },
  {
    id: "3eso_geo_061",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Cuál es el rasgo definitorio de un sistema de economía planificada o centralizada?",
    options: [
      "Las empresas privadas compiten libremente sin ninguna normativa gubernamental",
      "Los precios se deciden exclusivamente en bolsas de valores internacionales",
      "No existe moneda y todos los intercambios se efectúan por trueque local",
      "El Estado posee los medios de producción principales y planifica qué, cuánto y a qué precio se produce y se distribuye"
    ],
    correctIndex: 3,
    explanation: "En la economía planificada (históricamente aplicada en la URSS y hoy residual en países como Corea del Norte), la planificación estatal sustituye al mercado libre en la asignación de recursos."
  },
  {
    id: "3eso_geo_062",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Qué papel desempeñan las pequeñas y medianas empresas (pymes) en la economía española frente a las grandes multinacionales?",
    options: [
      "Constituyen más del 99 % del número total de empresas y generan la mayor parte del empleo en España",
      "Están prohibidas en el sector servicios y solo operan en la minería",
      "Emplean a menos del 5 % de los trabajadores españoles",
      "Solo pueden vender productos dentro de un único municipio"
    ],
    correctIndex: 0,
    explanation: "Aunque las grandes empresas lideran la exportación y los grandes proyectos de inversión, las microempresas y pymes son la columna vertebral del empleo y la actividad diaria en España y en la UE."
  },
  {
    id: "3eso_geo_063",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "short",
    question: "¿Con qué siglas de tres letras se conoce el impuesto indirecto que grava el consumo de la mayoría de bienes y servicios en España y en la Unión Europea?",
    placeholder: "Tres siglas...",
    answer: "IVA",
    acceptedAnswers: ["iva", "el iva", "impuesto sobre el valor anadido"],
    explanation: "El Impuesto sobre el Valor Añadido (IVA) es un tributo indirecto armonizado en la UE que recae sobre el consumidor final con tipos reducido, superreducido o general según el producto."
  },
  {
    id: "3eso_geo_064",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Qué información aporta el «PIB per cápita» de un país y cuál es su principal limitación?",
    options: [
      "Mide la superficie cultivable por agricultor, sin contar las ciudades",
      "Divide el PIB total entre la población del país para estimar la riqueza media por habitante, pero oculta cómo se reparte realmente la renta entre ricos y pobres",
      "Indica únicamente el ahorro bancario de las familias más modestas",
      "Refleja el nivel exacto de alfabetización y esperanza de vida sin incluir datos económicos"
    ],
    correctIndex: 1,
    explanation: "Un país con un PIB per cápita elevado puede tener fuertes desigualdades internas; por ello se complementa con indicadores como el índice de Gini o el IDH."
  },
  {
    id: "3eso_geo_065",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Cómo se calcula correctamente la tasa de paro (o tasa de desempleo) de un país?",
    options: [
      "Dividiendo el número de parados entre la población total (incluidos bebés y jubilados) y multiplicando por 100",
      "Restando los emigrantes a los inmigrantes durante un trimestre",
      "Dividiendo el número de personas desempleadas que buscan trabajo entre la población activa y multiplicando por 100",
      "Sumando los estudiantes universitarios y los trabajadores por cuenta propia"
    ],
    correctIndex: 2,
    explanation: "La tasa de paro mide el porcentaje de la población activa (ocupados + parados que buscan empleo activamente) que carece de puesto de trabajo; la población inactiva queda fuera del denominador."
  },
  {
    id: "3eso_geo_066",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "short",
    question: "¿Con qué palabra se designa la situación de mercado en la que una única empresa controla toda la oferta de un producto o servicio y puede imponer condiciones sin competencia?",
    placeholder: "Una palabra...",
    answer: "Monopolio",
    acceptedAnswers: ["monopolio", "el monopolio"],
    explanation: "En un monopolio no existe competencia directa, lo que suele perjudicar al consumidor mediante precios más altos o menor innovación; por eso las autoridades de la competencia regulan los mercados."
  },
  {
    id: "3eso_geo_067",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Por qué la «economía sumergida» resulta perjudicial tanto para la sociedad como para los propios trabajadores implicados?",
    options: [
      "Porque obliga a pagar impuestos el doble de altos que la economía legal",
      "Porque solo afecta a grandes bancos internacionales que cotizan en bolsa",
      "Porque impide exportar productos agrícolas a otros continentes",
      "Porque al no declararse a Hacienda ni a la Seguridad Social reduce los ingresos para servicios públicos y deja al trabajador sin derechos laborales, baja médica ni pensión"
    ],
    correctIndex: 3,
    explanation: "La economía sumergida defrauda a las arcas públicas (financiación de sanidad, educación e infraestructuras), crea competencia desleal frente a empresas legales y precariza a quienes trabajan sin contrato."
  },
  {
    id: "3eso_geo_068",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Qué función cumplen las bolsas de valores (como la Bolsa de Madrid, Nueva York o Fráncfort) en la economía global?",
    options: [
      "Facilitan la compraventa de acciones y activos financieros, permitiendo a las empresas captar capital para invertir y a los inversores participar en ellas",
      "Fijan por ley el salario mínimo interprofesional de todos los países",
      "Fabrican billetes y monedas oficiales de curso legal",
      "Controlan el reparto de las cuotas pesqueras en aguas internacionales"
    ],
    correctIndex: 0,
    explanation: "Las bolsas son mercados secundarios regulados donde cotizan las acciones de las sociedades anónimas (como las 35 empresas del índice IBEX 35 en España), canalizando el ahorro hacia la inversión productiva."
  },
  {
    id: "3eso_geo_069",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "test",
    question: "¿Cuál es la diferencia fundamental entre un impuesto directo (como el IRPF) y un impuesto indirecto (como el IVA)?",
    options: [
      "Los impuestos directos solo los pagan las empresas extranjeras y los indirectos únicamente los estudiantes",
      "Los impuestos directos gravan la renta o el patrimonio según la capacidad económica de cada persona (suelen ser progresivos), mientras que los indirectos gravan el consumo de bienes y servicios por igual",
      "Los impuestos directos se pagan siempre en efectivo y los indirectos solo mediante transferencia bancaria",
      "Los impuestos indirectos nunca se destinan a financiar servicios públicos"
    ],
    correctIndex: 1,
    explanation: "En el IRPF (impuesto directo) el porcentaje aplicado aumenta por tramos conforme crece la renta del contribuyente, mientras que en el IVA (indirecto) cualquier comprador abona el mismo tipo por un mismo producto."
  },
  {
    id: "3eso_geo_070",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_economia",
    type: "short",
    question: "¿Con qué acrónimo de cinco letras se conoce el foro de grandes economías emergentes fundado originalmente por Brasil, Rusia, India, China y Sudáfrica?",
    placeholder: "Acrónimo de 5 letras...",
    answer: "BRICS",
    acceptedAnswers: ["brics", "los brics"],
    explanation: "El acrónimo BRICS proviene de las iniciales en inglés de Brazil, Russia, India, China y South Africa (ampliado recientemente con nuevos socios), reflejando el creciente peso económico del Sur Global."
  },
  {
    id: "3eso_geo_071",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué diferencia caracteriza a la ganadería extensiva tradicional (como la del cerdo ibérico en la dehesa) frente a la ganadería intensiva moderna?",
    options: [
      "La extensiva se desarrolla en naves cerradas con piensos artificiales y la intensiva en pastos abiertos de montaña",
      "La extensiva requiere grandes inversiones en climatización industrial y produce más purines concentrados",
      "En la extensiva el ganado pasta al aire libre aprovechando recursos naturales con menor densidad de animales, mientras que en la intensiva se cría estabulado en granjas con alta productividad",
      "Ambas modalidades tienen exactamente la misma ocupación del suelo y consumo energético"
    ],
    correctIndex: 2,
    explanation: "La ganadería extensiva aprovecha dehesas y prados contribuyendo al mantenimiento del paisaje rural y la prevención de incendios, mientras la intensiva maximiza el rendimiento en menos espacio pero genera mayor impacto ambiental."
  },
  {
    id: "3eso_geo_072",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué actividad económica representa la acuicultura y por qué cobra cada vez mayor relevancia en España y en el mundo?",
    options: [
      "La extracción de petróleo en plataformas situadas en alta mar",
      "El transporte fluvial de mercancías por grandes ríos navegables",
      "La purificación de aguas residuales urbanas en plantas depuradoras",
      "La cría controlada de peces, mariscos y algas en piscifactorías y bateas, que complementa a la pesca extractiva frente al agotamiento de los caladeros"
    ],
    correctIndex: 3,
    explanation: "España es líder europeo en producción acuícola (destacando el mejillón en las rías gallegas, la lubina, la dorada y la trucha), ayudando a cubrir la demanda alimentaria sin sobreexplotar los mares."
  },
  {
    id: "3eso_geo_073",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "short",
    question: "¿Cómo se llama la actividad del sector primario centrada en el cultivo, cuidado y aprovechamiento económico sostenible de los bosques (madera, corcho, resina, celulosa)?",
    placeholder: "Una palabra...",
    answer: "Silvicultura",
    acceptedAnswers: ["silvicultura", "la silvicultura", "explotacion forestal", "actividad forestal"],
    explanation: "La silvicultura gestiona los recursos forestales para obtener materias primas renovables al tiempo que conserva la biodiversidad, protege los suelos de la erosión y absorbe CO₂."
  },
  {
    id: "3eso_geo_074",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Cuál es una ventaja clave y cuál es uno de los mayores inconvenientes de la energía nuclear de fisión?",
    options: [
      "Genera gran cantidad de electricidad de forma continua sin emitir CO₂ directo, pero produce residuos radiactivos peligrosos de muy larga duración",
      "Es una fuente de energía inagotable que no produce ningún tipo de residuo",
      "Emite más dióxido de carbono por kilovatio-hora que las centrales térmicas de carbón",
      "Solo puede producir electricidad cuando sopla viento fuerte y hace sol"
    ],
    correctIndex: 0,
    explanation: "El debate energético en torno a las centrales nucleares contrapone su alta densidad energética y ausencia de emisiones directas de gases de efecto invernadero frente a la gestión segura de residuos radiactivos y el riesgo de accidentes."
  },
  {
    id: "3eso_geo_075",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué rasgo distingue a los «parques tecnológicos» (como el Parque Tecnológico de Madrid en Tres Cantos o el de Málaga) frente a los polígonos industriales clásicos?",
    options: [
      "Se dedican exclusivamente a la siderurgia pesada y a refinerías de petróleo",
      "Concentran empresas de alta tecnología, centros de investigación y laboratorios vinculados a universidades, en espacios modernos de baja contaminación y excelentes comunicaciones",
      "Carecen de conexión a Internet de alta velocidad y se ubican en zonas despobladas sin carreteras",
      "Solo admiten talleres artesanales tradicionales sin maquinaria electrónica"
    ],
    correctIndex: 1,
    explanation: "Los parques tecnológicos atraen industrias punteras (aeroespacial, biotecnología, software, telecomunicaciones) que valoran la cercanía al talento universitario, aeropuertos y calidad ambiental."
  },
  {
    id: "3eso_geo_076",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "short",
    question: "¿Qué modalidad turística —concentrada en el litoral mediterráneo, Baleares y Canarias— sigue atrayendo al mayor volumen de turistas internacionales que visitan España cada año?",
    placeholder: "Turismo de...",
    answer: "Turismo de sol y playa",
    acceptedAnswers: ["turismo de sol y playa", "sol y playa", "de sol y playa"],
    explanation: "El turismo de sol y playa impulsó desde los años sesenta la economía española, aunque en la actualidad se complementa cada vez más con turismo cultural, urbano, rural y gastronómico para reducir la estacionalidad."
  },
  {
    id: "3eso_geo_077",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué ventaja logística revolucionó el comercio marítimo y terrestre mundial a partir de la segunda mitad del siglo XX gracias al transporte intermodal?",
    options: [
      "La prohibición de transportar mercancías en ferrocarril entre países vecinos",
      "La sustitución de los barcos portacontenedores por veleros de madera",
      "El uso de contenedores metálicos de medidas estandarizadas que pasan directamente del barco al tren o al camión sin necesidad de abrir ni manipular la carga",
      "El envío de todo el petróleo y el grano mundial en aviones de pasajeros"
    ],
    correctIndex: 2,
    explanation: "La contenedorización redujo drásticamente el tiempo y los costes de carga y descarga en los puertos (como Algeciras, Valencia o Barcelona), facilitando las cadenas globales de suministro."
  },
  {
    id: "3eso_geo_078",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Cuál es el objetivo principal de la Política Agraria Común (PAC) de la Unión Europea?",
    options: [
      "Eliminar toda la actividad agrícola y ganadera en Europa para importar el 100 % de los alimentos",
      "Obligar a todos los agricultores europeos a cultivar únicamente arroz y café",
      "Sustituir las granjas familiares por explotaciones mineras estatales",
      "Asegurar el abastecimiento alimentario de calidad, sostener la renta de los agricultores y ganaderos y fomentar prácticas respetuosas con el medio ambiente y el desarrollo rural"
    ],
    correctIndex: 3,
    explanation: "La PAC es una de las políticas más antiguas y con mayor presupuesto de la UE; actualmente vincula buena parte de sus ayudas a objetivos ecológicos, bienestar animal y fijación de población en el medio rural."
  },
  {
    id: "3eso_geo_079",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "test",
    question: "¿Qué dos fuentes renovables lideran actualmente el crecimiento y el peso de la generación de electricidad limpia en España?",
    options: [
      "La energía eólica y la energía solar fotovoltaica",
      "La energía mareomotriz y la energía geotérmica volcánica",
      "El carbón mineral y el gas natural licuado",
      "El petróleo crudo y la turba vegetal"
    ],
    correctIndex: 0,
    explanation: "Gracias a sus condiciones de viento y horas de insolación, España produce más de la mitad de su electricidad con energías renovables, encabezadas por la eólica y la solar fotovoltaica."
  },
  {
    id: "3eso_geo_080",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_sectores",
    type: "short",
    question: "¿Con qué palabra se designa la operación comercial consistente en vender bienes o servicios producidos en un país a compradores situados en el extranjero?",
    placeholder: "Una palabra...",
    answer: "Exportación",
    acceptedAnswers: ["exportacion", "exportaciones", "la exportacion", "exportar"],
    explanation: "Las exportaciones generan entrada de divisas y empleo en el país productor; España destaca en la exportación de automóviles, maquinaria, productos agroalimentarios (como aceite de oliva y frutas) y servicios turísticos."
  },
  {
    id: "3eso_geo_081",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Cuál es la entidad territorial local básica en la que se divide cada provincia española, gobernada por un Ayuntamiento formado por el alcalde y los concejales?",
    options: [
      "La comarca",
      "El municipio",
      "La diputación foral",
      "El distrito federal"
    ],
    correctIndex: 1,
    explanation: "España cuenta con más de 8100 municipios; el Ayuntamiento presta servicios próximos a la ciudadanía como alumbrado, limpieza viaria, policía local, parques y abastecimiento de agua."
  },
  {
    id: "3eso_geo_082",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué dos ciudades españolas situadas en la costa norteafricana poseen el rango de «ciudades autónomas» desde la aprobación de sus estatutos en 1995?",
    options: [
      "Palma y Las Palmas de Gran Canaria",
      "Cádiz y Algeciras",
      "Ceuta y Melilla",
      "Santa Cruz de Tenerife y Cartagena"
    ],
    correctIndex: 2,
    explanation: "La organización territorial española comprende 17 comunidades autónomas y 2 ciudades autónomas en el norte de África: Ceuta y Melilla."
  },
  {
    id: "3eso_geo_083",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "short",
    question: "¿En qué capital europea se encuentran las sedes principales de la Comisión Europea y del Consejo de la Unión Europea?",
    placeholder: "Nombre de la ciudad...",
    answer: "Bruselas",
    acceptedAnswers: ["bruselas", "brussels"],
    explanation: "Bruselas (Bélgica) alberga el grueso de la administración comunitaria (Comisión Europea, Consejo de la UE y comisiones parlamentarias), mientras que Estrasburgo es sede oficial de los plenos del Parlamento Europeo."
  },
  {
    id: "3eso_geo_084",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué misión principal corresponde a la Comisión Europea dentro del funcionamiento institucional de la Unión Europea?",
    options: [
      "Dictar sentencias penales contra ciudadanos particulares en cada municipio",
      "Imprimir monedas nacionales distintas para cada Estado miembro",
      "Elegir directamente a los alcaldes de las capitales europeas",
      "Ejercer la función ejecutiva: proponer nuevas leyes comunitarias, gestionar las políticas y el presupuesto de la UE y velar por el cumplimiento de los tratados"
    ],
    correctIndex: 3,
    explanation: "La Comisión Europea está formada por un comisario por cada Estado miembro bajo una Presidencia y defiende el interés general de la Unión, actuando como «guardiana de los Tratados»."
  },
  {
    id: "3eso_geo_085",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué proceso político europeo —denominado «Brexit» tras el referéndum de 2016— se hizo efectivo el 31 de enero de 2020?",
    options: [
      "La salida oficial del Reino Unido de la Unión Europea, pasando la Unión de 28 a 27 Estados miembros",
      "La incorporación de Suiza y Noruega a la zona euro",
      "La fusión política de Francia y Alemania en un único Estado federal",
      "La disolución definitiva del Parlamento Europeo y del espacio Schengen"
    ],
    correctIndex: 0,
    explanation: "El Reino Unido fue el primer Estado miembro en activar el artículo 50 del Tratado de la UE para abandonar el bloque, abriendo una nueva relación comercial y fronteriza con los 27 países restantes."
  },
  {
    id: "3eso_geo_086",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "short",
    question: "¿Cuántos Estados miembros integran actualmente la Unión Europea tras la salida del Reino Unido en 2020?",
    placeholder: "Número entero...",
    answer: "27",
    acceptedAnswers: ["27", "veintisiete", "27 paises", "27 estados"],
    explanation: "La Unión Europea reúne actualmente a 27 Estados miembros soberanos que comparten instituciones comunes, el mercado único y principios democráticos recogidos en los Tratados."
  },
  {
    id: "3eso_geo_087",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Con qué finalidad destina la Unión Europea una parte fundamental de su presupuesto a los Fondos Estructurales y de Cohesión (como el FEDER o el Fondo Social Europeo)?",
    options: [
      "Para financiar exclusivamente expediciones espaciales fuera del continente europeo",
      "Para reducir las desigualdades económicas y sociales entre las regiones europeas más prósperas y las menos desarrolladas mediante inversiones en infraestructuras, empleo y transición ecológica",
      "Para subvencionar únicamente a las regiones con mayor PIB per cápita de la Unión",
      "Para sustituir los impuestos municipales de todos los países miembros"
    ],
    correctIndex: 1,
    explanation: "La política de cohesión expresa la solidaridad interterritorial europea; España se ha beneficiado enormemente de estos fondos para modernizar autovías, ferrocarriles de alta velocidad, universidades y redes ambientales."
  },
  {
    id: "3eso_geo_088",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "¿Qué institución de la Unión Europea, con sede en Luxemburgo, garantiza que la legislación comunitaria se interprete y aplique por igual en todos los Estados miembros?",
    options: [
      "El Banco Central Europeo",
      "El Comité de las Regiones",
      "El Tribunal de Justicia de la Unión Europea (TJUE)",
      "El Consejo Europeo de Jefes de Estado"
    ],
    correctIndex: 2,
    explanation: "El TJUE resuelve conflictos legales entre Estados miembros, instituciones europeas, empresas y ciudadanos, garantizando la primacía y aplicación uniforme del Derecho de la Unión."
  },
  {
    id: "3eso_geo_089",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "test",
    question: "Según su Estatuto de Autonomía, ¿qué órganos ejercen respectivamente el poder legislativo y el poder ejecutivo en la Comunidad de Madrid?",
    options: [
      "El Senado español y el Ayuntamiento de Madrid",
      "El Tribunal Constitucional y la Comisión Europea",
      "Las Cortes Generales y la Diputación Provincial de Madrid",
      "La Asamblea de Madrid (poder legislativo) y el Gobierno o Consejo de Gobierno de la Comunidad (poder ejecutivo)"
    ],
    correctIndex: 3,
    explanation: "Cada comunidad autónoma cuenta con un parlamento autonómico elegido por sufragio universal —en Madrid, la Asamblea de Madrid— y un órgano ejecutivo presidido por el presidente o presidenta autonómico."
  },
  {
    id: "3eso_geo_090",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_espana_ue",
    type: "short",
    question: "¿En qué año entraron en circulación física los billetes y monedas de euro sustituyendo a la peseta en España y a las monedas nacionales de otros once países europeos?",
    placeholder: "Año (4 cifras)...",
    answer: "2002",
    acceptedAnswers: ["2002", "ano 2002", "en 2002"],
    explanation: "Aunque el euro nació como moneda contable en 1999, los billetes y monedas comenzaron a circular el 1 de enero de 2002, sustituyendo definitivamente a la peseta en España."
  },
  {
    id: "3eso_geo_091",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué mide el indicador medioambiental conocido como «huella ecológica»?",
    options: [
      "La superficie de tierra y mar biológicamente productiva necesaria para suministrar los recursos que consume una persona o país y absorber los residuos y emisiones que genera",
      "El número de especies animales que viven en un parque nacional concreto",
      "La profundidad media de los ríos españoles durante el verano",
      "La cantidad exacta de lluvia recogida anualmente en una estación meteorológica"
    ],
    correctIndex: 0,
    explanation: "Cuando la huella ecológica de un país supera su biocapacidad disponible se produce un déficit ecológico; a escala mundial la humanidad consume hoy recursos a un ritmo superior a la capacidad de regeneración del planeta."
  },
  {
    id: "3eso_geo_092",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿A qué forma contemporánea de desigualdad social y territorial se refiere el concepto de «brecha digital»?",
    options: [
      "A la distancia física en kilómetros entre dos continentes",
      "A las diferencias en el acceso, uso y aprovechamiento de Internet, dispositivos electrónicos y competencias digitales entre países, regiones o grupos de edad y renta",
      "Al número de canales de televisión públicos existentes en un país",
      "A la diferencia entre las horas de luz solar en el hemisferio norte y en el hemisferio sur"
    ],
    correctIndex: 1,
    explanation: "La brecha digital limita el acceso a la educación, al empleo cualificado y a los servicios públicos electrónicos, afectando tanto a países de bajos ingresos como a zonas rurales aisladas o colectivos vulnerables."
  },
  {
    id: "3eso_geo_093",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "short",
    question: "¿Con qué siglas de tres letras se conocen las entidades ciudadanas sin ánimo de lucro e independientes de los gobiernos —como Médicos Sin Fronteras, Cruz Roja o WWF— que actúan en cooperación internacional, ayuda humanitaria o ecología?",
    placeholder: "Tres siglas...",
    answer: "ONG",
    acceptedAnswers: ["ong", "ongs", "las ong", "organizacion no gubernamental", "organizaciones no gubernamentales"],
    explanation: "Las Organizaciones No Gubernamentales (ONG) se financian mediante socios, donaciones y subvenciones, desempeñando un papel vital en emergencias humanitarias, cooperación al desarrollo y defensa de derechos."
  },
  {
    id: "3eso_geo_094",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué principios caracterizan al llamado «comercio justo» frente al comercio internacional convencional?",
    options: [
      "Vender siempre al precio más bajo posible reduciendo los salarios de los agricultores",
      "Prohibir las importaciones de productos tropicales como el café o el cacao",
      "Garantizar precios dignos a los pequeños productores, condiciones laborales seguras sin explotación infantil, igualdad de género y respeto ambiental",
      "Eliminar cualquier etiqueta informativa sobre el origen de los alimentos"
    ],
    correctIndex: 2,
    explanation: "El comercio justo reduce intermediarios abusivos y asegura que las comunidades productoras de países en desarrollo reciban una remuneración suficiente para cubrir costes y mejorar su bienestar."
  },
  {
    id: "3eso_geo_095",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué graves problemas ambientales afectan a numerosos humedales y acuíferos del litoral mediterráneo español (como el Mar Menor o el entorno de Doñana)?",
    options: [
      "El congelamiento permanente de sus aguas durante todo el año",
      "La desaparición total del sol durante los meses de verano",
      "La erosión provocada por el avance de glaciares continentales",
      "La sobreexplotación de aguas subterráneas, la salinización de acuíferos y la eutrofización por exceso de nitratos y fertilizantes"
    ],
    correctIndex: 3,
    explanation: "La extracción ilegal o excesiva de agua y el vertido de nutrientes agrícolas y urbanos degradan ecosistemas hídricos muy valiosos, agravando el estrés hídrico mediterráneo."
  },
  {
    id: "3eso_geo_096",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "short",
    question: "¿Qué gas de efecto invernadero (fórmula CO₂), liberado masivamente al quemar carbón, petróleo y gas natural, es el principal impulsor del calentamiento global actual?",
    placeholder: "Nombre del gas o fórmula...",
    answer: "Dióxido de carbono",
    acceptedAnswers: ["dioxido de carbono", "co2", "el dioxido de carbono", "anhidrido carbonico"],
    explanation: "El dióxido de carbono (CO₂) permanece décadas o siglos en la atmósfera reteniendo radiación infrarroja; reducir sus emisiones mediante renovables y eficiencia energética es clave frente al cambio climático."
  },
  {
    id: "3eso_geo_097",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Por qué la elevada «deuda externa» dificulta el progreso social de muchos países en desarrollo?",
    options: [
      "Porque el pago constante de intereses a acreedores extranjeros absorbe recursos públicos que dejan de invertirse en sanidad, escuelas e infraestructuras básicas",
      "Porque obliga a estos países a regalar su propia moneda a la ONU",
      "Porque impide que la población realice cualquier actividad agrícola",
      "Porque genera un exceso de inversiones en hospitales públicos gratuitos"
    ],
    correctIndex: 0,
    explanation: "El sobreendeudamiento externo atrapa a numerosos Estados de bajos ingresos en un círculo vicioso financiero que frena el cumplimiento de los Objetivos de Desarrollo Sostenible."
  },
  {
    id: "3eso_geo_098",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué significa afirmar que el orden geopolítico del siglo XXI evoluciona hacia un «mundo multipolar»?",
    options: [
      "Que únicamente existen dos superpotencias enfrentadas como durante la Guerra Fría",
      "Que conviven y compiten varios centros de influencia política, económica y tecnológica (como Estados Unidos, China, la Unión Europea o India) en lugar de una sola potencia dominante",
      "Que todos los países del mundo han desaparecido bajo un único gobierno mundial",
      "Que los polos geográficos Norte y Sur concentran el poder económico global"
    ],
    correctIndex: 1,
    explanation: "Tras el fin del orden bipolar (EE. UU.–URSS) y la hegemonía estadounidense de los años noventa, el ascenso económico de Asia y de potencias regionales configura un escenario internacional multipolar."
  },
  {
    id: "3eso_geo_099",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "test",
    question: "¿Qué tres acciones, ordenadas de mayor a menor prioridad ecológica, componen la conocida regla de las «3R» para una gestión responsable de los residuos?",
    options: [
      "Reciclar, Rellenar y Romper",
      "Repartir, Recoger y Retirar",
      "Reducir (el consumo y residuo en origen), Reutilizar (dar nuevos usos a los objetos) y Reciclar (transformar materiales usados en nueva materia prima)",
      "Reemplazar, Renovar y Rentabilizar"
    ],
    correctIndex: 2,
    explanation: "El residuo más limpio es el que no se produce: por ello reducir va siempre en primer lugar, seguido de reutilizar productos antes de recurrir finalmente al reciclaje."
  },
  {
    id: "3eso_geo_100",
    courseId: "3eso",
    subjectId: "geografia",
    topicId: "geo3_desigualdad",
    type: "short",
    question: "¿Qué organismo especializado de la ONU, con sede en París, se encarga de fomentar la educación, la ciencia, la cultura y declarar los bienes del Patrimonio Mundial de la Humanidad? (Escribe sus siglas).",
    placeholder: "Siglas...",
    answer: "UNESCO",
    acceptedAnswers: ["unesco", "la unesco"],
    explanation: "La UNESCO (Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura) impulsa la cooperación intelectual internacional y protege monumentos y paisajes de valor universal excepcional."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · HISTORIA — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_his_051",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿En qué consistía la práctica del «barbecho» dentro de la agricultura tradicional del Antiguo Régimen y por qué limitaba la producción de alimentos?",
    options: [
      "Consistía en dejar sin sembrar cada año entre un tercio y la mitad de la tierra de labor para que recuperara sus nutrientes, lo que reducía drásticamente la superficie productiva",
      "Era un sistema de regadío mecánico impulsado por motores de vapor",
      "Consistía en talar todos los bosques comunales para plantar algodón industrial",
      "Era un impuesto que cobraban los gremios por exportar cereales hacia América"
    ],
    correctIndex: 0,
    explanation: "Al carecer de fertilizantes químicos y de rotaciones forrajeras modernas, los campesinos practicaban la rotación bienal o trienal con barbecho, manteniendo rendimientos muy bajos y vulnerables al clima."
  },
  {
    id: "3eso_his_052",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué cadena de sucesos provocaba las frecuentes «crisis de subsistencia» en la Europa del Antiguo Régimen?",
    options: [
      "El cierre de las bolsas de valores internacionales y la caída de las acciones industriales",
      "Una mala cosecha por sequías o heladas disparaba el precio del cereal y del pan, provocando hambrunas, desnutrición, brotes epidémicos y picos de mortalidad catastrófica",
      "La llegada masiva de turistas extranjeros que agotaban el agua potable de las ciudades",
      "El exceso de producción agrícola que hacía bajar los precios hasta arruinar a los bancos"
    ],
    correctIndex: 1,
    explanation: "Con economías de subsistencia basadas en el cereal y transportes lentos y caros, cualquier pérdida de cosecha desataba carestía, hambre y revueltas del pan."
  },
  {
    id: "3eso_his_053",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "short",
    question: "¿Cómo se denominaban en los reinos hispánicos del Antiguo Régimen las asambleas estamentales de origen medieval (con representantes de nobleza, clero y ciudades) que los reyes absolutos dejaron de convocar habitualmente?",
    placeholder: "Una palabra...",
    answer: "Cortes",
    acceptedAnswers: ["cortes", "las cortes", "cortes estamentales"],
    explanation: "Al igual que los Estados Generales en Francia, las Cortes fueron vaciadas de poder político por el absolutismo, limitándose a jurar al heredero al trono cuando el monarca decidía reunirlas."
  },
  {
    id: "3eso_his_054",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "Aunque el clero era un estamento privilegiado en el Antiguo Régimen, ¿qué profunda diferencia existía en su interior?",
    options: [
      "Todos los eclesiásticos recibían exactamente el mismo salario mensual pagado por el ayuntamiento",
      "El bajo clero gobernaba el ejército mientras el alto clero trabajaba las tierras comunales",
      "El alto clero (obispos, cardenales, abades), normalmente de origen noble, acumulaba enormes rentas y tierras, mientras que el bajo clero (párrocos rurales) procedía del pueblo llano y vivía con modestia",
      "El alto clero pagaba todos los impuestos directos y el bajo clero estaba exento"
    ],
    correctIndex: 2,
    explanation: "Dentro de los propios estamentos había notables diferencias económicas; el bajo clero compartía en gran medida las penurias cotidianas del campesinado al que atendía."
  },
  {
    id: "3eso_his_055",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué incluían los llamados «derechos señoriales» (o señoríos jurisdiccionales) que ejercían muchos nobles sobre los campesinos de sus tierras?",
    options: [
      "El derecho de los campesinos a elegir democráticamente al señor cada cuatro años",
      "La obligación del noble de repartir gratuitamente su castillo entre los jornaleros",
      "La libertad total de los aldeanos para abandonar el campo sin pagar rentas",
      "El cobro de tributos por el uso obligatorio de molinos, hornos, lagares y puentes, además de la potestad de nombrar jueces locales y administrar justicia"
    ],
    correctIndex: 3,
    explanation: "Los señores territoriales y jurisdiccionales extraían múltiples rentas y monopolios de sus vasallos campesinos, perpetuando un dominio de raíz feudal en el mundo rural."
  },
  {
    id: "3eso_his_056",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "short",
    question: "Dentro de la rígida jerarquía de los talleres de un gremio artesanal (aprendiz, oficial y...), ¿cómo se llamaba la categoría más alta, única autorizada a abrir taller propio tras superar una «obra maestra»?",
    placeholder: "Una palabra...",
    answer: "Maestro",
    acceptedAnswers: ["maestro", "el maestro", "maestro artesano"],
    explanation: "Solo los maestros eran propietarios del taller y de las herramientas, contrataban a los oficiales a cambio de un salario y formaban a los aprendices en el oficio."
  },
  {
    id: "3eso_his_057",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Qué privilegios jurídicos concretos distinguían a la nobleza y al clero frente al Tercer Estado en el Antiguo Régimen?",
    options: [
      "Exención del pago de impuestos directos, leyes y tribunales propios, y monopolio de los altos cargos políticos, eclesiásticos y militares",
      "Obligación de realizar trabajos manuales en los gremios urbanos",
      "Derecho exclusivo a pagar el diezmo y los impuestos sobre el consumo",
      "Igualdad absoluta ante la ley penal con el resto de los súbditos"
    ],
    correctIndex: 0,
    explanation: "La desigualdad ante la ley era el núcleo de la sociedad estamental: mientras los privilegiados acaparaban honores, tierras y cargos sin tributar impuestos directos, el Estado llano sostenía la Hacienda."
  },
  {
    id: "3eso_his_058",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Por qué la célebre frase atribuida a Luis XIV de Francia, «El Estado soy yo» («L'État, c'est moi»), sintetiza la naturaleza política de la monarquía absoluta?",
    options: [
      "Porque el monarca estaba subordinado a una Constitución escrita y a un Tribunal Supremo independiente",
      "Porque el rey concentraba en su persona los poderes legislativo, ejecutivo y judicial sin límites institucionales ni división de poderes",
      "Porque los ciudadanos votaban periódicamente al monarca en elecciones abiertas",
      "Porque el rey cedía todo el gobierno efectivo a las asambleas campesinas"
    ],
    correctIndex: 1,
    explanation: "En el absolutismo el soberano dictaba las leyes, recaudaba impuestos, dirigía el ejército y la diplomacia y administraba justicia como máxima autoridad por derecho divino."
  },
  {
    id: "3eso_his_059",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "test",
    question: "¿Por qué eran tan importantes los «bienes comunales» (bosques, prados y baldíos de propiedad vecinal) para las familias campesinas más humildes?",
    options: [
      "Porque en ellos se construían las grandes fábricas textiles de la nobleza",
      "Porque servían exclusivamente como campos de entrenamiento del ejército real",
      "Porque permitían a todos los vecinos recoger leña, llevar a pastar su ganado y obtener frutos silvestres esenciales para sobrevivir en años difíciles",
      "Porque se vendían cada verano en la Bolsa de Londres"
    ],
    correctIndex: 2,
    explanation: "El aprovechamiento gratuito de los montes y pastos comunales constituía un complemento vital para la economía campesina de subsistencia antes de los cercamientos y desamortizaciones."
  },
  {
    id: "3eso_his_060",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_antiguo_regimen",
    type: "short",
    question: "¿Cómo se denominaba en la España del Antiguo Régimen a los miembros de la baja nobleza —muchas veces sin grandes fortunas, pero orgullosos de su linaje y exentos de impuestos directos— retratados en el «Quijote» y el «Lazarillo»?",
    placeholder: "Una palabra (plural o singular)...",
    answer: "Hidalgos",
    acceptedAnswers: ["hidalgos", "hidalgo", "los hidalgos"],
    explanation: "Los hidalgos integraban el escalón más bajo y numeroso de la nobleza castellana; aunque a menudo empobrecidos, conservaban los privilegios jurídicos nobiliarios y el rechazo tradicional a los oficios manuales."
  },
  {
    id: "3eso_his_061",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué causas defendió con especial ironía y vigor el escritor y filósofo ilustrado francés Voltaire a lo largo del siglo XVIII?",
    options: [
      "El fortalecimiento de la Inquisición y la prohibición de publicar periódicos",
      "La abolición de las ciencias experimentales en las universidades",
      "El retorno al feudalismo medieval y la supresión de los parlamentos",
      "La tolerancia religiosa, la libertad de pensamiento y expresión frente a la censura y el fanatismo, y la limitación del poder real mediante un parlamento"
    ],
    correctIndex: 3,
    explanation: "Voltaire («Tratado sobre la tolerancia», «Cartas filosóficas») combatió los abusos judiciales y la intolerancia eclesiástica, convirtiéndose en referente de la libertad de conciencia."
  },
  {
    id: "3eso_his_062",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿A través de qué nuevos espacios y medios se difundieron las ideas de la Ilustración entre la burguesía y la nobleza culta de la Europa del siglo XVIII?",
    options: [
      "A través de los salones (a menudo organizados por mujeres ilustradas), las academias científicas, los cafés urbanos y la expansión de libros y prensa periódica",
      "Exclusivamente mediante bandos militares leídos en los castillos fronterizos",
      "Únicamente mediante transmisiones de radio y telégrafo eléctrico",
      "Solo dentro de los talleres artesanales secretos de los gremios"
    ],
    correctIndex: 0,
    explanation: "La sociabilidad ilustrada en salones, tertulias, cafés y academias permitió debatir ciencia, política y economía al margen de las instituciones tradicionales, impulsando la opinión pública."
  },
  {
    id: "3eso_his_063",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "short",
    question: "¿Con qué célebre expresión historiográfica se conoce al siglo XVIII por la confianza de los pensadores ilustrados en disipar con la razón las tinieblas de la ignorancia y la superstición?",
    placeholder: "Siglo de...",
    answer: "Siglo de las Luces",
    acceptedAnswers: ["siglo de las luces", "el siglo de las luces", "las luces"],
    explanation: "El término «Siglo de las Luces» (en francés «Siècle des Lumières») refleja la metáfora central de la Ilustración: iluminar mediante la razón, la educación y la ciencia el progreso de la humanidad."
  },
  {
    id: "3eso_his_064",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué trascendental medida regalista adoptó Carlos III en 1767, acusando a esta orden religiosa de instigar revueltas y de responder ante el papa por encima del monarca?",
    options: [
      "La creación de la Inquisición española en Toledo",
      "La expulsión de la Compañía de Jesús (los jesuitas) de España y de todos sus dominios americanos",
      "La supresión de todas las universidades públicas del reino",
      "La anexión militar de los Estados Pontificios"
    ],
    correctIndex: 1,
    explanation: "Siguiendo el ejemplo de Portugal y Francia, Carlos III decretó la expulsión de los jesuitas y confiscó sus colegios y haciendas, reforzando el control estatal sobre la educación y la Iglesia (regalismo)."
  },
  {
    id: "3eso_his_065",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué ambicioso proyecto de reforma agraria y colonización interior impulsó Carlos III con Pablo de Olavide a partir de 1767 en tierras despobladas y peligrosas del sur peninsular?",
    options: [
      "La construcción del canal de Panamá",
      "La repoblación de los Pirineos con pescadores nórdicos",
      "Las Nuevas Poblaciones de Sierra Morena y Andalucía (como La Carolina), fundadas con colonos alemanes y centroeuropeos para cultivar el campo y asegurar el camino hacia Cádiz",
      "El traslado de la capital de España desde Madrid hasta Burgos"
    ],
    correctIndex: 2,
    explanation: "El Fuero de las Nuevas Poblaciones diseñó pueblos racionales sin señoríos ni gremios, dotando de lotes de tierra a familias colonas para reactivar la agricultura y eliminar el bandolerismo."
  },
  {
    id: "3eso_his_066",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "short",
    question: "¿Qué monarca Borbón español, antecesor inmediato de Carlos III (reinó entre 1746 y 1759), apostó por la paz exterior, impulsó la reconstrucción de la Armada y encargó el célebre Catastro del marqués de la Ensenada?",
    placeholder: "Nombre y número romano...",
    answer: "Fernando VI",
    acceptedAnswers: ["fernando vi", "fernando 6", "fernando sexto", "el rey fernando vi"],
    explanation: "Fernando VI mantuvo una estricta neutralidad frente a Francia y Gran Bretaña, lo que permitió sanear la Hacienda, fortalecer la flota y proyectar importantes reformas administrativas con ministros como Ensenada y Carvajal."
  },
  {
    id: "3eso_his_067",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué importante cambio de mentalidad promovió la Real Cédula de 1783 promulgada por Carlos III respecto a las profesiones artesanales?",
    options: [
      "Prohibió que los artesanos vivieran dentro de las murallas de Madrid",
      "Impuso penas de prisión a cualquier noble que financiara fábricas",
      "Obligó a todos los campesinos a abandonar la agricultura para hacerse herreros",
      "Declaró legalmente «honestas y honradas» las profesiones manuales (herrero, sastre, carpintero, curtidor), eliminando la tacha de vileza que desincentivaba el trabajo productivo"
    ],
    correctIndex: 3,
    explanation: "Con la Real Cédula de 1783 el reformismo ilustrado combatió el prejuicio estamental contra el trabajo manual, permitiendo compatibilizar oficios útiles con el honor y el acceso a cargos municipales."
  },
  {
    id: "3eso_his_068",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Qué institución cultural española —inspirada en el modelo académico francés y con el lema «Limpia, fija y da esplendor»— fue fundada en 1713 bajo el reinado de Felipe V?",
    options: [
      "La Real Academia Española (RAE)",
      "El Tribunal Constitucional",
      "La Universidad de Salamanca",
      "El Museo Nacional Centro de Arte Reina Sofía"
    ],
    correctIndex: 0,
    explanation: "Impulsada por Juan Manuel Fernández Pacheco y aprobada por Felipe V, la RAE publicó el «Diccionario de autoridades» y fijó las normas ortográficas y gramaticales del español moderno."
  },
  {
    id: "3eso_his_069",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "test",
    question: "¿Cuál era el propósito fiscal del monumental Catastro de Ensenada elaborado en la Corona de Castilla entre 1749 y 1756?",
    options: [
      "Aumentar los impuestos únicamente sobre los campesinos más pobres eximiendo por completo a los nobles",
      "Conocer con precisión las propiedades, rentas y oficios de todos los habitantes para sustituir los antiguos impuestos por una «Única Contribución» proporcional a la riqueza",
      "Vender todas las tierras castellanas a banqueros británicos",
      "Establecer una moneda distinta en cada provincia española"
    ],
    correctIndex: 1,
    explanation: "Aunque la oposición de los estamentos privilegiados impidió implantar la Única Contribución, el Catastro de Ensenada constituye hoy una fuente histórica extraordinaria para conocer la España del siglo XVIII."
  },
  {
    id: "3eso_his_070",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_ilustracion",
    type: "short",
    question: "¿Qué filósofo inglés del siglo XVII, autor de los «Dos tratados sobre el gobierno civil» (1689), es considerado el padre del liberalismo político y precursor de la Ilustración al defender los derechos naturales a la vida, la libertad y la propiedad?",
    placeholder: "Nombre y apellido...",
    answer: "John Locke",
    acceptedAnswers: ["john locke", "locke"],
    explanation: "John Locke justificó teóricamente la Revolución Gloriosa inglesa sosteniendo que la soberanía reside en los gobernados y que el poder del Estado debe estar limitado y dividido para proteger los derechos individuales."
  },
  {
    id: "3eso_his_071",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué célebre principio político esgrimieron los colonos norteamericanos para oponerse a impuestos como la Ley del Timbre («Stamp Act») o el arancel del té aprobados por Londres?",
    options: [
      "«Todo para el pueblo, pero sin el pueblo»",
      "«El rey reina por la gracia exclusiva de Dios»",
      "«Ningún impuesto sin representación» («No taxation without representation»), pues las Trece Colonias no tenían diputados en el Parlamento británico",
      "«Paz perpetua y comercio cerrado con Europa»"
    ],
    correctIndex: 2,
    explanation: "Los colonos invocaban la propia tradición constitucional inglesa: ningún súbdito podía ser obligado a pagar nuevos tributos si no habían sido aprobados por representantes elegidos por él."
  },
  {
    id: "3eso_his_072",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué político e intelectual ilustrado de Virginia fue el principal redactor de la Declaración de Independencia de los Estados Unidos (4 de julio de 1776)?",
    options: [
      "El rey Jorge III",
      "Maximilien Robespierre",
      "El marqués de Ensenada",
      "Thomas Jefferson"
    ],
    correctIndex: 3,
    explanation: "Thomas Jefferson plasmó en la Declaración de Independencia la filosofía ilustrada de Locke: todos los hombres nacen iguales y dotados de derechos inalienables a la vida, la libertad y la búsqueda de la felicidad."
  },
  {
    id: "3eso_his_073",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "short",
    question: "¿Con qué nombre se conoce el tratado de paz firmado en 1783 por el cual Gran Bretaña reconoció oficialmente la independencia de Estados Unidos (y, mediante acuerdos paralelos de ese año, devolvió Menorca y Florida a España)?",
    placeholder: "Tratado o Paz de...",
    answer: "Tratado de París",
    acceptedAnswers: ["tratado de paris", "paz de paris", "tratado de versalles", "paz de versalles", "paris", "versalles"],
    explanation: "Los acuerdos de paz de septiembre de 1783 (Tratado de París con EE. UU. y Tratados de Versalles con Francia y España) sellaron el nacimiento diplomático de Estados Unidos y permitieron a España recuperar Menorca y las Floridas."
  },
  {
    id: "3eso_his_074",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Cómo organizó el poder político y territorial la Constitución de los Estados Unidos de 1787?",
    options: [
      "Creó una república federal basada en la soberanía nacional y la separación de poderes entre un Presidente (ejecutivo), un Congreso bicameral (legislativo) y un Tribunal Supremo (judicial)",
      "Instauró una monarquía absoluta vitalicia bajo un rey norteamericano",
      "Suprimió el autogobierno de los trece estados para convertirlos en provincias de Francia",
      "Concentró todos los poderes en una única cámara nobiliaria hereditaria"
    ],
    correctIndex: 0,
    explanation: "La Constitución estadounidense combinó el federalismo (equilibrio entre el Gobierno federal y los Estados) con un sistema de frenos y contrapesos entre los tres poderes inspirados en Montesquieu."
  },
  {
    id: "3eso_his_075",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "A pesar de su carácter pionero y revolucionario, ¿qué importante contradicción social y política mantuvo inicialmente la nueva república estadounidense tras 1787?",
    options: [
      "Prohibió la libertad de prensa y cerró todas las universidades",
      "Excluyó del derecho al voto a las mujeres y a los varones sin propiedades, marginó a los pueblos indígenas y mantuvo legal la esclavitud de la población afroamericana en los estados del sur",
      "Obligó a todos los ciudadanos a pagar el diezmo a la Corona británica",
      "Impidió la creación de partidos políticos durante un siglo entero"
    ],
    correctIndex: 1,
    explanation: "La igualdad proclamada en 1776 se aplicó inicialmente solo a varones blancos propietarios; la abolición de la esclavitud (1865) y el sufragio femenino (1920) requirieron décadas de luchas posteriores."
  },
  {
    id: "3eso_his_076",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "short",
    question: "¿En qué año falleció sin descendencia el rey Carlos II «el Hechizado», extinguiendo la rama española de la Casa de Austria y desencadenando la crisis sucesoria que llevó a la Guerra de Sucesión?",
    placeholder: "Año (4 cifras)...",
    answer: "1700",
    acceptedAnswers: ["1700", "ano 1700", "en 1700"],
    explanation: "Carlos II murió el 1 de noviembre de 1700 tras nombrar heredero en su testamento a Felipe de Anjou (futuro Felipe V), nieto de Luis XIV de Francia."
  },
  {
    id: "3eso_his_077",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "Además de la cesión de Gibraltar y Menorca a Gran Bretaña, ¿qué territorios europeos de la antigua Monarquía Hispánica pasaron al Imperio austríaco (Casa de Habsburgo) tras Utrecht y Rastatt (1713–1714)?",
    options: [
      "Cataluña, Valencia y Aragón",
      "Canarias y las islas Baleares",
      "Los Países Bajos españoles (Flandes), el Milanesado, Nápoles y Cerdeña",
      "Los virreinatos americanos de Nueva España y Perú"
    ],
    correctIndex: 2,
    explanation: "Para evitar una hegemonía franco-española en Europa, los tratados de paz desmembraron las posesiones europeas de España en Flandes e Italia (pasando Sicilia a Saboya), mientras Felipe V conservó España y América."
  },
  {
    id: "3eso_his_078",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué decisiva victoria militar borbónica del 25 de abril de 1707 inclinó la Guerra de Sucesión en la península a favor de Felipe V y precedió a los primeros Decretos de Nueva Planta?",
    options: [
      "La batalla de Lepanto",
      "La batalla de Trafalgar",
      "La batalla de Waterloo",
      "La batalla de Almansa"
    ],
    correctIndex: 3,
    explanation: "La victoria del ejército franco-español en Almansa (Albacete) permitió a Felipe V ocupar los reinos de Valencia y Aragón y suprimir sus fueros tradicionales ese mismo año."
  },
  {
    id: "3eso_his_079",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "test",
    question: "¿Qué militar español, gobernador de la Luisiana, destacó en la Guerra de Independencia de Estados Unidos al derrotar a las fuerzas británicas en Mobile y Pensacola (1781), asegurando el suministro a los rebeldes?",
    options: [
      "Bernardo de Gálvez",
      "Gonzalo Fernández de Córdoba",
      "Álvaro de Bazán",
      "Hernán Cortés"
    ],
    correctIndex: 0,
    explanation: "Bernardo de Gálvez dirigió campañas decisivas en el golfo de México y el Misisipi que abrieron un segundo frente contra Gran Bretaña, siendo nombrado posteriormente Ciudadano Honorario de los Estados Unidos."
  },
  {
    id: "3eso_his_080",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_revoluciones_atlanticas",
    type: "short",
    question: "¿Qué dinastía real de origen francés accedió al trono de España con Felipe V tras la Guerra de Sucesión Española?",
    placeholder: "Nombre de la dinastía...",
    answer: "Borbón",
    acceptedAnswers: ["borbon", "borbones", "los borbones", "casa de borbon", "dinastia borbon", "dinastia borbonica"],
    explanation: "La Casa de Borbón sustituyó a los Austrias en 1700–1714 e introdujo un modelo de Estado centralizado, reformas administrativas (secretarios de Estado, intendentes) y una nueva política exterior."
  },
  {
    id: "3eso_his_081",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿En qué consistió el llamado «asiento de negros» otorgado a Gran Bretaña en el Tratado de Utrecht de 1713?",
    options: [
      "En un tratado para abolir inmediatamente la esclavitud en todo el océano Atlántico",
      "En el monopolio concedido a compañías británicas durante treinta años para introducir personas esclavizadas africanas en las colonias españolas de América",
      "En la cesión de las minas de carbón de Asturias a comerciantes holandeses",
      "En un permiso para pescar ballenas en las costas de Galicia"
    ],
    correctIndex: 1,
    explanation: "Junto con el «navío de permiso», el asiento de negros abrió la puerta a la penetración comercial británica (y al contrabando a gran escala) en el imperio español americano durante el siglo XVIII."
  },
  {
    id: "3eso_his_082",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué logró el innovador «sistema Norfolk» de rotación cuatrienal introducido en la agricultura británica del siglo XVIII?",
    options: [
      "Aumentar la superficie dejada en barbecho hasta dos tercios de cada finca",
      "Sustituir todos los cultivos europeos por café y azúcar tropical",
      "Eliminar el barbecho alternando cereales (trigo, cebada) con plantas forrajeras y tubérculos (trébol, nabos) que regeneraban el suelo y permitían criar más ganado",
      "Prohibir el uso de arados de hierro y abono orgánico"
    ],
    correctIndex: 2,
    explanation: "El sistema Norfolk multiplicó los rendimientos agrícolas y la cabaña ganadera (que a su vez producía más estiércol para abonar), constituyendo un pilar clave de la revolución agrícola británica."
  },
  {
    id: "3eso_his_083",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "short",
    question: "¿Qué influyente ministro de Hacienda de Luis XIV dio nombre al «colbertismo», la versión francesa más estricta del mercantilismo basada en aranceles proteccionistas y manufacturas reales?",
    placeholder: "Apellido (o nombre completo)...",
    answer: "Jean-Baptiste Colbert",
    acceptedAnswers: ["colbert", "jean baptiste colbert", "jean-baptiste colbert"],
    explanation: "Jean-Baptiste Colbert (1619–1683) fomentó las exportaciones de artículos de lujo, restringió las importaciones con altos aranceles y creó compañías comerciales estatales para acumular oro y plata en Francia."
  },
  {
    id: "3eso_his_084",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué consecuencias económicas y sociales tuvieron las leyes de cercamiento («Enclosure Acts») aprobadas por el Parlamento británico en el siglo XVIII?",
    options: [
      "Repartieron gratuitamente todas las tierras de los grandes propietarios entre los jornaleros",
      "Detuvieron el crecimiento de ciudades como Londres y Mánchester",
      "Eliminaron por completo la propiedad privada en el campo inglés",
      "Privatizaron y cercaron los campos abiertos y comunales, favoreciendo explotaciones más rentables y capitalistas pero empujando a miles de campesinos sin tierras hacia las ciudades"
    ],
    correctIndex: 3,
    explanation: "Los cercamientos estimularon la inversión en mejoras agrarias por parte de propietarios acomodados y crearon a la vez una abundante mano de obra asalariada disponible para las incipientes industrias urbanas."
  },
  {
    id: "3eso_his_085",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué expresó Adam Smith mediante su famosa metáfora de la «mano invisible» en «La riqueza de las naciones» (1776)?",
    options: [
      "Que en un mercado libre competitivo la búsqueda del beneficio propio por productores y consumidores coordina la oferta y la demanda generando prosperidad colectiva sin dirección estatal",
      "Que el monarca absoluto debe fijar en secreto todos los precios de los alimentos",
      "Que los gremios medievales son la única garantía de innovación tecnológica",
      "Que el comercio exterior debe prohibirse para proteger la agricultura nacional"
    ],
    correctIndex: 0,
    explanation: "La metáfora de la mano invisible constituye la base teórica del liberalismo económico clásico, defendiendo la iniciativa privada, la división del trabajo y la libre competencia."
  },
  {
    id: "3eso_his_086",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "short",
    question: "¿Qué conocida expresión francesa de dos palabras («dejad hacer»), acuñada por los fisiócratas y adoptada por el liberalismo económico, resume el principio de no intervención del Estado en la economía?",
    placeholder: "Dos palabras en francés...",
    answer: "Laissez faire",
    acceptedAnswers: ["laissez faire", "laissez-faire", "laissez faire laissez passer"],
    explanation: "«Laissez faire, laissez passer» («dejad hacer, dejad pasar») reclamaba eliminar las trabas gremiales, las aduanas interiores y los monopolios estatales que frenaban la actividad económica."
  },
  {
    id: "3eso_his_087",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿A qué ciudad portuaria andaluza trasladó Felipe V en 1717 la Casa de Contratación desde Sevilla (debido al cegamiento del Guadalquivir), convirtiéndola en capital del comercio americano hasta 1778?",
    options: [
      "Málaga",
      "Cádiz",
      "Almería",
      "Huelva"
    ],
    correctIndex: 1,
    explanation: "La bahía profunda y fortificada de Cádiz permitió atracar a los grandes galeones oceánicos y vivió un siglo XVIII de esplendor comercial y cosmopolita hasta la apertura de otros puertos españoles en 1778."
  },
  {
    id: "3eso_his_088",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Por qué surgieron en los siglos XVII y XVIII las grandes compañías comerciales privilegiadas por acciones, como la Compañía Holandesa de las Indias Orientales (VOC) o la Real Compañía Guipuzcoana de Caracas?",
    options: [
      "Para eliminar el uso del dinero en los puertos europeos",
      "Para impedir que los barcos europeos cruzaran el océano Atlántico",
      "Para reunir grandes capitales de múltiples inversores, repartir los elevados riesgos de los viajes transoceánicos y explotar en monopolio el comercio con territorios coloniales",
      "Para gestionar exclusivamente escuelas primarias rurales"
    ],
    correctIndex: 2,
    explanation: "Las compañías por acciones fueron un hito del capitalismo comercial moderno: financiaban flotas, fuertes y rutas hacia Asia o América repartiendo beneficios (dividendos) proporcionales a las acciones invertidas."
  },
  {
    id: "3eso_his_089",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "test",
    question: "¿Qué inventos textiles británicos del siglo XVIII —como la lanzadera volante de John Kay (1733) y la hiladora «Spinning Jenny» de James Hargreaves (1764)— anunciaron el tránsito hacia la Revolución Industrial?",
    options: [
      "Aparatos eléctricos alimentados con petróleo refinado",
      "Máquinas de coser digitales conectadas por satélite",
      "Herramientas de piedra tallada para trabajar la lana en los monasterios",
      "Innovaciones mecánicas que multiplicaron la velocidad de tejido e hilado del algodón, superando los límites del taller artesanal doméstico"
    ],
    correctIndex: 3,
    explanation: "El desequilibrio entre la mayor rapidez del tejido y la necesidad de hilo impulsó sucesivas máquinas hiladoras que, combinadas luego con la energía hidráulica y de vapor, dieron origen al sistema fabril."
  },
  {
    id: "3eso_his_090",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_economia_moderna",
    type: "short",
    question: "¿Qué tubérculo de origen americano (introducido en Europa desde el siglo XVI y difundido masivamente en el siglo XVIII junto con el maíz) resultó decisivo para reducir las hambrunas europeas por su alto rendimiento calórico?",
    placeholder: "Nombre del alimento...",
    answer: "Patata",
    acceptedAnswers: ["patata", "la patata", "papa", "la papa"],
    explanation: "Gracias a su resistencia a climas fríos y su elevada productividad por hectárea, la patata se convirtió en alimento básico de las clases populares europeas, favoreciendo el crecimiento demográfico del siglo XVIII."
  },
  {
    id: "3eso_his_091",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué hallazgo arqueológico ocurrido en Italia a mediados del siglo XVIII desencadenó en toda Europa el entusiasmo por la Antigüedad clásica que dio impulso al arte neoclásico?",
    options: [
      "Las excavaciones de las ciudades romanas de Pompeya y Herculano, sepultadas por la erupción del Vesubio en el año 79 d. C.",
      "El descubrimiento de la cueva paleolítica de Altamira en Cantabria",
      "La localización de la ciudad inca de Machu Picchu en los Andes",
      "El hallazgo de los guerreros de terracota de Xi'an en China"
    ],
    correctIndex: 0,
    explanation: "Impulsadas inicialmente por el futuro Carlos III cuando era rey de Nápoles, las excavaciones de Herculano (1738) y Pompeya (1748) inspiraron el regreso a la sobriedad, simetría y modelos grecorromanos."
  },
  {
    id: "3eso_his_092",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué rasgos estéticos definen al estilo Rococó (desarrollado en la primera mitad del siglo XVIII antes del Neoclasicismo)?",
    options: [
      "Austera monumentalidad en piedra desnuda sin adornos y temática exclusivamente bélica",
      "Decoración exuberante de curvas asimétricas (rocalla), colores pastel, espejos y escenas galantes y frívolas destinadas a interiores aristocráticos",
      "Arcos apuntados, bóvedas de crucería y grandes vidrieras religiosas medievales",
      "Formas geométricas abstractas pintadas únicamente en blanco y negro"
    ],
    correctIndex: 1,
    explanation: "El Rococó (con pintores como Watteau, Boucher o Fragonard) reflejó el gusto refinado y hedonista de la aristocracia cortesana, antes de que los ilustrados impusieran la sobriedad racional del Neoclasicismo."
  },
  {
    id: "3eso_his_093",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "short",
    question: "¿Qué escultor italiano es considerado la máxima figura de la escultura neoclásica europea gracias a obras en mármol blanco de gran delicadeza como «Psique reanimada por el beso del Amor» y «Paulina Bonaparte»?",
    placeholder: "Nombre y apellido...",
    answer: "Antonio Canova",
    acceptedAnswers: ["antonio canova", "canova"],
    explanation: "Antonio Canova (1757–1822) encarnó el ideal neoclásico de belleza serena, equilibrio compositivo y perfección técnica inspirado en la estatuaria griega clásica."
  },
  {
    id: "3eso_his_094",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué célebre trío de fuentes monumentales de temática mitológica —proyectadas por el arquitecto Ventura Rodríguez bajo Carlos III— embellece el Paseo del Prado de Madrid?",
    options: [
      "Las fuentes de Trevi, del Tritón y de los Cuatro Ríos",
      "Las fuentes de los Leones, de la Fama y del Ángel Caído",
      "Las fuentes de Cibeles, Neptuno y Apolo",
      "Las fuentes de Hércules, Zeus y Atenea"
    ],
    correctIndex: 2,
    explanation: "Diseñadas dentro de la gran reforma ilustrada del Salón del Prado, las fuentes de Cibeles, Neptuno y Apolo convirtieron el bulevar madrileño en uno de los conjuntos neoclásicos más admirados de Europa."
  },
  {
    id: "3eso_his_095",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué institución científica de la Ilustración trasladó Carlos III en 1781 al Paseo del Prado (diseñada por Francesco Sabatini y Juan de Villanueva) para estudiar plantas peninsulares y americanas?",
    options: [
      "La Escuela de Traductores de Toledo",
      "La Casa de Contratación de Indias",
      "El Archivo General de Simancas",
      "El Real Jardín Botánico de Madrid"
    ],
    correctIndex: 3,
    explanation: "Junto al edificio del futuro Museo del Prado (Gabinete de Historia Natural) y el Real Observatorio Astronómico, el Real Jardín Botánico formó la llamada «Colina de las Ciencias» de Madrid."
  },
  {
    id: "3eso_his_096",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "short",
    question: "¿Cómo se titula la estremecedora serie de 82 grabados realizada por Francisco de Goya entre 1810 y 1815 donde testimonió sin idealización la brutalidad, el hambre y las víctimas de la Guerra de la Independencia?",
    placeholder: "Título de la serie...",
    answer: "Los desastres de la guerra",
    acceptedAnswers: ["los desastres de la guerra", "desastres de la guerra"],
    explanation: "En «Los desastres de la guerra» Goya rompió con la glorificación heroica tradicional de las batallas, actuando como un moderno reportero gráfico que denuncia el sufrimiento humano y la irracionalidad bélica."
  },
  {
    id: "3eso_his_097",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué dos grandes cuadros históricos pintó Francisco de Goya en 1814 para rememorar el levantamiento madrileño y la represión francesa de 1808, conservados en el Museo del Prado?",
    options: [
      "«La carga de los mamelucos (El dos de mayo de 1808)» y «Los fusilamientos en la montaña del Príncipe Pío (El tres de mayo de 1808)»",
      "«Las Meninas» y «La rendición de Breda»",
      "«El juramento de los Horacios» y «La muerte de Marat»",
      "«La maja vestida» y «La maja desnuda»"
    ],
    correctIndex: 0,
    explanation: "En «El tres de mayo», el foco de luz sobre el hombre de camisa blanca con los brazos abiertos frente al pelotón sin rostro se convirtió en uno de los iconos universales contra la opresión."
  },
  {
    id: "3eso_his_098",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué caracteriza a los «cartones para tapices» (como «El quitasol», «La gallina ciega» o «La pradera de San Isidro») que pintó Goya en su primera etapa madrileña para la Real Fábrica de Tapices de Santa Bárbara?",
    options: [
      "Una paleta casi exclusivamente negra y gris cargada de pesadillas monstruosas",
      "Escenas costumbristas al aire libre llenas de luz, colores vibrantes y dinamismo que retratan las fiestas, juegos y tipos populares de Madrid",
      "Retratos solemnes y oscuros de reyes medievales con armadura",
      "Planos arquitectónicos técnicos para construir puentes de piedra"
    ],
    correctIndex: 1,
    explanation: "Destinados a servir de modelo a los tejedores de los tapices que decoraban los palacios reales (El Pardo, El Escorial), estos lienzos muestran la faceta más alegre, rococó y luminosa de Goya."
  },
  {
    id: "3eso_his_099",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "test",
    question: "¿Qué monumento arquitectónico europeo —al igual que la Puerta de Brandeburgo en Berlín o el Museo del Prado en Madrid— ejemplifica el uso neoclásico de pórticos con columnas clásicas, frontón triangular y cúpula simétrica?",
    options: [
      "La Catedral gótica de León",
      "La Sagrada Familia de Barcelona",
      "El Panteón de París (diseñado por Jacques-Germain Soufflot)",
      "El Monasterio románico de Santo Domingo de Silos"
    ],
    correctIndex: 2,
    explanation: "La arquitectura neoclásica recuperó la claridad estructural y los órdenes clásicos de Grecia y Roma para edificios civiles y conmemorativos como museos, parlamentos, puertas triunfales y panteones."
  },
  {
    id: "3eso_his_100",
    courseId: "3eso",
    subjectId: "historia",
    topicId: "his3_patrimonio",
    type: "short",
    question: "¿Con qué nombre popular se conocía la casa de campo junto al río Manzanares en Madrid en cuyos muros pintó un Goya anciano y sordo sus sobrecogedoras «Pinturas negras» (como «Saturno devorando a su hijo»)?",
    placeholder: "Nombre de la finca...",
    answer: "La Quinta del Sordo",
    acceptedAnswers: ["la quinta del sordo", "quinta del sordo"],
    explanation: "Goya pintó directamente al óleo sobre el yeso de las paredes de la Quinta del Sordo entre 1819 y 1823; décadas después las pinturas fueron trasladadas a lienzo y hoy se exhiben en el Museo del Prado."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · BIOLOGÍA Y GEOLOGÍA — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_bg_051",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Qué función desempeñan los lisosomas en el interior de las células humanas?",
    options: [
      "Contienen enzimas digestivas que degradan partículas nutritivas, microorganismos invasores y orgánulos envejecidos (digestión celular)",
      "Almacenan el material genético hereditario de la célula",
      "Realizan la fotosíntesis para fabricar glucosa a partir de luz solar",
      "Transmiten impulsos eléctricos a través de la sangre"
    ],
    correctIndex: 0,
    explanation: "Los lisosomas son vesículas membranosas originadas en el aparato de Golgi cargadas de enzimas hidrolíticas que actúan como el sistema de digestión y reciclaje celular."
  },
  {
    id: "3eso_bg_052",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿En qué se diferencian estructural y funcionalmente el retículo endoplasmático rugoso (RER) y el retículo endoplasmático liso (REL)?",
    options: [
      "El RER carece de membranas y el REL contiene el ADN celular",
      "El RER presenta ribosomas adheridos y participa en la síntesis y transporte de proteínas, mientras que el REL carece de ribosomas y sintetiza lípidos y elimina sustancias tóxicas",
      "El RER solo existe en las bacterias y el REL solo en las plantas",
      "Ambos tienen ribosomas y su única función es generar ATP mediante respiración celular"
    ],
    correctIndex: 1,
    explanation: "La presencia de ribosomas da al RER su aspecto granuloso al microscopio electrónico y lo especializa en la fabricación de proteínas, mientras el REL produce lípidos de membrana y colabora en la detoxificación celular."
  },
  {
    id: "3eso_bg_053",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "short",
    question: "¿Cómo se denomina la fina envoltura semipermeable formada por una bicapa de lípidos y proteínas que rodea todas las células humanas y controla de manera selectiva la entrada y salida de sustancias?",
    placeholder: "Dos palabras...",
    answer: "Membrana plasmática",
    acceptedAnswers: ["membrana plasmatica", "membrana celular", "la membrana plasmatica", "la membrana celular", "membrana"],
    explanation: "La membrana plasmática separa el interior celular del medio externo, recibe señales químicas mediante receptores proteicos y regula el transporte de nutrientes y desechos."
  },
  {
    id: "3eso_bg_054",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Qué diferencia existe entre el tejido epitelial de revestimiento y el tejido epitelial glandular?",
    options: [
      "El de revestimiento conduce impulsos nerviosos y el glandular contrae las extremidades",
      "El de revestimiento posee gran cantidad de sustancia intercelular líquida y el glandular es duro como el hueso",
      "El de revestimiento tapiza la superficie externa del cuerpo y las cavidades internas con función protectora o absorbente, mientras el glandular está especializado en fabricar y segregar sustancias",
      "Solo existe epitelio glandular en el esqueleto humano"
    ],
    correctIndex: 2,
    explanation: "Los tejidos epiteliales se componen de células muy juntas casi sin matriz extracelular; pueden revestir (epidermis, mucosas digestivas) o formar glándulas exocrinas y endocrinas."
  },
  {
    id: "3eso_bg_055",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "Dentro de la gran familia de los tejidos conectivos (conjuntivo, cartilaginoso, óseo, sanguíneo y adiposo), ¿qué función principal cumple el tejido adiposo?",
    options: [
      "Conducir oxígeno desde los pulmones hacia las neuronas",
      "Formar las articulaciones rígidas del cráneo",
      "Producir contracciones musculares voluntarias rápidas",
      "Almacenar lípidos en sus células (adipocitos) como reserva energética, aislante térmico y amortiguador protector de órganos"
    ],
    correctIndex: 3,
    explanation: "El tejido adiposo acumula gotas de grasa en el interior de los adipocitos bajo la piel y alrededor de órganos internos, protegiéndolos de golpes y del frío."
  },
  {
    id: "3eso_bg_056",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "short",
    question: "¿Cómo se llama el tipo específico de tejido muscular estriado de contracción rápida e involuntaria que forma exclusivamente las paredes del corazón?",
    placeholder: "Tejido muscular...",
    answer: "Tejido muscular cardíaco",
    acceptedAnswers: ["tejido muscular cardiaco", "muscular cardiaco", "cardiaco", "miocardio", "tejido cardiaco"],
    explanation: "El tejido muscular cardíaco (miocardio) combina las estrías características del músculo esquelético con un control involuntario y rítmico que late sin descanso durante toda la vida."
  },
  {
    id: "3eso_bg_057",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "¿Qué papel desempeña el núcleo de una célula eucariota humana?",
    options: [
      "Protege el material genético (ADN) en su interior y dirige el funcionamiento celular y la transmisión de la información hereditaria",
      "Destruye los glóbulos rojos envejecidos del torrente sanguíneo",
      "Fabrica directamente los lípidos de reserva sin intervención del ADN",
      "Bombea agua hacia el exterior de los riñones"
    ],
    correctIndex: 0,
    explanation: "Rodeado por una doble membrana con poros nucleares, el núcleo contiene la cromatina (ADN asociado a proteínas) y el nucléolo, donde se forman las subunidades ribosómicas."
  },
  {
    id: "3eso_bg_058",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "test",
    question: "De los cuatro grandes determinantes de la salud descritos en salud pública (factores biológicos/genéticos, medio ambiente, sistema sanitario y estilo de vida), ¿cuál depende directamente de nuestras decisiones diarias y tiene mayor peso en la prevención de enfermedades crónicas?",
    options: [
      "Exclusivamente la herencia genética recibida al nacer",
      "El estilo de vida (alimentación equilibrada, actividad física regular, descanso adecuado y evitar tabaco, alcohol y otras drogas)",
      "La altura sobre el nivel del mar de la localidad donde se nace",
      "El grupo sanguíneo heredado de los progenitores"
    ],
    correctIndex: 1,
    explanation: "Aunque los cuatro factores influyen en nuestra salud, los hábitos saludables cotidianos constituyen el principal factor modificable para prevenir enfermedades cardiovasculares, metabólicas y respiratorias."
  },
  {
    id: "3eso_bg_059",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_celula_tejidos",
    type: "short",
    question: "¿Qué estructura exclusiva de las células animales —formada por una pareja de cilindros perpendiculares de microtúbulos— organiza el huso mitótico que reparte los cromosomas durante la división celular?",
    placeholder: "Una palabra...",
    answer: "Centrosoma",
    acceptedAnswers: ["centrosoma", "centriolos", "centriolo", "el centrosoma", "los centriolos"],
    explanation: "El centrosoma (con sus dos centriolos) dirige la organización del citoesqueleto, la formación de cilios y flagelos y la correcta separación de los cromosomas al dividirse la célula."
  },
  {
    id: "3eso_bg_060",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Por qué las vitaminas y las sales minerales son nutrientes imprescindibles en nuestra dieta diaria a pesar de que NO aportan calorías?",
    options: [
      "Porque sustituyen completamente a las proteínas en la formación de los músculos",
      "Porque son la principal fuente de energía rápida durante una carrera de velocidad",
      "Porque desempeñan funciones reguladoras (y estructurales en el caso de minerales como el calcio) esenciales para las reacciones químicas del metabolismo y la salud de tejidos y defensas",
      "Porque el cuerpo humano puede fabricar por sí solo todas las vitaminas sin ingerir alimentos"
    ],
    correctIndex: 2,
    explanation: "Las vitaminas y sales minerales no suministran energía, pero su carencia provoca enfermedades carenciales graves (como el escorbuto por falta de vitamina C o la anemia ferropénica por falta de hierro)."
  },
  {
    id: "3eso_bg_061",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Qué representa la «tasa de metabolismo basal» (TMB) de una persona?",
    options: [
      "El gasto calórico máximo alcanzado durante un maratón",
      "La cantidad total de agua que bebe una persona en un mes",
      "El porcentaje de grasas saturadas presentes en un alimento procesado",
      "La energía mínima diaria que consume el organismo en reposo absoluto y temperatura neutra únicamente para mantener sus funciones vitales (respiración, latido cardíaco, temperatura corporal)"
    ],
    correctIndex: 3,
    explanation: "El metabolismo basal varía según la edad, el sexo, la talla, la masa muscular y la temperatura ambiental, y supone normalmente más de la mitad del gasto energético diario total."
  },
  {
    id: "3eso_bg_062",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "short",
    question: "¿Qué enzima digestiva presente en la saliva comienza ya en la boca la digestión química del almidón transformándolo en azúcares más sencillos?",
    placeholder: "Nombre de la enzima...",
    answer: "Amilasa salival",
    acceptedAnswers: ["amilasa", "amilasa salival", "ptialina", "la amilasa", "la ptialina"],
    explanation: "Mientras la masticación realiza la digestión mecánica en la boca, la amilasa salival (ptialina) hidroliza parte del almidón en maltosa al formar el bolo alimenticio."
  },
  {
    id: "3eso_bg_063",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Qué doble función digestiva desempeña el jugo pancreático vertido por el páncreas en el duodeno?",
    options: [
      "Neutraliza la fuerte acidez del quimo gástrico gracias al bicarbonato y aporta enzimas (amilasa, lipasa, tripsina) que completan la digestión de glúcidos, lípidos y proteínas",
      "Almacena la bilis sobrante y forma directamente las heces fecales",
      "Produce ácido clorhídrico concentrado para endurecer los dientes",
      "Absorbe el oxígeno del aire hacia los capilares pulmonares"
    ],
    correctIndex: 0,
    explanation: "El páncreas es una glándula mixta: su porción exocrina fabrica el jugo pancreático fundamental para la digestión química en el intestino delgado, y su porción endocrina produce insulina y glucagón."
  },
  {
    id: "3eso_bg_064",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Qué funciones principales realiza el intestino grueso (colon) en la etapa final del proceso digestivo?",
    options: [
      "Tritura los alimentos sólidos con jugos ácidos y los devuelve al esófago",
      "Absorbe la mayor parte del agua y sales minerales restantes, compacta los residuos formando las heces y alberga la microbiota intestinal que sintetiza vitaminas como la K",
      "Fabrica la bilis y la almacena dentro del apéndice",
      "Realiza la absorción del 95 % de los aminoácidos y ácidos grasos"
    ],
    correctIndex: 1,
    explanation: "El colon recupera agua y electrolitos evitando la deshidratación y aloja miles de millones de bacterias simbiontes beneficiosas que fermentan la fibra vegetal y protegen frente a patógenos."
  },
  {
    id: "3eso_bg_065",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿Cómo se diferencian la anorexia nerviosa y la bulimia nerviosa, ambos trastornos graves de la conducta alimentaria (TCA)?",
    options: [
      "La anorexia es una alergia al gluten y la bulimia una intoxicación por sal",
      "Ninguna de las dos tiene relación con la imagen corporal ni requiere ayuda médica",
      "La anorexia se caracteriza por un miedo intenso a ganar peso y restricción extrema de la ingesta con distorsión corporal, mientras la bulimia alterna episodios de atracones incontrolados con conductas compensatorias (como vómitos provocados)",
      "Son dos tipos de dietas deportivas recomendadas para adolescentes"
    ],
    correctIndex: 2,
    explanation: "Los TCA son enfermedades complejas de origen psicológico, social y biológico que ponen en peligro la vida; detectarlos precozmente y acudir a profesionales sanitarios resulta esencial para la recuperación."
  },
  {
    id: "3eso_bg_066",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "short",
    question: "¿Cómo se llama la lengüeta cartilaginosa situada en la entrada de la laringe que se cierra automáticamente al tragar para impedir que el alimento pase a la tráquea y provocar un atragantamiento?",
    placeholder: "Una palabra...",
    answer: "Epiglotis",
    acceptedAnswers: ["epiglotis", "la epiglotis"],
    explanation: "Dado que la faringe es un conducto compartido por los aparatos digestivo y respiratorio, la epiglotis actúa como compuerta que desvía el bolo alimenticio hacia el esófago durante la deglución."
  },
  {
    id: "3eso_bg_067",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_digestivo_alimentacion",
    type: "test",
    question: "¿En qué consiste la técnica de conservación alimentaria denominada «pasteurización» (empleada habitualmente en leche fresca y zumos)?",
    options: [
      "Congelar el alimento a −80 °C durante varias semanas",
      "Sumergir el alimento en grandes cantidades de sal gruesa y vinagre",
      "Hervir el alimento durante dos horas hasta evaporar toda su agua",
      "Calentar el alimento brevemente a temperaturas entre 65 °C y 80 °C y enfriarlo rápido para destruir la mayoría de microorganismos patógenos conservando su sabor y nutrientes"
    ],
    correctIndex: 3,
    explanation: "A diferencia de la esterilización UHT (que supera los 135 °C y permite conservar el envase fuera de la nevera), la leche pasteurizada elimina patógenos manteniendo mejor las propiedades originales pero requiere refrigeración."
  },
  {
    id: "3eso_bg_068",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Por qué es más saludable inhalar el aire por las fosas nasales que hacerlo habitualmente por la boca?",
    options: [
      "Porque las fosas nasales filtran el polvo y microorganismos mediante pelos y mucosidad, humedecen el aire y lo calientan gracias a su rica red de capilares sanguíneos",
      "Porque la boca no conecta en absoluto con la faringe ni con la tráquea",
      "Porque las fosas nasales producen oxígeno adicional a partir del nitrógeno",
      "Porque respirar por la nariz impide que el diafragma se contraiga"
    ],
    correctIndex: 0,
    explanation: "Acondicionar el aire en las cavidades nasales (pituitaria roja) evita que el aire frío, seco y sucio irrite la tráquea, los bronquios y los delicados alvéolos pulmonares."
  },
  {
    id: "3eso_bg_069",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "Durante el ciclo cardíaco, ¿qué significan los términos «sístole» y «diástole» y cuál es la misión de las válvulas cardíacas?",
    options: [
      "La sístole es el llenado pasivo del corazón y la diástole es la contracción brusca que impulsa la sangre",
      "La sístole es la contracción muscular que impulsa la sangre, la diástole es la relajación en que se llenan las cavidades y las válvulas aseguran que la sangre circule en un único sentido sin retroceder",
      "Las válvulas cardíacas bombean la sangre hacia las venas mientras el miocardio permanece quieto",
      "Sístole y diástole son los nombres de las dos aurículas superiores del corazón"
    ],
    correctIndex: 1,
    explanation: "Los dos ruidos característicos del latido cardíaco se deben precisamente al cierre coordinado de las válvulas auriculoventriculares (tricúspide y mitral) y de las válvulas sigmoideas (pulmonar y aórtica)."
  },
  {
    id: "3eso_bg_070",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "short",
    question: "¿Cómo se llama la arteria más grande y elástica del cuerpo humano, que nace directamente en el ventrículo izquierdo del corazón para distribuir sangre oxigenada a todo el organismo?",
    placeholder: "Nombre de la arteria...",
    answer: "Aorta",
    acceptedAnswers: ["aorta", "arteria aorta", "la aorta", "la arteria aorta"],
    explanation: "La arteria aorta soporta la máxima presión sanguínea al recibir la sangre impulsada por la potente contracción del ventrículo izquierdo, ramificándose luego hacia la cabeza, extremidades y vísceras."
  },
  {
    id: "3eso_bg_071",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Qué conjunto de funciones cumple el sistema linfático humano en colaboración con el aparato circulatorio?",
    options: [
      "Bombear oxígeno desde los pulmones hacia los músculos y filtrar la orina",
      "Fabricar glóbulos rojos en los vasos sanguíneos de la piel",
      "Drenar el exceso de líquido intersticial devolviéndolo a la sangre, transportar grasas absorbidas en el intestino y madurar y activar defensas inmunitarias en los ganglios linfáticos",
      "Segregar jugos gástricos e insulina en el estómago"
    ],
    correctIndex: 2,
    explanation: "La linfa circula lentamente por los vasos linfáticos hacia las venas subclavias evitando edemas, absorbe lípidos intestinales y filtra patógenos a través de los ganglios cargados de linfocitos."
  },
  {
    id: "3eso_bg_072",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Qué tres procesos secuenciales ocurren en la nefrona renal para depurar la sangre y formar la orina definitiva?",
    options: [
      "Masticación, emulsión y deglución",
      "Inspiración, hematosis y espiración",
      "Sístole auricular, sístole ventricular y coagulación",
      "Filtración glomerular (en la cápsula de Bowman), reabsorción tubular (recuperación de agua, glucosa y sales útiles) y secreción tubular (paso de desechos adicionales al túbulo)"
    ],
    correctIndex: 3,
    explanation: "Cada día los riñones filtran unos 180 litros de plasma en los glomérulos, pero la reabsorción recupera alrededor del 99 % del agua y los nutrientes útiles, excretando finalmente ~1,5 litros de orina rica en urea."
  },
  {
    id: "3eso_bg_073",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "short",
    question: "¿Cómo se denominan los dos finos conductos musculares que salen de los riñones y conducen la orina hasta la vejiga urinaria (no los confundas con el conducto final de salida al exterior)?",
    placeholder: "Una palabra (plural)...",
    answer: "Uréteres",
    acceptedAnswers: ["ureteres", "los ureteres", "ureter"],
    explanation: "Los dos uréteres llevan la orina desde la pelvis renal hasta la vejiga mediante movimientos peristálticos; posteriormente, un único conducto llamado uretra la expulsa al exterior."
  },
  {
    id: "3eso_bg_074",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "test",
    question: "¿Qué recorrido exacto sigue la sangre en la circulación mayor o sistémica?",
    options: [
      "Sale del ventrículo izquierdo por la arteria aorta cargada de oxígeno, llega a todos los órganos y tejidos donde intercambia gases y nutrientes, y regresa pobre en oxígeno por las venas cavas hasta la aurícula derecha",
      "Sale del ventrículo derecho por la arteria pulmonar hasta los pulmones y vuelve a la aurícula izquierda",
      "Circula únicamente entre el estómago y el hígado sin pasar por el corazón",
      "Sale de la aurícula izquierda por las venas cavas y regresa al ventrículo derecho por la aorta"
    ],
    correctIndex: 0,
    explanation: "La circulación mayor abastece de oxígeno y nutrientes a todas las células del cuerpo; por tener que vencer mayor distancia y resistencia, la pared muscular del ventrículo izquierdo es la más gruesa del corazón."
  },
  {
    id: "3eso_bg_075",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_respiratorio_circulatorio",
    type: "short",
    question: "¿Cómo se llama el músculo plano con forma de cúpula situado bajo los pulmones —separando el tórax del abdomen— cuya contracción hace descender su base para permitir la entrada de aire en la inspiración?",
    placeholder: "Una palabra...",
    answer: "Diafragma",
    acceptedAnswers: ["diafragma", "el diafragma"],
    explanation: "Al contraerse el diafragma (y los músculos intercostales externos), aumenta el volumen de la caja torácica y baja la presión intrapulmonar, provocando la entrada pasiva de aire hacia los pulmones."
  },
  {
    id: "3eso_bg_076",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Qué diferencia fundamental existe entre un acto voluntario (como levantar la mano en clase) y un acto reflejo (como retirar la mano al instante tras tocar una sartén hirviendo)?",
    options: [
      "Los actos reflejos siempre son más lentos porque pasan por varios órganos endocrinos",
      "Los actos voluntarios se elaboran conscientemente en la corteza cerebral, mientras que los actos reflejos son respuestas rápidas, involuntarias y protectoras coordinadas directamente por la médula espinal",
      "Los actos voluntarios los controla únicamente el cerebelo y los reflejos el estómago",
      "En los actos reflejos no intervienen neuronas sensitivas ni motoras"
    ],
    correctIndex: 1,
    explanation: "En el arco reflejo medular, la señal viaja del receptor a la médula espinal y regresa al músculo sin esperar al procesamiento consciente del cerebro, ahorrando fracciones de segundo cruciales para evitar lesiones."
  },
  {
    id: "3eso_bg_077",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Por qué una lesión grave en el bulbo raquídeo (en la base del encéfalo) resulta mortal de forma inmediata?",
    options: [
      "Porque el bulbo raquídeo almacena exclusivamente la memoria musical",
      "Porque fabrica los glóbulos blancos de la sangre",
      "Porque controla funciones vegetativas vitales involuntarias como la frecuencia respiratoria, el latido cardíaco, la presión sanguínea y reflejos como la deglución",
      "Porque es el único lugar donde se sintetiza la vitamina D"
    ],
    correctIndex: 2,
    explanation: "El bulbo raquídeo conecta el encéfalo con la médula espinal y aloja los centros nerviosos automáticos que mantienen el corazón latiendo y los pulmones respirando incluso mientras dormimos."
  },
  {
    id: "3eso_bg_078",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "short",
    question: "¿Qué hormona —segregada rápidamente por las glándulas suprarrenales ante una situación de peligro, susto o estrés intenso— acelera el pulso, dilata las pupilas y los bronquios y prepara al cuerpo para la acción?",
    placeholder: "Nombre de la hormona...",
    answer: "Adrenalina",
    acceptedAnswers: ["adrenalina", "la adrenalina", "epinefrina", "la epinefrina"],
    explanation: "La adrenalina (epinefrina) moviliza glucosa hacia la sangre y redirige el flujo sanguíneo hacia los músculos esqueléticos para afrontar la respuesta fisiológica de alerta («lucha o huida»)."
  },
  {
    id: "3eso_bg_079",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Por qué se denomina a la hipófisis (o glándula pituitaria), situada en la base del encéfalo bajo el hipotálamo, la «glándula maestra» del sistema endocrino?",
    options: [
      "Porque es el órgano más pesado y voluminoso del abdomen",
      "Porque produce enzimas digestivas para el intestino delgado",
      "Porque sustituye por completo al sistema nervioso durante el sueño",
      "Porque además de segregar hormonas directas (como la del crecimiento), libera hormonas tróficas que regulan la actividad de otras glándulas endocrinas (tiroides, suprarrenales y gónadas)"
    ],
    correctIndex: 3,
    explanation: "El eje hipotálamo-hipófisis constituye el puente fundamental entre el sistema nervioso y el sistema endocrino, coordinando el crecimiento, el metabolismo y la reproducción."
  },
  {
    id: "3eso_bg_080",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Qué ocurre ópticamente en un ojo con miopía y con qué tipo de lentes se corrige este defecto visual?",
    options: [
      "El globo ocular es demasiado largo (o el cristalino enfoca en exceso), las imágenes de objetos lejanos se forman delante de la retina y se corrige con lentes divergentes (cóncavas)",
      "Las imágenes se forman detrás de la retina y se corrige únicamente con antibióticos",
      "El cristalino se vuelve completamente opaco y se corrige con lentes convergentes",
      "No existen conos en la retina y se corrige con lentes de colores"
    ],
    correctIndex: 0,
    explanation: "En la miopía la visión cercana es nítida pero los objetos distantes se ven borrosos; las lentes divergentes separan ligeramente los rayos luminosos para desplazar el foco exactamente sobre la retina."
  },
  {
    id: "3eso_bg_081",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "short",
    question: "¿Cómo se llaman las bandas resistentes de tejido conjuntivo fibroso que unen unos huesos con otros en las articulaciones para estabilizarlas (y cuya distensión o rotura origina un esguince)?",
    placeholder: "Una palabra (plural)...",
    answer: "Ligamentos",
    acceptedAnswers: ["ligamentos", "los ligamentos", "ligamento"],
    explanation: "A diferencia de los tendones (que conectan músculo con hueso), los ligamentos enlazan hueso con hueso limitando movimientos anormales que podrían provocar una luxación."
  },
  {
    id: "3eso_bg_082",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Por qué muchos músculos esqueléticos trabajan por parejas como «músculos antagonistas» (por ejemplo, el bíceps y el tríceps del brazo)?",
    options: [
      "Porque un músculo siempre permanece inactivo toda la vida como repuesto",
      "Porque las fibras musculares solo pueden tirar al contraerse y no empujar, de modo que un músculo flexiona la articulación mientras su antagonista se relaja y la extiende al contraerse él",
      "Porque uno pertenece al sistema nervioso y el otro al sistema digestivo",
      "Porque ambos se contraen siempre al mismo tiempo para impedir el movimiento"
    ],
    correctIndex: 1,
    explanation: "Al flexionar el codo, el bíceps se contrae y el tríceps se relaja; al extender el brazo ocurre lo inverso, permitiendo movimientos precisos y reversibles sobre las palancas óseas."
  },
  {
    id: "3eso_bg_083",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "test",
    question: "¿Cómo se complementan las dos ramas del sistema nervioso autónomo (simpático y parasimpático) en el control involuntario de nuestras vísceras?",
    options: [
      "El simpático mueve voluntariamente los dedos y el parasimpático controla la vista",
      "Ambos producen exactamente el mismo efecto acelerador sobre todos los órganos",
      "El simpático prepara al organismo para situaciones de actividad, alerta o estrés (acelera el corazón, frena la digestión), mientras el parasimpático favorece el reposo, el ahorro de energía y la digestión",
      "El simpático solo funciona durante el sueño y el parasimpático solo al correr"
    ],
    correctIndex: 2,
    explanation: "El equilibrio dinámico entre las señales simpáticas y parasimpáticas ajusta continuamente el latido cardíaco, el diámetro pupilar, la respiración y la actividad digestiva a las demandas del momento."
  },
  {
    id: "3eso_bg_084",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_relacion",
    type: "short",
    question: "¿Qué glándula endocrina con forma de mariposa, situada en la parte anterior del cuello rodeando la tráquea, segrega la tiroxina (hormona rica en yodo que regula el metabolismo celular)?",
    placeholder: "Nombre de la glándula...",
    answer: "Tiroides",
    acceptedAnswers: ["tiroides", "glandula tiroides", "la tiroides", "la glandula tiroides"],
    explanation: "La glándula tiroides regula la velocidad a la que las células consumen energía y participan en el desarrollo; alteraciones en su función originan hipotiroidismo o hipertiroidismo."
  },
  {
    id: "3eso_bg_085",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Cómo protegen las vacunas a una persona frente a futuras infecciones graves (inmunidad artificial activa)?",
    options: [
      "Destruyendo directamente las bacterias como si fueran antibióticos instantáneos",
      "Reemplazando temporalmente la piel por una capa impermeable",
      "Eliminando todos los glóbulos blancos de la sangre para evitar la fiebre",
      "Introduciendo antígenos inofensivos (microorganismos muertos, atenuados o fragmentos suyos) que entrenan al sistema inmunitario para generar anticuerpos y células de memoria sin padecer la enfermedad"
    ],
    correctIndex: 3,
    explanation: "Gracias a la memoria inmunológica inducida por la vacunación, si el patógeno real entra más tarde en el cuerpo, la respuesta defensiva es tan rápida y potente que bloquea la infección."
  },
  {
    id: "3eso_bg_086",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Qué elementos forman parte de las barreras defensivas primarias (externas e inespecíficas) que impiden la entrada de microorganismos al cuerpo humano?",
    options: [
      "La piel intacta, las mucosas con cilios, las secreciones ácidas del estómago, el sudor, las lágrimas con lisozima y la microbiota protectora",
      "Únicamente los anticuerpos producidos por los linfocitos B",
      "Los glóbulos rojos, las plaquetas y el plasma sanguíneo",
      "Los tendones, los cartílagos y la médula ósea amarilla"
    ],
    correctIndex: 0,
    explanation: "Las barreras primarias constituyen una muralla física, química y biológica que actúa por igual frente a cualquier patógeno antes de que logre invadir los tejidos internos."
  },
  {
    id: "3eso_bg_087",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "short",
    question: "¿Qué hormona sexual masculina, sintetizada principalmente en los testículos, estimula la producción de espermatozoides y el desarrollo de los caracteres sexuales secundarios masculinos en la pubertad?",
    placeholder: "Nombre de la hormona...",
    answer: "Testosterona",
    acceptedAnswers: ["testosterona", "la testosterona"],
    explanation: "La testosterona promueve durante la pubertad el engrosamiento de la voz, el aumento de masa muscular, el crecimiento del vello facial y corporal y la maduración de los órganos reproductores masculinos."
  },
  {
    id: "3eso_bg_088",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "En un ciclo menstrual regular de 28 días, ¿qué acontecimiento central sucede aproximadamente hacia el día 14?",
    options: [
      "La expulsión del endometrio uterino en forma de menstruación",
      "La ovulación: un ovario libera un óvulo maduro hacia la trompa de Falopio, abriendo el periodo de máxima fertilidad",
      "El nacimiento completo del feto tras nueve meses de gestación",
      "El descenso inmediato a cero de todas las hormonas hipofisarias"
    ],
    correctIndex: 1,
    explanation: "Tras la ovulación (alrededor del día 14), el cuerpo lúteo segrega progesterona para mantener engrosado el endometrio; si no hay fecundación, este se desprende catorce días después iniciando una nueva menstruación."
  },
  {
    id: "3eso_bg_089",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿Qué diferencia técnica distingue la inseminación artificial de la fecundación in vitro (FIV) en reproducción asistida?",
    options: [
      "En la inseminación artificial no intervienen espermatozoides",
      "En la fecundación in vitro el embarazo entero transcurre fuera del cuerpo humano",
      "En la inseminación artificial los espermatozoides seleccionados se depositan dentro del útero para que la fecundación ocurra internamente, mientras en la FIV la fecundación se realiza en el laboratorio y luego se transfiere el embrión al útero",
      "Ambas técnicas son exactamente iguales y no presentan ninguna diferencia clínica"
    ],
    correctIndex: 2,
    explanation: "La FIV permite superar obstáculos como la obstrucción de las trompas de Falopio o baja movilidad espermática uniendo los gametos en placas de cultivo antes de la transferencia embrionaria."
  },
  {
    id: "3eso_bg_090",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿En qué orden cronológico se suceden las tres fases del parto humano natural?",
    options: [
      "Alumbramiento → Expulsión → Dilatación",
      "Expulsión → Dilatación → Fecundación",
      "Implantación → Alumbramiento → Dilatación",
      "Dilatación (del cuello uterino y rotura de aguas) → Expulsión (salida del bebé) → Alumbramiento (expulsión de la placenta)"
    ],
    correctIndex: 3,
    explanation: "Las contracciones uterinas progresivas dilatan el cuello del útero hasta ~10 cm; tras la salida del recién nacido y el corte del cordón umbilical, se expulsa la placenta en la fase de alumbramiento."
  },
  {
    id: "3eso_bg_091",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "short",
    question: "¿Cómo se denomina la membrana o envoltura llena de líquido (líquido amniótico) que rodea al embrión y al feto dentro del útero para amortiguar golpes y mantener una temperatura constante?",
    placeholder: "Bolsa o saco...",
    answer: "Bolsa amniótica",
    acceptedAnswers: ["bolsa amniotica", "saco amniotico", "amnios", "la bolsa amniotica", "el saco amniotico", "el amnios", "cavidad amniotica"],
    explanation: "El amnios o bolsa amniótica crea un medio acuoso estable donde el feto puede moverse y desarrollarse sin sufrir impactos mecánicos ni desecación hasta el momento del parto."
  },
  {
    id: "3eso_bg_092",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_reproduccion",
    type: "test",
    question: "¿En qué se diferencian una «epidemia» y una «pandemia» desde el punto de vista epidemiológico?",
    options: [
      "Una epidemia es un aumento inusual de casos de una enfermedad en una zona o país concreto, mientras que una pandemia se extiende de forma sostenida por numerosos países y continentes a escala mundial",
      "Una epidemia afecta solo a animales y una pandemia solo a plantas",
      "Una pandemia es siempre menos contagiosa que una epidemia local",
      "Una epidemia es una enfermedad genética y una pandemia es siempre causada por radiación"
    ],
    correctIndex: 0,
    explanation: "Cuando una enfermedad permanece habitual y controlada en una región se habla de endemia; si se dispara localmente es epidemia, y si cruza fronteras a escala global (como la COVID-19 o la gripe de 1918) es pandemia."
  },
  {
    id: "3eso_bg_093",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "En el modelado eólico de las zonas desérticas, ¿qué diferencia existe entre un «reg» y un «erg»?",
    options: [
      "El reg es un lago subterráneo y el erg es un volcán extinto",
      "El reg es un desierto pedregoso donde el viento ha arrastrado los granos finos (deflación) dejando rocas gruesas, mientras el erg es un desierto arenoso cubierto de dunas",
      "El reg se forma por acción de los glaciares polares y el erg por olas marinas",
      "Ambos términos designan exactamente el mismo tipo de cueva subterránea"
    ],
    correctIndex: 1,
    explanation: "El viento selecciona eficazmente las partículas por tamaño: barre la arena y el polvo de unas áreas (formando pavimentos pedregosos o regs) y los deposita en extensos campos de dunas (ergs)."
  },
  {
    id: "3eso_bg_094",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Qué conjunto agrupa exclusivamente formas litorales originadas por la SEDIMENTACIÓN marina (y no por erosión del oleaje)?",
    options: [
      "Acantilados, arcos marinos y plataformas de abrasión",
      "Cañones fluviales, valles en V y cascadas",
      "Playas, flechas litorales, tómbolos y barras de arena que cierran albuferas",
      "Circos glaciares, aristas y picos piramidales (horns)"
    ],
    correctIndex: 2,
    explanation: "Mientras el embate del oleaje en costas rocosas esculpe acantilados y cuevas marinas, las corrientes de deriva litoral depositan arenas en bahías y costas bajas formando playas, flechas y tómbolos."
  },
  {
    id: "3eso_bg_095",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "short",
    question: "¿Cómo se denominan las llanuras sedimentarias de forma aproximadamente triangular o en abanico (como la formada por el río Ebro en el Mediterráneo) que crecen en la desembocadura de un río cuando aporta más sedimentos de los que el mar logra retirar?",
    placeholder: "Una palabra...",
    answer: "Delta",
    acceptedAnswers: ["delta", "deltas", "un delta", "el delta", "los deltas"],
    explanation: "En mares tranquilos con mareas débiles como el Mediterráneo, los sedimentos fluviales se acumulan en la desembocadura formando deltas fértiles y dinámicos; en costas con fuertes mareas predominan los estuarios."
  },
  {
    id: "3eso_bg_096",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Qué distingue a la meteorización química de la meteorización física (o mecánica) de las rocas?",
    options: [
      "La meteorización química solo ocurre en la Luna y la física solo bajo el mar",
      "La meteorización física transforma el granito en petróleo y la química en lava",
      "La meteorización química rompe la roca únicamente por golpes de raíces sin reacciones químicas",
      "La meteorización física disgrega la roca en fragmentos más pequeños manteniendo intacta su composición mineral, mientras la química altera sus minerales mediante reacciones como disolución, oxidación o hidrólisis"
    ],
    correctIndex: 3,
    explanation: "El clima determina qué tipo predomina: en climas fríos o áridos predomina la meteorización física (gelifracción, termoclastia), mientras que en climas cálidos y húmedos es intensa la meteorización química."
  },
  {
    id: "3eso_bg_097",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Qué singular paisaje litológico —muy emblemático en La Pedriza (Sierra de Guadarrama, Comunidad de Madrid)— se forma por la alteración del agua a través de las fracturas (diaclasas) del granito redondeando bloques y piedras caballeras?",
    options: [
      "El berrocal granítico (paisaje en bolos y domos)",
      "El arrecife coralino tropical",
      "El modelado volcánico de malpaís basáltico",
      "El karst salino submarino"
    ],
    correctIndex: 0,
    explanation: "Al infiltrarse agua por la red de diaclasas del granito, la meteorización química descompone primero las aristas y vértices (arenización), dejando enormes bolos redondeados apilados o en equilibrio."
  },
  {
    id: "3eso_bg_098",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Qué agente y qué tipo de roca favorecen la formación de paisajes de cárcavas y «badlands» (surcos profundos y crestas afiladas), frecuentes en zonas semiáridas del sureste peninsular?",
    options: [
      "El avance lento de glaciares alpinos sobre mármoles muy duros",
      "Las aguas salvajes (arroyada difusa tras lluvias torrenciales) actuando sobre terrenos arcillosos blandos, impermeables y con escasa cubierta vegetal",
      "La disolución subterránea de rocas calizas en selvas ecuatoriales",
      "La solidificación rápida de coladas de lava en islas oceánicas"
    ],
    correctIndex: 1,
    explanation: "Cuando llueve intensamente sobre arcillas desprotegidas de vegetación, el agua no se infiltra bien y corre en superficie abriendo regueros que evolucionan a profundas cárcavas («badlands»)."
  },
  {
    id: "3eso_bg_099",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "test",
    question: "¿Cuál de los siguientes grupos reúne exclusivamente rocas sedimentarias DETRÍTICAS (formadas por fragmentos de rocas preexistentes transportados y compactados)?",
    options: [
      "Granito, basalto y piedra pómez",
      "Mármol, pizarra y gneis",
      "Conglomerado, arenisca y lutita (roca arcillosa)",
      "Yeso, halita y caliza estalactítica"
    ],
    correctIndex: 2,
    explanation: "Las rocas sedimentarias detríticas se clasifican por el tamaño de sus clastos o granos: gravas (>2 mm) forman conglomerados o brechas; arenas (0,06–2 mm) forman areniscas; limos y arcillas (<0,06 mm) forman lutitas."
  },
  {
    id: "3eso_bg_100",
    courseId: "3eso",
    subjectId: "biologia_geologia",
    topicId: "bg3_geologia",
    type: "short",
    question: "¿Cómo se denomina el proceso geológico (que incluye la compactación por el peso de capas superiores y la cementación mineral) mediante el cual los sedimentos sueltos se convierten en rocas sedimentarias sólidas?",
    placeholder: "Una palabra...",
    answer: "Diagénesis",
    acceptedAnswers: ["diagenesis", "litificacion", "la diagenesis", "la litificacion"],
    explanation: "Al acumularse en cuencas sedimentarias durante millones de años, el enterramiento expulsa el agua de los poros (compactación) y precipita minerales que unen los granos (cementación), dando lugar a la roca sedimentaria."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · FÍSICA Y QUÍMICA — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_fq_051",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "En un experimento escolar se estudia cómo cambia la rapidez con la que se disuelve el azúcar al variar la temperatura del agua, manteniendo iguales la masa de azúcar y el volumen de agua. ¿Cómo se clasifican las variables?",
    options: [
      "La temperatura es la variable independiente, el tiempo de disolución es la variable dependiente y la masa de azúcar y el volumen de agua son variables controladas",
      "El tiempo de disolución es la variable independiente y la temperatura la controlada",
      "Todas son variables dependientes porque se miden en el laboratorio",
      "La masa de azúcar es la variable independiente porque no cambia nunca"
    ],
    correctIndex: 0,
    explanation: "La variable independiente es la que modifica deliberadamente el investigador (temperatura), la dependiente es el resultado que se observa (tiempo) y las controladas se mantienen fijas para que el ensayo sea válido."
  },
  {
    id: "3eso_fq_052",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "¿Cómo se pueden reducir los errores accidentales (o aleatorios) —causados por pequeñas fluctuaciones inevitables del observador o del entorno— al cronometrar un fenómeno en el laboratorio?",
    options: [
      "Realizando una única medida muy rápida sin anotar decimales",
      "Repitiendo la medición varias veces en las mismas condiciones y tomando la media aritmética como valor más probable",
      "Cambiando las unidades del Sistema Internacional por unidades antiguas",
      "Inventando un valor redondo para eliminar las décimas del cronómetro"
    ],
    correctIndex: 1,
    explanation: "Los errores accidentales ocurren unas veces por exceso y otras por defecto; al repetir las mediciones y promediarlas, las desviaciones aleatorias tienden a compensarse."
  },
  {
    id: "3eso_fq_053",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "short",
    question: "Utilizando factores de conversión, expresa una densidad de 2 g/cm³ en unidades del Sistema Internacional (kg/m³). Escribe solo el número (o con kg/m³).",
    placeholder: "Número entero...",
    answer: "2000",
    acceptedAnswers: ["2000", "2000 kg/m3", "2000 kg/m³", "2 000"],
    explanation: "Como 1 g = 10⁻³ kg y 1 cm³ = 10⁻⁶ m³, cada 1 g/cm³ equivale a 1000 kg/m³; por tanto, 2 g/cm³ = 2000 kg/m³."
  },
  {
    id: "3eso_fq_054",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "Según la ley de Gay-Lussac (a volumen constante, P₁/T₁ = P₂/T₂), un gas encerrado en una bombona rígida ejerce 2 atm a 300 K. ¿Qué presión alcanzará si se calienta hasta 450 K?",
    options: [
      "1,5 atm",
      "4 atm",
      "3 atm",
      "6 atm"
    ],
    correctIndex: 2,
    explanation: "Despejando P₂ = P₁ · (T₂ / T₁) = 2 atm · (450 K / 300 K) = 2 · 1,5 = 3 atm."
  },
  {
    id: "3eso_fq_055",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "¿Qué significado físico tiene el «cero absoluto» de temperatura (0 K = −273,15 °C) según la teoría cinético-molecular?",
    options: [
      "Es la temperatura a la que hierve el agua pura a nivel del mar",
      "Es la temperatura a la que se congela el mercurio en los termómetros",
      "Es la temperatura media de la superficie de Marte durante el verano",
      "Es el límite inferior teórico de temperatura en el que las partículas alcanzarían su mínima energía y cesaría la agitación térmica"
    ],
    correctIndex: 3,
    explanation: "La escala Kelvin es una escala absoluta cuya temperatura es directamente proporcional a la energía cinética media de las partículas; no existen temperaturas negativas en Kelvin."
  },
  {
    id: "3eso_fq_056",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "short",
    question: "¿Cómo se llama la unidad fundamental del Sistema Internacional (SI) que mide la intensidad de corriente eléctrica (símbolo A)?",
    placeholder: "Nombre de la unidad...",
    answer: "Amperio",
    acceptedAnswers: ["amperio", "amperios", "ampere", "el amperio"],
    explanation: "Las siete unidades fundamentales del SI son metro (m), kilogramo (kg), segundo (s), amperio (A), kelvin (K), mol (mol) y candela (cd)."
  },
  {
    id: "3eso_fq_057",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "¿Qué forma geométrica adopta la gráfica presión frente a volumen (P–V) de un gas ideal a temperatura constante (curva isoterma de la ley de Boyle-Mariotte)?",
    options: [
      "Una rama de hipérbola decreciente, reflejando que la presión y el volumen son inversamente proporcionales (P · V = constante)",
      "Una línea recta creciente que pasa por el origen (0, 0)",
      "Una línea horizontal paralela al eje del volumen",
      "Una circunferencia cerrada centrada en el origen"
    ],
    correctIndex: 0,
    explanation: "En una transformación isotérmica, si el volumen se reduce a la mitad la presión se duplica, describiendo una hipérbola equilátera característica de las magnitudes inversamente proporcionales."
  },
  {
    id: "3eso_fq_058",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "test",
    question: "Dentro del método científico, ¿en qué se diferencia una «ley científica» de una «teoría científica»?",
    options: [
      "Una teoría es una suposición sin pruebas y una ley nunca puede expresarse con matemáticas",
      "Una ley describe con precisión (a menudo mediante una fórmula) cómo ocurre una regularidad natural, mientras una teoría es un marco explicativo amplio y contrastado que explica por qué ocurren múltiples fenómenos y leyes",
      "Las leyes solo se utilizan en biología y las teorías únicamente en física",
      "Una teoría siempre acaba convirtiéndose en una hipótesis no comprobada"
    ],
    correctIndex: 1,
    explanation: "Por ejemplo, las leyes de los gases (Boyle, Charles, Gay-Lussac) describen cuantitativamente cómo varían P, V y T, mientras que la teoría cinético-molecular explica por qué cumplen esas leyes a partir del movimiento de las partículas."
  },
  {
    id: "3eso_fq_059",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_metodo_leyes",
    type: "short",
    question: "Al cronometrar tres veces el tiempo que tarda un carrito en bajar por una rampa se obtuvieron los valores 1,4 s, 1,6 s y 1,5 s. ¿Cuál es la media aritmética en segundos?",
    placeholder: "Número decimal (ej. 1,5)...",
    answer: "1,5",
    acceptedAnswers: ["1,5", "1.5", "1,5 s", "1.5 s"],
    explanation: "La media aritmética se calcula sumando todas las medidas y dividiendo entre el número de ensayos: (1,4 + 1,6 + 1,5) / 3 = 4,5 / 3 = 1,5 s."
  },
  {
    id: "3eso_fq_060",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué idea fundamental propuso John Dalton en 1808 en su primera teoría atómica moderna para explicar las leyes ponderales de la química?",
    options: [
      "Que los átomos están formados por órbitas cuánticas de electrones y un núcleo central",
      "Que toda la materia es continua y puede dividirse infinitamente sin perder sus propiedades",
      "Que la materia está constituida por átomos indivisibles, idénticos dentro de cada elemento, que se combinan en proporciones numéricas sencillas sin destruirse en las reacciones",
      "Que todos los elementos químicos están hechos de agua, aire, tierra y fuego"
    ],
    correctIndex: 2,
    explanation: "Aunque hoy sabemos que el átomo tiene partículas subatómicas e isótopos, el modelo de Dalton explicó con éxito la conservación de la masa y la composición constante de los compuestos."
  },
  {
    id: "3eso_fq_061",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué partícula subatómica descubrió J. J. Thomson en 1897 mediante experimentos con tubos de rayos catódicos y qué modelo atómico propuso a raíz de su hallazgo?",
    options: [
      "Descubrió el neutrón y propuso un modelo de capas electrónicas",
      "Descubrió el protón y propuso que todo el átomo estaba vacío",
      "Descubrió el fotón y afirmó que los átomos carecen de carga eléctrica",
      "Descubrió el electrón (carga negativa) y propuso el modelo del «pudin de pasas»: una esfera maciza con carga positiva y electrones incrustados en su interior"
    ],
    correctIndex: 3,
    explanation: "El descubrimiento del electrón demostró que el átomo era divisible y contenía partículas cargadas; pocos años después, Rutherford refutaría la esfera maciza al hallar el núcleo diminuto."
  },
  {
    id: "3eso_fq_062",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "short",
    question: "¿Cómo se denomina la suma total de protones y neutrones contenidos en el núcleo de un átomo, representada por la letra mayúscula A?",
    placeholder: "Dos palabras...",
    answer: "Número másico",
    acceptedAnswers: ["numero masico", "el numero masico", "masico"],
    explanation: "El número másico (A = Z + N) indica el total de nucleones (protones + neutrones) y permite identificar cada isótopo concreto de un elemento químico."
  },
  {
    id: "3eso_fq_063",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "El cloro natural se compone aproximadamente de un 75 % del isótopo ³⁵Cl y un 25 % del isótopo ³⁷Cl. ¿Por qué figura en la tabla periódica con una masa atómica media de 35,5 u y no con un número entero?",
    options: [
      "Porque la masa atómica de un elemento es la media ponderada de las masas de sus isótopos naturales según su abundancia (0,75 · 35 + 0,25 · 37 = 35,5 u)",
      "Porque cada átomo de cloro tiene medio neutrón en su núcleo",
      "Porque los electrones del cloro pesan exactamente 0,5 u en conjunto",
      "Porque es un error tipográfico heredado de la tabla de Mendeléiev"
    ],
    correctIndex: 0,
    explanation: "La mayoría de los elementos existen en la naturaleza como mezcla de varios isótopos; su masa atómica relativa refleja el promedio ponderado por sus porcentajes naturales."
  },
  {
    id: "3eso_fq_064",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "Un elemento químico presenta la distribución electrónica 1s² 2s² 2p⁶ 3s² 3p⁵ en su corteza. ¿A qué periodo pertenece y cuántos electrones de valencia posee?",
    options: [
      "Periodo 5 y 3 electrones de valencia",
      "Periodo 3 y 7 electrones de valencia",
      "Periodo 2 y 5 electrones de valencia",
      "Periodo 3 y 5 electrones de valencia"
    ],
    correctIndex: 1,
    explanation: "El nivel energético más alto ocupado es n = 3 (periodo 3) y suma 2 + 5 = 7 electrones en esa última capa (corresponde al cloro, Z = 17, Grupo 17)."
  },
  {
    id: "3eso_fq_065",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué afirmación compara correctamente la masa y la carga eléctrica de protones, neutrones y electrones?",
    options: [
      "Los electrones tienen mucha mayor masa que los protones y se ubican en el núcleo",
      "Los neutrones tienen carga negativa y carecen prácticamente de masa",
      "Protones (+1) y neutrones (0) tienen masas casi idénticas (~1 u) y concentran casi toda la masa en el núcleo, mientras los electrones (−1) se mueven en la corteza y son ~1836 veces más ligeros",
      "Las tres partículas tienen exactamente la misma masa y la misma carga positiva"
    ],
    correctIndex: 2,
    explanation: "Casi el 99,95 % de la masa de un átomo reside en su diminuto núcleo de protones y neutrones, mientras que los ligerísimos electrones ocupan casi todo el volumen de la corteza."
  },
  {
    id: "3eso_fq_066",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "short",
    question: "El nitrógeno tiene número atómico Z = 7. ¿Cuántos electrones tiene en total el anión nitruro (N³⁻)?",
    placeholder: "Número entero...",
    answer: "10",
    acceptedAnswers: ["10", "10 electrones"],
    explanation: "Un átomo neutro de nitrógeno tiene 7 electrones; al ganar 3 electrones adicionales adquiere carga −3 (N³⁻) y pasa a tener 7 + 3 = 10 electrones (configuración estable de gas noble)."
  },
  {
    id: "3eso_fq_067",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_atomo",
    type: "test",
    question: "¿Qué aplicación científica fundamental tienen algunos isótopos radiactivos inestables como el carbono-14 en arqueología o el yodo-131 en medicina?",
    options: [
      "Se utilizan exclusivamente para fabricar imanes permanentes de nevera",
      "Sirven para endulzar alimentos procesados sin añadir calorías",
      "No tienen ninguna utilidad práctica porque toda radiactividad es siempre incontrolable",
      "El carbono-14 permite datar la antigüedad de restos orgánicos antiguos midiendo su desintegración y el yodo-131 se emplea en diagnóstico y tratamiento de trastornos tiroideos"
    ],
    correctIndex: 3,
    explanation: "Los radioisótopos gestionados bajo estrictos protocolos de seguridad son herramientas valiosísimas en datación geológica/arqueológica, medicina nuclear (gammagrafías, radioterapia) y control industrial."
  },
  {
    id: "3eso_fq_068",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Por qué los elementos situados en un mismo GRUPO (columna vertical) de la tabla periódica —como el litio, el sodio y el potasio en el Grupo 1— muestran propiedades químicas tan semejantes?",
    options: [
      "Porque poseen el mismo número de electrones de valencia en su capa más externa",
      "Porque tienen exactamente el mismo número total de protones y neutrones",
      "Porque todos son gases incoloros a temperatura ambiente",
      "Porque se descubrieron todos el mismo año en el mismo país"
    ],
    correctIndex: 0,
    explanation: "La reactividad química de un elemento depende de los electrones de su última capa (electrones de valencia); compartir columna implica idéntica configuración externa y comportamiento químico análogo."
  },
  {
    id: "3eso_fq_069",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "Los halógenos (Grupo 17: F, Cl, Br, I) son no metales muy reactivos. ¿Cuántos electrones de valencia poseen y qué tipo de ion tienden a formar para cumplir la regla del octeto?",
    options: [
      "Poseen 1 electrón de valencia y pierden 1 electrón formando cationes +1",
      "Poseen 7 electrones de valencia y tienden a ganar 1 electrón formando aniones mononegativos (como F⁻ o Cl⁻)",
      "Poseen 8 electrones de valencia y nunca forman iones",
      "Poseen 2 electrones de valencia y pierden 2 electrones formando cationes +2"
    ],
    correctIndex: 1,
    explanation: "Al estar a un solo electrón de completar su última capa con 8 electrones (como los gases nobles vecinos), los halógenos captan con facilidad un electrón formando haluros (X⁻)."
  },
  {
    id: "3eso_fq_070",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "short",
    question: "¿Cuál es el símbolo químico del elemento oro en la tabla periódica (derivado de su nombre en latín «aurum»)?",
    placeholder: "Símbolo químico...",
    answer: "Au",
    acceptedAnswers: ["au"],
    explanation: "El oro (Z = 79) se simboliza como Au («aurum»), al igual que otros metales conocidos desde la Antigüedad cuyo símbolo procede del latín: plata (Ag), hierro (Fe), cobre (Cu) o plomo (Pb)."
  },
  {
    id: "3eso_fq_071",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "¿Por qué el diamante (carbono puro con enlace covalente) es extraordinariamente duro y funde a más de 3500 °C, mientras que el agua (H₂O, también covalente) funde a 0 °C?",
    options: [
      "Porque el diamante está unido por enlace metálico y el agua por enlace iónico",
      "Porque el agua no contiene átomos de carbono ni de hidrógeno",
      "Porque el diamante forma un cristal covalente atómico unido por enlaces muy fuertes en red tridimensional, mientras el agua forma moléculas individuales unidas entre sí por fuerzas intermoleculares mucho más débiles",
      "Porque los átomos de carbono del diamante no comparten electrones"
    ],
    correctIndex: 2,
    explanation: "Para fundir el diamante hay que romper enlaces covalentes fortísimos de toda la red cristalina; para fundir el hielo solo es necesario vencer las fuerzas intermoleculares entre moléculas de H₂O."
  },
  {
    id: "3eso_fq_072",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "Cada átomo de nitrógeno (Grupo 15) tiene 5 electrones de valencia. ¿Qué enlace une a los dos átomos en la molécula de dinitrógeno (N₂) que forma el 78 % del aire?",
    options: [
      "Un enlace iónico por transferencia total de 5 electrones",
      "Un enlace metálico con nube electrónica libre",
      "Un enlace covalente simple (1 par de electrones compartido)",
      "Un enlace covalente triple (3 pares de electrones compartidos), lo que hace a la molécula de N₂ sumamente estable"
    ],
    correctIndex: 3,
    explanation: "Al compartir tres pares de electrones (N≡N), cada átomo de nitrógeno completa 8 electrones en su capa de valencia (2 propios no compartidos + 6 compartidos), logrando gran estabilidad química."
  },
  {
    id: "3eso_fq_073",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "short",
    question: "Escribe la fórmula química del cloruro de hidrógeno (que disuelto en agua forma el ácido clorhídrico).",
    placeholder: "Fórmula química...",
    answer: "HCl",
    acceptedAnswers: ["hcl"],
    explanation: "El hidrógeno (+1) y el cloro (−1) se combinan en proporción 1:1 dando la fórmula HCl."
  },
  {
    id: "3eso_fq_074",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "test",
    question: "Según la nomenclatura sistemática de composición (con prefijos multiplicadores recomendada por la IUPAC), ¿cómo se nombra el compuesto binario de fórmula SF₆?",
    options: [
      "Hexafluoruro de azufre",
      "Sulfuro de hexaflúor",
      "Pentafluoruro de azufre",
      "Tetraóxido de azufre"
    ],
    correctIndex: 0,
    explanation: "En nomenclatura sistemática se lee de derecha a izquierda añadiendo «-uro» al elemento más electronegativo (flúor → fluoruro) con el prefijo «hexa-» por el subíndice 6: hexafluoruro de azufre."
  },
  {
    id: "3eso_fq_075",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_tabla_enlace",
    type: "short",
    question: "Escribe la fórmula química del óxido de calcio (cal viva), sabiendo que el calcio actúa con número de oxidación +2 y el oxígeno con −2.",
    placeholder: "Fórmula química...",
    answer: "CaO",
    acceptedAnswers: ["cao"],
    explanation: "Al intercambiar las valencias resulta Ca₂O₂, que se simplifica dividiendo entre 2 para obtener la fórmula correcta: CaO."
  },
  {
    id: "3eso_fq_076",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Qué sucede con la energía térmica y la temperatura del medio en una reacción química ENDOTÉRMICA (como una compresa fría instantánea o la fotosíntesis)?",
    options: [
      "Libera gran cantidad de calor al entorno provocando llamas intensas",
      "Absorbe energía del entorno para poder producirse, por lo que suele provocar un descenso de la temperatura del medio circundante",
      "Crea energía nueva a partir de la nada incumpliendo la conservación de la energía",
      "Solo puede ocurrir cuando no hay ningún reactivo presente"
    ],
    correctIndex: 1,
    explanation: "En las reacciones endotérmicas los productos almacenan más energía química que los reactivos; la diferencia se absorbe en forma de calor o luz procedente del entorno."
  },
  {
    id: "3eso_fq_077",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Qué dos productos se forman característicamente en una reacción de neutralización entre un ácido y una base (por ejemplo, HCl + NaOH)?",
    options: [
      "Oxígeno gaseoso y carbono puro",
      "Dos ácidos más fuertes que los iniciales",
      "Una sal y agua (en este caso, cloruro de sodio NaCl y agua H₂O)",
      "Únicamente dióxido de carbono y metano"
    ],
    correctIndex: 2,
    explanation: "Al reaccionar un ácido con un hidróxido (base), los iones H⁺ y OH⁻ se combinan formando agua neutra (H₂O) mientras los iones restantes originan la sal correspondiente (NaCl)."
  },
  {
    id: "3eso_fq_078",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "short",
    question: "En la ecuación ajustada de descomposición del agua oxigenada: 2 H₂O₂ → b H₂O + O₂, ¿qué coeficiente entero debe sustituir a «b» delante del agua?",
    placeholder: "Número entero...",
    answer: "2",
    acceptedAnswers: ["2", "b=2", "b = 2"],
    explanation: "En los reactivos hay 4 átomos de H y 4 átomos de O. Con b = 2 en los productos se obtienen 2 H₂O (4 H y 2 O) más O₂ (2 O), igualando los 4 H y 4 O a ambos lados."
  },
  {
    id: "3eso_fq_079",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "Al oxidarse el aluminio metálico en presencia de oxígeno se obtiene óxido de aluminio (Al₂O₃). ¿Qué expresión muestra el ajuste estequiométrico correcto con números enteros mínimos?",
    options: [
      "2 Al + O₂ → Al₂O₃",
      "2 Al + 3 O₂ → 2 Al₂O₃",
      "Al + 3 O₂ → 2 Al₂O₃",
      "4 Al + 3 O₂ → 2 Al₂O₃"
    ],
    correctIndex: 3,
    explanation: "Comprobando el balance de átomos en 4 Al + 3 O₂ → 2 Al₂O₃: a la izquierda hay 4 Al y 6 O; a la derecha hay 2 · 2 = 4 Al y 2 · 3 = 6 O."
  },
  {
    id: "3eso_fq_080",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "Sabiendo que las masas atómicas son M(H) = 1 u y M(O) = 16 u, ¿qué masa en gramos tiene exactamente 1 mol de moléculas de agua (H₂O)?",
    options: [
      "18 g",
      "17 g",
      "34 g",
      "9 g"
    ],
    correctIndex: 0,
    explanation: "La masa molecular del agua es 2 · 1 + 16 = 18 u, por lo que su masa molar es 18 g/mol: un mol de H₂O (6,022 · 10²³ moléculas) tiene una masa de 18 gramos."
  },
  {
    id: "3eso_fq_081",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "short",
    question: "Tomando las masas atómicas M(C) = 12 u y M(O) = 16 u, calcula la masa molar (en g/mol) del dióxido de carbono (CO₂). Escribe solo el número.",
    placeholder: "Número entero...",
    answer: "44",
    acceptedAnswers: ["44", "44 g/mol", "44 g"],
    explanation: "Cada molécula de CO₂ contiene 1 átomo de carbono y 2 de oxígeno: M(CO₂) = 12 + 2 · 16 = 12 + 32 = 44 g/mol."
  },
  {
    id: "3eso_fq_082",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Cuál de los siguientes procesos cotidianos corresponde a un CAMBIO QUÍMICO (reacción química) y no a un simple cambio físico?",
    options: [
      "Fundir un cubito de hielo dejándolo sobre un plato",
      "La oxidación (herrumbre) de una verja de hierro expuesta a la lluvia y al oxígeno del aire",
      "Disolver una cucharada de sal en un vaso de agua templada",
      "Doblar y cortar una lámina fina de aluminio con tijeras"
    ],
    correctIndex: 1,
    explanation: "En la oxidación del hierro se forman nuevas sustancias (óxidos e hidróxidos de hierro) con propiedades diferentes al metal inicial; en los otros casos no cambia la naturaleza química de las sustancias."
  },
  {
    id: "3eso_fq_083",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "test",
    question: "¿Cómo se origina químicamente el fenómeno ambiental de la lluvia ácida?",
    options: [
      "Por la evaporación natural de agua destilada de los océanos sin contaminantes",
      "Por el exceso de oxígeno puro liberado por los bosques durante la primavera",
      "Cuando óxidos de azufre (SO₂) y de nitrógeno (NOₓ) emitidos por industrias y vehículos reaccionan con el agua atmosférica formando ácido sulfúrico y ácido nítrico",
      "Por la congelación de cristales de sal marina en las nubes polares"
    ],
    correctIndex: 2,
    explanation: "La precipitación con pH inferior a 5,6 acidifica suelos y lagos, daña la vegetación y corroe edificios y estatuas construidos con piedra caliza o mármol (carbonato de calcio)."
  },
  {
    id: "3eso_fq_084",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_reacciones",
    type: "short",
    question: "En un recipiente cerrado se queman completamente 48 g de magnesio con 32 g de oxígeno según la reacción 2 Mg + O₂ → 2 MgO. ¿Cuántos gramos de óxido de magnesio (MgO) se forman?",
    placeholder: "Número en gramos...",
    answer: "80",
    acceptedAnswers: ["80", "80 g", "80g", "80 gramos"],
    explanation: "Por la ley de conservación de la masa de Lavoisier (y cumpliéndose exactamente las proporciones estequiométricas), la masa total de productos iguala la suma de reactivos: 48 g + 32 g = 80 g."
  },
  {
    id: "3eso_fq_085",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Una viajera permanece sentada leyendo dentro de un tren AVE que circula en línea recta a 300 km/h constantes. ¿Qué afirmación expresa correctamente la relatividad del movimiento?",
    options: [
      "La viajera está en reposo absoluto respecto a cualquier objeto del universo",
      "La viajera se mueve a 300 km/h respecto a su propio asiento",
      "No es posible describir el movimiento de la viajera porque el tren va muy rápido",
      "La viajera está en reposo tomando el vagón como sistema de referencia, pero se mueve a 300 km/h respecto a una señal fija junto a la vía"
    ],
    correctIndex: 3,
    explanation: "El reposo y el movimiento son siempre relativos al sistema de referencia elegido: un mismo cuerpo puede estar en reposo respecto a un observador y moviéndose a gran velocidad respecto a otro."
  },
  {
    id: "3eso_fq_086",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "En una gráfica posición-tiempo (x–t) se representan dos movimientos rectilíneos uniformes (MRU) mediante dos rectas crecientes: la recta del móvil A tiene mayor inclinación (pendiente) que la del móvil B. ¿Qué indica esto?",
    options: [
      "Que el móvil A se desplaza con mayor velocidad constante que el móvil B",
      "Que el móvil A se está frenando y el móvil B está acelerando",
      "Que el móvil A recorre menos distancia por segundo que el móvil B",
      "Que el móvil B está subiendo una montaña más alta"
    ],
    correctIndex: 0,
    explanation: "En una gráfica x–t de un MRU, la pendiente de la recta (Δx / Δt) coincide numéricamente con la velocidad del móvil; a mayor pendiente, mayor rapidez."
  },
  {
    id: "3eso_fq_087",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "short",
    question: "Una senderista camina por un camino recto a una velocidad constante de 1,5 m/s. ¿Cuántos segundos tardará en recorrer 90 m?",
    placeholder: "Tiempo en segundos...",
    answer: "60",
    acceptedAnswers: ["60", "60 s", "60s", "60 segundos"],
    explanation: "En el MRU el tiempo se obtiene dividiendo la distancia recorrida entre la velocidad: t = Δx / v = 90 m / 1,5 m/s = 60 s (1 minuto)."
  },
  {
    id: "3eso_fq_088",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Si dejamos caer simultáneamente desde la misma altura dentro de un tubo donde se ha hecho el vacío (sin aire) una bola de acero de 2 kg y una pluma ligera, ¿qué ocurrirá?",
    options: [
      "La bola de acero llegará al fondo diez veces antes por tener mayor masa",
      "Ambas caerán juntas con idéntica aceleración gravitatoria (g ≈ 9,8 m/s²) y tocarán el fondo en el mismo instante",
      "La pluma flotará inmóvil porque en el vacío no existe gravedad",
      "La pluma llegará primero por ofrecer menor peso"
    ],
    correctIndex: 1,
    explanation: "Como descubrió Galileo, en ausencia de rozamiento del aire todos los cuerpos caen con la misma aceleración g con independencia de su masa (tal como comprobó el experimento del Apolo 15 en la Luna)."
  },
  {
    id: "3eso_fq_089",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "Una motocicleta que circula a una velocidad inicial v₀ = 10 m/s acelera de forma constante con a = 3 m/s² durante 4 segundos. ¿Qué velocidad final alcanza?",
    options: [
      "12 m/s",
      "17 m/s",
      "22 m/s",
      "40 m/s"
    ],
    correctIndex: 2,
    explanation: "Aplicando la ecuación de la velocidad en el MRUA: v = v₀ + a · t = 10 m/s + (3 m/s² · 4 s) = 10 + 12 = 22 m/s."
  },
  {
    id: "3eso_fq_090",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "En una gráfica velocidad-tiempo (v–t) de un movimiento rectilíneo con velocidad positiva, ¿qué magnitud física coincide con el área encerrada entre la curva y el eje horizontal del tiempo?",
    options: [
      "La masa total del vehículo",
      "La fuerza gravitatoria terrestre",
      "La temperatura media del motor",
      "La distancia (desplazamiento) recorrida por el móvil durante ese intervalo de tiempo"
    ],
    correctIndex: 3,
    explanation: "Tanto en el MRU (área de un rectángulo v · t) como en el MRUA (área de un trapecio o triángulo), el área bajo la gráfica v–t equivale a la distancia recorrida."
  },
  {
    id: "3eso_fq_091",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "short",
    question: "Se suelta una piedra desde el reposo (v₀ = 0) desde un acantilado (despreciando el rozamiento del aire y usando g = 10 m/s²). ¿Qué velocidad en m/s alcanza tras caer durante 3 segundos?",
    placeholder: "Número en m/s...",
    answer: "30",
    acceptedAnswers: ["30", "30 m/s", "30m/s"],
    explanation: "En caída libre desde el reposo, la velocidad aumenta g m/s cada segundo: v = g · t = 10 m/s² · 3 s = 30 m/s."
  },
  {
    id: "3eso_fq_092",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_cinematica",
    type: "test",
    question: "En un movimiento circular uniforme (MCU), como el de una cabina en una noria que gira siempre a la misma rapidez, ¿por qué se afirma que el movimiento SÍ tiene aceleración?",
    options: [
      "Porque cambia continuamente la dirección del vector velocidad, lo que genera una aceleración centrípeta dirigida hacia el centro de la circunferencia",
      "Porque la noria aumenta su rapidez sin parar en cada vuelta",
      "Porque en el movimiento circular no existe ninguna velocidad",
      "Porque la gravedad desaparece en la parte superior de la noria"
    ],
    correctIndex: 0,
    explanation: "La aceleración mide cualquier variación del vector velocidad (sea en su módulo o en su dirección); en el MCU la dirección cambia constantemente gracias a la aceleración normal o centrípeta."
  },
  {
    id: "3eso_fq_093",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "¿Qué ley de Newton explica por qué los pasajeros de un autobús se ven impulsados hacia delante cuando el vehículo frena de golpe (haciendo imprescindible el cinturón de seguridad en los coches)?",
    options: [
      "La ley de Ohm sobre la corriente eléctrica",
      "La primera ley de Newton (principio de inercia): todo cuerpo tiende a mantener su estado de movimiento rectilíneo uniforme mientras no actúe una fuerza neta que lo modifique",
      "La ley de conservación de la masa de Lavoisier",
      "La ley de Boyle-Mariotte de los gases"
    ],
    correctIndex: 1,
    explanation: "Al frenar el vehículo, los cuerpos de los pasajeros tienden por inercia a seguir avanzando a la velocidad que llevaban hasta que el cinturón o los asideros ejercen la fuerza de frenado."
  },
  {
    id: "3eso_fq_094",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "De acuerdo con la tercera ley de Newton (principio de acción y reacción), cuando una patinadora sobre hielo empuja la valla de la pista hacia delante con una fuerza de 80 N, ¿qué ocurre exactamente?",
    options: [
      "La valla no ejerce ninguna fuerza porque es un objeto inanimado",
      "La valla ejerce una fuerza de 80 N en el mismo sentido hacia delante",
      "La valla ejerce simultáneamente sobre la patinadora una fuerza de igual módulo (80 N) y sentido contrario, impulsándola hacia atrás",
      "Ambas fuerzas se anulan sobre la propia patinadora impidiendo que se mueva"
    ],
    correctIndex: 2,
    explanation: "Las fuerzas de acción y reacción actúan siempre en parejas de igual intensidad y sentido opuesto pero sobre cuerpos DISTINTOS (una sobre la valla y otra sobre la patinadora), por eso no se anulan entre sí."
  },
  {
    id: "3eso_fq_095",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "short",
    question: "Sobre una caja arrastrada por el suelo actúan dos fuerzas horizontales en sentidos opuestos: una fuerza motriz de 50 N hacia la derecha y una fuerza de rozamiento de 18 N hacia la izquierda. ¿Cuál es el módulo (en N) de la fuerza resultante?",
    placeholder: "Número en newtons (N)...",
    answer: "32",
    acceptedAnswers: ["32", "32 n", "32n", "32 newtons"],
    explanation: "Cuando dos fuerzas tienen la misma dirección y sentidos contrarios, el módulo de la resultante es la diferencia de ambos módulos: F_R = 50 N − 18 N = 32 N (hacia la derecha)."
  },
  {
    id: "3eso_fq_096",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "Al frotar enérgicamente un bolígrafo de plástico con un jersey de lana, el plástico arranca electrones de la lana. ¿Qué carga eléctrica adquiere cada objeto y cómo interactúan?",
    options: [
      "Ambos quedan con carga positiva y se repelen fuertemente",
      "El plástico queda positivo por ganar electrones y la lana negativa por perderlos",
      "Ninguno adquiere carga porque los protones viajan en sentido contrario",
      "El plástico adquiere carga negativa (exceso de electrones), la lana queda con carga positiva (defecto de electrones) y ambos se atraen"
    ],
    correctIndex: 3,
    explanation: "En la electrización por frotamiento solo se transfieren electrones externos; quien gana electrones queda cargado negativamente, quien los cede queda positivo y las cargas de signo opuesto se atraen."
  },
  {
    id: "3eso_fq_097",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "¿Por qué las lámparas y enchufes de una vivienda se conectan siempre EN PARALELO y no en serie?",
    options: [
      "Porque en paralelo todos reciben la misma tensión (230 V) y funcionan de manera independiente: si se funde o apaga una bombilla, las demás siguen encendidas",
      "Porque en paralelo no circula corriente eléctrica por los cables",
      "Porque en serie cada aparato recibiría 1000 V de tensión",
      "Porque las conexiones en paralelo no permiten utilizar interruptores"
    ],
    correctIndex: 0,
    explanation: "En un circuito en serie todos los elementos comparten un único camino y se reparten el voltaje, de modo que al abrirse o fundirse un componente se apaga todo el circuito; el paralelo evita ambos problemas."
  },
  {
    id: "3eso_fq_098",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "¿Qué fenómeno —base de las centrales eléctricas y dinamos— descubrió Michael Faraday en 1831 al mover un imán en el interior de una bobina de cable conectada a un amperímetro?",
    options: [
      "Que los imanes destruyen cualquier corriente eléctrica cercana",
      "La inducción electromagnética: un campo magnético variable a través de una bobina genera (induce) una corriente eléctrica sin necesidad de pilas",
      "Que el cobre se convierte en imán permanente al calentarlo",
      "Que la gravedad terrestre anula los campos magnéticos"
    ],
    correctIndex: 1,
    explanation: "Faraday demostró el fenómeno inverso al de Oersted: variar el flujo magnético que atraviesa un circuito conductor induce una corriente eléctrica, principio de todos los alternadores eléctricos."
  },
  {
    id: "3eso_fq_099",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "test",
    question: "¿Cómo se orienta siempre la fuerza de rozamiento que actúa sobre un bloque que se desliza sobre una superficie horizontal rugosa?",
    options: [
      "Vertical hacia arriba, coincidiendo siempre con el peso del bloque",
      "En el mismo sentido que la velocidad para acelerar cada vez más el bloque",
      "Paralela a la superficie de contacto y siempre en sentido contrario al movimiento (o a la tendencia de movimiento)",
      "Perpendicular a la trayectoria formando un ángulo de 90° con el suelo"
    ],
    correctIndex: 2,
    explanation: "El rozamiento surge de las microirregularidades entre superficies en contacto y se opone siempre al deslizamiento relativo entre ambas."
  },
  {
    id: "3eso_fq_100",
    courseId: "3eso",
    subjectId: "fisica_quimica",
    topicId: "fq3_fuerzas_elec",
    type: "short",
    question: "Aplicando la ley de Ohm (V = I · R), ¿qué diferencia de potencial o voltaje (en voltios, V) existe entre los extremos de una resistencia de 15 Ω si circula por ella una intensidad de 2 A?",
    placeholder: "Número en voltios (V)...",
    answer: "30",
    acceptedAnswers: ["30", "30 v", "30v", "30 voltios"],
    explanation: "Multiplicando la intensidad de corriente por el valor de la resistencia: V = I · R = 2 A · 15 Ω = 30 V."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · PRIMERA LENGUA EXTRANJERA: INGLÉS — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_en_051",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the correct tense for a fixed timetable: «Hurry up! The morning train to Segovia _____ at 8:15 sharp from platform 4.»",
    options: [
      "leaves",
      "is leaving",
      "leave",
      "was leaving"
    ],
    correctIndex: 0,
    explanation: "Para horarios oficiales y programaciones fijas de transportes, clases o espectáculos se emplea el Present Simple: «The train leaves at 8:15»."
  },
  {
    id: "3eso_en_052",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Select the sentence with the correct word order for the frequency adverb: «My history teacher _____ late for class, even when it pours with rain.»",
    options: [
      "never is",
      "is never",
      "isn't never",
      "never be"
    ],
    correctIndex: 1,
    explanation: "Los adverbios de frecuencia («always, never, often...») se colocan DETRÁS del verbo «to be» («is never») y sin doble negación en inglés."
  },
  {
    id: "3eso_en_053",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "short",
    question: "Write the Past Simple form of the irregular verb «bring»: «Yesterday Lucas _____ homemade biscuits for the whole class.»",
    placeholder: "One word...",
    answer: "brought",
    acceptedAnswers: ["brought"],
    explanation: "El verbo irregular «bring» (traer) tiene como pasado simple y participio «brought» (no lo confundas con «bought», pasado de «buy»)."
  },
  {
    id: "3eso_en_054",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Complete the negative past habit correctly: «When I was ten, I _____ spinach, but now I really enjoy it in salads.»",
    options: [
      "didn't used to like",
      "wasn't use to like",
      "didn't use to like",
      "don't used to like"
    ],
    correctIndex: 2,
    explanation: "En oraciones negativas con «didn't», «used to» vuelve a la forma base sin «-d»: «didn't use to + infinitivo»."
  },
  {
    id: "3eso_en_055",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the correct subject question in the Past Simple: «_____ the window in the science lab during the windstorm last night?»",
    options: [
      "Who did break",
      "Who did broke",
      "Who was break",
      "Who broke"
    ],
    correctIndex: 3,
    explanation: "En las preguntas de sujeto («subject questions»), la partícula interrogativa «Who» actúa como sujeto y el verbo va directamente en Past Simple sin el auxiliar «did»: «Who broke...?»."
  },
  {
    id: "3eso_en_056",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "short",
    question: "Write the Past Simple form of the irregular verb «teach»: «Last summer my aunt _____ me how to play chess.»",
    placeholder: "One word...",
    answer: "taught",
    acceptedAnswers: ["taught"],
    explanation: "El verbo irregular «teach» (enseñar) forma su pasado simple y participio como «taught»."
  },
  {
    id: "3eso_en_057",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Choose the right form for an action happening right now: «Please lower the TV volume! Dad _____ an important video call with London at the moment.»",
    options: [
      "is having",
      "has",
      "having",
      "had"
    ],
    correctIndex: 0,
    explanation: "Aunque «have» es estativo cuando significa posesión («I have a bike»), sí se usa en forma continua («is having») cuando expresa una actividad en curso («have a call / shower / lunch»)."
  },
  {
    id: "3eso_en_058",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "test",
    question: "Complete the Past Simple negative sentence: «Although the art exhibition was fascinating, we _____ enough time to visit the top floor.»",
    options: [
      "didn't had",
      "didn't have",
      "weren't have",
      "haven't had"
    ],
    correctIndex: 1,
    explanation: "En el Past Simple negativo, tras el auxiliar «didn't» el verbo principal siempre va en infinitivo sin «to»: «didn't have»."
  },
  {
    id: "3eso_en_059",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_past",
    type: "short",
    question: "Complete the sentence with the Past Continuous form of «wait»: «When the stadium gates finally opened, dozens of fans _____ outside in the rain.»",
    placeholder: "Two words...",
    answer: "were waiting",
    acceptedAnswers: ["were waiting"],
    explanation: "Con sujeto plural («dozens of fans») y una acción en desarrollo en el pasado, el Past Continuous se forma con «were» + verbo terminado en «-ing»: «were waiting»."
  },
  {
    id: "3eso_en_060",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Choose the best adverb for an action completed a few moments ago: «Careful! The caretaker has _____ mopped the corridor, so the floor is still slippery.»",
    options: [
      "yet",
      "ever",
      "just",
      "since"
    ],
    correctIndex: 2,
    explanation: "«Just» entre «have/has» y el participio expresa una acción recién ocurrida («acaba de fregar el pasillo»)."
  },
  {
    id: "3eso_en_061",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Complete this question about life experience: «Have you _____ tried snorkelling off the coast of Menorca?»",
    options: [
      "never",
      "since",
      "already",
      "ever"
    ],
    correctIndex: 3,
    explanation: "«Ever» («alguna vez en tu vida») se emplea habitualmente en preguntas en Present Perfect delante del participio pasado."
  },
  {
    id: "3eso_en_062",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "short",
    question: "Write the Past Participle (3rd form) of the irregular verb «swim»: «Elena has _____ across the bay twice this summer.»",
    placeholder: "One word...",
    answer: "swum",
    acceptedAnswers: ["swum"],
    explanation: "Las tres formas del verbo irregular «swim» (nadar) son «swim – swam – swum»; con «has» corresponde el participio «swum»."
  },
  {
    id: "3eso_en_063",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Choose the grammatically correct sentence expressing zero life experience: «My grandparents _____ aboard an aeroplane in their entire lives.»",
    options: [
      "have never travelled",
      "haven't never travelled",
      "have never travel",
      "didn't never travelled"
    ],
    correctIndex: 0,
    explanation: "Como «never» ya aporta significado negativo, el auxiliar «have» debe ir en afirmativa seguido del participio pasado: «have never travelled»."
  },
  {
    id: "3eso_en_064",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Complete this question asking about the duration of a current state: «_____ your cousin owned that electric guitar?»",
    options: [
      "How long did",
      "How long has",
      "Since when does",
      "How long is"
    ],
    correctIndex: 1,
    explanation: "Para preguntar cuánto tiempo lleva vigente una situación que empezó en el pasado y continúa en el presente se usa «How long + have/has + sujeto + participio?»."
  },
  {
    id: "3eso_en_065",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "short",
    question: "Write the Past Participle (3rd form) of the irregular verb «forget»: «Oh no! I've _____ my lab coat at home again.»",
    placeholder: "One word...",
    answer: "forgotten",
    acceptedAnswers: ["forgotten"],
    explanation: "El paradigma completo del verbo irregular «forget» es «forget – forgot – forgotten» (con doble «t»)."
  },
  {
    id: "3eso_en_066",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Choose «been» or «gone» accurately: «Paula knows Rome really well because she has _____ Italy three times and always brings back photos.»",
    options: [
      "gone to",
      "went to",
      "been to",
      "been in"
    ],
    correctIndex: 2,
    explanation: "«Have/has been to» indica haber visitado un lugar y haber regresado ya; «gone to» significaría que todavía sigue allí."
  },
  {
    id: "3eso_en_067",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "test",
    question: "Complete this negative Present Perfect sentence: «It's nearly nine o'clock and the parcel from Valencia hasn't arrived _____.»",
    options: [
      "already",
      "just",
      "ever",
      "yet"
    ],
    correctIndex: 3,
    explanation: "En oraciones negativas en Present Perfect, «yet» («todavía / aún») se coloca al final de la frase: «hasn't arrived yet»."
  },
  {
    id: "3eso_en_068",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_present_perfect",
    type: "short",
    question: "Decide between Past Simple and Present Perfect of «see» (pay attention to the time marker): «We _____ a bright comet through the observatory telescope two nights ago.»",
    placeholder: "One word...",
    answer: "saw",
    acceptedAnswers: ["saw"],
    explanation: "La expresión temporal acabada «two nights ago» exige obligatoriamente el Past Simple («saw»), nunca el Present Perfect."
  },
  {
    id: "3eso_en_069",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Choose the best future form for a personal plan or intention decided before speaking: «Next summer Hugo _____ learn Italian; he has already bought a self-study course.»",
    options: [
      "is going to",
      "will",
      "shall",
      "goes to"
    ],
    correctIndex: 0,
    explanation: "«Be going to + infinitivo» es la forma idónea para intenciones o propósitos ya decididos antes del momento de hablar."
  },
  {
    id: "3eso_en_070",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete this prediction based on personal belief: «I'm fairly sure that electric buses _____ replace almost all diesel buses in Madrid within twenty years.»",
    options: [
      "are going",
      "will",
      "would",
      "are replacing"
    ],
    correctIndex: 1,
    explanation: "Con expresiones de opinión o creencia («I think, I'm sure, probably») sobre el futuro lejano se emplea «will + infinitivo»."
  },
  {
    id: "3eso_en_071",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "short",
    question: "Complete this Zero Conditional sentence using the verb «freeze»: «If pure water cools down to 0 °C at sea level, it _____.»",
    placeholder: "One word...",
    answer: "freezes",
    acceptedAnswers: ["freezes"],
    explanation: "La Zero Conditional usa Present Simple en ambas proposiciones para expresar verdades científicas universales; con 3.ª persona singular («it») añadimos «-s»: «freezes»."
  },
  {
    id: "3eso_en_072",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete this First Conditional sentence carefully: «If you _____ any trouble solving equation 4, ask the teacher during the break.»",
    options: [
      "will have",
      "had",
      "have",
      "would have"
    ],
    correctIndex: 2,
    explanation: "En la First Conditional la cláusula introducida por «if» siempre va en Present Simple (nunca con «will»), y la principal puede llevar «will», un modal o un imperativo («ask»)."
  },
  {
    id: "3eso_en_073",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Choose the right verb form in this future time clause: «Please text your parents as soon as the school coach _____ at the youth hostel.»",
    options: [
      "will arrive",
      "arrived",
      "would arrive",
      "arrives"
    ],
    correctIndex: 3,
    explanation: "Al igual que tras «if», después de conjunciones temporales con sentido futuro («when, as soon as, until, before») se utiliza Present Simple («arrives»), jamás «will»."
  },
  {
    id: "3eso_en_074",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Complete this negative Second Conditional sentence: «If Diego lived closer to the sports centre, he _____ have to catch two buses every evening.»",
    options: [
      "wouldn't",
      "won't",
      "didn't",
      "isn't"
    ],
    correctIndex: 0,
    explanation: "En la Second Conditional (situación hipotética presente: «If + Past Simple»), la oración principal utiliza «would / wouldn't + infinitivo»."
  },
  {
    id: "3eso_en_075",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "short",
    question: "Complete the «if»-clause of this Second Conditional using the verb «speak»: «If my sister _____ Japanese fluently, she would apply for a summer scholarship in Kyoto.»",
    placeholder: "One word...",
    answer: "spoke",
    acceptedAnswers: ["spoke"],
    explanation: "La cláusula condicional de la Second Conditional exige el verbo en Past Simple; el pasado irregular de «speak» es «spoke»."
  },
  {
    id: "3eso_en_076",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_future_conditionals",
    type: "test",
    question: "Choose the most natural polite offer in British English: «It's getting rather stuffy in this classroom. _____ open the top windows?»",
    options: [
      "Will I",
      "Shall I",
      "Do I",
      "Am I going to"
    ],
    correctIndex: 1,
    explanation: "En preguntas con «I» o «we» para ofrecer ayuda o proponer planes se utiliza «Shall I / Shall we + infinitivo?»."
  },
  {
    id: "3eso_en_077",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Choose the correct expression for a SINGLE specific achievement in the past: «The fire spread quickly, but fortunately the firefighters _____ rescue everyone safely.»",
    options: [
      "can",
      "could to",
      "were able to",
      "must"
    ],
    correctIndex: 2,
    explanation: "Para una habilidad general en el pasado usamos «could», pero para lograr superar una situación difícil concreta en una sola ocasión en afirmativa se usa «was/were able to» (o «managed to»)."
  },
  {
    id: "3eso_en_078",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Complete this piece of advice using a formal synonym of «should»: «You really _____ back up your technology project on a second drive before Friday.»",
    options: [
      "ought",
      "should to",
      "must to",
      "ought to"
    ],
    correctIndex: 3,
    explanation: "A diferencia de «should» o «must», el semimodal de consejo «ought» lleva obligatoriamente la partícula «to» antes del infinitivo: «ought to back up»."
  },
  {
    id: "3eso_en_079",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "short",
    question: "Complete this sentence expressing FUTURE obligation using the future form of «have to» (three words): «If it pours tomorrow morning, we _____ postpone the athletics race.»",
    placeholder: "Three words...",
    answer: "will have to",
    acceptedAnswers: ["will have to", "'ll have to"],
    explanation: "Como «must» carece de forma futura, la obligación en el futuro se expresa siempre con «will have to + infinitivo»."
  },
  {
    id: "3eso_en_080",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Choose the most polite and formal modal to ask for permission: «Excuse me, Professor Patel, _____ borrow this astronomy atlas overnight?»",
    options: [
      "may I",
      "must I",
      "should I to",
      "have I"
    ],
    correctIndex: 0,
    explanation: "«May I...?» es la fórmula modal más educada y formal para solicitar permiso en inglés (más formal que «Can I...?»)."
  },
  {
    id: "3eso_en_081",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Choose the grammatically accurate way to express lack of necessity: «You _____ print out the boarding pass; showing the QR code on your screen is completely fine.»",
    options: [
      "needn't to",
      "needn't",
      "mustn't to",
      "don't must"
    ],
    correctIndex: 1,
    explanation: "Cuando «needn't» funciona como verbo modal, va seguido de infinitivo SIN «to» («needn't print»), equivalente a «don't need to print» o «don't have to print»."
  },
  {
    id: "3eso_en_082",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "short",
    question: "Complete this sentence about lack of past ability using the negative past form of «can» (one contraction or two words): «Before taking lessons at age seven, I _____ swim at all.»",
    placeholder: "Negative past modal...",
    answer: "couldn't",
    acceptedAnswers: ["couldn't", "could not", "couldnt"],
    explanation: "Para expresar incapacidad en el pasado se emplea la forma negativa «couldn't» («could not») seguida del verbo en infinitivo sin «to»."
  },
  {
    id: "3eso_en_083",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "test",
    question: "Complete the sentence expressing negative uncertainty (possibility that something will NOT happen): «Pack a raincoat just in case, although the forecast says it _____ rain until midnight.»",
    options: [
      "mustn't",
      "can't to",
      "might not",
      "shouldn't have"
    ],
    correctIndex: 2,
    explanation: "«Might not» (o «may not») expresa la posibilidad incierta de que algo no suceda («puede que no llueva»)."
  },
  {
    id: "3eso_en_084",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_modals",
    type: "short",
    question: "Complete with the 3-word modal expression for future ability after «will»: «Once engineers replace the antenna, the weather station will _____ transmit live data again.»",
    placeholder: "Three words...",
    answer: "be able to",
    acceptedAnswers: ["be able to"],
    explanation: "Como «can» no puede combinarse con «will» (*will can*), la capacidad en el futuro se construye siempre con «will be able to + infinitivo»."
  },
  {
    id: "3eso_en_085",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Complete the Future Simple Passive sentence: «The new municipal science library _____ by the mayor next Monday morning.»",
    options: [
      "will open",
      "will opened",
      "is be opened",
      "will be opened"
    ],
    correctIndex: 3,
    explanation: "La pasiva en Future Simple sigue la estructura «will + be + participio pasado»: «will be opened»."
  },
  {
    id: "3eso_en_086",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Complete the Present Perfect Passive sentence: «Three intact Roman silver coins _____ near the river since the excavation began.»",
    options: [
      "have been discovered",
      "have discovered",
      "has been discovered",
      "were discovering"
    ],
    correctIndex: 0,
    explanation: "Con sujeto plural («Three intact Roman silver coins») y Present Perfect Passive se construye «have + been + participio»: «have been discovered»."
  },
  {
    id: "3eso_en_087",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "short",
    question: "Complete this Present Simple Passive sentence using the verb «speak»: «Both Spanish and Basque _____ every day in Bilbao.»",
    placeholder: "Two words...",
    answer: "are spoken",
    acceptedAnswers: ["are spoken"],
    explanation: "Sujeto plural («Both Spanish and Basque») en Present Simple Passive: «are» + participio irregular de «speak» («spoken») → «are spoken»."
  },
  {
    id: "3eso_en_088",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Complete the Modal Passive safety instruction: «Protective safety goggles must _____ throughout the entire chemistry experiment.»",
    options: [
      "wear",
      "be worn",
      "be wear",
      "been worn"
    ],
    correctIndex: 1,
    explanation: "Tras un verbo modal («must, should, can...»), la voz pasiva se forma con «be + participio pasado»; el participio irregular de «wear» es «worn»."
  },
  {
    id: "3eso_en_089",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Choose the correct relative adverb referring to a period of time: «July 1969 was the historic month _____ astronauts first walked on the Moon.»",
    options: [
      "where",
      "whose",
      "when",
      "who"
    ],
    correctIndex: 2,
    explanation: "«When» es el adverbio relativo que introduce una oración de relativo referida a un momento o periodo temporal («the month when...»)."
  },
  {
    id: "3eso_en_090",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "In which of the following defining relative clauses can the relative pronoun «that» be safely OMITTED?",
    options: [
      "The astronomer that discovered Pluto was Clyde Tombaugh.",
      "The stone bridge that connects both banks is closed for repairs.",
      "The student that won the national robotics prize lives nearby.",
      "The novel that we read in Literature class last month was unforgettable."
    ],
    correctIndex: 3,
    explanation: "El pronombre relativo solo puede omitirse en una defining relative clause cuando funciona como OBJETO (seguido de un nuevo sujeto, como «we read»); cuando es sujeto del verbo de la relativa no puede eliminarse."
  },
  {
    id: "3eso_en_091",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "short",
    question: "Complete the defining relative clause with the relative pronoun normally used for people: «Do you know the young architect _____ designed our town's new auditorium?»",
    placeholder: "One word...",
    answer: "who",
    acceptedAnswers: ["who", "that"],
    explanation: "En oraciones de relativo especificativas (defining) cuyo antecedente es una persona («the young architect») se emplea «who» (o también «that»)."
  },
  {
    id: "3eso_en_092",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_passive_relatives",
    type: "test",
    question: "Choose the ONLY grammatically valid relative pronoun for this non-defining relative clause (notice the commas!): «Marie Curie, _____ won two Nobel Prizes in different sciences, was born in Warsaw.»",
    options: [
      "who",
      "that",
      "which",
      "whose"
    ],
    correctIndex: 0,
    explanation: "En las oraciones de relativo explicativas (non-defining, entre comas) está prohibido usar «that» y, al referirse a una persona («Marie Curie»), es obligatorio usar «who»."
  },
  {
    id: "3eso_en_093",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Convert into Reported Speech (pay attention to both the modal and the time word): «I can repair your bicycle today,» said Leo. → Leo said that he _____ repair my bicycle _____.",
    options: [
      "can / that day",
      "could / that day",
      "could / today",
      "would / the day before"
    ],
    correctIndex: 1,
    explanation: "Al pasar al estilo indirecto con verbo introductorio en pasado («said»), el modal «can» retrocede a «could» y la referencia temporal «today» cambia a «that day»."
  },
  {
    id: "3eso_en_094",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Apply the standard tense backshift in Reported Speech: «We visited the Prado Museum on Friday,» explained Sara. → Sara explained that they _____ the Prado Museum on Friday.",
    options: [
      "visit",
      "have visited",
      "had visited",
      "were visiting"
    ],
    correctIndex: 2,
    explanation: "En el estilo indirecto, el Past Simple («visited») suele retroceder al Past Perfect («had visited») para reflejar anterioridad respecto al momento en que se informó."
  },
  {
    id: "3eso_en_095",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Transform this Yes/No question into Reported Speech accurately: «Do you play the violin?» asked Clara. → Clara asked me _____.",
    options: [
      "if did I play the violin",
      "that I played the violin",
      "do I play the violin",
      "if I played the violin"
    ],
    correctIndex: 3,
    explanation: "Las preguntas cerradas (Yes/No) en estilo indirecto se introducen con «if» o «whether», recuperan el orden afirmativo (sujeto + verbo, sin «do/did») y retroceden el tiempo verbal («play → played»)."
  },
  {
    id: "3eso_en_096",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "short",
    question: "Complete this Reported negative command (two words): «Don't touch the wet paint!» warned the caretaker. → The caretaker warned us _____ touch the wet paint.",
    placeholder: "Two words...",
    answer: "not to",
    acceptedAnswers: ["not to"],
    explanation: "Las órdenes y advertencias negativas en Reported Speech se construyen con «verbo + objeto + not to + infinitivo»: «warned us not to touch»."
  },
  {
    id: "3eso_en_097",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Watch out for the false friend! What does «sensible» mean in «Packing a waterproof jacket for a mountain hike is a very sensible decision»?",
    options: [
      "Sensata / razonable / prudente",
      "Sensible / emotiva / que se emociona fácilmente",
      "Sencilla / barata",
      "Sensacional / famosa"
    ],
    correctIndex: 0,
    explanation: "«Sensible» es un falso amigo clásico: significa «sensato/prudente», mientras que el adjetivo inglés para «sensible» (en el sentido afectivo o físico) es «sensitive»."
  },
  {
    id: "3eso_en_098",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Choose the three-part phrasal verb meaning «to have none left»: «We need to stop at the supermarket because we have completely _____ milk and eggs.»",
    options: [
      "looked up to",
      "run out of",
      "got on with",
      "broken down into"
    ],
    correctIndex: 1,
    explanation: "«Run out of» significa «quedarse sin algo / agotar las existencias» («We have run out of milk»)."
  },
  {
    id: "3eso_en_099",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "test",
    question: "Choose the right verb from this frequently confused pair: «Could you please _____ me your scientific calculator for ten minutes? I left mine in my locker.»",
    options: [
      "borrow",
      "remind",
      "lend",
      "win"
    ],
    correctIndex: 2,
    explanation: "«Lend» significa «prestar (dar temporalmente a alguien)», mientras que «borrow» significa «pedir o tomar prestado de alguien» («Can I borrow your calculator?»)."
  },
  {
    id: "3eso_en_100",
    courseId: "3eso",
    subjectId: "ingles",
    topicId: "en3_reported_vocab",
    type: "short",
    question: "Write the missing particle to complete the phrasal verb meaning «to postpone / delay until a later date»: «Because of the heavy snowstorm, the headteacher had to put _____ the match until next week.»",
    placeholder: "One short word...",
    answer: "off",
    acceptedAnswers: ["off"],
    explanation: "«Put off» es un phrasal verb muy frecuente de nivel B1 equivalente a «postpone» (aplazar o posponer una actividad)."
  }
);

window.EXAM_WORK_QUESTIONS.push(
  // =========================================================================
  // 3º ESO · TECNOLOGÍA Y DIGITALIZACIÓN — AMPLIACIÓN (051–100)
  // =========================================================================
  {
    id: "3eso_td_051",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "Además de termoplásticos y termoestables, ¿qué propiedad caracteriza a los plásticos ELASTÓMEROS (como el caucho natural, el neopreno o la silicona)?",
    options: [
      "Su extraordinaria elasticidad: soportan grandes deformaciones bajo tensión y recuperan su forma inicial al cesar el esfuerzo, aunque no pueden fundirse de nuevo",
      "Su rigidez extrema similar al acero templado sin ninguna deformación",
      "Que se disuelven instantáneamente al entrar en contacto con agua fría",
      "Que conducen la electricidad mejor que el cobre puro"
    ],
    correctIndex: 0,
    explanation: "Las cadenas poliméricas entrecruzadas en red flexible otorgan a los elastómeros gran elasticidad y adherencia, haciéndolos idóneos para neumáticos, juntas estancas, suelas y trajes de neopreno."
  },
  {
    id: "3eso_td_052",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Qué proceso industrial de conformación de plásticos se emplea para obtener perfiles continuos de sección constante —como tuberías de PVC, mangueras, canaletas o el recubrimiento aislante de cables—?",
    options: [
      "Moldeo por soplado en botellas cerradas",
      "Extrusión: el termoplástico fundido es empujado por un tornillo sin fin a través de una boquilla o hilera con la forma de la sección deseada",
      "Forja en frío con martillo pilón",
      "Soldadura por arco eléctrico"
    ],
    correctIndex: 1,
    explanation: "En la extrusión continua el material plástico fundido sale ininterrumpidamente por la matriz con el perfil deseado y se enfría inmediatamente en un baño de agua o aire."
  },
  {
    id: "3eso_td_053",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "short",
    question: "¿Cómo se llama el lenguaje estándar de instrucciones de control numérico (que da también su extensión de archivo) generado por el laminador («slicer») para indicar a la impresora 3D cada trayectoria, velocidad y temperatura?",
    placeholder: "Nombre del código...",
    answer: "G-code",
    acceptedAnswers: ["g-code", "gcode", "g code", "codigo g", ".gcode"],
    explanation: "El archivo G-code contiene órdenes secuenciales (como mover los ejes X, Y, Z, calentar el extrusor o depositar filamento) que interpreta directamente el firmware de la impresora 3D."
  },
  {
    id: "3eso_td_054",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "Al configurar una pieza en el laminador para imprimirla en 3D (FDM), ¿qué función cumplen el porcentaje de relleno («infill») y las estructuras de soporte?",
    options: [
      "El relleno determina el color del filamento y los soportes sustituyen al motor paso a paso",
      "El relleno siempre debe ser del 100 % para que la impresora encienda",
      "El relleno crea una malla interna que equilibra resistencia, peso y ahorro de material, mientras los soportes sostienen temporalmente los voladizos pronunciados que caerían por gravedad",
      "Los soportes sirven únicamente para enfriar el plástico mediante agua"
    ],
    correctIndex: 2,
    explanation: "Ajustar el relleno (habitualmente entre 15 % y 30 % en rejilla o giroide) ahorra horas y plástico sin sacrificar rigidez; los soportes se retiran manualmente al terminar la impresión."
  },
  {
    id: "3eso_td_055",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "Si necesitas imprimir en 3D una pieza mecánica funcional que estará en el exterior expuesta al sol y a pequeños golpes, ¿por qué suele preferirse filamento PETG o ABS frente al PLA básico?",
    options: [
      "Porque el PLA no puede imprimirse en impresoras de filamento FDM",
      "Porque el ABS y el PETG son metales ferrosos imantados",
      "Porque el PLA se funde únicamente por encima de 1000 °C",
      "Porque el PETG y el ABS ofrecen mayor resistencia térmica y mecánica frente a impactos y deformación por calor (el PLA se reblandece hacia los 55–60 °C)"
    ],
    correctIndex: 3,
    explanation: "Mientras el PLA destaca por su facilidad de impresión y origen vegetal en prototipos escolares, el PETG y el ABS resisten mejor temperaturas elevadas y esfuerzos mecánicos continuos."
  },
  {
    id: "3eso_td_056",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "short",
    question: "En dibujo técnico y planos generados desde CAD, ¿cómo se denomina el proceso normalizado de indicar las medidas reales exactas de una pieza mediante cifras, líneas auxiliares y flechas?",
    placeholder: "Una palabra...",
    answer: "Acotación",
    acceptedAnswers: ["acotacion", "la acotacion", "acotar"],
    explanation: "La acotación normalizada permite que cualquier taller o fabricante construya la pieza con las dimensiones exactas (habitualmente expresadas en milímetros) con independencia de la escala del plano."
  },
  {
    id: "3eso_td_057",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿En qué se diferencia la tecnología de impresión 3D por estereolitografía (SLA / resina) frente a la impresión de filamento fundido (FDM)?",
    options: [
      "En la SLA se solidifica capa a capa una resina líquida fotosensible mediante luz ultravioleta, logrando altísima resolución y acabados muy finos",
      "La SLA utiliza rollos de cable de cobre en lugar de plástico",
      "La SLA corta bloques de madera maciza con una sierra circular",
      "La SLA no requiere ningún modelo digital 3D previo"
    ],
    correctIndex: 0,
    explanation: "Las impresoras de resina (SLA/MSLA) consiguen detalles microscópicos ideales para odontología, joyería y miniaturas, aunque exigen lavado y curado UV posterior con guantes protectores."
  },
  {
    id: "3eso_td_058",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Qué caracteriza a los «materiales inteligentes» (como las aleaciones con memoria de forma —Nitinol— o los materiales piezoeléctricos y termocrómicos)?",
    options: [
      "Que contienen siempre un microprocesador conectado por Wi-Fi",
      "Que modifican de manera controlada y reversible alguna de sus propiedades físicas (forma, color o señal eléctrica) al recibir estímulos externos como calor, luz o presión",
      "Que son materiales exclusivamente naturales extraídos de rocas volcánicas",
      "Que no pueden emplearse en medicina ni en ingeniería aeroespacial"
    ],
    correctIndex: 1,
    explanation: "Por ejemplo, el Nitinol recupera su forma original al calentarse (muy útil en stents médicos y ortodoncia) y los cristales piezoeléctricos generan voltaje al ser comprimidos."
  },
  {
    id: "3eso_td_059",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "test",
    question: "¿Por qué los «microplásticos» (fragmentos de plástico menores de 5 mm) suponen un grave reto medioambiental global?",
    options: [
      "Porque se biodegradan completamente en menos de veinticuatro horas",
      "Porque aumentan la fertilidad natural de los arrecifes de coral",
      "Porque proceden de la fragmentación de residuos y fibras sintéticas, persisten durante siglos en mares y suelos y entran en la cadena trófica afectando a organismos y personas",
      "Porque únicamente existen en laboratorios espaciales fuera de la Tierra"
    ],
    correctIndex: 2,
    explanation: "Reducir los plásticos de un solo uso, diseñar productos reparables, separar correctamente los envases y desarrollar bioplásticos verdaderamente compostables son medidas clave frente a esta contaminación."
  },
  {
    id: "3eso_td_060",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_materiales_3d",
    type: "short",
    question: "¿Cómo se llama la operación fundamental de modelado 3D en programas CAD (como FreeCAD o Fusion) que consiste en prolongar un boceto plano 2D a lo largo de un eje perpendicular para darle volumen y crear un sólido 3D?",
    placeholder: "Una palabra...",
    answer: "Extrusión",
    acceptedAnswers: ["extrusion", "la extrusion", "extruir", "extrudir"],
    explanation: "A partir de un perfil 2D cerrado (un rectángulo, círculo o polígono), la herramienta de extrusión añade altura o profundidad formando prismas, cilindros o vaciados."
  },
  {
    id: "3eso_td_061",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "Unas pinzas de precisión, una caña de pescar y el antebrazo humano son palancas de TERCER GÉNERO (la fuerza se aplica entre el punto de apoyo y la resistencia). ¿Por qué resultan tan útiles pese a tener desventaja mecánica?",
    options: [
      "Porque reducen siempre a la cuarta parte el peso de la carga",
      "Porque permiten eliminar completamente el punto de apoyo",
      "Porque solo funcionan bajo el agua",
      "Porque aunque requieren mayor fuerza motriz que la resistencia, multiplican el desplazamiento, la velocidad y la precisión en el extremo de trabajo"
    ],
    correctIndex: 3,
    explanation: "En una palanca de tercer género el brazo de fuerza es menor que el brazo de resistencia (F > R), pero un pequeño movimiento del músculo o los dedos produce un recorrido amplio y preciso en la punta."
  },
  {
    id: "3eso_td_062",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Qué ventaja práctica aporta una polea fija simple colgada del techo cuando izamos un cubo de 100 N de peso?",
    options: [
      "No disminuye la fuerza necesaria (F = 100 N), pero cambia la dirección del esfuerzo permitiendo tirar hacia abajo cómodamente ayudados por nuestro propio peso",
      "Reduce la fuerza necesaria a exactamente 25 N",
      "Duplica la velocidad del cubo reduciendo a la mitad la cuerda",
      "Transforma el movimiento lineal en corriente alterna"
    ],
    correctIndex: 0,
    explanation: "Una polea fija actúa como una palanca de primer género de brazos iguales; para dividir la fuerza motriz hace falta incorporar poleas móviles o polipastos."
  },
  {
    id: "3eso_td_063",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "short",
    question: "Para subir un barril de peso R = 600 N a una altura de h = 1 m se usa una rampa (plano inclinado sin rozamiento) de longitud L = 4 m. Aplicando F · L = R · h, ¿qué fuerza mínima en newtons (N) se requiere?",
    placeholder: "Número en newtons (N)...",
    answer: "150",
    acceptedAnswers: ["150", "150 n", "150n", "150 newtons"],
    explanation: "Despejando de la ley del plano inclinado: F = (R · h) / L = (600 N · 1 m) / 4 m = 150 N (se recorre 4 veces más distancia, pero se reduce 4 veces el esfuerzo)."
  },
  {
    id: "3eso_td_064",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "Un sistema de engranajes presenta una relación de transmisión i = N₂ / N₁ = 0,25 (es decir, 1/4). ¿Qué indica este valor sobre la velocidad y la fuerza (par) en el eje de salida?",
    options: [
      "Es un sistema multiplicador de velocidad que gira 4 veces más rápido que el motor",
      "Es un sistema reductor de velocidad (la salida gira 4 veces más despacio) que, a cambio, multiplica por 4 el par motor o fuerza de giro disponible",
      "Ambos ejes giran exactamente a la misma velocidad y con igual fuerza",
      "El mecanismo está bloqueado y no puede transmitir movimiento"
    ],
    correctIndex: 1,
    explanation: "En toda transmisión mecánica la potencia (producto de par por velocidad angular) se conserva idealmente: cuando i < 1 se reduce velocidad para ganar fuerza, como en la primera marcha de un vehículo."
  },
  {
    id: "3eso_td_065",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "En un tren de engranajes compuesto, el motor hace girar a N₁ = 1200 rpm un piñón Z₁ = 10 dientes que engrana con Z₂ = 20 dientes. Solidario al eje de Z₂ gira Z₃ = 15 dientes que engrana con la rueda final Z₄ = 45 dientes. ¿A qué velocidad gira Z₄?",
    options: [
      "600 rpm",
      "400 rpm",
      "200 rpm",
      "100 rpm"
    ],
    correctIndex: 2,
    explanation: "La relación total es i = (Z₁ · Z₃) / (Z₂ · Z₄) = (10 · 15) / (20 · 45) = 150 / 900 = 1/6. Por tanto, N₄ = 1200 rpm · (1/6) = 200 rpm."
  },
  {
    id: "3eso_td_066",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "short",
    question: "¿Cómo se denomina la pieza giratoria de contorno ovalado o asimétrico (empleada en el árbol de... de los motores para abrir y cerrar válvulas) que empuja a un seguidor produciendo un movimiento rectilíneo alternativo intermitente?",
    placeholder: "Una palabra...",
    answer: "Leva",
    acceptedAnswers: ["leva", "la leva", "mecanismo de leva", "levas"],
    explanation: "La leva transforma un movimiento circular continuo en un movimiento lineal alternativo no uniforme (programado por el perfil geométrico de su saliente), habitualmente ayudado por un muelle de retorno."
  },
  {
    id: "3eso_td_067",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Qué transformación de movimiento realiza el mecanismo tornillo-tuerca (o husillo-tuerca), muy presente en gatos de automóvil, tornillos de banco y los ejes de las impresoras 3D?",
    options: [
      "Transforma un movimiento rectilíneo alternativo en corriente eléctrica",
      "Transmite movimiento circular a alta velocidad sin ninguna reducción",
      "Mantiene siempre ambos elementos en movimiento rectilíneo sin giros",
      "Transforma un movimiento circular en un desplazamiento rectilíneo muy preciso y con gran multiplicación de fuerza"
    ],
    correctIndex: 3,
    explanation: "Cada vuelta completa del tornillo hace avanzar la tuerca una pequeña distancia (el paso de rosca), proporcionando gran precisión micrométrica y elevada capacidad de sujeción o elevación."
  },
  {
    id: "3eso_td_068",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Qué función cumple intercalar un tercer engranaje intermedio («engranaje loco») entre la rueda dentada motriz y la rueda dentada conducida?",
    options: [
      "Logra que la rueda conducida gire en el MISMO sentido que la motriz, sin modificar la relación de transmisión entre la primera y la última rueda",
      "Duplica automáticamente la potencia eléctrica suministrada por la batería",
      "Impide que la rueda conducida gire en absoluto",
      "Cambia el ángulo de los ejes a 90 grados en planos perpendiculares"
    ],
    correctIndex: 0,
    explanation: "Dos engranajes en contacto invierten el sentido de giro; al añadir un engranaje loco intermedio el sentido se invierte dos veces (recuperando el original) y su número de dientes se cancela en el cálculo de velocidades."
  },
  {
    id: "3eso_td_069",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "test",
    question: "¿Para qué sirve el mecanismo de «trinquete» (una rueda de dientes inclinados combinada con una uñeta o gatillo, presente en llaves de carraca, cabrestantes y persianas)?",
    options: [
      "Para multiplicar por diez la velocidad de rotación de una bicicleta",
      "Para permitir el giro libre en un único sentido y bloquear el retroceso en sentido contrario como elemento de retención y seguridad",
      "Para convertir movimiento alterno de pistones en giro continuo",
      "Para unir dos ejes que vibran a gran distancia mediante una correa elástica"
    ],
    correctIndex: 1,
    explanation: "La uñeta desliza sobre los flancos suaves de los dientes al girar en el sentido permitido, pero se encaja contra el flanco recto si el eje intenta retroceder."
  },
  {
    id: "3eso_td_070",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_mecanismos",
    type: "short",
    question: "En un balancín (palanca de primer género), una niña de 300 N se sienta a 2 m del punto de apoyo. ¿A cuántos metros del apoyo debe sentarse en el lado opuesto un compañero de 400 N para mantener el equilibrio?",
    placeholder: "Distancia en metros (ej. 1,5)...",
    answer: "1,5",
    acceptedAnswers: ["1,5", "1.5", "1,5 m", "1.5 m"],
    explanation: "Aplicando la ley de la palanca F₁ · d₁ = F₂ · d₂: 300 N · 2 m = 400 N · d₂ → d₂ = 600 / 400 = 1,5 m."
  },
  {
    id: "3eso_td_071",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "Según el código internacional de colores de resistencias fijas (Negro=0, Marrón=1, Rojo=2...), ¿qué valor nominal corresponde a una resistencia con las bandas Marrón – Negro – Rojo – Dorado?",
    options: [
      "100 Ω (±5 %)",
      "120 Ω (±5 %)",
      "1000 Ω o 1 kΩ (±5 %)",
      "10 000 Ω o 10 kΩ (±5 %)"
    ],
    correctIndex: 2,
    explanation: "Las dos primeras bandas indican las cifras significativas (Marrón = 1, Negro = 0 → 10), la tercera es el multiplicador (Rojo = ×10² = ×100) y el dorado indica ±5 % de tolerancia: 10 · 100 = 1000 Ω = 1 kΩ."
  },
  {
    id: "3eso_td_072",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Cómo se comporta un termistor de tipo NTC (coeficiente de temperatura negativo), muy utilizado como sensor de temperatura en impresoras 3D y electrodomésticos?",
    options: [
      "Su resistencia eléctrica permanece exactamente constante a cualquier temperatura",
      "Aumenta su resistencia drásticamente al subir la temperatura",
      "Solo cambia su resistencia cuando recibe luz ultravioleta intensa",
      "Su resistencia eléctrica DISMINUYE al aumentar la temperatura, permitiendo a un circuito medir el calor de forma precisa"
    ],
    correctIndex: 3,
    explanation: "A diferencia de los termistores PTC (donde la resistencia sube con el calor), en los NTC la resistencia baja al calentarse, traduciendo cambios térmicos en variaciones de voltaje fáciles de leer."
  },
  {
    id: "3eso_td_073",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "short",
    question: "¿Cómo se llama el componente electrónico semiconductor de dos terminales (ánodo y cátodo) que actúa como una válvula eléctrica, permitiendo el paso de corriente en un solo sentido (polarización directa) y bloqueándolo en sentido inverso?",
    placeholder: "Una palabra...",
    answer: "Diodo",
    acceptedAnswers: ["diodo", "el diodo", "diodo semiconductor", "diodo rectificador"],
    explanation: "El diodo semiconductor es esencial en fuentes de alimentación (rectificación de corriente alterna a continua), protección contra inversión de polaridad y, en su variante emisora de luz, como LED."
  },
  {
    id: "3eso_td_074",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Qué función cumple un «potenciómetro» en un circuito electrónico analógico (como el mando de volumen de un equipo de sonido o un regulador manual de luz)?",
    options: [
      "Es una resistencia variable cuyo valor óhmico se ajusta manualmente girando o deslizando un cursor para regular la tensión o corriente del circuito",
      "Almacena energía química irreversible como una pila alcalina",
      "Emite ondas de radio de larga distancia sin antena",
      "Convierte energía mecánica rotatoria en corriente alterna trifásica"
    ],
    correctIndex: 0,
    explanation: "El potenciómetro dispone de tres terminales (dos extremos fijos y un cursor móvil central), funcionando habitualmente como divisor de tensión variable."
  },
  {
    id: "3eso_td_075",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "Al utilizar un polímetro (multímetro) en el taller de tecnología, ¿cómo deben conectarse correctamente las puntas para medir voltaje (voltímetro) e intensidad (amperímetro)?",
    options: [
      "Ambos deben conectarse siempre en serie cortando el cable",
      "El voltímetro se conecta en PARALELO con el componente a medir, mientras que el amperímetro se conecta en SERIE abriendo el circuito para que toda la corriente pase por él",
      "El voltímetro se conecta en serie y el amperímetro en paralelo sobre la pila",
      "Ambos se miden siempre con la fuente de alimentación desconectada"
    ],
    correctIndex: 1,
    explanation: "Conectar un amperímetro en paralelo sobre una pila provoca un cortocircuito que funde su fusible; en cambio, el voltímetro tiene altísima resistencia interna y se coloca en paralelo."
  },
  {
    id: "3eso_td_076",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "short",
    question: "¿Qué magnitud eléctrica —cuya unidad en el Sistema Internacional es el vatio (W)— mide la cantidad de energía eléctrica que consume o entrega un dispositivo por cada segundo de funcionamiento?",
    placeholder: "Una o dos palabras...",
    answer: "Potencia eléctrica",
    acceptedAnswers: ["potencia", "potencia electrica", "la potencia", "la potencia electrica"],
    explanation: "La potencia eléctrica (P = E / t = V · I) indica la rapidez con la que un receptor convierte la energía eléctrica en luz, calor o movimiento; 1 W equivale a 1 julio por segundo."
  },
  {
    id: "3eso_td_077",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "¿Qué fenómeno describe el «efecto Joule» en un conductor eléctrico y en qué electrodomésticos se aprovecha deliberadamente?",
    options: [
      "El enfriamiento automático de un cable cuando aumenta la intensidad de corriente",
      "La transformación directa de electricidad en ondas sonoras en un altavoz",
      "La generación de calor al circular corriente por una resistencia debido a las colisiones de los electrones, aprovechada en tostadoras, planchas, radiadores y hornos eléctricos",
      "La atracción magnética de piezas de plástico mediante una bobina"
    ],
    correctIndex: 2,
    explanation: "El calor disipado por efecto Joule viene dado por Q = I² · R · t; mientras resulta deseable en resistencias calefactoras, en líneas de transporte eléctrico se minimiza elevando la tensión para reducir la intensidad."
  },
  {
    id: "3eso_td_078",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "En electrónica digital, si construimos un circuito de seguridad con una puerta lógica AND de dos entradas (A y B), ¿en qué caso concreto se activará la salida con valor «1»?",
    options: [
      "Siempre que ambas entradas valgan «0»",
      "Cuando una entrada valga «1» y la otra valga «0»",
      "En cualquier combinación posible independientemente de A y B",
      "Únicamente cuando AMBAS entradas A y B tengan simultáneamente el valor lógico «1»"
    ],
    correctIndex: 3,
    explanation: "La puerta AND implementa el producto lógico (S = A · B): equivale a dos interruptores en serie y exige que se cumplan todas las condiciones a la vez (por ejemplo, pulsar dos botones de seguridad en una prensa)."
  },
  {
    id: "3eso_td_079",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "test",
    question: "En lógica binaria, ¿qué salida produce una puerta inversora NOT al recibir una entrada «1», y cuándo devuelve «1» una puerta lógica OR de dos entradas?",
    options: [
      "La puerta NOT devuelve «0» (invierte el bit), y la puerta OR devuelve «1» siempre que al menos una de sus entradas (o ambas) valga «1»",
      "La puerta NOT devuelve «1» y la puerta OR solo devuelve «1» cuando ambas entradas son «0»",
      "Ambas puertas devuelven siempre «0» en todos los casos",
      "La puerta NOT suma dos bits y la puerta OR los multiplica"
    ],
    correctIndex: 0,
    explanation: "Las puertas básicas AND, OR y NOT son los ladrillos elementales a partir de los cuales se construyen todos los circuitos digitales, memorias y microprocesadores modernos."
  },
  {
    id: "3eso_td_080",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_electricidad_electronica",
    type: "short",
    question: "En electrónica digital e informática, ¿cuántos bits (dígitos binarios 0 o 1) componen exactamente 1 byte?",
    placeholder: "Número entero...",
    answer: "8",
    acceptedAnswers: ["8", "8 bits", "ocho", "ocho bits"],
    explanation: "Un byte equivale a 8 bits y permite representar 2⁸ = 256 combinaciones distintas (suficientes para codificar los caracteres básicos ASCII o valores de 0 a 255)."
  },
  {
    id: "3eso_td_081",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "En el lenguaje de programación Python, ¿a qué tipos de datos básicos corresponden respectivamente los literales `42`, `42.0`, `\"42\"` y `True`?",
    options: [
      "Todos pertenecen exactamente al mismo tipo numérico entero",
      "Entero (`int`), decimal en coma flotante (`float`), cadena de texto (`str`) y booleano (`bool`)",
      "Booleano, lista, entero y carácter",
      "Cadena de texto, entero, booleano y diccionario"
    ],
    correctIndex: 1,
    explanation: "Conocer los tipos de datos es vital en programación porque determina qué operaciones pueden realizarse (por ejemplo, `\"42\" + \"1\"` concatena texto dando `\"421\"`, mientras `42 + 1` suma dando `43`)."
  },
  {
    id: "3eso_td_082",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "Dada la lista en Python `sensores = [\"luz\", \"gas\", \"sonido\", \"tacto\"]`, ¿qué valor devuelve la expresión `sensores[2]`?",
    options: [
      "\"luz\"",
      "\"gas\"",
      "\"sonido\"",
      "\"tacto\""
    ],
    correctIndex: 2,
    explanation: "En Python (como en C, Java y JavaScript) la indexación de listas comienza en 0: índice 0 es `\"luz\"`, índice 1 es `\"gas\"` e índice 2 corresponde a `\"sonido\"`."
  },
  {
    id: "3eso_td_083",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "short",
    question: "En Python, el operador `%` (módulo) devuelve el resto de la división entera. ¿Qué número entero resulta de evaluar `17 % 5`?",
    placeholder: "Número entero...",
    answer: "2",
    acceptedAnswers: ["2"],
    explanation: "Al dividir 17 entre 5 el cociente entero es 3 (3 · 5 = 15) y el resto es 17 − 15 = 2; el operador `%` es muy útil para comprobar divisibilidad o si un número es par (`n % 2 == 0`)."
  },
  {
    id: "3eso_td_084",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué ventaja fundamental aporta organizar un programa extenso en FUNCIONES propias reutilizables en lugar de escribir todo el código seguido sin dividirlo?",
    options: [
      "Obliga al ordenador a consumir mucha más memoria RAM en tareas sencillas",
      "Impide volver a ejecutar un bloque de instrucciones más de una vez",
      "Elimina la necesidad de utilizar variables o condicionales en el programa",
      "Favorece la modularidad: evita duplicar código, mejora la legibilidad, permite reutilizar soluciones y simplifica enormemente la búsqueda de errores (depuración)"
    ],
    correctIndex: 3,
    explanation: "Descomponer un problema grande en subproblemas independientes resueltos mediante funciones es uno de los pilares del pensamiento computacional."
  },
  {
    id: "3eso_td_085",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿Qué valor final queda guardado en la variable `x` tras finalizar la ejecución de este bucle en Python?\n\nx = 10\nwhile x > 4:\n    x = x - 3",
    options: [
      "4",
      "7",
      "1",
      "10"
    ],
    correctIndex: 0,
    explanation: "Trazando iteración a iteración: inicio `x = 10` (10 > 4 es cierto → `x` pasa a 7); siguiente vuelta (7 > 4 es cierto → `x` pasa a 4); ahora `4 > 4` es falso, el bucle termina y `x` vale 4."
  },
  {
    id: "3eso_td_086",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "short",
    question: "¿Cómo se denominan los dispositivos de entrada de un robot o sistema automático (como un detector ultrasónico de distancia, un fotodiodo infrarrojo o un acelerómetro) que captan magnitudes físicas del entorno y las envían al controlador?",
    placeholder: "Una palabra (plural o singular)...",
    answer: "Sensores",
    acceptedAnswers: ["sensores", "sensor", "los sensores"],
    explanation: "Los sensores actúan como los «sentidos» de un sistema robótico: transforman estímulos físicos (luz, distancia, sonido, temperatura, inclinación) en señales eléctricas que el microcontrolador procesa."
  },
  {
    id: "3eso_td_087",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "¿En qué principio físico se basa un sensor ultrasónico de distancia (como el popular módulo HC-SR04 de robots Arduino) para detectar un obstáculo delante del robot?",
    options: [
      "En medir el peso del obstáculo mediante una balanza magnética",
      "En emitir un pulso de ultrasonidos, medir el tiempo que tarda el eco en regresar tras rebotar en el objeto y calcular la distancia dividiendo entre dos el recorrido total",
      "En fotografiar el obstáculo con rayos X de alta frecuencia",
      "En detectar únicamente el calor corporal de seres vivos"
    ],
    correctIndex: 1,
    explanation: "Conociendo la velocidad del sonido en el aire (~343 m/s), la distancia al obstáculo es d = (v · t_eco) / 2, de forma análoga a la ecolocalización de los murciélagos y delfines."
  },
  {
    id: "3eso_td_088",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "Al conectar componentes a una placa microcontroladora (como Arduino o micro:bit), ¿qué diferencia existe entre una entrada DIGITAL y una entrada ANALÓGICA?",
    options: [
      "La entrada digital mide temperaturas exactas con decimales y la analógica solo detecta encendido/apagado",
      "Ambas entradas leen exclusivamente texto escrito desde un teclado",
      "La entrada digital distingue únicamente dos estados discretos (alto/bajo, 1/0, como un pulsador), mientras la entrada analógica lee una gama gradual de niveles de tensión (como un potenciómetro o una LDR)",
      "Las entradas analógicas no pueden conectarse nunca a sensores ambientales"
    ],
    correctIndex: 2,
    explanation: "Los pines analógicos disponen de un conversor analógico-digital (ADC) que traduce voltajes intermedios (por ejemplo entre 0 V y 5 V) en valores enteros graduales (0 a 1023 en un ADC de 10 bits)."
  },
  {
    id: "3eso_td_089",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "test",
    question: "Durante la depuración («debugging») de un programa en Python, ¿qué distingue un error de SINTAXIS de un error LÓGICO?",
    options: [
      "El error lógico impide guardar el archivo y el de sintaxis solo afecta a los colores de la pantalla",
      "Los errores de sintaxis solo ocurren en hardware físico y nunca en el código",
      "No existe diferencia práctica entre ambos tipos de fallo",
      "El error de sintaxis viola las reglas de escritura del lenguaje (como olvidar dos puntos o un paréntesis) e impide ejecutar el código, mientras el error lógico permite ejecutarlo pero da un resultado equivocado"
    ],
    correctIndex: 3,
    explanation: "El intérprete avisa inmediatamente del número de línea en un error de sintaxis; en cambio, los errores lógicos (por ejemplo, restar en lugar de sumar) exigen pruebas sistemáticas y trazas para detectarlos."
  },
  {
    id: "3eso_td_090",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_programacion",
    type: "short",
    question: "En Python, ¿qué palabra clave reservada de tres letras se escribe al inicio de la línea para definir una nueva función (como en `___ saludar(nombre):`)?",
    placeholder: "Tres letras...",
    answer: "def",
    acceptedAnswers: ["def"],
    explanation: "En Python las funciones se declaran con `def nombre_funcion(parametros):` seguido del bloque de instrucciones indentado."
  },
  {
    id: "3eso_td_091",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Qué función principal cumple el «router» (enrutador) en la red informática de una casa o de un instituto?",
    options: [
      "Interconecta la red local (LAN) con redes externas como Internet, eligiendo la ruta adecuada para encaminar los paquetes de datos hacia su dirección IP de destino",
      "Almacena de forma permanente todos los vídeos y documentos de los usuarios como un disco duro",
      "Sustituye al sistema operativo de los teléfonos y ordenadores conectados",
      "Genera energía eléctrica para alimentar los monitores del aula"
    ],
    correctIndex: 0,
    explanation: "El router doméstico moderno suele integrar en un solo equipo la función de encaminador entre redes, un switch Ethernet para conexiones por cable y un punto de acceso Wi-Fi."
  },
  {
    id: "3eso_td_092",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Qué diferencia fundamental existe entre la dirección IP y la dirección MAC de un ordenador o teléfono móvil?",
    options: [
      "La dirección MAC cambia cada minuto y la dirección IP está grabada en el teclado",
      "La dirección IP es un identificador lógico asignado dentro de la red (que cambia al conectarse a otra red), mientras la dirección MAC es un identificador físico único grabado de fábrica en la tarjeta de red",
      "Solo los ordenadores de la marca Apple poseen dirección MAC",
      "La dirección IP sirve únicamente para impresoras sin conexión a Internet"
    ],
    correctIndex: 1,
    explanation: "La dirección MAC (de 48 bits en formato hexadecimal, p. ej. `00:1A:2B:3C:4D:5E`) identifica a la interfaz de red en la red local, mientras la IP localiza el dispositivo en el enrutamiento global."
  },
  {
    id: "3eso_td_093",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "short",
    question: "¿Cómo se denomina la barrera de seguridad informática (en forma de programa o dispositivo de red) que inspecciona y filtra el tráfico entrante y saliente según reglas para impedir accesos no autorizados?",
    placeholder: "En español o en inglés...",
    answer: "Cortafuegos",
    acceptedAnswers: ["cortafuegos", "firewall", "el cortafuegos", "el firewall"],
    explanation: "El cortafuegos («firewall») controla qué puertos y conexiones de red están permitidos o bloqueados entre un equipo o red local e Internet."
  },
  {
    id: "3eso_td_094",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿En qué se diferencian un «troyano» y un «gusano» («worm») dentro de las categorías clásicas de software malicioso (malware)?",
    options: [
      "El troyano es un programa antivirus legal y el gusano es un fallo del monitor",
      "Ambos requieren siempre que el usuario entregue su ordenador físicamente al atacante",
      "El troyano se disfraza de aplicación legítima o archivo inofensivo para engañar al usuario y abrir accesos ocultos, mientras el gusano se autorreplica y propaga automáticamente por la red",
      "El gusano solo afecta a cables físicos y el troyano únicamente a videojuegos en consola"
    ],
    correctIndex: 2,
    explanation: "Descargar programas únicamente de tiendas o repositorios oficiales y mantener el sistema operativo actualizado reduce drásticamente el riesgo de infección por troyanos y gusanos."
  },
  {
    id: "3eso_td_095",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Cuál de los siguientes hábitos constituye la práctica más sólida y segura para gestionar las contraseñas de tus cuentas digitales?",
    options: [
      "Utilizar exactamente la misma contraseña fácil de recordar en el correo, las redes sociales y la plataforma escolar",
      "Elegir como clave tu fecha de nacimiento seguida de `1234` para no olvidarla",
      "Anotar todas las contraseñas en un papel pegado a la pantalla del aula",
      "Crear contraseñas largas, complejas y DISTINTAS para cada servicio (o frases de paso extensas) y administrarlas con un gestor de contraseñas cifrado"
    ],
    correctIndex: 3,
    explanation: "Si una web sufre una filtración de datos, reutilizar la misma contraseña permite a los atacantes entrar automáticamente en todas tus demás cuentas (ataque de relleno de credenciales)."
  },
  {
    id: "3eso_td_096",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "short",
    question: "¿Con qué siglas de tres letras (en inglés) se conoce la tecnología de red privada virtual que crea un túnel cifrado para proteger nuestra conexión y privacidad al usar redes Wi-Fi públicas?",
    placeholder: "Tres siglas...",
    answer: "VPN",
    acceptedAnswers: ["vpn", "una vpn", "red privada virtual"],
    explanation: "Una VPN (Virtual Private Network) cifra el tráfico entre tu dispositivo y un servidor seguro, impidiendo que terceros conectados a la misma red Wi-Fi abierta intercepten tus datos."
  },
  {
    id: "3eso_td_097",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "¿Por qué la regla «3-2-1» de copias de seguridad recomienda mantener al menos una copia de tus archivos importantes fuera del equipo principal (en un disco desconectado o en la nube)?",
    options: [
      "Porque si el ordenador sufre una avería física, un robo o un ataque de ransomware que cifra el disco interno, la copia externa aislada permite restaurar los archivos sin pérdida",
      "Porque guardar archivos en un disco externo duplica la velocidad del procesador",
      "Porque los ordenadores borran automáticamente todos los documentos cada viernes",
      "Porque es obligatorio por ley para poder encender el navegador web"
    ],
    correctIndex: 0,
    explanation: "La regla 3-2-1 aconseja tener 3 copias de los datos, en 2 soportes distintos y al menos 1 copia almacenada en una ubicación separada o desconectada."
  },
  {
    id: "3eso_td_098",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "Si creas una presentación multimedia adaptando textos e imágenes publicados bajo la licencia Creative Commons «CC BY-SA» (como los artículos de Wikipedia), ¿qué te obliga a cumplir la condición «SA» (CompartirIgual)?",
    options: [
      "Pagar obligatoriamente una cuota económica por cada alumno que vea la presentación",
      "Licenciar y compartir tu obra derivada exactamente bajo la misma licencia libre (CC BY-SA), además de citar la autoría original",
      "No modificar jamás ni una sola palabra ni recortar ninguna imagen",
      "Publicar tu trabajo únicamente en formato impreso en papel"
    ],
    correctIndex: 1,
    explanation: "La cláusula ShareAlike («SA» o CompartirIgual) garantiza que las mejoras sobre una obra libre sigan siendo libres para toda la comunidad, impidiendo que nadie cierre sus derechos."
  },
  {
    id: "3eso_td_099",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "test",
    question: "Recibes en un grupo de mensajería una noticia viral muy alarmante que pide reenviarla con urgencia. ¿Qué actitud crítica resulta esencial para frenar la desinformación («fake news»)?",
    options: [
      "Reenviarla inmediatamente a todos tus contactos antes de leerla entera",
      "Aceptarla como cierta únicamente porque tiene miles de «me gusta» y signos de exclamación",
      "Detenerte antes de compartir, comprobar la fuente original y la fecha, contrastar la información en medios rigurosos o verificadores independientes y desconfiar de titulares sensacionalistas",
      "Borrar tu cuenta de correo electrónico y desconectar el router"
    ],
    correctIndex: 2,
    explanation: "Los bulos apelan deliberadamente a emociones intensas (miedo, indignación, urgencia) para saltarse nuestro pensamiento crítico; verificar antes de compartir corta la cadena de desinformación."
  },
  {
    id: "3eso_td_100",
    courseId: "3eso",
    subjectId: "tecnologia_digitalizacion",
    topicId: "td3_ciberseguridad",
    type: "short",
    question: "¿Con qué palabra se designa el hostigamiento, humillación, difusión de rumores o amenazas repetidas hacia una persona (frecuentemente entre iguales) a través de Internet, redes sociales o aplicaciones de mensajería?",
    placeholder: "Una palabra...",
    answer: "Ciberacoso",
    acceptedAnswers: ["ciberacoso", "el ciberacoso", "cyberbullying", "ciberbullying"],
    explanation: "El ciberacoso (o «cyberbullying») puede prolongarse las 24 horas y viralizarse rápidamente; ante cualquier caso es fundamental guardar pruebas, bloquear al agresor y pedir ayuda inmediata a adultos, docentes o teléfonos de apoyo."
  }
);
