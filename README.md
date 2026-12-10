# Pensamiento Lógico Preuniversitario — Documentación del Sitio Web

> **Programa de Admisión Preuniversitaria · Carrera de Psicología**  
> **Facultad de Humanidades y Ciencias de la Educación · Universidad Mayor de San Andrés (UMSA)**  
> Repositorio oficial del sitio: `https://github.com/MiltonVillarroel/PensamientoLogico`

Esta documentación detalla la arquitectura técnica, los componentes interactivos, el sistema de diseño académico y las especificaciones metodológicas requeridas para el desarrollo secuencial de las **9 sesiones del curso**.

---

## 1. Visión General y Filosofía de Diseño

El sitio web está concebido como una herramienta de apoyo dual:
1. **Para el docente en aula:** Como mazo de diapositivas interactivo (*slide deck SPA*) optimizado para ser proyectado en pantalla gigante con tipografía de alto contraste y letras grandes, permitiendo modelar fragmentos, ocultar/revelar soluciones y guiar la discusión.
2. **Para el estudiante:** Como entorno de consulta autónomo, accesible desde navegadores de escritorio y dispositivos móviles, sincronizado con los textos del curso y los materiales en PDF.

### Principios clave:
* **Sin dependencias de ejecución instalables:** Construido con HTML5 semántico, CSS3 con variables locales a cada página y JavaScript nativo (Vanilla ES6+). No requiere empaquetadores,Node.js ni frameworks pesados; abre directamente en cualquier navegador moderno. Las fuentes de Google requieren conexión; las familias de respaldo permiten leer el material sin ellas.
* **Estilo Formal y Académico:** Inspirado en la tradición editorial universitaria, combinando fuentes serif clásicas (`EB Garamond`) con tipografías de interfaz modernas (`Inter`) y de código/notación (`Roboto Mono`).
* **Tema Claro por defecto con modo oscuro integrado:** Adaptable a entornos con mucha luz (aula) o baja iluminación (estudio nocturno).

---

## 2. Estructura y Arquitectura de Archivos

El proyecto se organiza dentro de la carpeta `sitio/`:

```
sitio/
├── index.html                      # Portal institucional (Sesiones 01–08 visibles y disponibles; 09 oculta)
├── contenido-diapositivas.html     # Presentación completa del Módulo III en diapositivas (53 slides: portada + 52 láminas)
├── ejercicios-libro.html           # Banco guiado de los 33 ejercicios del libro base (Caps. I–VIII)
├── clase-01.html                   # Diapositivas interactivas de la Clase 1 (44 slides)
├── clase-02.html                   # Diapositivas interactivas de la Clase 2 (33 slides)
├── clase-03.html                   # Diapositivas interactivas de la Clase 3 · Inducción (18 slides)
├── clase-04.html                   # Diapositivas interactivas de la Clase 4 · Integración de contenidos (16 slides)
├── clase-05.html                   # Diapositivas interactivas de la Clase 5 · Proposición, validez, simbolización y reglas (12 slides)
├── clase-06.html                   # Diapositivas interactivas de la Clase 6 · Analogía Cap. IV (21 slides)
├── clase-07.html                   # Diapositivas interactivas de la Clase 7 · Deducción y Argumentaciones múltiples Caps. V–VI (27 slides)
├── clase-08.html                   # Diapositivas interactivas de la Clase 8 · Falacias y Repaso general Caps. VII–VIII (27 slides)
├── assets/
│   ├── qr.svg                      # Código QR de acceso móvil al sitio
│   ├── diapositivas-modulo/        # Láminas diapositiva-01.webp a diapositiva-52.webp extraídas de Pensamiento _logico.pdf
│   └── slides/                     # Láminas lamina-01.webp a lamina-26.webp extraídas de presentacion.pdf
├── css/                            # Hojas de estilo separadas (index, contenido-diapositivas, ejercicios-libro, clase-01 a clase-08)
├── js/                             # Scripts separados (theme, index, contenido-diapositivas, course-nav, ejercicios-*, clase-01 a clase-08)
├── pendientes/
│   └── clase-03-pendiente.html     # Material pendiente de Clase 3 (Cap. IV Analogía, Tetratlón IV y Ejercicios 4–7 y 9)
└── README.md                       # Documentación técnica y pedagógica (este archivo)
```

### Relación con los Materiales Canónicos (`Avance/`):
El sitio web es una transposición didáctica de los documentos normativos ubicados en la carpeta `Avance/`:
* `Docente - Curso - Planificación.md` $\to$ Define el mapa curricular de las 9 clases reflejado en `index.html`.
* `Docente - Clase NN - Planificación.md` $\to$ Establece los tiempos, lecturas y ritmo de exposición de cada diapositiva.
* `Estudiantil - Clase NN - Material complementario.md` $\to$ Provee las explicaciones conceptuales y tablas teóricas.
* `Estudiantil - Clase NN - Ejercicios.md` $\to$ Alimenta los casos de estudio, procedimientos e incisos interactivos.
* `Docente - Clase NN - Solucionario.md` $\to$ Nutre las justificaciones pedagógicas del botón «Mostrar solución».

---

## 3. Sistema de Diseño y Estilos Sincronizados

Tanto `index.html` como los archivos de clases siguen una paleta y una escala tipográfica comunes. Los estilos principales están incluidos en cada HTML; `course-nav.js` comparte los estilos y la lógica de navegación. Cualquier ajuste común debe revisarse en las tres páginas.

### 3.1. Tipografías Oficiales

Se cargan desde Google Fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=EB+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=Roboto+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
```

* **`--font-serif: 'EB Garamond', Georgia, serif;`**  
  Usada en títulos de portada, títulos de diapositivas (`.slide-title`), títulos de tarjetas (`.card-title`) y encabezados analíticos.
* **`--font-display: 'Cinzel', serif;`**  
  Usada en insignias institucionales y monogramas académicos.
* **`--font-sans: 'Inter', system-ui, sans-serif;`**  
  Usada en párrafos, subtítulos, textos de casos experimentales, opciones de respuesta y elementos de interfaz.
* **`--font-mono: 'Roboto Mono', monospace;`**  
  Usada en fórmulas lógicas ($\neg, \land, \lor, \to, \leftrightarrow$), números de sesión, rótulos de incisos (`a)`, `b)`) y metadatos.

### 3.2. Variables de Color y Temas

```css
:root {
  /* Fondo y Superficies (Modo Claro) */
  --bg-base:        #f8fafc;
  --bg-surface:     #ffffff;
  --bg-card:        #ffffff;
  --bg-hover:       #f1f5f9;
  --bg-subtle:      #f1f5f9;

  /* Textos */
  --text-main:      #0f172a;
  --text-primary:   #0f172a;
  --text-secondary: #334155;
  --text-muted:     #64748b;

  /* Acentos Institucionales */
  --brand-primary:  #1e3a8a; /* Azul marino académico */
  --brand-accent:   #2563eb; /* Azul real didáctico */
  --brand-light:    #dbeafe;
  --accent:         #1e3a8a;
  --accent-lt:      #2563eb;

  /* Estados y Marcación */
  --amber:          #b45309; /* Indicadores lógicos */
  --green:          #047857; /* Premisas / Respuestas correctas */
  --purple:         #6d28d9;
  --red:            #dc2626; /* Conclusiones */
  --border:         #e2e8f0;
}

[data-theme="dark"] {
  --bg-base:        #090d16;
  --bg-surface:     #0f172a;
  --bg-card:        #131d31;
  --bg-hover:       #1b2742;
  --bg-subtle:      #1a2438;

  --text-main:      #f8fafc;
  --text-primary:   #f8fafc;
  --text-secondary: #cbd5e1;
  --text-muted:     #94a3b8;

  --brand-primary:  #3b82f6;
  --brand-accent:   #60a5fa;
  --brand-light:    rgba(59, 130, 246, 0.15);
  --accent:         #3b82f6;
  --accent-lt:      #60a5fa;

  --amber:          #fbbf24;
  --green:          #34d399;
  --purple:         #a78bfa;
  --red:            #f87171;
  --border:         rgba(255, 255, 255, 0.08);
}
```

### 3.3. Jerarquía y Escala Tipográfica («Letras Grandes»)

Para garantizar que el material sea proyectable en aula sin perder legibilidad, se definen tamaños adaptativos mínimos:

* **Título de Portada:** `clamp(3.6rem, 7vw, 5.5rem)`
* **Títulos de Diapositivas:** `clamp(2.3rem, 4.6vw, 3.8rem)`
* **Subtítulos:** `clamp(1.1rem, 1.7vw, 1.4rem)`
* **Enunciado de Preguntas:** `1.15rem` (Negrita $600$)
* **Opciones de Respuesta:** `1.02rem`
* **Cuerpo de Caso Experimental:** `1.05rem` (Interlineado $1.7$)
* **Cajas de Definición y Axiomas:** `1.15rem` – `1.18rem`

---

## 4. Funcionamiento Técnico e Interactivo

### 4.1. Persistencia de Tema Compartida
Tanto `index.html` como las páginas de clases leen y escriben en `localStorage` bajo la clave `'plp-theme'`:
```javascript
const THEME_KEY = 'plp-theme';
const saved = localStorage.getItem(THEME_KEY) || 'light';
document.documentElement.setAttribute('data-theme', saved);

themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
});
```

### 4.2. Motor de Navegación de Diapositivas
* **Controles por teclado:** `ArrowRight`, `ArrowDown`, `Barra Espaciadora` (avanzar); `ArrowLeft`, `ArrowUp` (retroceder); `Home` (inicio); `End` (fin); tecla `M` (abrir/cerrar panel lateral de clases); `Esc` (cerrar panel).
* **Controles táctiles, ratón y salto numérico directo:** Barra inferior con botones `⟨⟨` (primera), `‹` (anterior), selector numérico editable `[ n ] / total` (gestionado por `course-nav.js` para escribir un número y pulsar `Enter`), `›` (siguiente), `⟩⟩` (última), botón `⛶` (pantalla completa) y botón `⌂` (retorno al índice).
* **Memoria automática de posición:** `course-nav.js` guarda en `localStorage` (`plp-slide:<archivo>`) y en el hash de la URL (`#slide=n`) la última diapositiva visitada de cada clase, permitiendo cambiar a otra clase o recargar la página y regresar exactamente donde se quedó.
* **Cálculo dinámico:** `totalSlides` se evalúa mediante `document.querySelectorAll('.slide').length`, adaptándose automáticamente al añadir o remover diapositivas.

### 4.3. Módulo Tetratlón (Marcación Analítica)
Permite resaltar en vivo la estructura del argumento con colores canónicos:
* **Premisas:** Fondo celeste translúcido con borde inferior azul (`.t-premise.highlighted`).
* **Conclusión:** Fondo carmesí translúcido con borde inferior rojo (`.t-conclusion.highlighted`).
* **Indicador lógico:** Fondo ámbar translúcido con borde inferior dorado (`.t-indicator.highlighted`).

### 4.4. Módulo de Ejercicios por Pestañas
Para evitar sobrecargar visualmente la pantalla con 4 preguntas a la vez, cada diapositiva de ejercicio divide el espacio en dos columnas:
1. **Columna Izquierda:** Caso de estudio experimental + Recuadro del Procedimiento Escrito orientador.
2. **Columna Derecha:** Selector de pestañas `[ Inciso a) ]`, `[ Inciso b) ]`, `[ Inciso c) ]`, `[ Inciso d) ]`.
3. **Botón «Mostrar solución razonada»:** Resalta la opción correcta en la lista (`.revealed-correct`) y despliega la justificación formal extraída del solucionario docente. Cuando el inciso involucra tablas de verdad, se muestran únicamente las columnas pertinentes al inciso (sin adelantar respuestas de incisos posteriores) y se resalta visualmente la fila decisiva.

### 4.5. Criterios de Redacción para Preguntas y Ejercicios

Para garantizar que los ejercicios complementarios sean comprensibles al primer vistazo (tanto en proyección en aula como en lectura autónoma), toda pregunta debe cumplir con estos criterios:

* **Claridad y cero ambigüedad:** Redactar preguntas directas y autocontenidas. Evitar términos vagos (*«¿qué anotación...?»*, *«¿qué parte...?»*, *«¿qué evaluación...?»*) o referencias ciegas a otro texto/inciso (*«el primer enunciado»*, *«las frases de a) y b)»*) sin explicitar a qué se refieren.
* **Sin jerga críptica sin contexto:** Cuando se pidan resultados de tablas de verdad, explicitar qué representan los casos (p. ej., los cuatro casos `1) p=V, q=V; 2) p=V, q=F; 3) p=F, q=V; 4) p=F, q=F`) en lugar de depender de sobreentendidos técnicos como *«columna final»* o *«asignaciones»*.
* **Sin adelantar respuestas (*spoilers*):** Al explicitar una frase o tabla en un inciso, no revelar la fórmula o columna que se evalúa en otro inciso.
* **Opciones sin pistas formales:** Redactar alternativas del mismo tipo, con longitudes y nivel de detalle comparables. Los distractores deben representar errores plausibles. Las explicaciones extensas pertenecen al solucionario. Distribuir las claves sin imponer una respuesta A, B, C y D en cada ejercicio.
* **Datos y supuestos explícitos:** Definir población, resultado medido, plazo, condiciones del caso y convenciones lógicas antes de preguntar. No usar un inciso posterior para revelar la traducción pedida en uno anterior.
* **Preservación del Tetratlón:** Los fragmentos y tareas del **Tetratlón** del libro base (*Pensamiento Lógico-5*) **no se modifican**. Toda mejora de claridad aplica únicamente a los ejercicios complementarios y debe mantenerse sincronizada entre el Markdown/PDF de `Avance/` y el archivo `clase-NN.html` correspondiente.

---

## 5. Especificaciones del plan general (Clases 1 a 9)

A continuación se detalla la hoja de ruta actualizada según `Avance/Docente - Curso - Planificación.md` tras el ajuste académico del 3 de diciembre de 2026 (el detalle de la actualización previa de láminas figura en la **Sección 8** y el de la Clase 6 en la **Sección 9**):

| Clase | Archivo objetivo | Contenido del Texto Base (*Pensamiento Lógico-5*) / Módulo | Complemento Teórico (*Copi / Weston*) | Taller y Actividad Observable |
|:---:|---|---|---|---|
| **01** | `clase-01.html` | Introducción y Cap. I (pp. 4–11) + láminas 2–7. | Copi & Cohen caps. 1 y 8; Weston cap. I. | Prototipos, Tetratlón I (4 fragmentos) y 9 ejercicios complementarios. *(Vigente)* |
| **02** | `clase-02.html` | Cap. II. Demostración y refutación (pp. 12–15) + láminas 8–12. | Copi & Cohen cap. 8 (tablas de verdad, condicionales, condiciones necesarias y suficientes); Weston caps. I y VII. | Prototipos, Tetratlón II (Jung, Russell, Bunge, Piaget) y 8 ejercicios complementarios. *(Implementada; revisión pendiente en `Avance/`)* |
| **03** | `clase-03.html` | Cap. III. Inducción (pp. 16–19; Cap. IV diferido a Clase 6). | Weston cap. II (ejemplos, representatividad, denominadores, contraejemplos). | Tetratlón III y 4 ejercicios críticos sobre generalización inductiva. *(Implementada)* |
| **04** | `clase-04.html` | Integración de contenidos · Láminas 1–15 de la presentación. | Síntesis de Copi & Cohen y Weston sobre argumentación, demostración e hipótesis. | Recorrido integrador completo por las láminas 1 a 15. *(Implementada)* |
| **05** | `clase-05.html` | Módulo deductivo · Láminas 16–26 de la presentación. | Copi & Cohen caps. 1, 8 y 9; Weston cap. VI (reglas 24–25). | Proposición, premisa y conclusión, validez y solidez, simbolización, *Modus Ponens* y *Modus Tollens*. *(Implementada)* |
| **06** | `clase-06.html` | **Cap. IV. Razonamiento por analogía y Cap. V. Deducción (pp. 20–27).** | Weston caps. III (regla 12) y VI (reglas 24–30); Copi & Cohen §§ 1.6–1.7, 7.6, 8.4, 9.1 y 11.1–11.2. | Ambos Tetratlones (IV y V), validez vs. solidez, reglas MP/MT/SH/SD/Simp./Conj./Ad., analogía lógica refutatoria y 9 ejercicios críticos contra sesgos de IA. *(Implementada; propuesta pendiente en `Avance/`)* |
| **07** | `clase-07.html` | Cap. VI. Argumentaciones múltiples (pp. 28–31) y selección introductoria de silogismos. *(Reprogramación propuesta)* | Copi & Cohen caps. 5–6 y reglas de reemplazo del cap. 9 según ritmo del grupo. | Tetratlón VI, conclusiones intermedias, pruebas con reemplazos y silogismos categóricos básicos. |
| **08** | `clase-08.html` | Cap. VII. Errores en la argumentación (pp. 32–35). *(Reprogramación propuesta)* | Copi & Cohen cap. 3 (falacias); Weston cap. X. | Tetratlón VII, distinción entre forma inválida, premisa falsa y evidencia insuficiente. |
| **09** | `clase-09.html` | Cap. VIII. Repaso general y Pentatlón (pp. 36–38) + consolidación. *(Reprogramación propuesta)* | Weston caps. VII–IX; repaso de Copi & Cohen. | Resolución guiada del Pentatlón e integración previa al examen único. |

---

## 6. Procedimiento y Checklist para Crear una Nueva Clase

Al comenzar la maquetación de una nueva clase (ej. `clase-02.html`):

1. **Estructura base:**
   * Duplicar la plantilla base de `clase-01.html`.
   * Mantener el `<head>` con las 4 fuentes de Google Fonts y el bloque de variables de diseño sincronizadas.
   * Actualizar el título de la página (`<title>Clase NN — Pensamiento Lógico</title>`).
2. **Desarrollo del Bloque Teórico (Minutos 0 a 102):**
   * Seguir rigurosamente la secuencia de la planificación docente (`Docente - Clase NN - Planificación.md`).
   * Asignar a cada diapositiva su atributo de sección: `data-sec="Bloque X · Título"`.
   * Incluir al menos una diapositiva con interacción exploratoria (tarjetas o comparaciones de verdad/validez).
   * Incorporar la diapositiva de descanso al minuto 92–102 (`class="slide slide-break"`).
3. **Desarrollo del Bloque de Taller (Minutos 102 a 180):**
   * Diapositiva de apertura del taller con el cronograma de tiempos y distribución de fragmentos.
   * **Diapositivas de Tetratlón:** Implementar el diseño de dos paneles con `toggleTetraMark` para destacar premisas, conclusión e indicador, seguido de los incisos normativos y la precisión de Copi & Cohen.
   * **Diapositivas de Ejercicios del Cuadernillo:** Usar la plantilla de dos paneles (caso y procedimiento a la izquierda; selector de pestañas `switchExTab` e incisos con `toggleExSol` a la derecha). Revisar que cada pregunta sea clara, directa y libre de ambigüedades según la sección 4.5, y convertir todo formato Markdown (`**negrita**`, enlaces) a HTML válido.
4. **Diapositiva de Cierre:**
   * Diapositiva final de síntesis con los 4 o 5 aprendizajes observables de la sesión.
5. **Actualización de `index.html` y `course-nav.js`:**
   * En la nueva clase (`clase-NN.html`), incluir `<script src="course-nav.js"></script>` antes de `</body>` para habilitar el panel lateral de navegación (`☰ Clases` o tecla `M`).
   * En `course-nav.js`, cambiar `ready: false` a `ready: true` en la entrada de la clase publicada para que sea accesible desde todas las demás clases.
   * En la tarjeta correspondiente de la sesión en `index.html`:
     * Cambiar el estado de `<span class="status-badge upcoming">En preparación</span>` a `<span class="status-badge published">Disponible</span>`.
     * Reemplazar el contenedor deshabilitado por el enlace activo: `<a href="clase-NN.html" class="class-card active-card">`.
6. **Verificación de Calidad y Git:**
   * Comprobar la navegación con teclado en modo claro y oscuro.
   * Comprobar que el botón `⌂` devuelva a `index.html`.
   * Ejecutar `git add .`, `git commit` y `git push origin main`.


## 7. Revisión de los ejercicios complementarios (29 de noviembre de 2026)

- Se revisaron los 104 incisos de las tres clases: opciones, enunciados, claves y explicaciones.
- Los Markdown y PDF vigentes permanecen en `Avance/`; las páginas reflejan las mismas preguntas y claves.
- En clase 2, el ejercicio 3c considera las dos filas mixtas. Se explicitan las convenciones de cálculo y se evitan traducciones reveladas por otro inciso.
- En clase 3 se precisa la medida de los olvidos, el promedio que se predice por analogía y el alcance de los argumentos sobre Nora.
- Las clases 2 y 3 continúan accesibles con el rótulo **En revisión**, en correspondencia con el índice de `Avance/`. Acceso web no equivale a aprobación pedagógica.
- El panel lateral gestiona foco, navegación con Tab, cierre con Escape y devolución del foco. Las soluciones comunican su estado con `aria-expanded`.

---

## 8. Actualización e integración de láminas (29 de noviembre de 2026)

- **Separación de recursos:** estilos, scripts e imágenes organizados en `css/`, `js/` y `assets/` (`assets/qr.svg` y `assets/slides/lamina-01.webp` a `lamina-15.webp`).
- **Autores en encabezados:** se incorporaron **Lic. Milton Alejandro Villarroel Garvizu** y **M. Sc. Claudio Vargas Ticona** en el encabezado/pie de `index.html`, en las portadas de `clase-01.html` a `clase-04.html` y en el encabezado del menú lateral `js/course-nav.js`.
- **Integración de láminas de `presentacion.pdf`:**
  - `clase-01.html` (**44 diapositivas**): integra láminas 2 a 7 en el tramo teórico conservando las 38 diapositivas previas.
  - `clase-02.html` (**33 diapositivas**): integra láminas 8 a 12 conservando las 28 diapositivas previas.
  - `clase-03.html` (**18 diapositivas**): ajustada exclusivamente al **Capítulo III (Inducción)** hasta la diapositiva 7 (*Prototipo 2: Ardila y Bunge*), manteniendo el **Tetratlón III** y los 4 ejercicios correspondientes a Inducción (encuesta muestral, proporciones con denominadores, «todos»/«la mayoría» y auditoría de titular de IA).
  - `clase-04.html` (**16 diapositivas**): **Integración de contenidos** con portada y las láminas 1 a 15 completas (`lamina-01.webp` a `lamina-15.webp`).
  - `clase-05.html` (**12 diapositivas**): **Proposición, validez, simbolización y reglas de inferencia** con portada y las láminas 16 a 26 (`lamina-16.webp` a `lamina-26.webp`, incluyendo Modus Ponens y Modus Tollens).
- **Material pendiente de Clase 3:** las diapositivas de Analogía (Cap. IV), las láminas 13–15, el Tetratlón IV y los ejercicios 4, 5, 6, 7 y 9 se guardaron fuera del portal en [`pendientes/clase-03-pendiente.html`](pendientes/clase-03-pendiente.html) (17 diapositivas) para su uso posterior.
- **Portal y navegación rápida en práctica:** en `index.html` y `js/course-nav.js` se ocultaron las sesiones **06 a 09** y se marcaron como **Disponible** las sesiones **01 a 05**. En las clases 1, 2 y 3 se unificaron los encabezados de los ejercicios y se añadieron dos botones de salto directo (**`Tetratlón`** y **`Ejercicios para desarrollar el pensamiento crítico`**) en portada, taller y panel lateral.

---

## 9. Publicación de la Clase 6 y ajuste académico (3 de diciembre de 2026)

- **Ajuste en `Avance/`:** se actualizó `Avance/Docente - Curso - Planificación.md` (con respaldo previo en `Documentos/`), `Avance/00 - Índice.md` y se redactaron y exportaron a PDF los cuatro documentos de la **Clase 6** (*propuesta pendiente de revisión*) dedicados únicamente a los capítulos **IV (Razonamiento por analogía)** y **V (Deducción)** de *Pensamiento Lógico-5*, articulados con Inducción (Clase 3), Integración (Clase 4) y Láminas 16–26 (Clase 5).
- **Implementación en `sitio/`:**
  - `clase-06.html` (**30 diapositivas**), `css/clase-06.css` y `js/clase-06.js`: portada con autores y botones directos (`Tetratlón` y `Ejercicios para desarrollar el pensamiento crítico`), bloque teórico interactivo (recuperando validez vs. solidez y la duda de *Modus Ponens* con premisas falsas), **Tetratlón IV** completo (Darwin, Gardner, Jung y Bandura con ficha verificada de 1961), **Tetratlón V** completo (Piaget × 2, Jung y Skinner con orden invertido y conector `«porque»`), y **9 ejercicios críticos (36 incisos)** sincronizados con el banco canónico.
  - `index.html` y `js/course-nav.js`: habilitan la **Sesión 06 · Disponible** junto con las sesiones 01–05, manteniendo ocultas las sesiones **07 a 09**.
- **Auditoría y verificación:** claves distribuidas uniformemente (`9 A, 9 B, 9 C, 9 D`), longitud equilibrada (razón máxima `1.27`), cero marcadores absolutos delatores, verificación veritativa de pruebas/contramodelos y comprobación interactiva en navegador local sin errores de consola ni peticiones fallidas.

---

## 10. Reordenamiento académico de las sesiones 6 a 8 (6 de diciembre de 2026)

- **Ajuste en `Avance/`:** tras respaldar la versión previa en `Documentos/Respaldo - antes reordenar clases 6 a 8 - 2026-12-06.zip`, se reordenaron los capítulos finales de *Pensamiento Lógico-5* en los documentos y PDFs normativos (`propuesta pendiente de revisión`):
  - **Clase 6:** dedicada exclusivamente al **capítulo IV (Razonamiento por analogía, pp. 20–23)**, con Tetratlón IV y 8 ejercicios (32 incisos).
  - **Clase 7:** integra los capítulos **V (Deducción, pp. 24–27)** y **VI (Argumentaciones múltiples, pp. 28–31)**, con Tetratlones V y VI completos y 8 ejercicios (32 incisos) acotados únicamente al libro base y a ***Modus Ponens*, *Modus Tollens* y *Silogismo Hipotético***.
  - **Clase 8:** integra los capítulos restantes **VII (Errores en la argumentación, pp. 32–35)** y **VIII (Repaso general y Pentatlón, pp. 36–38)** centrados en el libro base y dichas tres reglas, con Tetratlón VII, Pentatlón VIII y 8 ejercicios integradores (32 incisos), sin ahondar en Copi ni en Weston en esta etapa final.
- **Implementación en `sitio/`:**
  - `clase-06.html` (**21 diapositivas**), `clase-07.html` (**27 diapositivas**) y `clase-08.html` (**27 diapositivas**), junto con `css/clase-07.css`, `css/clase-08.css`, `js/clase-06.js` a `js/clase-08.js`, sincronizan todos los fragmentos interactivos (soportando resaltados múltiples por atributo `data-tetra` en cadenas y compuestos) y los **96 incisos críticos** con los bancos canónicos de `Avance/`.
  - `index.html` y `js/course-nav.js`: publican las sesiones **01 a 08** como **Disponible** y conservan oculta únicamente la **Sesión 09 (Consolidación y práctica integradora)**.
