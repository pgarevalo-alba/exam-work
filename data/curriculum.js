/**
 * EXAM-WORK · Estructura curricular oficial (Comunidad de Madrid · LOMLOE, Decreto 65/2022)
 * Asignaturas obligatorias troncales/académicas (sin Música, Educación Física ni Plástica),
 * con Geografía e Historia separadas y acceso directo al temario en los 4 cursos (1º a 4º ESO).
 */
window.EXAM_WORK_CURRICULUM = {
  region: "Comunidad de Madrid",
  framework: "LOMLOE · Decreto 65/2022",
  courses: [
    {
      id: "1eso",
      name: "1º ESO",
      shortName: "1º ESO",
      subtitle: "Primer curso de Secundaria",
      description: "6 asignaturas · 47 temas con 100 preguntas diferentes en cada tema (4.700 preguntas).",
      subjects: [
        {
          id: "lengua",
          name: "Lengua Castellana y Literatura",
          shortName: "Lengua",
          accent: "#dc2626",
          icon: "book",
          topics: [
            { id: "l1_t1_comunicacion", title: "La comunicación, funciones del lenguaje y modalidades textuales" },
            { id: "l1_t1_acentuacion", title: "Normas generales de acentuación, diptongos e hiatos" },
            { id: "l1_t1_morfologia_nombre", title: "Categorías gramaticales: sustantivos, determinantes y adjetivos" },
            { id: "l1_t2_verbo_pronombres", title: "Pronombres, verbos y palabras invariables" },
            { id: "l1_t2_semantica", title: "Formación de palabras, semántica y relaciones léxicas" },
            { id: "l1_t2_narracion", title: "La narración, sus elementos y los géneros literarios" },
            { id: "l1_t3_oracion_simple", title: "El enunciado y la oración simple: sujeto y predicado" },
            { id: "l1_t3_lirica_metrica", title: "La lírica, nociones de métrica y recursos literarios" },
            { id: "l1_t3_lenguas_espana", title: "Las lenguas de España y el texto expositivo y descriptivo" }
          ]
        },
        {
          id: "matematicas",
          name: "Matemáticas",
          shortName: "Matemáticas",
          accent: "#2563eb",
          icon: "calculator",
          topics: [
            { id: "m1_t1_naturales", title: "Números naturales, jerarquía de operaciones y divisibilidad" },
            { id: "m1_t1_enteros", title: "Números enteros y operaciones combinadas" },
            { id: "m1_t1_potencias", title: "Potencias y raíces cuadradas" },
            { id: "m1_t2_fracciones", title: "Fracciones, fracciones equivalentes y números decimales" },
            { id: "m1_t2_proporcionalidad", title: "Proporcionalidad directa, regla de tres y porcentajes" },
            { id: "m1_t2_algebra", title: "Iniciación al álgebra y ecuaciones de primer grado" },
            { id: "m1_t3_geometria", title: "Rectas, ángulos, triángulos y polígonos" },
            { id: "m1_t3_areas", title: "Perímetros, áreas de figuras planas y circunferencia" },
            { id: "m1_t3_estadistica", title: "Coordenadas cartesianas, gráficas y estadística básica" }
          ]
        },
        {
          id: "geografia",
          name: "Geografía",
          shortName: "Geografía",
          accent: "#0284c7",
          icon: "globe",
          topics: [
            { id: "geo1_tierra", title: "El planeta Tierra, movimientos, coordenadas y mapas" },
            { id: "geo1_relieve_aguas", title: "El relieve terrestre, continentes y las aguas del planeta" },
            { id: "geo1_climas", title: "Tiempo atmosférico, climas y paisajes de la Tierra" },
            { id: "geo1_espana_madrid", title: "El medio físico de España y la Comunidad de Madrid" },
            { id: "geo1_riesgos_paisajes", title: "Paisajes bioclimáticos, recursos naturales y riesgos ambientales" }
          ]
        },
        {
          id: "historia",
          name: "Historia",
          shortName: "Historia",
          accent: "#d97706",
          icon: "landmark",
          topics: [
            { id: "his1_prehistoria", title: "La Prehistoria: Paleolítico, Neolítico y Edad de los Metales" },
            { id: "his1_primeras_civilizaciones", title: "Primeras civilizaciones fluviales: Mesopotamia y Egipto" },
            { id: "his1_grecia", title: "La Antigua Grecia: polis, democracia y legado cultural" },
            { id: "his1_roma", title: "La Antigua Roma: Monarquía, República e Imperio" },
            { id: "his1_hispania", title: "Pueblos prerromanos y la Hispania romana" },
            { id: "his1_caida_roma", title: "Crisis del Bajo Imperio y caída de Roma" }
          ]
        },
        {
          id: "biologia_geologia",
          name: "Biología y Geología",
          shortName: "Biología y Geología",
          accent: "#059669",
          icon: "leaf",
          topics: [
            { id: "bg1_t1_universo_tierra", title: "El Universo, el Sistema Solar y la Tierra" },
            { id: "bg1_t1_geosfera_atmosfera", title: "Geosfera (minerales y rocas), atmósfera e hidrosfera" },
            { id: "bg1_t1_celula", title: "Los seres vivos, funciones vitales y la célula" },
            { id: "bg1_t2_microorganismos_hongos", title: "Reinos Moneras, Protoctistas y Hongos" },
            { id: "bg1_t2_plantas", title: "El reino de las Plantas: fotosíntesis y clasificación" },
            { id: "bg1_t2_invertebrados", title: "El reino Animal: animales invertebrados" },
            { id: "bg1_t3_vertebrados", title: "El reino Animal: animales vertebrados" },
            { id: "bg1_t3_ecosistemas", title: "Ecosistemas, relaciones tróficas y equilibrio ecológico" },
            { id: "bg1_t3_sostenibilidad", title: "Biodiversidad, conservación y desarrollo sostenible" }
          ]
        },
        {
          id: "ingles",
          name: "Primera Lengua Extranjera: Inglés",
          shortName: "Inglés",
          accent: "#7c3aed",
          icon: "languages",
          topics: [
            { id: "en1_t1_tobe_havegot", title: "Verb To Be, Have Got & Subject/Possessive Pronouns" },
            { id: "en1_t1_present_simple", title: "Present Simple & Adverbs of Frequency" },
            { id: "en1_t1_vocab_basics", title: "Vocabulary: School, Family, Routines & Nationalities" },
            { id: "en1_t2_present_continuous", title: "Present Continuous vs. Present Simple" },
            { id: "en1_t2_quantifiers", title: "There is/are, Countable/Uncountable & Quantifiers" },
            { id: "en1_t2_modals_comparatives", title: "Can/Must & Comparative/Superlative Adjectives" },
            { id: "en1_t3_past_simple", title: "Past Simple: Was/Were, Regular & Irregular Verbs" },
            { id: "en1_t3_future", title: "Future: Be Going To & Will" },
            { id: "en1_t3_vocab_travel", title: "Vocabulary: Weather, Holidays, Town & Prepositions" }
          ]
        }
      ]
    },
    {
      id: "2eso",
      name: "2º ESO",
      shortName: "2º ESO",
      subtitle: "Segundo curso de Secundaria",
      description: "8 asignaturas · 46 temas con 100 preguntas diferentes en cada tema (4.600 preguntas).",
      subjects: [
        {
          id: "lengua",
          name: "Lengua Castellana y Literatura",
          shortName: "Lengua",
          accent: "#dc2626",
          icon: "book",
          topics: [
            { id: "l2_textos", title: "Tipología textual: narración, descripción, diálogo y exposición" },
            { id: "l2_sintagmas", title: "Los sintagmas y sus estructuras (SN, SV, SAdj, SAdv, SPrep)" },
            { id: "l2_complementos", title: "La oración simple: complementos del verbo (CD, CI, CC, CRV, Atributo)" },
            { id: "l2_generos", title: "El teatro, la lírica y la narrativa en profundidad" },
            { id: "l2_clasificacion_oracion", title: "Clasificación de la oración simple y voz pasiva" },
            { id: "l2_variedades", title: "Variedades de la lengua, ortografía avanzada y medios de comunicación" }
          ]
        },
        {
          id: "matematicas",
          name: "Matemáticas",
          shortName: "Matemáticas",
          accent: "#2563eb",
          icon: "calculator",
          topics: [
            { id: "m2_enteros_potencias", title: "Divisibilidad, números enteros, potencias y raíces" },
            { id: "m2_racionales", title: "Fracciones, decimales y proporcionalidad directa, inversa y porcentajes" },
            { id: "m2_polinomios", title: "Expresiones algebraicas, polinomios e identidades notables" },
            { id: "m2_ecuaciones", title: "Ecuaciones de 1.er y 2.º grado y sistemas de ecuaciones lineales" },
            { id: "m2_semejanza", title: "Teorema de Pitágoras, teorema de Tales, semejanza y cuerpos geométricos" },
            { id: "m2_funciones", title: "Funciones lineales, interpretación de gráficas y estadística descriptiva" }
          ]
        },
        {
          id: "geografia",
          name: "Geografía",
          shortName: "Geografía",
          accent: "#0284c7",
          icon: "globe",
          topics: [
            { id: "geo2_poblacion", title: "Demografía: natalidad, mortalidad, crecimiento natural y pirámides de población" },
            { id: "geo2_migraciones", title: "Movimientos migratorios y distribución mundial de la población" },
            { id: "geo2_ciudades", title: "El espacio rural, el poblamiento urbano y la jerarquía de ciudades" },
            { id: "geo2_europa_espana", title: "Geografía demográfica y urbana de Europa y España" },
            { id: "geo2_territorio_rutas", title: "Mapas políticos, fronteras y grandes rutas geográficas e históricas" }
          ]
        },
        {
          id: "historia",
          name: "Historia",
          shortName: "Historia",
          accent: "#d97706",
          icon: "landmark",
          topics: [
            { id: "his2_alta_edad_media", title: "Inicio de la Edad Media: Bizancio, el Islam y el Imperio carolingio" },
            { id: "his2_feudalismo", title: "La Europa feudal, sociedad estamental y arte románico" },
            { id: "his2_baja_edad_media", title: "Resurgimiento urbano, Al-Ándalus, reinos cristianos peninsulares y arte gótico" },
            { id: "his2_renacimiento", title: "Humanismo, Renacimiento, Reforma protestante y los Reyes Católicos" },
            { id: "his2_america", title: "Los grandes descubrimientos geográficos y el Imperio de los Austrias" },
            { id: "his2_barroco", title: "El siglo XVII: crisis europea, absolutismo y arte Barroco" }
          ]
        },
        {
          id: "fisica_quimica",
          name: "Física y Química",
          shortName: "Física y Química",
          accent: "#0d9488",
          icon: "flask",
          topics: [
            { id: "fq2_metodo", title: "El método científico, magnitudes, unidades del SI y notación científica" },
            { id: "fq2_materia", title: "Propiedades de la materia, densidad, estados de agregación y leyes de los gases" },
            { id: "fq2_mezclas", title: "Sustancias puras, mezclas, disoluciones y técnicas de separación" },
            { id: "fq2_cambios", title: "Cambios físicos y químicos, átomos, moléculas y reacciones químicas" },
            { id: "fq2_movimiento", title: "El movimiento (MRU), velocidad y las fuerzas en la naturaleza" },
            { id: "fq2_energia", title: "La energía, conservación, calor, temperatura y circuitos eléctricos básicos" }
          ]
        },
        {
          id: "ingles",
          name: "Primera Lengua Extranjera: Inglés",
          shortName: "Inglés",
          accent: "#7c3aed",
          icon: "languages",
          topics: [
            { id: "en2_presents", title: "Present Simple vs. Present Continuous & Past Simple" },
            { id: "en2_past_cont", title: "Past Continuous vs. Past Simple & Used To" },
            { id: "en2_present_perfect", title: "Present Perfect (ever, never, just, already, yet, for, since)" },
            { id: "en2_modals", title: "Modal Verbs: should, must, have to, could, may & might" },
            { id: "en2_future_cond", title: "Future Forms (will, be going to, present continuous) & First Conditional" },
            { id: "en2_passive_relatives", title: "Relative Pronouns, Quantifiers, Passive Basics & Vocabulary" }
          ]
        },
        {
          id: "tecnologia_digitalizacion",
          name: "Tecnología y Digitalización",
          shortName: "Tecnología",
          accent: "#4f46e5",
          icon: "cpu",
          topics: [
            { id: "td2_proceso", title: "El proceso tecnológico, dibujo técnico, escalas y vistas" },
            { id: "td2_materiales", title: "Materiales de uso técnico: madera, derivados y metales" },
            { id: "td2_estructuras", title: "Estructuras, esfuerzos y mecanismos de transmisión básicos" },
            { id: "td2_electricidad", title: "Circuitos eléctricos, magnitudes eléctricas y ley de Ohm" },
            { id: "td2_programacion", title: "Pensamiento computacional, algoritmos y programación por bloques" },
            { id: "td2_digital", title: "Hardware, software, redes, seguridad digital y licencias" }
          ]
        },
        {
          id: "valores_civicos",
          name: "Educación en Valores Cívicos y Éticos",
          shortName: "Valores Cívicos",
          accent: "#65a30d",
          icon: "scale",
          topics: [
            { id: "val2_identidad", title: "Autoconocimiento, empatía, autonomía moral y resolución de conflictos" },
            { id: "val2_etica", title: "Ética, moral, libertad, responsabilidad y grandes corrientes éticas" },
            { id: "val2_ddhh", title: "Derechos Humanos, dignidad, igualdad y prevención de la discriminación" },
            { id: "val2_democracia", title: "Constitución española, división de poderes y convivencia democrática" },
            { id: "val2_sostenibilidad", title: "Ética ambiental, consumo responsable y ciudadanía digital" }
          ]
        }
      ]
    },
    {
      id: "3eso",
      name: "3º ESO",
      shortName: "3º ESO",
      subtitle: "Tercer curso de Secundaria",
      description: "8 asignaturas · 45 temas con 100 preguntas diferentes en cada tema (4.500 preguntas).",
      subjects: [
        {
          id: "lengua",
          name: "Lengua Castellana y Literatura",
          shortName: "Lengua",
          accent: "#dc2626",
          icon: "book",
          topics: [
            { id: "l3_oracion", title: "Repaso integral de la oración simple y valores del 'se'" },
            { id: "l3_edad_media", title: "Literatura de la Edad Media: lírica tradicional, épica, mester de clerecía y La Celestina" },
            { id: "l3_renacimiento", title: "Literatura del Renacimiento: Garcilaso, lírica ascético-mística y novela picaresca" },
            { id: "l3_quijote", title: "Miguel de Cervantes y El ingenioso hidalgo don Quijote de la Mancha" },
            { id: "l3_barroco", title: "Literatura del Barroco: Góngora, Quevedo y el teatro de Lope y Calderón" },
            { id: "l3_argumentacion", title: "Textos expositivos y argumentativos; introducción a la oración compuesta" }
          ]
        },
        {
          id: "matematicas",
          name: "Matemáticas",
          shortName: "Matemáticas",
          accent: "#2563eb",
          icon: "calculator",
          topics: [
            { id: "m3_reales", title: "Números racionales, reales, intervalos, potencias y notación científica" },
            { id: "m3_sucesiones", title: "Sucesiones y progresiones aritméticas y geométricas" },
            { id: "m3_algebra", title: "Polinomios, identidades notables, regla de Ruffini y factorización" },
            { id: "m3_ecuaciones", title: "Ecuaciones de 1.er y 2.º grado y sistemas de ecuaciones lineales" },
            { id: "m3_funciones", title: "Funciones: propiedades, funciones lineales, cuadráticas y proporcionalidad inversa" },
            { id: "m3_probabilidad", title: "Geometría plana y del espacio, estadística y probabilidad" }
          ]
        },
        {
          id: "geografia",
          name: "Geografía",
          shortName: "Geografía",
          accent: "#0284c7",
          icon: "globe",
          topics: [
            { id: "geo3_poblacion", title: "Población mundial, movimientos migratorios y poblamiento urbano" },
            { id: "geo3_economia", title: "Organización económica, sistemas económicos y globalización" },
            { id: "geo3_sectores", title: "Sector primario, secundario y terciario en el mundo y en España" },
            { id: "geo3_espana_ue", title: "Organización territorial de España y la Unión Europea" },
            { id: "geo3_desigualdad", title: "Desigualdades socioeconómicas, geopolítica y retos medioambientales" }
          ]
        },
        {
          id: "historia",
          name: "Historia",
          shortName: "Historia",
          accent: "#d97706",
          icon: "landmark",
          topics: [
            { id: "his3_antiguo_regimen", title: "Sociedad estamental, economía agraria y política del Antiguo Régimen" },
            { id: "his3_ilustracion", title: "La Ilustración, el Despotismo Ilustrado y los Borbones en España" },
            { id: "his3_revoluciones_atlanticas", title: "Guerra de Sucesión, independencia de EE. UU. y crisis del absolutismo" },
            { id: "his3_economia_moderna", title: "Comercio triangular, mercantilismo, fisiocracia y orígenes del liberalismo" },
            { id: "his3_patrimonio", title: "Arte neoclásico, Goya y patrimonio histórico de España y Madrid" }
          ]
        },
        {
          id: "biologia_geologia",
          name: "Biología y Geología",
          shortName: "Biología y Geología",
          accent: "#059669",
          icon: "leaf",
          topics: [
            { id: "bg3_celula_tejidos", title: "Niveles de organización del cuerpo humano, célula, tejidos y salud" },
            { id: "bg3_digestivo_alimentacion", title: "Alimentación, nutrientes, dieta equilibrada y aparato digestivo" },
            { id: "bg3_respiratorio_circulatorio", title: "Aparatos respiratorio, circulatorio y excretor" },
            { id: "bg3_relacion", title: "Función de relación: sistema nervioso, sentidos, sistema endocrino y aparato locomotor" },
            { id: "bg3_reproduccion", title: "La reproducción humana, sistema inmunitario y prevención de enfermedades" },
            { id: "bg3_geologia", title: "Modelado del relieve, agentes geológicos externos y riesgos geológicos" }
          ]
        },
        {
          id: "fisica_quimica",
          name: "Física y Química",
          shortName: "Física y Química",
          accent: "#0d9488",
          icon: "flask",
          topics: [
            { id: "fq3_metodo_leyes", title: "Método científico, magnitudes, errores y leyes de los gases" },
            { id: "fq3_atomo", title: "Modelos atómicos, partículas subatómicas, isótopos y configuración electrónica" },
            { id: "fq3_tabla_enlace", title: "Tabla periódica, enlace químico y formulación inorgánica básica" },
            { id: "fq3_reacciones", title: "Reacciones químicas, ley de conservación de la masa y ajuste de ecuaciones" },
            { id: "fq3_cinematica", title: "Cinemática: MRU, aceleración, MRUA y gráficas del movimiento" },
            { id: "fq3_fuerzas_elec", title: "Fuerzas, gravitación, circuitos eléctricos, ley de Ohm y magnetismo" }
          ]
        },
        {
          id: "ingles",
          name: "Primera Lengua Extranjera: Inglés",
          shortName: "Inglés",
          accent: "#7c3aed",
          icon: "languages",
          topics: [
            { id: "en3_present_past", title: "Present Tenses & Narrative Tenses (Past Simple / Past Continuous)" },
            { id: "en3_present_perfect", title: "Present Perfect Simple (for, since, already, yet) vs. Past Simple" },
            { id: "en3_future_conditionals", title: "Future Forms & Zero, First and Second Conditionals" },
            { id: "en3_modals", title: "Modal Verbs of Obligation, Advice, Ability & Deduction" },
            { id: "en3_passive_relatives", title: "Passive Voice (Present & Past) & Defining Relative Clauses" },
            { id: "en3_reported_vocab", title: "Reported Speech Basics, Phrasal Verbs & B1 Vocabulary" }
          ]
        },
        {
          id: "tecnologia_digitalizacion",
          name: "Tecnología y Digitalización",
          shortName: "Tecnología",
          accent: "#4f46e5",
          icon: "cpu",
          topics: [
            { id: "td3_materiales_3d", title: "Plásticos, nuevos materiales, diseño asistido (CAD) e impresión 3D" },
            { id: "td3_mecanismos", title: "Mecanismos de transmisión y transformación del movimiento" },
            { id: "td3_electricidad_electronica", title: "Electricidad, energía eléctrica y electrónica analógica y digital" },
            { id: "td3_programacion", title: "Programación textual, algoritmos, robótica y sistemas de control" },
            { id: "td3_ciberseguridad", title: "Redes informáticas, ciberseguridad, propiedad intelectual y bienestar digital" }
          ]
        }
      ]
    },
    {
      id: "4eso",
      name: "4º ESO",
      shortName: "4º ESO",
      subtitle: "Cuarto curso de Secundaria",
      description: "5 asignaturas obligatorias · 29 temas con 100 preguntas diferentes en cada tema (2.900 preguntas).",
      subjects: [
        {
          id: "lengua",
          name: "Lengua Castellana y Literatura",
          shortName: "Lengua",
          accent: "#dc2626",
          icon: "book",
          topics: [
            { id: "l4_compuesta1", title: "La oración compuesta: coordinación y yuxtaposición" },
            { id: "l4_compuesta2", title: "Oraciones subordinadas sustantivas, de relativo y construcciones adverbiales" },
            { id: "l4_s18_s19", title: "Literatura de los siglos XVIII y XIX: Ilustración, Romanticismo y Realismo" },
            { id: "l4_modernismo_98", title: "Modernismo, Generación del 98, Novecentismo y Vanguardias" },
            { id: "l4_27_actual", title: "Generación del 27 y literatura española e hispanoamericana contemporánea" },
            { id: "l4_comentario", title: "Textos periodísticos, ensayo, propiedades textuales y comentario crítico" }
          ]
        },
        {
          id: "matematicas",
          name: "Matemáticas A / B",
          shortName: "Matemáticas",
          accent: "#2563eb",
          icon: "calculator",
          topics: [
            { id: "m4_reales_log", title: "Números reales, radicales, logaritmos y matemática financiera" },
            { id: "m4_algebra", title: "Polinomios, fracciones algebraicas, ecuaciones, sistemas e inecuaciones" },
            { id: "m4_trigonometria", title: "Trigonometría: razones trigonométricas y resolución de triángulos" },
            { id: "m4_analitica", title: "Vectores y geometría analítica en el plano (rectas y distancias)" },
            { id: "m4_funciones", title: "Estudio de funciones elementales (polinómicas, racionales, exponenciales y logarítmicas)" },
            { id: "m4_estadistica_prob", title: "Combinatoria, probabilidad compuesta y estadística unidimensional y bidimensional" }
          ]
        },
        {
          id: "geografia",
          name: "Geografía",
          shortName: "Geografía",
          accent: "#0284c7",
          icon: "globe",
          topics: [
            { id: "geo4_mapa_politico", title: "Organización política del mundo, Estados, fronteras y organismos internacionales" },
            { id: "geo4_europa_ue", title: "Geografía económica, institucional y territorial de Europa y la Unión Europea" },
            { id: "geo4_globalizacion", title: "Globalización económica, comercio internacional y grandes potencias" },
            { id: "geo4_demografia_urbana", title: "Retos demográficos del siglo XXI, migraciones y megaciudades" },
            { id: "geo4_sostenibilidad", title: "Cambio climático, transición energética y desarrollo sostenible (ODS)" }
          ]
        },
        {
          id: "historia",
          name: "Historia",
          shortName: "Historia",
          accent: "#d97706",
          icon: "landmark",
          topics: [
            { id: "his4_antiguo_regimen", title: "Crisis del Antiguo Régimen, Revolución Francesa y Revolución Industrial" },
            { id: "his4_s19_espana", title: "Liberalismo, nacionalismos, imperialismo y España en el siglo XIX" },
            { id: "his4_guerras", title: "Primera Guerra Mundial, Revolución Rusa, entreguerras y Segunda Guerra Mundial" },
            { id: "his4_espana_s20", title: "España en el siglo XX: Segunda República, Guerra Civil y Franquismo" },
            { id: "his4_guerra_fria", title: "Guerra Fría, descolonización y la Transición democrática española" },
            { id: "his4_mundo_actual", title: "El mundo actual, la integración europea y los retos del siglo XXI" }
          ]
        },
        {
          id: "ingles",
          name: "Primera Lengua Extranjera: Inglés",
          shortName: "Inglés",
          accent: "#7c3aed",
          icon: "languages",
          topics: [
            { id: "en4_tenses", title: "Review of All Verb Tenses, Past Perfect & Used To / Would" },
            { id: "en4_conditionals", title: "Zero, First, Second & Third Conditionals + Wishes (I wish / If only)" },
            { id: "en4_passive_causative", title: "Passive Voice (All Tenses) & Causative Have/Get" },
            { id: "en4_reported_speech", title: "Reported Speech (Statements, Questions, Commands & Suggestions)" },
            { id: "en4_modals_relatives", title: "Modal Perfects & Defining / Non-Defining Relative Clauses" },
            { id: "en4_vocab_expressions", title: "Gerunds vs. Infinitives, Phrasal Verbs & B1+/B2 Vocabulary" }
          ]
        }
      ]
    }
  ]
};
