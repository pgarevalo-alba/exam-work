# EXAM-WORK

Aplicación web **100% offline-first** y sin dependencias externas (HTML, CSS y JavaScript vanilla) para practicar exámenes de la ESO siguiendo el currículo oficial de la **Comunidad de Madrid (LOMLOE · Decreto 65/2022)**.

Funciona de dos formas:
1. **En local haciendo doble clic en `index.html`** (`file://`), sin instalar nada ni necesitar servidor.
2. **Desplegada en GitHub Pages como PWA (Progressive Web App)** instalable en el ordenador o tablet y usable completamente sin conexión a internet tras la primera visita.

---

## Características principales

- **Flujo directo sin distracciones ni temporizador:** Curso → Asignatura → Selección directa de temario → Configuración → Examen.
- **Currículo completo de 1º a 4º ESO (Comunidad de Madrid):** asignaturas obligatorias académicas (sin Música, Educación Física ni Plástica) y con **Geografía** e **Historia** separadas.
- **Banco completo de 16.700 preguntas (100 preguntas diferentes por cada tema — 70 tipo test + 30 respuesta corta):**
  - **1º ESO (6 asignaturas · 47 temas · 4.700 preguntas):** Lengua Castellana y Literatura (900), Matemáticas (900), Geografía (500), Historia (600), Biología y Geología (900) e Inglés (900).
  - **2º ESO (8 asignaturas · 46 temas · 4.600 preguntas):** Lengua Castellana y Literatura (600), Matemáticas (600), Geografía (500), Historia (600), Física y Química (600), Inglés (600), Tecnología y Digitalización (600) y Educación en Valores Cívicos y Éticos (500).
  - **3º ESO (8 asignaturas · 45 temas · 4.500 preguntas):** Lengua Castellana y Literatura (600), Matemáticas (600), Geografía (500), Historia (500), Biología y Geología (600), Física y Química (600), Inglés (600) y Tecnología y Digitalización (500).
  - **4º ESO (5 asignaturas · 29 temas · 2.900 preguntas):** Lengua Castellana y Literatura (600), Matemáticas A/B (600), Geografía (500), Historia (600) e Inglés (600).
- **Corrección inteligente y flexible:** combina **tipo test (A–D)** y **respuesta corta**; en las respuestas cortas ignora mayúsculas/minúsculas, espacios sobrantes y tildes (normalización Unicode `NFD`).
- **Resultados detallados:** nota sobre 10, desglose pregunta a pregunta con explicación y botón para **Repasar solo los fallos**.
- **Historial local (`localStorage`):** guarda automáticamente fecha, curso, asignatura, temas, tipo de examen, nota sobre 10 y aciertos/total, con nota media y opción de borrar el historial.
- **Diseño limpio y moderno:** fondo con difuminado de blanco arriba hacia azul claro abajo, modo oscuro opcional y diseño responsivo para ordenador y tablet.

---

## Estructura del proyecto

```text
exam-work/
├── index.html              # Estructura principal y logo SVG inline
├── styles.css              # Estilos responsivos, fondo difuminado y temas claro/oscuro
├── app.js                  # Lógica de navegación, examen, corrección, historial y PWA
├── manifest.json           # Manifiesto PWA (instalable en modo standalone)
├── sw.js                   # Service Worker con estrategia Cache First (rutas relativas ./)
├── icon.svg                # Icono vectorial de la app
├── icon-192.png            # Icono PNG 192×192 para instalación PWA
├── icon-512.png            # Icono PNG 512×512 para instalación PWA
├── .nojekyll               # Evita procesamiento Jekyll innecesario en GitHub Pages
├── README.md               # Esta documentación
└── data/
    ├── curriculum.js       # Cursos, asignaturas y temarios oficiales (Comunidad de Madrid)
    ├── questions_1eso.js   # Banco de 1º ESO (47 temas · 4.700 preguntas)
    ├── questions_2eso.js   # Banco de 2º ESO (46 temas · 4.600 preguntas)
    ├── questions_3eso.js   # Banco de 3º ESO (45 temas · 4.500 preguntas)
    └── questions_4eso.js   # Banco de 4º ESO (29 temas · 2.900 preguntas)
```

---

## Cómo usarla en local

No necesitas Node.js, npm ni servidores locales:

1. Descarga o clona esta carpeta en tu ordenador.
2. Haz doble clic sobre `index.html` para abrirlo en tu navegador.
3. El Service Worker solo se registra en `http:` o `https:`, por lo que en modo `file://` no produce ningún error y todo funciona igualmente sin internet.

---

## Cómo añadir nuevas preguntas

Las preguntas se guardan en archivos JavaScript modulares dentro de `data/` (`questions_1eso.js` a `questions_4eso.js`) usando la variable global `window.EXAM_WORK_QUESTIONS`.

Abre el archivo del curso correspondiente y añade un nuevo objeto dentro de `window.EXAM_WORK_QUESTIONS.push(...)` usando el `courseId`, `subjectId` y `topicId` exactos definidos en `data/curriculum.js`.

### Ejemplo de pregunta tipo test (`type: "test"`)

```js
{
  id: "1eso_mat_101",
  courseId: "1eso",
  subjectId: "matematicas",
  topicId: "m1_t1_naturales",
  type: "test",
  question: "¿Cuál de los siguientes números es primo?",
  options: ["21", "27", "29", "33"],
  correctIndex: 2, // Índice empezando en 0 (0=primera opción, 2="29")
  explanation: "29 solo es divisible entre 1 y 29; 21, 27 y 33 son múltiplos de 3."
}
```

> **Consejo:** Las opciones tipo test se mezclan aleatoriamente en cada examen, así que redacta la explicación refiriéndote al contenido de la respuesta (nunca digas «la opción C»).

### Ejemplo de pregunta de respuesta corta (`type: "short"`)

```js
{
  id: "1eso_his_101",
  courseId: "1eso",
  subjectId: "historia",
  topicId: "his1_grecia",
  type: "short",
  question: "¿Cómo se llamaba el templo principal dedicado a Atenea en la Acrópolis de Atenas?",
  placeholder: "Nombre del templo...",
  answer: "Partenón",
  acceptedAnswers: ["partenon", "partenón", "el partenon", "el partenón"],
  explanation: "El Partenón se construyó en el siglo V a. C. en honor a la diosa Atenea."
}
```

Si modificas los archivos de `data/` tras publicar en GitHub Pages, sube la versión de `CACHE_NAME` en `sw.js` (por ejemplo, de `"exam-work-v5"` a `"exam-work-v6"`) para que los navegadores actualicen la caché offline automáticamente.

---

## Despliegue en GitHub Pages y modo offline (PWA)

El proyecto utiliza exclusivamente rutas relativas (`./`) e incluye `.nojekyll`, `manifest.json` y `sw.js`, por lo que funciona directamente tanto en un dominio raíz como en un subdirectorio (`https://tu-usuario.github.io/exam-work/`).

### Pasos para publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo, `exam-work`).
2. Sube todos los archivos del proyecto a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "EXAM-WORK completo (1º a 4º ESO)"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/exam-work.git
   git push -u origin main
   ```
3. En GitHub, entra en **Settings → Pages**.
4. En **Build and deployment → Source**, elige **Deploy from a branch**, selecciona la rama **`main`** y la carpeta **`/ (root)`**, y pulsa **Save**.
5. En unos instantes la app estará disponible en `https://TU-USUARIO.github.io/exam-work/`.

### Instalar como aplicación de escritorio y usar sin Wi-Fi

1. Abre la URL de GitHub Pages en Chrome, Edge, Brave u otro navegador compatible.
2. En la primera visita, el Service Worker (`sw.js`) guardará en caché automáticamente todos los archivos necesarios (`index.html`, `styles.css`, `app.js`, iconos, `manifest.json` y todos los bancos de `data/`).
3. Pulsa el botón **Instalar** de la barra superior (o el icono de instalación en la barra de direcciones) para instalar **EXAM-WORK** como aplicación independiente en tu ordenador o tablet.
4. A partir de ese momento podrás abrirla y hacer exámenes **100% sin conexión a internet**.
