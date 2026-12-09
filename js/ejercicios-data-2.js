/* ===================================================
   BANCO DEL LIBRO BASE — CAPÍTULOS V AL VIII (17 EJERCICIOS)
   Fuente verbatim y claves alineadas con Pensamiento Lógico-5
   y los Solucionarios Docentes de las Clases 7 y 8.
   =================================================== */
window.PLP_CHAPTERS = window.PLP_CHAPTERS || [];

window.PLP_CHAPTERS.push(
  /* =========================================================
     CAPÍTULO V — DEDUCCIÓN (TETRATLÓN V, pp. 25–27)
     ========================================================= */
  {
    id: 'cap5',
    roman: 'V',
    title: 'Capítulo V · Deducción',
    pages: 'pp. 25–27',
    subtitle: 'Tetratlón V (4 ejercicios) · Necesidad lógica, reglas generales, conectores y entimemas (Modus Ponens)',
    summary: 'A diferencia de la inducción y la analogía (probables), en una deducción válida es imposible que las premisas verdaderas conduzcan a una conclusión falsa: la conclusión se sigue necesariamente de los principios asumidos.',
    keyRule: 'Regla de oro del capítulo: en el Tetratlón V revisa dos planos complementarios: (1) qué principio universal o definición asume el autor como premisa de partida, y (2) qué regla condicional puente queda a veces implícita (entimema) para cerrar como Modus Ponens.',
    exercises: [
      {
        id: 'c5-e1',
        numLabel: 'Tetratlón V · Ej. 1',
        title: 'Jean Piaget: experiencia previa y transitividad lógica',
        page: 'pp. 25–26',
        citation: 'Piaget, Jean, Psicología y epistemología, Ariel, Barcelona, 1975, 3ª, pp. 41-42.',
        warnBadge: 'Conector principal vs. sub-ejemplo interno',
        meaning: {
          context: 'Piaget debate aquí con quienes creen que las verdades lógicas y matemáticas nacen puramente «ya formadas» sin intervención de la acción del niño sobre objetos físicos.',
          plain: 'Piaget reconoce que todo conocimiento pasa inicialmente por la experiencia práctica: manipulando cosas (contar piedras, comprobar que 2+2=4 o que si la barra A es igual a B y B a C entonces A es igual a C en longitudes y pesos), el niño recién logra alrededor de los 6–9 años dominar mentalmente esas operaciones. De esa regla universal («todo conocimiento supone experiencia») y esos hechos deduce que incluso las verdades lógicas y aritméticas más simples se construyen primero con ayuda de la experiencia antes de volverse puramente deductivas.',
          glossary: [
            { term: 'Transitividad lógica', def: 'Propiedad formal según la cual si A = B y B = C, entonces necesariamente A = C (o lo mismo con «mayor que»).' },
            { term: 'Manipulación operatoria deductiva', def: 'Razonar mentalmente sobre símbolos e ideas sin necesidad de tocar objetos físicos.' },
            { term: 'Conceder a los partidarios', def: 'Darles la razón en un punto específico («conceder que la experiencia interviene al inicio») sin abandonar la teoría constructivista.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">No hay duda de que todo conocimiento supone una intervención de la experiencia y parece innegable que, sin una manipulación de los objetos, el niño no llegaría a construir las correspondencias de uno por uno que le sirven para elaborar el número entero ni a descubrir que la suma de unos cuantos objetos es siempre la misma, cualquiera que sea su orden de enumeración, etc. Incluso una verdad como 2+2 = 4 y sobre todo la operación inversa 4 - 2 = 2 exige echar mano de la experiencia; y esto es también válido para la transitividad lógica elemental A = B, B = C, <span class="hl hl-conn">por tanto</span>, A = C, que no se impone en absoluto de manera necesaria antes de los seis o siete años en el caso de las longitudes, etc., ni tampoco antes de los nueve años en el caso de los pesos.</span> [...] <span class="hl hl-conn">En resumen</span>, <span class="hl hl-conc">podemos conceder a los partidarios de la experiencia que incluso las verdades lógicas y aritméticas más simples y generales se construyen con ayuda de aquélla, antes de dar lugar a una manipulación operatoria puramente deductiva</span>.',
        highlightNote: 'Celeste = principio universal («todo conocimiento supone experiencia») + desarrollo infantil de conteo, suma y transitividad; Amarillo = «En resumen» como marcador macro principal (y «por tanto» dentro del sub-ejemplo citado A=B, B=C); Rojo = conclusión global concedida.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Cuál de los dos tipos de conectores inferenciales emplea el fragmento? (antecede a las premisas / antecede a la conclusión)',
          'd) ¿Por qué la conclusión sería necesaria y no sólo probable?'
        ],
        checks: [
          {
            question: '1. ¿Cuál es el marcador lógico que conecta las premisas globales del párrafo con la conclusión principal de Piaget?',
            options: [
              { label: '«En resumen» (antecede a la conclusión principal).', correct: true, feedback: '¡Exacto! «por tanto» está solo dentro de la ilustración citada A=B, B=C; el puente de todo el argumento es «En resumen».' },
              { label: '«por tanto» en «A = B, B = C, por tanto, A = C».', correct: false, feedback: 'Fíjate bien: «A = B, B = C, por tanto, A = C» es solo un ejemplo citado DENTRO de la premisa para hablar de longitudes y pesos.' }
            ]
          },
          {
            question: '2. ¿Qué vuelve deductiva (y no mera encuesta de casos) a esta conclusión dentro del planteamiento de Piaget?',
            options: [
              { label: 'Que parte de un principio universal inicial («todo conocimiento supone una intervención de la experiencia») bajo el cual subsumen las verdades lógicas y aritméticas.', correct: true, feedback: '¡Correcto! Si TODO conocimiento requiere inicialmente experiencia y las verdades lógico-aritméticas elementales son conocimientos construidos por el niño, entonces necesariamente requieren apoyo experiencial previo.' },
              { label: 'Que Piaget observó a todos los niños de la historia humana.', correct: false, feedback: 'Ningún investigador observa a todos los niños de la historia; la necesidad deductiva proviene de subsumir un caso bajo una premisa universal asumida.' }
            ]
          }
        ],
        hints: [
          'Lee la primera cláusula del párrafo: «todo conocimiento supone una intervención de la experiencia». Ese cuantificador universal «todo» es la llave de la deducción.',
          'No te confundas con el «por tanto» de la línea 6: pertenece al sub-ejemplo matemático citado dentro de la premisa.'
        ],
        logicMap: 'Premisa universal ("todo conocimiento requiere experiencia") + Premisas evolutivas (conteo, 2+2=4, transitividad antes de 6–9 años) ──[En resumen]──▶ Conclusión necesaria (las verdades lógico-aritméticas iniciales se construyen con experiencia antes de ser deductivas)',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): desde «No hay duda de que todo conocimiento supone…» hasta «…antes de los nueve años en el caso de los pesos». Conclusión (rojo): «podemos conceder a los partidarios de la experiencia que incluso las verdades lógicas y aritméticas más simples y generales se construyen con ayuda de aquélla, antes de dar lugar a una manipulación operatoria puramente deductiva».' },
          { inciso: 'b)', text: 'Conector lógico principal (amarillo): «En resumen» (complementando que dentro de las premisas aparece «por tanto» en el ejemplo formal A = B, B = C, por tanto, A = C).' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión (tanto el marcador principal «En resumen» como el secundario «por tanto» en la cita matemática).' },
          { inciso: 'd)', text: 'Por qué sería necesaria: porque parte de un principio universal («todo conocimiento supone una intervención de la experiencia») e incluye en él las nociones lógico-aritméticas elementales; asumidas esas premisas, la concesión conclusiva se sigue necesariamente (y dentro del ejemplo citado A = B, B = C ∴ A = C la transitividad es formalmente necesaria).' }
        ],
        caveat: 'Matiz crítico (Solucionario Clase 7): Si alguien lee los ejemplos de pesos y longitudes sin ver la premisa universal de apertura («todo conocimiento…»), el cierre parecería inductivo; es la subsumisión bajo el principio universal lo que articula la deducción.'
      },
      {
        id: 'c5-e2',
        numLabel: 'Tetratlón V · Ej. 2',
        title: 'Carl Jung: exageración universal e influencia del instinto',
        page: 'p. 26',
        citation: 'Jung, C. G., Energía psíquica y esencia del sueño, Paidós, Buenos Aires, 1954, pp. 191-192.',
        meaning: {
          context: 'Jung analiza por qué las personas, incluso cuando creen actuar de manera fría y puramente racional, suelen reaccionar desproporcionadamente.',
          plain: 'Todo ser humano exagera en ocasiones y luego fabrica excusas «racionales» para justificarse. Como ese fenómeno ocurre de manera uniforme en toda la especie, sin control consciente de la razón, solo puede clasificarse como instinto. Por eso Jung concluye que el instinto gobierna nuestros actos mucho más de lo que admitimos y nubla nuestro juicio.',
          glossary: [
            { term: 'Motivación razonable', def: 'Impulso consciente y proporcionado a los hechos objetivos, opuesto a la reacción exagerada automática.' },
            { term: 'Pretextos racionales', def: 'Explicaciones inventadas a posteriori para disfrazar de «lógica» una reacción emocional o instintiva (racionalización).' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">La exageración es una peculiaridad humana extendida universalmente. Aun cuando cada uno con el mayor cuidado fundamente su reacción racionalmente, para lo cual siempre encontrará pretextos, el hecho de la exageración quedará en pie. (...) justamente en él se produce un proceso inconsciente, que transcurre sin intervención de la razón, y (...) no cumple la norma de la motivación razonable, o la sobrepuja. Ese fenómeno es tan uniforme y regular, que sólo cabe designarlo como instinto, si bien nadie querría reconocer como instintiva su manera de obrar en el caso respectivo.</span> Creo <span class="hl hl-conn">por lo tanto</span> que <span class="hl hl-conc">el obrar humano está influido por el instinto en grado mucho más alto de lo que por lo general se supone, y que a este respecto estamos sujetos a múltiples engaños del juicio, como consecuencia de la exageración instintiva del punto de vista racional</span>.',
        highlightNote: 'Celeste = premisas universales y definitorias (la exageración es universal, inconsciente e instintiva); Amarillo = «por lo tanto» (dentro de «Creo por lo tanto que…»); Rojo = conclusión doble sobre el peso del instinto y los engaños del juicio.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Cuál de los dos tipos de conectores inferenciales emplea el fragmento?',
          'd) ¿Por qué la conclusión sería necesaria y no sólo probable?'
        ],
        checks: [
          {
            question: '1. ¿Qué papel cumple el verbo «Creo» al inicio de la última frase («Creo por lo tanto que…»)?',
            options: [
              { label: 'Convierte al verbo «Creo» en la premisa principal.', correct: false, feedback: '«Creo» solo introduce la postura del autor que afirma la conclusión que viene tras «por lo tanto que…».' },
              { label: 'Es una fórmula de postura autoral; el conector lógico sigue siendo «por lo tanto» y antecede a la conclusión.', correct: true, feedback: '¡Exacto! Lo deducido es el contenido proposicional posterior: que el obrar humano está más influido por el instinto y expuesto a engaños del juicio.' }
            ]
          },
          {
            question: '2. ¿En qué premisas se apoya la necesidad deductiva dentro del pasaje?',
            options: [
              { label: 'En una regla universal («extendida universalmente») y una clasificación conceptual («sólo cabe designarlo como instinto»).', correct: true, feedback: '¡Muy bien! Si todos exageran por instinto sin querer admitirlo, se desprende necesariamente que el instinto influye más de lo supuesto.' },
              { label: 'En una encuesta aleatoria a 100 estudiantes universitarios.', correct: false, feedback: 'No hay encuesta ni muestra empírica en el fragmento.' }
            ]
          }
        ],
        hints: [
          'Fíjate en dos palabras clave dentro de las premisas: «universalmente» y «sólo cabe designarlo como instinto».',
          'En d), recuerda señalar también la premisa comparativa implícita: la gente «por lo general» subestima o rechaza reconocer su instinto.'
        ],
        logicMap: 'Premisa 1 (exageración es rasgo humano universal) + Premisa 2 (ese fenómeno regular es instinto y nadie quiere admitirlo) ──[por lo tanto]──▶ Conclusión necesaria (obrar humano muy influido por instinto + engaños del juicio)',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): desde «La exageración es una peculiaridad humana extendida universalmente…» hasta «…su manera de obrar en el caso respectivo». Conclusión (rojo): «el obrar humano está influido por el instinto en grado mucho más alto de lo que por lo general se supone, y que a este respecto estamos sujetos a múltiples engaños del juicio, como consecuencia de la exageración instintiva del punto de vista racional».' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «por lo tanto».' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión.' },
          { inciso: 'd)', text: 'Por qué sería necesaria: parte de una premisa universal (exageración extendida a todos), una clasificación definitoria («sólo cabe designarlo como instinto») y el hecho de que casi nadie lo admite como instintivo; dadas esas premisas, es necesario concluir que el instinto influye más de lo que suele aceptarse y genera engaños del juicio.' }
        ],
        caveat: 'Matiz crítico: la necesidad de la conclusión depende de aceptar dentro del argumento esa identificación conceptual de la exageración uniforme como «instinto».'
      },
      {
        id: 'c5-e3',
        numLabel: 'Tetratlón V · Ej. 3',
        title: 'Jean Piaget: el pensamiento formal «hipotético-deductivo»',
        page: 'pp. 26–27',
        citation: 'Piaget, Jean, Seis estudios de psicología, Seix Barral, Barcelona, 1973, 6ª ed., pp. 96-97.',
        meaning: {
          context: 'Piaget describe el paso clave de la infancia tardía hacia la adolescencia (hacia los 11–12 años): pasar del pensamiento concreto (sobre objetos visibles) al estadio de las operaciones formales.',
          plain: 'A partir de los 11 o 12 años ya podemos razonar sobre puras hipótesis expresadas con palabras o símbolos —como imaginar tres personajes ficticios («Edith tiene el cabello más oscuro que Lili…»)— sin verlos ni necesitar creer que existan. Por eso Piaget define ese pensamiento como «hipotético-deductivo»: saca conclusiones válidas desde supuestos puros, tengan o no verdad material en los hechos.',
          glossary: [
            { term: 'Pensamiento formal', def: 'Etapa piagetiana (desde ~11-12 años) capaz de operar lógicamente sobre proposiciones abstractas e hipótesis.' },
            { term: 'Hipotético-deductivo', def: 'Modo de razonar que parte de supuestos hipotéticos y deduce con rigor lo que se sigue de ellos.' },
            { term: 'Validez vs. verdad de hecho', def: 'Un argumento es formalmente válido cuando su conclusión se sigue por necesidad de sus premisas, aunque las premisas hablen de personajes ficticios.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Después de los once o doce años, el pensamiento formal se hace justamente posible, es decir, que las operaciones lógicas comienzan a ser transpuestas del plano de la manipulación concreta al plano de las meras ideas, expresadas en un lenguaje cualquiera (el lenguaje de las palabras o el de los símbolos matemáticos, etc.), pero sin el apoyo de la percepción, ni la experiencia, ni siquiera la creencia. Cuando decimos, en el ejemplo que acabamos de citar: «Edith tiene los cabellos más oscuros que Lili, etc.», presentamos, en abstracto, efectivamente, a tres personajes ficticios, que no son más que simples hipótesis para el pensamiento, y sobre estas hipótesis pedimos al niño que razone.</span> <span class="hl hl-conc">El pensamiento formal es, <span class="hl hl-conn">por lo tanto</span>, «hipotético-deductivo», es decir, que es capaz de deducir las conclusiones que hay que sacar de puras hipótesis, y no sólo de una observación real.</span> <span class="hl hl-mid">Sus conclusiones son válidas aun independientemente de su verdad de hecho, y es por ello por lo que esa forma de pensamiento representa una dificultad y un trabajo mental mucho más grande que el pensamiento concreto.</span>',
        highlightNote: 'Celeste = definición operativa del pensamiento formal y ejemplo ficticio de Edith y Lili; Amarillo = «por lo tanto» (principal); Rojo = conclusión definicional («hipotético-deductivo»); Morado = corolario clave sobre validez formal independientemente de la verdad fáctica.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Cuál de los dos tipos de conectores inferenciales emplea el fragmento?',
          'd) ¿Por qué la conclusión sería necesaria y no sólo probable?'
        ],
        checks: [
          {
            question: '1. ¿Qué conector marca el paso principal hacia la tesis de que el pensamiento formal es «hipotético-deductivo»?',
            options: [
              { label: '«por lo tanto» (antecede a la conclusión).', correct: true, feedback: '¡Exacto! El marcador «es por ello por lo que» que aparece después solo introduce una consecuencia explicativa adicional (el mayor esfuerzo mental).' },
              { label: '«Cuando decimos».', correct: false, feedback: 'Solo introduce el ejemplo de los tres personajes ficticios dentro de la premisa.' }
            ]
          },
          {
            question: '2. ¿Por qué la frase «Sus conclusiones son válidas aun independientemente de su verdad de hecho» es fundamental en lógica?',
            options: [
              { label: 'Porque recuerda que la validez deductiva depende de la conexión lógica entre premisas y conclusión, incluso trabajando con hipótesis o personajes imaginarios.', correct: true, feedback: '¡Brillante! Es exactamente la distinción central entre verdad material y validez formal.' },
              { label: 'Porque afirma que en lógica no importa comprobar nunca ningún hecho científico.', correct: false, feedback: 'Solo dice que la VALIDEZ de la deducción no depende de que Edith y Lili existan realmente, no que la ciencia desprecie los hechos.' }
            ]
          }
        ],
        hints: [
          'Observa la definición circular/necesaria: razonar sacando deducciones únicamente desde «simples hipótesis» ES justamente lo que define lo «hipotético-deductivo».',
          'En a) puedes marcar el corolario sobre la validez de las conclusiones junto a la conclusión roja o señalarlo como extensión directa.'
        ],
        logicMap: 'Premisas (opera con meras ideas/símbolos sin apoyo perceptivo + razona desde hipótesis ficticias) ──[por lo tanto]──▶ Conclusión necesaria (pensamiento formal = "hipotético-deductivo")',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): caracterización del pensamiento formal desde los 11-12 años (operar sobre ideas y símbolos sin percepción ni creencia) + ejemplo de las hipótesis sobre los tres personajes ficticios («Edith…»). Conclusión (rojo): «El pensamiento formal es, por lo tanto, «hipotético-deductivo», es decir, que es capaz de deducir las conclusiones que hay que sacar de puras hipótesis, y no sólo de una observación real» (más su corolario directo sobre la validez independiente de la verdad de hecho).' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «por lo tanto».' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión.' },
          { inciso: 'd)', text: 'Por qué sería necesaria: deriva por necesidad definicional y conceptual. Si el pensamiento formal realiza operaciones lógicas sobre hipótesis puras prescindiendo de la observación empírica, necesariamente es hipotético-deductivo (y sus inferencias válidas no dependen de si los personajes ficticios existen de hecho).' }
        ],
        caveat: 'Este pasaje condensa en dos líneas la base teórica de la Clase 5 sobre validez deductiva: premisas supuestas o ficticias aún permiten inferencias válidas.'
      },
      {
        id: 'c5-e4',
        numLabel: 'Tetratlón V · Ej. 4',
        title: 'B. F. Skinner: control ambiental frente al acceso a la conciencia',
        page: 'p. 27',
        citation: 'Skinner, Burrus [B. F.], Sobre el Conductismo, Fontanella, Barcelona, 1977, p. 38.',
        warnBadge: 'Orden invertido + entimema (Modus Ponens)',
        meaning: {
          context: 'B. F. Skinner, padre del conductismo radical, responde a quienes celebran que la psicología moderna controle conductas en el laboratorio creyendo que con ello ya domina la vida subjetiva consciente.',
          plain: 'Skinner admite («puede proclamar que está más allá de Platón») que la psicología controla muy bien los estímulos externos, pero sostiene que casi no ha avanzado en comprender la conciencia o los sentimientos mismos, porque todavía no ha logrado perfeccionar cómo las comunidades enseñan a las personas a describir y notar sus propios estados internos (contingencias verbales).',
          glossary: [
            { term: 'Contingencias verbales', def: 'Condiciones ambientales y sociales que refuerzan o moldean cómo aprendemos a nombrar y describir nuestras sensaciones y estados internos.' },
            { term: 'Cláusula concesiva', def: 'Aclaración previa («puede proclamar… pero…») que concede un mérito antes de afirmar la crítica central.' },
            { term: 'Entimema', def: 'Argumento donde una regla general puente se sobreentiende sin escribirse explícitamente (se reconstruye para completar el Modus Ponens).' }
          ]
        },
        annotatedHtml: '<span class="hl hl-mid">La psicología moderna puede proclamar que está más allá de Platón cuando controla los ambientes de los cuales se dice que las personas son conscientes</span>, pero <span class="hl hl-conc">no ha mejorado mucho su acceso a la conciencia misma</span>, <span class="hl hl-conn">porque</span> <span class="hl hl-premisa">no ha podido mejorar las contingencias verbales bajo las cuales se describen y conocen los sentimientos y estados de la mente</span>.',
        highlightNote: 'Morado = concesión inicial; Rojo = tesis concluida («no ha mejorado mucho su acceso a la conciencia misma»); Amarillo = «porque» (¡antecede a las premisas!); Celeste al final = premisa causal/explicativa.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Cuál de los dos tipos de conectores inferenciales emplea el fragmento?',
          'd) ¿Por qué la conclusión sería necesaria y no sólo probable?'
        ],
        checks: [
          {
            question: '1. ¡Ojo con la inercia! A diferencia de los ejercicios 1, 2 y 3 del Tetratlón V, ¿qué hace aquí el conector «porque»?',
            options: [
              { label: 'Antecede a la conclusión.', correct: false, feedback: '¡Cuidado! Es el único del Tetratlón V con orden invertido: después de «porque» viene la razón, no la tesis.' },
              { label: 'Antecede a las premisas (orden invertido: conclusión → premisa).', correct: true, feedback: '¡Excelente atención! «Porque» siempre introduce la razón que apoya la tesis dicha antes.' }
            ]
          },
          {
            question: '2. ¿Qué regla condicional implícita (entimema) vuelve esta deducción un Modus Ponens riguroso?',
            options: [
              { label: '«Si no mejoran las contingencias verbales bajo las cuales se describen los estados mentales, entonces no mejora mucho el acceso a la conciencia misma».', correct: true, feedback: '¡Exacto! Combinando esa regla conductista (P → Q) con el dato dado después de «porque» (P), se deduce necesariamente Q por Modus Ponens.' },
              { label: '«Si Platón conoció la conciencia, entonces Skinner la niega».', correct: false, feedback: 'Platón aparece solo como referencia histórica en la frase concesiva sobre el avance del control ambiental.' }
            ]
          }
        ],
        hints: [
          'Lee el corte justo en «pero no ha mejorado mucho su acceso a la conciencia misma»: lo que sigue después de «porque» explica por qué pasa eso.',
          'Para explicar d), piensa como conductista: para Skinner, el acceso a lo mental depende enteramente de las contingencias verbales; si esas no mejoran, aquel tampoco.'
        ],
        logicMap: 'Conclusión ("no ha mejorado mucho su acceso a la conciencia misma") ◀──[porque]── Premisa ("no ha podido mejorar las contingencias verbales...")\nReconstrucción Modus Ponens: (No mejoran contingencias verbales → No mejora acceso a conciencia) ∧ No mejoran contingencias verbales ∴ No mejora acceso a conciencia',
        solutionSteps: [
          { inciso: 'a)', text: 'Conclusión (rojo, antes del conector): «[la psicología moderna] no ha mejorado mucho su acceso a la conciencia misma» (precedida de la concesión sobre el control ambiental). Premisa (celeste, al final): «no ha podido mejorar las contingencias verbales bajo las cuales se describen y conocen los sentimientos y estados de la mente».' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «porque».' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a las premisas (orden invertido conclusión / premisas).' },
          { inciso: 'd)', text: 'Por qué sería necesaria: asume la ley conductista de que conocer y describir estados mentales depende de las contingencias verbales; al no mejorar estas, se sigue necesariamente que tampoco mejora el acceso a la conciencia misma (explicitando la premisa puente P → Q, adopta forma estricta de Modus Ponens).' }
        ],
        caveat: 'Alerta de examen: es el ÚNICO ejercicio del Tetratlón V donde el indicador introduce las premisas. Nunca respondas «antecede a la conclusión» por costumbre mecánica.'
      }
    ]
  },

  /* =========================================================
     CAPÍTULO VI — ARGUMENTACIONES MÚLTIPLES (TETRATLÓN VI, pp. 30–31)
     ========================================================= */
  {
    id: 'cap6',
    roman: 'VI',
    title: 'Capítulo VI · Argumentaciones Múltiples',
    pages: 'pp. 30–31',
    subtitle: 'Tetratlón VI (4 ejercicios) · Razonamientos en cadena frente a yuxtapuestos',
    summary: 'Muchos textos filosóficos y psicológicos contienen más de una inferencia. Pueden ir «en cadena» (la conclusión del 1.º sirve de premisa al 2.º) o «yuxtapuestos» (varios razonamientos paralelos independientes).',
    keyRule: 'Regla de oro del capítulo: haz la prueba del puente. Toma la conclusión del primer razonamiento y pregúntate: «¿se usa como premisa para sacar la conclusión del segundo?» Si SÍ → es en cadena (R1 → C1/P2 → C2). Si NO (por ejemplo, contrapone posturas distintas) → es yuxtapuesto (R1 // R2).',
    exercises: [
      {
        id: 'c6-e1',
        numLabel: 'Tetratlón VI · Ej. 1',
        title: 'Ferrater Mora: autonomía de la psicología y defensa de la experimentación',
        page: 'p. 30',
        citation: 'Ferrater Mora, José. Diccionario de filosofía, Sudamericana, Argentina, p. 506.',
        meaning: {
          context: 'El filósofo español José Ferrater Mora resume en su célebre diccionario el proceso histórico mediante el cual la psicología dejó de ser una rama especulativa de la metafísica o un simple apéndice fisiológico.',
          plain: 'Paso 1: casi todas las corrientes coinciden hoy en que la psicología debe ser una ciencia autónoma e independiente, lo que exige estudiar los hechos psíquicos propios (sin confundirlos con fisiología ni metafísica). Paso 2: precisamente por esa exigencia de atenerse a los hechos psíquicos, hoy todas las escuelas defienden la experimentación.',
          glossary: [
            { term: 'Objetos metafísicos', def: 'Entidades puramente especulativas más allá de la observación empírica (p. ej., especulaciones sobre el alma sin método científico).' },
            { term: 'Marca (C)', def: 'Etiqueta editorial impresa en el libro base que señala que el argumento está encadenado («C» = en cadena).' },
            { term: 'Conclusión puente (C1 = P2)', def: 'Proposición que cierra el primer eslabón tras «y, por lo tanto» y actúa enseguida como razón tras «De ahí que».' }
          ]
        },
        annotatedHtml: '(C) En realidad, <span class="hl hl-premisa">casi todas las tendencias coinciden actualmente en la necesidad de constituir la psicología en ciencia independiente y autónoma</span> <span class="hl hl-conn">y, por lo tanto</span>, <span class="hl hl-mid">en la necesidad de atenerse a los hechos psíquicos, a diferencia de los procesos fisiológicos y de los objetos metafísicos</span>. <span class="hl hl-conn">De ahí que</span>, en general, <span class="hl hl-conc">la experimentación que representó anteriormente una dirección de la psicología opuesta a la absorción de lo psíquico en lo metafísico sea defendida hoy por todas las escuelas psicológicas</span>.',
        highlightNote: 'Celeste = P1 (consenso de autonomía); Amarillo 1 = «y, por lo tanto»; Morado = C1/P2 puente («necesidad de atenerse a los hechos psíquicos»); Amarillo 2 = «De ahí que»; Rojo = C2 final (defensa general de la experimentación).',
        consignas: [
          'a) ¿El razonamiento es en cadena o yuxtapuesto?',
          'b) ¿Cuántos razonamientos simples lo componen?',
          'c) ¿Cuál es la premisa del primer razonamiento?',
          'd) ¿Cuál es la conclusión del segundo razonamiento?'
        ],
        checks: [
          {
            question: '1. ¿Qué proposición cumple la doble función de puente (conclusión del R1 y premisa del R2) en esta cadena?',
            options: [
              { label: 'La necesidad de atenerse a los hechos psíquicos (a diferencia de procesos fisiológicos y metafísicos).', correct: true, feedback: '¡Exacto! Se concluye tras «y, por lo tanto» y sirve de base inmediata a «De ahí que… la experimentación sea defendida hoy».' },
              { label: 'Que todas las escuelas psicológicas se opusieron a la experimentación.', correct: false, feedback: 'El texto afirma lo contrario: la experimentación es defendida hoy por todas las escuelas.' }
            ]
          },
          {
            question: '2. ¿Por qué clasificamos este pasaje como «en cadena» con 2 razonamientos simples?',
            options: [
              { label: 'Porque tiene exactamente dos indicadores consecutivos encadenados («y, por lo tanto» → «De ahí que») donde C1 funda C2.', correct: true, feedback: '¡Correcto! Esa arquitectura P1 → C1(=P2) → C2 define la argumentación en cadena.' },
              { label: 'Porque contrapone dos autores que piensan distinto.', correct: false, feedback: 'Eso sería una yuxtaposición de posturas contrastantes, no una cadena.' }
            ]
          }
        ],
        hints: [
          'Mira los dos marcadores consecutivos seguidos: primero «y, por lo tanto» y luego «De ahí que». Cada uno cierra un eslabón simple.',
          'Recuerda que en «…la experimentación [que representó…] sea defendida…», la cláusula entre «que representó…» describe históricamente a la experimentación dentro del mismo cierre.'
        ],
        logicMap: 'P1 (psicología debe ser ciencia autónoma) ──[y, por lo tanto]──▶ C1 / P2 (atenerse a hechos psíquicos ≠ fisiología/metafísica) ──[De ahí que]──▶ C2 (experimentación defendida hoy por todas las escuelas)',
        solutionSteps: [
          { inciso: 'a)', text: 'Tipo: en cadena (el libro incluso conserva la marca «(C)» al inicio).' },
          { inciso: 'b)', text: 'Cantidad: dos (2) razonamientos simples encadenados.' },
          { inciso: 'c)', text: 'Premisa del primer razonamiento (P1): «casi todas las tendencias coinciden actualmente en la necesidad de constituir la psicología en ciencia independiente y autónoma».' },
          { inciso: 'd)', text: 'Conclusión del segundo razonamiento (C2): «[en general,] la experimentación que representó anteriormente una dirección de la psicología opuesta a la absorción de lo psíquico en lo metafísico sea defendida hoy por todas las escuelas psicológicas».' }
        ],
        caveat: 'No confundir «y, por lo tanto» con un simple «y» aditivo: aquí «y, por lo tanto» cierra el primer paso deductivo que alimenta al «De ahí que».'
      },
      {
        id: 'c6-e2',
        numLabel: 'Tetratlón VI · Ej. 2',
        title: 'Carl Jung: vía del nirvana frente a afirmación viva de la naturaleza',
        page: 'p. 30',
        citation: 'Jung, C. G., Recuerdos, … (Op. Cit.), p. 325.',
        warnBadge: 'Yuxtapuesto con R2 en orden invertido',
        meaning: {
          context: 'Tras viajar a la India y dialogar con pensadores orientales, Jung compara en sus memorias dos actitudes espirituales y psicológicas opuestas ante la existencia.',
          plain: 'Por un lado (R1), describe al ideal ascético indio: busca el nirvana y liberarse del mundo natural, por lo cual busca la indiferencia y el vacío en la meditación. Por otro lado (R2), declara su propia postura occidental/vitalista: no quiere desligarse de nada ni buscar el vacío, porque para él la naturaleza, la psique y la vida humana son milagros maravillosos donde se manifiesta lo divino.',
          glossary: [
            { term: 'Nirvana', def: 'Estado espiritual de extinción del apego, el sufrimiento y el ciclo de renacimientos en tradiciones indias.' },
            { term: 'Perseverar', def: 'Mantenerse firme y comprometido dentro de una experiencia o visión vital.' },
            { term: '«Yo, por el contrario»', def: 'Marcador de contraste paralelo: separa dos razonamientos independientes en yuxtaposición.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">El objetivo del indio no es la perfección moral, sino el estado de nirvana. Quiere liberarse de la naturaleza</span> <span class="hl hl-conn">y, por consiguiente</span>, <span class="hl hl-mid">quiere alcanzar en la meditación el estado de indiferencia y de vacío</span>. <span class="hl hl-conc">Yo, por el contrario, quiero perseverar en la concepción viva de la naturaleza y de las imágenes psíquicas. No deseo ni liberarme de los hombres, ni de mí, ni de la naturaleza</span>, <span class="hl hl-conn">pues</span> <span class="hl hl-premisa">todo ello constituye para mí prodigios indescriptibles. La naturaleza, el alma y la vida se me muestran como la divinidad manifestándose</span>.',
        highlightNote: 'R1 (orden directo): Celeste P1 («objetivo = nirvana / liberarse») → Amarillo («y, por consiguiente») → Morado C1 («alcanzar indiferencia y vacío»). R2 (¡orden invertido!): Rojo C2 («Yo, por el contrario, quiero perseverar… No deseo ni liberarme…») ◀── Amarillo («pues») ◀── Celeste P2 («prodigios indescriptibles / divinidad manifestándose»).',
        consignas: [
          'a) ¿El razonamiento es en cadena o yuxtapuesto?',
          'b) ¿Cuántos razonamientos simples lo componen?',
          'c) ¿Cuál es la premisa del primer razonamiento?',
          'd) ¿Cuál es la conclusión del segundo razonamiento?'
        ],
        checks: [
          {
            question: '1. ¿Por qué este argumento múltiple es YUXTAPUESTO y NO en cadena?',
            options: [
              { label: 'Porque Jung no usa la conclusión del asceta indio como premisa para demostrar su postura, sino que contrapone paralelamente su propio razonamiento opuesto («Yo, por el contrario…»).', correct: true, feedback: '¡Exacto! Ambos razonamientos corren en paralelo contrastando visiones de vida opuestas.' },
              { label: 'Porque Jung adopta el estado de vacío del nirvana como premisa suya.', correct: false, feedback: 'Al revés: dice explícitamente «Yo, por el contrario… no deseo liberarme».' }
            ]
          },
          {
            question: '2. ¡Cuidado con el orden del segundo razonamiento (R2)! ¿Cuál es la CONCLUSIÓN de R2?',
            options: [
              { label: '«Todo ello constituye para mí prodigios indescriptibles… la divinidad manifestándose».', correct: false, feedback: 'Eso viene DESPUÉS de «pues»: es la razón o premisa que explica por qué Jung no quiere liberarse del mundo.' },
              { label: '«Yo, por el contrario, quiero perseverar en la concepción viva de la naturaleza y de las imágenes psíquicas. No deseo ni liberarme de los hombres, ni de mí, ni de la naturaleza».', correct: true, feedback: '¡Brillante! R2 invierte el orden: primero plantea la postura/conclusión de Jung y luego la justifica tras «pues».' }
            ]
          }
        ],
        hints: [
          'Este mismo pasaje reaparece abreviado en el Pentatlón VIII (Ej. 5, p. 38) preguntando justamente por las premisas de R1 y R2.',
          'Recuerda que «pues» equivale a «porque»: siempre introduce la premisa, dejando la conclusión ANTES.'
        ],
        logicMap: 'R1 (directo): P1 (objetivo = nirvana/liberarse) ──[y, por consiguiente]──▶ C1 (indiferencia y vacío)\n   ║ [yuxtapuesto / contraste: "Yo, por el contrario"]\nR2 (invertido): C2 (quiero perseverar y no liberarme) ◀──[pues]── P2 (prodigios indescriptibles / divinidad en la vida)',
        solutionSteps: [
          { inciso: 'a)', text: 'Tipo: yuxtapuesto (contrasta dos razonamientos independientes y opuestos con «Yo, por el contrario»; C1 no sirve de premisa a C2).' },
          { inciso: 'b)', text: 'Cantidad: dos (2) razonamientos simples.' },
          { inciso: 'c)', text: 'Premisa del primer razonamiento (P1): «El objetivo del indio no es la perfección moral, sino el estado de nirvana. Quiere liberarse de la naturaleza».' },
          { inciso: 'd)', text: 'Conclusión del segundo razonamiento (C2, ¡en orden invertido antes de «pues»!): «Yo, por el contrario, quiero perseverar en la concepción viva de la naturaleza y de las imágenes psíquicas. No deseo ni liberarme de los hombres, ni de mí, ni de la naturaleza» (justificada después de «pues» por considerar que todo ello son prodigios indescriptibles).' }
        ],
        caveat: 'Doble trampa evitada: (1) es yuxtapuesto, no en cadena; y (2) R2 está en orden invertido (conclusión → pues → premisa). Además compara este texto con el recorte defectuoso del libro en la p. 38.'
      },
      {
        id: 'c6-e3',
        numLabel: 'Tetratlón VI · Ej. 3',
        title: 'Mario Bunge: positivismo fenomenista y conductismo oscurantista',
        page: 'p. 31',
        citation: 'Bunge, Mario, Ser, saber, hacer, Paidós-UNAM, México, 2002, p. 96.',
        warnBadge: 'Esqueleto retomado en Pentatlón VIII.3',
        meaning: {
          context: 'Este pasaje es la versión completa de la crítica de Bunge al conductismo ya vista parcialmente en el Cap. II. Aquí muestra de dónde vienen esos cuatro defectos: de su raíz filosófica positivista.',
          plain: 'Bunge traza una cadena lógica de dos pasos: como el conductismo se basa en el positivismo fenomenista (limitarse a describir lo visible en superficie), entonces necesariamente cae en los cuatro rechazos a–d (negar lo mental, ignorar la neurociencia, desconfiar de la teoría y no explicar); y por esos cuatro rasgos, concluye que es oscurantista —aunque honradamente reconozca sus logros experimentales y terapéuticos al final—.',
          glossary: [
            { term: 'Positivismo fenomenista', def: 'Filosofía de Comte, Mill y Mach que limita la ciencia a describir apariencias externas observables, desconfiando de entidades o mecanismos internos no visibles directamente.' },
            { term: 'Encadenamiento explícito', def: 'Señalado sucesivamente por «Por consiguiente» (paso 1) y «Por estos cuatro motivos» (paso 2).' }
          ]
        },
        annotatedHtml: 'Otro claro ejemplo de interacción entre psicología y filosofía es el conductismo. En efecto, <span class="hl hl-premisa">la filosofía inherente a esta escuela es el positivismo clásico de Comte, Mill y Mach. El positivismo es fenomenista, es decir, se circunscribe a la descripción del comportamiento aparente</span>. <span class="hl hl-conn">Por consiguiente</span>, <span class="hl hl-mid">el conductismo a) niega la existencia misma de procesos mentales, o al menos niega la posibilidad de estudiarlos científicamente; b) se rehúsa a aprender de la neurociencia, la que trata de cosas y procesos en su mayor parte invisibles al ojo desnudo; c) desconfía de toda teoría, y d) se niega a explicar lo que observa</span>. <span class="hl hl-conn">Por estos cuatro motivos</span>, <span class="hl hl-conc">el conductismo es oscurantista aun cuando critica el apriorismo y el idealismo</span>. Sin embargo, estos defectos no les impidieron a Watson, Skinner y otros hacer importantes descubrimientos en el campo de la memoria y del aprendizaje, así como mejorar el rigor en la experimentación psicológica e inaugurar la terapia del comportamiento, que, aunque limitada, es exitosa.',
        highlightNote: 'Celeste = P1 (filosofía positivista-fenomenista); Amarillo 1 = «Por consiguiente»; Morado = C1/P2 (las 4 consecuencias a–d); Amarillo 2 = «Por estos cuatro motivos»; Rojo = C2 final («el conductismo es oscurantista…»). La oración final tras «Sin embargo» agrega un matiz histórico de equilibrio.',
        consignas: [
          'a) ¿El razonamiento es en cadena o yuxtapuesto?',
          'b) ¿Cuántos razonamientos simples lo componen?',
          'c) ¿Cuál es la premisa del primer razonamiento?',
          'd) ¿Cuál es la conclusión del segundo razonamiento?'
        ],
        checks: [
          {
            question: '1. ¿Qué frase demuestra sin ninguna duda que la conclusión del R1 se convierte en premisa del R2?',
            options: [
              { label: '«Por estos cuatro motivos» (retoma los puntos a–d recién deducidos para concluir que es oscurantista).', correct: true, feedback: '¡Exacto! El propio texto apunta con el dedo («Por estos cuatro motivos») a C1 para dar el siguiente paso deductivo.' },
              { label: '«Sin embargo, estos defectos no les impidieron…»', correct: false, feedback: 'Eso es una concesión histórica final que limita el alcance de la crítica, no un conector de inferencia encadenada.' }
            ]
          },
          {
            question: '2. Si comparas este texto con el Ejercicio 3 del Pentatlón VIII (p. 37–38), ¿cómo lo clasifica el propio libro base?',
            options: [
              { label: 'Como razonamiento complejo encadenado (2 razonamientos principales en cadena).', correct: true, feedback: '¡Correcto! Allí se cita exactamente el núcleo positivismo → a–d → oscurantista como «complejo encadenado».' },
              { label: 'Como simple oración descriptiva sin inferencias.', correct: false, feedback: 'Contiene dos inferencias encadenadas explícitas.' }
            ]
          }
        ],
        hints: [
          'Recuerda separar la oración temática de apertura («Otro claro ejemplo…») y la concesión histórica de cierre («Sin embargo…») del núcleo de dos pasos encadenados.',
          'Los cuatro incisos a, b, c, d forman en conjunto UNA sola conclusión intermedia C1, que luego sirve de premisa conjunta («Por estos cuatro motivos») para C2.'
        ],
        logicMap: 'P1 (conductismo tiene base positivista-fenomenista) ──[Por consiguiente]──▶ C1 / P2 (rasgos a, b, c, d) ──[Por estos cuatro motivos]──▶ C2 (conductismo es oscurantista)',
        solutionSteps: [
          { inciso: 'a)', text: 'Tipo: en cadena (confirmado además como «complejo encadenado» en el Pentatlón VIII.3).' },
          { inciso: 'b)', text: 'Cantidad: dos (2) razonamientos simples principales en cadena (el párrafo incluye también una frase introductoria y una concesión histórica final tras «Sin embargo» que matiza los aportes reales de Watson y Skinner).' },
          { inciso: 'c)', text: 'Premisa del primer razonamiento (P1): «la filosofía inherente a esta escuela [el conductismo] es el positivismo clásico de Comte, Mill y Mach. El positivismo es fenomenista, es decir, se circunscribe a la descripción del comportamiento aparente».' },
          { inciso: 'd)', text: 'Conclusión del segundo razonamiento (C2): «el conductismo es oscurantista aun cuando critica el apriorismo y el idealismo».' }
        ],
        caveat: 'No cuentes a, b, c y d como 4 conclusiones separadas fuera de la cadena: forman conjuntamente el puente intermedio entre positivismo y oscurantismo.'
      },
      {
        id: 'c6-e4',
        numLabel: 'Tetratlón VI · Ej. 4',
        title: 'Erich Fromm: privación de libertad, agresión defensiva y prejuicio',
        page: 'p. 31',
        citation: 'Fromm, Erich, Anatomía de la destructividad humana, Ediciones Siglo XXI, Madrid, 1998, p. 195.',
        warnBadge: 'Pregunta retórica + inferencia del prejuicio',
        meaning: {
          context: 'En Anatomía de la destructividad humana, Fromm distingue la agresión malvada de la «agresión defensiva» biológica (reacción natural ante amenazas vitales) y explica los estallidos de rebeldía frente a la opresión colonial o racial.',
          plain: 'En el primer tramo, Fromm sostiene que la libertad es una necesidad vital del ser humano; por eso, en un mundo donde la mayoría sufre falta de libertad, es completamente previsible que aparezca violencia defensiva. En el segundo tramo, analiza la hipocresía psicológica de quienes dominan («los blancos» en el poder): si se asombran cuando los oprimidos se defienden, es porque operan bajo el prejuicio racista de pensar que no son plenamente personas y, por tanto, tampoco deberían reaccionar como tales.',
          glossary: [
            { term: 'Agresión defensiva', def: 'Respuesta protectora adaptativa (compartida biológicamente) cuando se amenaza la supervivencia o la libertad.' },
            { term: 'Pregunta retórica', def: 'Pregunta cuya respuesta afirmativa/negativa va sobreentendida como tesis («¿Es sorprendente entonces…?» = No es nada sorprendente que…).' },
            { term: 'Citación del prejuicio ajeno', def: 'Fromm NO afirma que los negros/morenos/amarillos no sean personas: él expone y denuncia la inferencia absurda del poder racista.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Siendo condición del desarrollo integral del organismo humano, la libertad es un interés biológico capital del hombre, y las amenazas a su libertad suscitan la agresión defensiva al igual que todas las demás amenazas a sus intereses vitales.</span> <span class="hl hl-mid">¿Es sorprendente <span class="hl hl-conn">entonces</span> que la agresión y la violencia sigan produciéndose en un mundo donde la mayoría está privada de libertad, sobre todo en los países llamados subdesarrollados?</span> Los que están en el poder -o sea los blancos- tal vez se mostraran menos sorprendidos e indignados si no estuvieran acostumbrados a considerar que <span class="hl hl-premisa">los amarillos, los morenos y los negros no son personas</span> <span class="hl hl-conn">y por lo tanto</span> <span class="hl hl-conc">no deberían reaccionar como personas</span>.',
        highlightNote: 'R1: Celeste P1 (libertad = interés biológico capital; amenazas → agresión defensiva) + situación del mundo → Amarillo («entonces») + Morado C1 (pregunta retórica: no sorprende que haya agresión y violencia). R2 (sub-inferencia del prejuicio denunciada): Celeste («no son personas») → Amarillo («y por lo tanto») → Rojo C2 («no deberían reaccionar como personas»).',
        consignas: [
          'a) ¿El razonamiento es en cadena o yuxtapuesto?',
          'b) ¿Cuántos razonamientos simples lo componen?',
          'c) ¿Cuál es la premisa del primer razonamiento?',
          'd) ¿Cuál es la conclusión del segundo razonamiento?'
        ],
        checks: [
          {
            question: '1. ¿Qué afirma en realidad la pregunta retórica «¿Es sorprendente entonces que la agresión y la violencia sigan produciéndose…?»?',
            options: [
              { label: 'Funciona como conclusión implícita afirmativa: «NO es nada sorprendente que sigan produciéndose la agresión y la violencia».', correct: true, feedback: '¡Exacto! El libro ya advirtió en el Cap. I (p. 10) que ciertas preguntas retóricas funcionan como proposiciones afirmadas.' },
              { label: 'Es una duda genuina porque Fromm no sabe por qué existe violencia.', correct: false, feedback: 'Fromm acaba de explicar biológicamente la causa justo en la frase previa!' }
            ]
          },
          {
            question: '2. ¿Por qué clasificamos este pasaje como YUXTAPUESTO (con dos inferencias paralelas) y a quién pertenece la conclusión de R2?',
            options: [
              { label: 'Porque C1 (no sorprende que haya violencia) no funge como premisa de la regla interna del prejuicio («no son personas → no deberían reaccionar como personas»); esa segunda inferencia describe la mentalidad racista que Fromm critica.', correct: true, feedback: '¡Excelente comprensión lectora y lógica! Distingues estructura yuxtapuesta + plano de cita del prejuicio frente a la voz de Fromm.' },
              { label: 'Porque Fromm mismo defiende que las personas racializadas no deben defenderse.', correct: false, feedback: 'Al contrario: Fromm denuncia la ceguera indignada de quienes ostentan el poder.' }
            ]
          }
        ],
        hints: [
          'Recuerda el truco de las preguntas retóricas (visto en la p. 10 con Bunge): sustituye «¿Es sorprendente entonces que P?» por «Por lo tanto, no sorprende que P».',
          'En d), diferencia claramente entre la conclusión de la inferencia interna descrita en el prejuicio («no deberían reaccionar como personas») y la crítica global de Fromm.'
        ],
        logicMap: 'R1: P1 (libertad = interés biológico; amenazas → agresión + mayoría sin libertad) ──[entonces]──▶ C1 (no sorprende la violencia actual)\n   ║ [yuxtapuesto al analizar el prejuicio del poder]\nR2 (prejuicio denunciado): P2 ("no son personas") ──[y por lo tanto]──▶ C2 ("no deberían reaccionar como personas")',
        solutionSteps: [
          { inciso: 'a)', text: 'Tipo: yuxtapuesto (las dos inferencias operan de forma paralela para analizar el conflicto y la reacción de quienes tienen el poder; C1 no funciona como premisa deductiva del silogismo interno del prejuicio).' },
          { inciso: 'b)', text: 'Cantidad: dos (2) razonamientos simples.' },
          { inciso: 'c)', text: 'Premisa del primer razonamiento (P1): «Siendo condición del desarrollo integral del organismo humano, la libertad es un interés biológico capital del hombre, y las amenazas a su libertad suscitan la agresión defensiva al igual que todas las demás amenazas a sus intereses vitales» (junto con el dato fáctico: «en un mundo donde la mayoría está privada de libertad, sobre todo en los países llamados subdesarrollados»).' },
          { inciso: 'd)', text: 'Conclusión del segundo razonamiento (C2, dentro del análisis del prejuicio): «no deberían reaccionar como personas» (introducida por «y por lo tanto» desde la premisa racista «los amarillos, los morenos y los negros no son personas»; en la lectura global, Fromm emplea esto para explicar irónicamente por qué los poderosos se indignan).' }
        ],
        caveat: 'Diferenciar siempre quién enuncia una inferencia: Fromm cita «no son personas → no deberían reaccionar como personas» precisamente para mostrar lo injustificado de la indignación de los opresores.'
      }
    ]
  },

  /* =========================================================
     CAPÍTULO VII — ERRORES EN LA ARGUMENTACIÓN (TETRATLÓN VII, pp. 33–35)
     ========================================================= */
  {
    id: 'cap7',
    roman: 'VII',
    title: 'Capítulo VII · Errores en la Argumentación',
    pages: 'pp. 33–35',
    subtitle: 'Tetratlón VII (4 ejercicios) · Falacias, paralogismos y erratas editoriales del cuadernillo',
    summary: 'Una falacia (o paralogismo cuando es involuntaria, sofisma cuando busca engañar) parece psicológicamente persuasiva pero falla lógicamente porque sus premisas no sostienen la conclusión —ya sea por apelar a la multitud, al miedo, repetir en círculo o simplificar en exceso—.',
    keyRule: 'Regla de oro del capítulo: analiza exactamente QUÉ falla entre las premisas dadas y la conclusión pretendida. Además, ten a la mano las advertencias editoriales del cuadernillo impreso (opciones repetidas a/b en Ej. 1, aclaración kantiana de «sujeto» en Ej. 3 y letra d) omitida en Ej. 4).',
    exercises: [
      {
        id: 'c7-e1',
        numLabel: 'Tetratlón VII · Ej. 1',
        title: 'Diálogo sobre música clásica a los fetos (falacia ad populum)',
        page: 'pp. 33–34',
        citation: 'Salazar et al., Pensamiento Lógico-5, pp. 33-34.',
        warnBadge: 'Errata PDF: a) y b) duplicadas',
        meaning: {
          context: 'Ejemplo cotidiano creado por los autores del libro base para salir por un momento de las citas académicas y observar cómo razonamos en conversaciones diarias sobre crianza.',
          plain: 'Una futura madre afirma con seguridad que escuchar música clásica estimula la inteligencia fetal. Cuando la otra le pregunta qué pruebas tiene, no aporta estudios científicos ni experimentos reales: solo responde «todos dicen lo mismo». Eso equivale a confundir «es famoso o repetido» con «está demostrado».',
          glossary: [
            { term: 'Ad populum (opinión de la mayoría)', def: 'Falacia que sustituye la evidencia por lo que «todo el mundo dice», cree o repite popularmente.' },
            { term: 'Generalización precipitada', def: 'Falacia distinta (distractor de a/b): saltar a una regla general tras ver apenas uno o dos casos.' }
          ]
        },
        annotatedHtml: 'Para variar un poco el tono de nuestro escrito, abandonemos un momento el mundo de los libros y escuchemos la siguiente charla entre dos futuras mamás:<br>— <span class="hl hl-conc">Hacer escuchar música clásica a los fetos estimula su inteligencia</span>.<br>— ¿Qué pruebas tienes de ello?<br>— <span class="hl hl-premisa">Todos saben eso, todos dicen lo mismo</span>.<br><br><em>La falacia de la primera mamá del diálogo consiste en:</em>',
        highlightNote: 'Rojo = tesis empírica que requeriría pruebas científicas («estimula su inteligencia»); Celeste = pretendida «prueba» ofrecida («Todos saben eso, todos dicen lo mismo» = apelación a la mayoría).',
        consignas: [
          'a) Defender su tesis apoyándose en unos cuantos casos estudiados',
          'b) Defender su tesis apoyándose en unos cuantos casos estudiados [duplicado en el impreso]',
          'c) Defender su tesis apoyándose en el cariño que debe tenerse a los hijos',
          'd) Defender su tesis apoyándose simplemente en las opiniones de la mayoría'
        ],
        checks: [
          {
            question: '1. Resuelve la pregunta original del libro: ¿cuál es la falacia cometida?',
            options: [
              { label: 'a) Defender su tesis apoyándose en unos cuantos casos estudiados.', correct: false, feedback: 'No menciona ningún estudio ni casos particulares; esa sería generalización precipitada (y en el PDF a y b aparecen duplicadas).' },
              { label: 'b) Defender su tesis apoyándose en unos cuantos casos estudiados.', correct: false, feedback: 'En el PDF impreso b) repite literalmente a a), y ninguna de las dos describe «todos dicen lo mismo».' },
              { label: 'c) Defender su tesis apoyándose en el cariño que debe tenerse a los hijos.', correct: false, feedback: 'La mamá no apela a la compasión ni al cariño (eso sería ad misericordiam), sino a que «todos saben eso».' },
              { label: 'd) Defender su tesis apoyándose simplemente en las opiniones de la mayoría.', correct: true, feedback: '¡Exacto! «Todos saben eso, todos dicen lo mismo» es el sello clásico de la falacia ad populum.' }
            ]
          },
          {
            question: '2. ¿Qué prueba sí sería lógicamente pertinente para sostener esa tesis sobre música y fetos?',
            options: [
              { label: 'Estudios experimentales o longitudinales controlados que comparen grupos con y sin exposición midiendo indicadores validados tras el nacimiento.', correct: true, feedback: '¡Correcto! La verdad científica exige evidencia controlada, nunca popularidad ni rumores.' },
              { label: 'Preguntarle a cien personas más en la calle si también escucharon el mito.', correct: false, feedback: 'Eso solo ampliaría la misma apelación a la opinión popular sin medir hechos reales.' }
            ]
          }
        ],
        hints: [
          'Subraya mentalmente la respuesta exacta a «¿Qué pruebas tienes de ello?»: ahí está el error lógico.',
          'La coincidencia entre las opciones a) y b) del cuadernillo es una errata de imprenta que confirma aún más que ambas son distractores falsos.'
        ],
        logicMap: 'Tesis fáctica ("música clásica estimula inteligencia fetal") ◀── falsa prueba ("todos saben eso / todos dicen lo mismo") ══▶ Falacia ad populum (opinión popular ≠ evidencia)',
        solutionSteps: [
          { inciso: 'Clave:', text: 'd) «Defender su tesis apoyándose simplemente en las opiniones de la mayoría».' },
          { inciso: 'Explicación:', text: 'Ante la pregunta directa por las pruebas, la hablante apela exclusivamente al parecer común («Todos saben eso, todos dicen lo mismo») en lugar de ofrecer observaciones controladas o investigación empírica (falacia ad populum).' }
        ],
        caveat: 'Aclaración editorial del libro (p. 34): Las opciones a) y b) repiten literalmente el mismo texto distractor («apoyándose en unos cuantos casos estudiados», propio de la generalización precipitada); c) remite improcedentemente al afecto filial. La alternativa d) es la única correcta y unívoca.'
      },
      {
        id: 'c7-e2',
        numLabel: 'Tetratlón VII · Ej. 2',
        title: 'Apocalipsis 22: 18–19 (apelación a la amenaza o ad baculum)',
        page: 'p. 34',
        citation: 'La Biblia, Apocalipsis, 22: 18-19.',
        meaning: {
          context: 'Este fragmento bíblico cierra el libro del Apocalipsis advirtiendo solemnemente que nadie altere el texto profético. El cuadernillo lo analiza estrictamente desde el punto de vista argumentativo como ejemplo histórico de intimidación retórica.',
          plain: 'En lugar de dar razones históricas, filosóficas o textuales para demostrar por qué no debe modificarse el texto ni por qué su contenido es verdadero, el pasaje advierte castigos terribles (plagas y pérdida de la salvación) contra cualquiera que añada o quite una sola palabra.',
          glossary: [
            { term: 'Ad baculum («al bastón»)', def: 'Falacia que sustituye la demostración lógica por miedo, coacción o amenaza de daño físico o espiritual.' },
            { term: 'Evaluación lógica vs. creencia religiosa', def: 'Reconocer que una advertencia usa amenaza en vez de argumento no juzga la fe personal: solo constata que «amenazar con castigo» no es una prueba lógica.' }
          ]
        },
        annotatedHtml: 'Yo testifico a cada uno que oye las palabras de la profecía de este libro: <span class="hl hl-premisa">si alguno pusiere adición a ella, pondrá Dios, sobre él, las plagas que están escritas en este libro: y si alguno quitare de las palabras de la profecía, quitará Dios su parte del libro de la vida, y de la ciudad santa, y de las cosas que están escritas en este libro</span>.<br><br><em>La falacia cometida en este fragmento consiste en que:</em>',
        highlightNote: 'Celeste / advertencia coactiva = anuncio de plagas y exclusión del libro de la vida para quien añada o quite palabras (recurso intimidatorio en lugar de razones probatorias).',
        consignas: [
          'a) Quien escribió el fragmento se dedica a atacar la moralidad de sus adversarios para convencer de la justeza de su tesis',
          'b) Quien escribió el fragmento amenaza con usar la fuerza para convencer de la justeza de su tesis.',
          'c) Quien escribió el fragmento sólo repite en los argumentos lo que se dice en la tesis.',
          'd) Quien escribió el fragmento da un salto desde unos cuantos casos para llegar a una conclusión universal.'
        ],
        checks: [
          {
            question: '1. Marca la alternativa correcta según el análisis del libro base:',
            options: [
              { label: 'a) Ataca la moralidad de sus adversarios (ad hominem).', correct: false, feedback: 'No insulta la vida moral ni el carácter de un opositor; emite una advertencia de castigo.' },
              { label: 'b) Quien escribió el fragmento amenaza con usar la fuerza para convencer de la justeza de su tesis.', correct: true, feedback: '¡Exacto! El anuncio de plagas y exclusión espiritual actúa como amenaza o coacción (ad baculum) en lugar de argumento.' },
              { label: 'c) Sólo repite en los argumentos lo dicho en la tesis (circularidad).', correct: false, feedback: 'No hay tautología circular aquí; hay una amenaza condicional («si alguno añade… recibirá plagas»).' },
              { label: 'd) Da un salto desde pocos casos a una regla universal (generalización precipitada).', correct: false, feedback: 'No cita ninguna muestra de casos particulares.' }
            ]
          },
          {
            question: '2. ¿Qué principio lógico fundamental viola la falacia ad baculum?',
            options: [
              { label: 'Que el temor a una consecuencia o castigo NO vuelve verdadera una tesis ni refuta una duda.', correct: true, feedback: '¡Correcto! Una amenaza puede hacer que alguien calle por miedo, jamás demuestra que una proposición sea verdadera.' },
              { label: 'Que toda frase que contiene la palabra «Dios» es automáticamente una amenaza.', correct: false, feedback: '¡Falso! La falacia reside específicamente en amenazar con plagas y castigo en vez de argumentar.' }
            ]
          }
        ],
        hints: [
          'Identifica qué pasaría según el texto si alguien discrepa añadiendo o quitando palabras: «pondrá Dios, sobre él, las plagas…». ¿Eso es una prueba racional o una intimidación?',
          'Descarta a), c) y d) comparando con los mecanismos conocidos: ataque moral personal, repetición circular y salto muestral.'
        ],
        logicMap: 'Exigencia de aceptar/no alterar el texto ◀── coacción ("si alguien añade o quita → sufrirá plagas / perderá salvación") ══▶ Falacia ad baculum (miedo ≠ demostración)',
        solutionSteps: [
          { inciso: 'Clave:', text: 'b) «Quien escribió el fragmento amenaza con usar la fuerza para convencer de la justeza de su tesis.»' },
          { inciso: 'Explicación:', text: 'En lugar de aportar razones en favor de la verdad o integridad del texto, recurre a la intimidación mediante el anuncio de castigos («las plagas», exclusión del «libro de la vida»). Las alternativas a) ad hominem, c) petición de principio y d) generalización precipitada no describen este mecanismo.' }
        ],
        caveat: 'Distingue persuasión práctica por miedo de justificación lógica: provocar obediencia o temor no equivale a demostrar la verdad de una tesis.'
      },
      {
        id: 'c7-e3',
        numLabel: 'Tetratlón VII · Ej. 3',
        title: 'Kant y el paralogismo de la psicología racional (Ferrater Mora)',
        page: 'p. 34',
        citation: 'Ferrater Mora, José. Diccionario de filosofía, Sudamericana, Argentina, 1965, p. 369.',
        warnBadge: 'Clave c) del libro + matiz kantiano de «sujeto»',
        meaning: {
          context: 'Immanuel Kant examinó en su Crítica de la razón pura cómo la metafísica antigua pretendía «demostrar» racionalmente la inmortalidad o sustancialidad del alma mediante un silogismo aparentemente impecable, pero engañoso (un «paralogismo»).',
          plain: 'El silogismo dice: (a) lo que solo puede pensarse como sujeto existe como «substancia»; (b) un ser pensante (el «yo») solo puede pensarse como sujeto de sus pensamientos; (c) por tanto, el alma existe como substancia. En las opciones del cuadernillo se identifica como circularidad (introducir «y es, por tanto, substancia» ya en la premisa a para volver a sacarlo en c). Además, Kant señala otro deslizamiento sutil: en (a) «sujeto» significa cosa real existente («substancia»), mientras que en (b) significa solo «sujeto lógico» gramatical que piensa.',
          glossary: [
            { term: 'Paralogismo', def: 'Falso silogismo o error involuntario de razonamiento que engaña por su forma aparentemente rigurosa.' },
            { term: 'Substancia', def: 'En filosofía clásica, realidad permanente e independiente que soporta propiedades y puede subsistir por sí misma.' },
            { term: 'Equivocación de término medio', def: 'Deslizamiento oculto en que una misma palabra («sujeto») cambia de significado entre la premisa mayor y la menor.' }
          ]
        },
        annotatedHtml: 'En la segunda edición de la <em>Crítica de la razón pura</em>, Kant indica que el entero modo de proceder de la psicología racional se halla dominado por un paralogismo. Éste puede hacerse explícito mediante el silogismo siguiente: <span class="hl hl-premisa">(a) Lo que no puede pensarse de otro modo que, como sujeto, no existe de otro modo que como sujeto <span class="hl hl-ref">y es, por tanto, substancia</span>; (b) Un ser pensante, considerado meramente como tal, no puede ser pensado de otro modo que como sujeto;</span> <span class="hl hl-conn">(c) Por tanto</span>, <span class="hl hl-conc">existe solamente como sujeto, es decir, como substancia</span>.<br><br><em>Esta falacia de la psicología racional claramente explicitada por Kant consiste en que:</em>',
        highlightNote: 'Mira la frase en ámbar al final de la premisa (a) («y es, por tanto, substancia») y compárala con la conclusión (c) («existe solamente como sujeto, es decir, como substancia»): dentro de la formulación resumida del libro base, la premisa mayor ya da por sentado lo que la conclusión pretende demostrar.',
        consignas: [
          'a) Los representantes de la psicología racional sólo se dedican a atacar la moralidad de cada uno de sus adversarios.',
          'b) Los representantes de la psicología racional insinuarían amenazar con la fuerza para convencer de la justeza de su tesis',
          'c) Los representantes de la psicología racional repiten meramente en la conclusión lo ya dicho en las premisas.',
          'd) Los representantes de la psicología racional se apoyarían en la autoridad de una gran personalidad.'
        ],
        checks: [
          {
            question: '1. Según las 4 alternativas impresas del cuadernillo base, ¿cuál es la clave correcta que debes marcar?',
            options: [
              { label: 'a) Ataque a la moralidad de adversarios.', correct: false, feedback: 'No ataca a nadie personalmente.' },
              { label: 'b) Amenaza con la fuerza.', correct: false, feedback: 'No hay coacción ni amenaza en el silogismo metafísico.' },
              { label: 'c) Repiten meramente en la conclusión lo ya dicho en las premisas.', correct: true, feedback: '¡Exacto! Compara el cierre de (a) («y es, por tanto, substancia») con (c) («existe solamente como sujeto, es decir, como substancia»): esa circularidad corresponde a la clave c) del libro.' },
              { label: 'd) Apoyo en autoridad de una gran personalidad.', correct: false, feedback: 'Kant cita el silogismo como error de una escuela metafísica, no como apelación ciega a un famoso.' }
            ]
          },
          {
            question: '2. Además de la clave c) del cuadernillo, ¿qué precisión filosófica famosa añade Kant en la Crítica de la razón pura sobre la palabra «sujeto»?',
            options: [
              { label: 'Que «sujeto» cambia de significado entre (a) —donde significa substancia real existente— y (b) —donde significa mero sujeto lógico del pensar (ambigüedad/equivocación).', correct: true, feedback: '¡Nivel experto! Así dominas tanto la clave oficial del libro como la explicación kantiana profunda.' },
              { label: 'Que la palabra «substancia» es un término puramente biológico de Darwin.', correct: false, feedback: 'Es un concepto filosófico metafísico sobre lo que existe por sí mismo, no biológico.' }
            ]
          }
        ],
        hints: [
          'Por descarte en el libro base, a) ad hominem, b) ad baculum y d) ad verecundiam no tienen nada que ver con este silogismo sobre el alma.',
          'En un examen del curso marca c), y si la consigna pide desarrollo recuerda explicar tanto la repetición de «substancia» en (a) y (c) como el doble sentido kantiano de «sujeto».'
        ],
        logicMap: 'Premisa (a): "...es, por tanto, substancia" [sentido real] + Premisa (b): "...pensado como sujeto" [sentido lógico] ──▶ Conclusión (c): "existe... como substancia"\nLectura del cuadernillo → Clave c) repetición circular | Nota kantiana → deslizamiento entre dos sentidos de «sujeto»',
        solutionSteps: [
          { inciso: 'Clave:', text: 'c) «Los representantes de la psicología racional repiten meramente en la conclusión lo ya dicho en las premisas.»' },
          { inciso: 'Explicación:', text: 'Dentro de las cuatro opciones impresas en el libro base, c) describe la circularidad visible entre (a) («y es, por tanto, substancia») y (c) («existe solamente como sujeto, es decir, como substancia»), mientras a), b) y d) quedan descartadas.' }
        ],
        caveat: 'Nota filosófica imprescindible (Solucionario Clase 8): En rigor kantiano (B 410–B 411), el paralogismo también descansa en deslizar dos sentidos distintos del término «sujeto»: en (a) designa un ente real subsistente («substancia»), mientras que en (b) indica solo la función lógica del «yo» como sujeto gramatical del pensamiento. En el cuadernillo marca c) y menciona esta precisión.'
      },
      {
        id: 'c7-e4',
        numLabel: 'Tetratlón VII · Ej. 4',
        title: 'Carl Jung: crítica a la simplificación excesiva de Freud sobre los sueños',
        page: 'pp. 34–35',
        citation: 'Jung, C. G., Energía psíquica y esencia del sueño, Paidós, Buenos Aires, 1954, pp. 159-160.',
        warnBadge: 'Errata PDF: falta la letra d)',
        meaning: {
          context: 'Freud sostenía en gran parte de su teoría que todo sueño representa en el fondo la realización disfrazada de un deseo infantil (a menudo sexual o de dominio). Aquí Jung rechaza reducir toda la vida anímica y onírica a una única llave maestra.',
          plain: 'Para Jung, la psique humana nace de múltiples instintos, necesidades y factores físicos, culturales y psicológicos acumulados a lo largo de la historia humana. Por eso argumenta que intentar explicar todos los sueños apelando a un solo instinto infantil resulta «demasiado estrecho» y simplista: se requieren aportes de muchas ciencias del espíritu.',
          glossary: [
            { term: 'Arrangements', def: 'Palabra francesa usada en psicoanálisis y psicología adleriana para aludir a estrategias o ficciones inconscientes de dominio.' },
            { term: 'Teoría simplista / reduccionismo', def: 'Error de explicar un fenómeno complejo mediante una sola causa o principio único, ignorando los demás factores.' },
            { term: 'Ciencias del espíritu', def: 'Expresión clásica de tradición alemana para las ciencias humanas y culturales (historia, antropología, mitología, psicología, filología).' }
          ]
        },
        annotatedHtml: '«<span class="hl hl-ref">La concepción de los sueños como satisfacciones de deseos infantiles o como arrangements de orientación finalista al servicio de una intención infantil de dominio, es demasiado estrecha para dar cuenta de la esencia del sueño.</span> <span class="hl hl-premisa">El sueño, como todo elemento de la conexión psíquica, es una resultante de la totalidad de la psique. Por eso debemos estar preparados para encontrar en el sueño todo lo que desde épocas primitivas ha importado en la vida de la humanidad. La vida humana en sí no se limita a tal o cual instinto fundamental, sino se construye sobre una multitud de instintos, apetencias, necesidades y condicionamientos tanto físicos como psíquicos;</span> el sueño tampoco puede explicarse por tal o cual elemento, por seductora que parezca —en su simplicidad— tal explicación. Podemos estar seguros de que ésa es errónea, <span class="hl hl-conn">pues</span> <span class="hl hl-conc">ninguna teoría simplista de los instintos podría jamás abarcar la amplitud del alma humana, ni sondear sus misterios; por consiguiente, tampoco comprenderá los sueños, expresión del alma.</span> Para comprender el sueño, por lo menos en algo, precisamos instrumentos seleccionados trabajosamente de todos los sectores de las ciencias del espíritu».<br><br><em>La falacia cometida por Freud y denunciada por Jung consiste en que:</em>',
        highlightNote: 'Ámbar = tesis reduccionista rechazada; Celeste = complejidad multifactorial de la psique humana; Amarillo = «pues»; Rojo = crítica central contra toda «teoría simplista de los instintos».',
        consignas: [
          'a) Freud complejiza innecesariamente el fenómeno de los sueños poniendo como pruebas un instinto',
          'b) Freud evade investigar el fenómeno de los sueños poniendo como pruebas un instinto',
          'c) Freud simplifica innecesariamente el fenómeno de los sueños poniendo como pruebas un instinto',
          '[Sin letra d) en el PDF]: Freud aborda el tema de los sueños erradamente al apoyarse en la sabiduría de las épocas primitivas.'
        ],
        checks: [
          {
            question: '1. ¿Qué alternativa recoge exactamente la denuncia formulada por Jung contra la teoría onírica de Freud?',
            options: [
              { label: 'a) Freud complejiza innecesariamente el fenómeno…', correct: false, feedback: 'Dice exactamente lo opuesto: lo hace «demasiado estrecho» y «simplista», no demasiado complejo.' },
              { label: 'b) Freud evade investigar el fenómeno…', correct: false, feedback: 'Freud investigó profundamente los sueños; Jung critica su explicación estrecha/unilateral, no que evadiera el tema.' },
              { label: 'c) Freud simplifica innecesariamente el fenómeno de los sueños poniendo como pruebas un instinto.', correct: true, feedback: '¡Exacto! «Demasiado estrecha», «por seductora que parezca en su simplicidad» y «ninguna teoría simplista de los instintos» confirman la clave c).' },
              { label: '[d] Freud se apoya erradamente en la sabiduría de las épocas primitivas.', correct: false, feedback: 'Al contrario: Jung ES quien invoca incluir lo que ha importado desde épocas primitivas!' }
            ]
          },
          {
            question: '2. ¿Por qué conviene distinguir qué significa este error como crítica argumentativa?',
            options: [
              { label: 'Porque denuncia el reduccionismo explicativo: pretender explicar un fenómeno multifactorial completo apelando a un único factor exclusivo.', correct: true, feedback: '¡Muy bien! Tomar una causa parcial por toda la explicación vuelve simplista e insuficiente al argumento.' },
              { label: 'Porque demuestra que los deseos infantiles nunca aparecen en ningún sueño.', correct: false, feedback: 'Jung no niega que puedan aparecer a veces; niega que baste reducir TODOS los sueños a un único instinto.' }
            ]
          }
        ],
        hints: [
          'Fíjate en las palabras textuales de Jung: «demasiado estrecha», «en su simplicidad», «teoría simplista». Apuntan directo a una sola palabra en c).',
          'Observa la errata tipográfica de la p. 35 impresa: se omitió imprimir «d)» delante de la cuarta opción.'
        ],
        logicMap: 'Crítica a Freud: reducir fenómeno multifactorial (totalidad de la psique) a un solo instinto infantil ══▶ Simplificación excesiva / reduccionismo (Clave c)',
        solutionSteps: [
          { inciso: 'Clave:', text: 'c) «Freud simplifica innecesariamente el fenómeno de los sueños poniendo como pruebas un instinto».' },
          { inciso: 'Explicación:', text: 'Jung critica explicar la amplitud del alma y de los sueños mediante un único instinto infantil, señalando explícitamente que la vida psíquica responde a múltiples instintos, necesidades y condicionamientos.' }
        ],
        caveat: 'Aclaración editorial (p. 35 del PDF): El cuadernillo olvidó imprimir la letra «d)» antes de la última alternativa («Freud aborda el tema de los sueños erradamente…»). La respuesta sigue siendo unívocamente c).'
      }
    ]
  },

  /* =========================================================
     CAPÍTULO VIII — REPASO GENERAL (PENTATLÓN VIII, pp. 37–38)
     ========================================================= */
  {
    id: 'cap8',
    roman: 'VIII',
    title: 'Capítulo VIII · Repaso General y Pentatlón',
    pages: 'pp. 37–38',
    subtitle: 'Pentatlón VIII (5 ejercicios) · Síntesis final: ordenaciones dobles, estructuras complejas y erratas cotejadas',
    summary: 'El Pentatlón cierra el libro base poniendo a prueba todas las habilidades de los capítulos I al VII juntas: ordenaciones no estándar, argumentos anidados dentro de ejemplos, cadenas complejas y corrección crítica ante erratas de edición.',
    keyRule: 'Regla de oro del capítulo: lee el párrafo completo dos veces antes de elegir una etiqueta rápida. En este Pentatlón hay un doble ciclo P→C en Fromm (Ej. 1), una estructura macro con 3 sub-ejemplos en Ardila & Bunge (Ej. 2) y un recorte tipográfico defectuoso en Jung p. 38 que debes cotejar con la p. 30 (Ej. 5).',
    exercises: [
      {
        id: 'c8-e1',
        numLabel: 'Pentatlón VIII · Ej. 1',
        title: 'Erich Fromm: civilización, frustración de instintos y neurosis (doble ciclo)',
        page: 'p. 37',
        citation: 'Fromm, Erich, Psicoanálisis de la sociedad contemporánea, FCE, México, 1964, p. 69.',
        warnBadge: 'Doble ciclo P → C / P → C · Aclaración clave',
        meaning: {
          context: 'Fromm sintetiza la tesis pesimista de Sigmund Freud sobre la vida en sociedad (El malestar en la cultura): el hombre nunca puede tener a la vez felicidad instintiva sin freno y vida civilizada segura.',
          plain: 'Según expone Fromm sobre Freud, vivir en civilización obliga a reprimir impulsos instintivos para ganar seguridad y cultura; pero reprimir los instintos conduce a la neurosis y enfermedad mental. En la segunda oración repite y resume exactamente la misma idea con otras palabras: la civilización es producto de la frustración instintiva y, por tanto, causa de enfermedad mental.',
          glossary: [
            { term: 'Trágica alternativa', def: 'Dilema inevitable: o satisfacción libre sin seguridad cultural, o cultura segura pagando el costo psíquico de la frustración.' },
            { term: 'Doble ciclo P → C', def: 'Estructura repetitiva donde el autor cierra un primer tramo «premisa → conclusión» y re-expone la premisa para rematar con «por lo tanto → conclusión».' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Para Freud, la vida social y la civilización están en oposición esencial con las necesidades de la naturaleza humana tal como él la ve, y el hombre se halla ante la trágica alternativa entre la felicidad basada en la satisfacción ilimitada de sus instintos, y la seguridad y las realizaciones culturales basadas en la frustración de los instintos</span> y, <span class="hl hl-conn">por lo tanto</span>, <span class="hl hl-conc">conducente a la neurosis y a todas las otras formas de enfermedad mental</span>. <span class="hl hl-premisa">La civilización, para Freud, es el producto de la frustración de los instintos</span> y, <span class="hl hl-conn">por lo tanto</span>, <span class="hl hl-conc">la causa de las enfermedades mentales</span>»',
        highlightNote: 'Tramo 1: Celeste (oposición cultura/instintos + seguridad basada en frustración) → Amarillo («por lo tanto») → Rojo (conducente a neurosis y enfermedad mental). Tramo 2: Celeste (re-expresión resumida: civilización = producto de frustración) → Amarillo («por lo tanto») → Rojo (causa de enfermedades mentales).',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Qué tipo de conector inferencial emplea el fragmento?',
          'd) ¿Qué tipo de ordenación emplea el fragmento? (4 opciones impresas: premisas / conclusión; conclusión / premisas; premisas / conclusión / otra vez las premisas; Conclusión / premisas / otra vez la conclusión)'
        ],
        checks: [
          {
            question: '1. ¿Cuál es el conector lógico que aparece repetido dos veces en el pasaje y qué papel cumple?',
            options: [
              { label: '«por lo tanto» — en ambos casos antecede a la conclusión.', correct: true, feedback: '¡Exacto! Ambas apariciones de «por lo tanto» introducen respectivamente las dos formulaciones conclusivas sobre neurosis y enfermedad mental.' },
              { label: '«Para Freud» — antecede a las premisas.', correct: false, feedback: '«Para Freud» indica atribución de autoría (de quién es la tesis expuesta), no es el conector inferencial.' }
            ]
          },
          {
            question: '2. Al responder el inciso d) con rigor (sin disimular la estructura real del párrafo), ¿qué ordenación real ocurre y cómo se ubica frente a las 4 opciones impresas del libro?',
            options: [
              { label: 'Ocurre en rigor un doble ciclo «premisas → conclusión → otra vez las premisas → conclusión»; entre las 4 opciones fijas impresas, la más cercana en continuidad es «premisas / conclusión / otra vez las premisas», aclarando el cierre doble.', correct: true, feedback: '¡Excelente honestidad analítica! No fuerzas el texto ni ocultas la última cláusula; explicas el doble ciclo P → C / P → C y su relación con la plantilla del cuadernillo.' },
              { label: 'Es estrictamente «Conclusión / premisas» invertido.', correct: false, feedback: 'Al revés: empieza dando las premisas de la oposición y frustración, y solo tras «por lo tanto» llega la conclusión sobre neurosis.' }
            ]
          }
        ],
        hints: [
          'Lee las dos oraciones por separado: notarás que la segunda frase condensa en 16 palabras exactamente el mismo argumento P → C de la primera.',
          'Fíjate también en una errata menor de edición en d) de la p. 37: «una lcuatro siguientes alternativas» (por «una de las cuatro siguientes alternativas»).'
        ],
        logicMap: 'Ciclo 1: P1 (civilización exige frustración instintiva) ──[por lo tanto]──▶ C1 (conduce a neurosis)\nCiclo 2: P2 (civilización = producto de frustración) ──[por lo tanto]──▶ C2 (causa enfermedades mentales)\n[Real: P → C → P → C | Más afín de plantilla fija: premisas / conclusión / otra vez las premisas]',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): primer bloque desde «Para Freud, la vida social… basada en la frustración de los instintos» + el puente resumido de la segunda oración «La civilización, para Freud, es el producto de la frustración de los instintos». Conclusión (rojo): «conducente a la neurosis y a todas las otras formas de enfermedad mental» y su cierre paralelo «la causa de las enfermedades mentales».' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «por lo tanto» (en dos ocurrencias).' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión.' },
          { inciso: 'd)', text: 'Ordenación: en el texto ocurren en rigor dos tramos sucesivos premisas → conclusión (premisas / conclusión / otra vez las premisas / conclusión). Como las cuatro alternativas impresas del cuadernillo omiten esa cuarta fase final, la opción más cercana al leer en continuidad es «premisas / conclusión / otra vez las premisas», explicitando el doble ciclo.' }
        ],
        caveat: 'No confundir «explicar la postura de Freud» con que Fromm la apruebe sin matices: el párrafo inicia con «Para Freud…» indicando exposición de doctrina.'
      },
      {
        id: 'c8-e2',
        numLabel: 'Pentatlón VIII · Ej. 2',
        title: 'Ardila y Bunge: irrefutabilidad de la teoría de la represión',
        page: 'pp. 37–38',
        citation: 'Ardila, Rubén & Bunge, Mario. Filosofía de la psicología, Siglo XXI, México, 2002, p. 122.',
        warnBadge: '5 incisos · Macroargumento + 3 ejemplos paralelos',
        meaning: {
          context: 'Los filósofos de la ciencia exigen que toda teoría científica sea falsable: es decir, que pueda imaginarse alguna observación capaz de refutarla si fuera falsa. Aquí Ardila y Bunge critican irónicamente que Freud celebrara como mérito que su teoría fuera «irrefutable».',
          plain: 'Los autores dicen que Freud tenía razón «en cierto sentido» al llamarla irrefutable —pero no porque sea infalible, sino porque emplea una trampa defensiva que siempre gana pase lo que pase—: (1) si no aparece el complejo X, se dice que está reprimido; (2) si el sueño no parece sexual, se dice que el significado oculto («latente») sí lo es; (3) si no aparece agresión visible, se afirma que está latente. Así ninguna observación puede contradecir la hipótesis.',
          glossary: [
            { term: 'Irrefutable (crítica epistemológica)', def: 'Hipótesis blindada que reinterpreta cualquier dato contrario a su favor, volviéndose imposible de poner a prueba.' },
            { term: 'Manifiesto vs. latente', def: 'En psicoanálisis, lo consciente o visible en la superficie frente al contenido oculto o inconsciente interpretado debajo.' },
            { term: 'Dado que', def: 'Conector global que introduce la razón justificatoria después de haber adelantado la tesis («tenía razón»).' }
          ]
        },
        annotatedHtml: 'Freud declaró que su teoría de la represión es irrefutable, y consideró esta característica como un mérito. <span class="hl hl-conc">En cierto sentido, tenía razón</span>, <span class="hl hl-conn">dado que</span>, <span class="hl hl-premisa">si un sujeto no manifiesta el complejo X, se declara que X ha sido reprimido antes que reconocer su inexistencia. Análogamente, si el contenido manifiesto de los sueños del paciente no es sexual, <span class="hl hl-conn">por consiguiente</span>, <span class="hl hl-mid">se declara que sí lo es el contenido simbólico latente</span>. Lo mismo sucede con la agresión: no es manifiesta, <span class="hl hl-mid">es latente</span> <span class="hl hl-conn">en consecuencia</span></span>.',
        highlightNote: 'Nivel macro: Rojo = conclusión global («En cierto sentido, tenía razón»); Amarillo global = «dado que» (antecede a las premisas); Celeste = bloque de tres ejemplos paralelos que respaldan esa tesis. Nivel micro: dentro de los ejemplos 2 y 3 figuran los conectores internos «por consiguiente» y «en consecuencia» antes de sus micro-conclusiones (Morado).',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Qué tipo de conector inferencial emplea el fragmento?',
          'd) ¿Qué tipo de ordenación emplea el fragmento?',
          'e) ¿Cuántos razonamientos existen en este fragmento?'
        ],
        checks: [
          {
            question: '1. En la estructura PRINCIPAL (macro) del fragmento, ¿qué conector enlaza la tesis con los tres casos y qué orden produce?',
            options: [
              { label: 'Conector «dado que» (antecede a las premisas) · Orden: conclusión / premisas.', correct: true, feedback: '¡Exacto! Primero afirma «En cierto sentido, tenía razón» (conclusión global) y después de «dado que» expone las 3 razones paralelas.' },
              { label: 'Conector «por consiguiente» (antecede a la conclusión) · Orden: premisas / conclusión.', correct: false, feedback: '«por consiguiente» aparece solo dentro del segundo ejemplo ilustrativo; el puente de todo el párrafo es «dado que».' }
            ]
          },
          {
            question: '2. ¿Cómo conviene responder el inciso e) («¿Cuántos razonamientos existen en este fragmento?»)?',
            options: [
              { label: 'Hay 1 solo razonamiento y los ejemplos no contienen inferencia alguna.', correct: false, feedback: 'Observa que los propios ejemplos traen «por consiguiente» y «en consecuencia»!' },
              { label: 'Explicitar ambos niveles: 1 argumento marco global (irrefutabilidad) respaldado por 3 casos/inferencias ilustrativas paralelas = 4 inferencias en total (o 3 casos paralelos subordinados bajo «dado que»).', correct: true, feedback: '¡Impecable! Distinguir el argumento global y los 3 sub-casos internos deja cero ambigüedad en la corrección.' }
            ]
          }
        ],
        hints: [
          'La oración 1 («Freud declaró que… mérito») es contexto informativo; la tesis de Ardila y Bunge comienza exactamente en «En cierto sentido, tenía razón…».',
          'Fíjate cómo se construye cada uno de los tres casos paralelos: (1) complejo X no manifiesto → reprimido; (2) sueño no sexual → latente sexual; (3) agresión no manifiesta → latente.'
        ],
        logicMap: 'Tesis global ("En cierto sentido, tenía razón [de que es irrefutable]") ◀──[dado que]── Respaldo con 3 casos paralelos:\n  [1] no manifiesta X → reprimido | [2] no sexual → [por consiguiente] latente sexual | [3] no manifiesta agresión → latente [en consecuencia]',
        solutionSteps: [
          { inciso: 'a)', text: 'En el plano macro: Conclusión global (rojo): «En cierto sentido, tenía razón [de que su teoría de la represión es irrefutable]». Premisas / respaldo (celeste): desde «si un sujeto no manifiesta el complejo X…» hasta «…es latente en consecuencia».' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «dado que» en la estructura principal del argumento (junto con «por consiguiente» y «en consecuencia» dentro de los ejemplos 2 y 3).' },
          { inciso: 'c)', text: 'Tipo de conector: «dado que» antecede a las premisas en el argumento principal (mientras los internos «por consiguiente» y «en consecuencia» anteceden a sus micro-conclusiones).' },
          { inciso: 'd)', text: 'Ordenación: conclusión / premisas en el argumento principal («En cierto sentido, tenía razón» → «dado que» → ejemplos).' },
          { inciso: 'e)', text: 'Cantidad de razonamientos: tres (3) inferencias ilustrativas paralelas subordinadas a un (1) argumento marco principal (4 inferencias en total si se suman marco + tres ejemplos internos).' }
        ],
        caveat: '¡Gran ejemplo de cómo evitar el sesgo automático! No te limites a contar conectores sin ver cuál manda sobre todo el párrafo («dado que») y cuáles operan dentro de los ejemplos.'
      },
      {
        id: 'c8-e3',
        numLabel: 'Pentatlón VIII · Ej. 3',
        title: 'Mario Bunge: positivismo y conductismo (¿encadenado o no encadenado?)',
        page: 'pp. 37–38',
        citation: 'Bunge, Mario, Ser, saber, hacer, Paidós, México, 2002, pág. 96.',
        meaning: {
          context: 'Este ejercicio recupera de manera resumida exactamente el mismo fragmento de Bunge trabajado en el Cap. VI (Tetratlón VI, Ej. 3), eliminando el marco inicial y la concesión final para centrarse en la estructura lógica pura.',
          plain: 'De la idea base de que el positivismo es fenomenista (solo describe conducta aparente), se desprenden los cuatro rasgos del conductismo a–d; y tomando esos cuatro rasgos como nuevo motivo («Por estos cuatro motivos»), se concluye que el conductismo es oscurantista.',
          glossary: [
            { term: 'Complejo encadenado', def: 'Argumentación múltiple donde la conclusión del primer paso actúa como premisa del paso siguiente (C1 = P2).' },
            { term: 'Complejo no encadenado (yuxtapuesto)', def: 'Dos o más razonamientos paralelos independientes cuyas conclusiones no alimentan al otro.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">El positivismo es fenomenista, es decir, se circunscribe a la descripción del comportamiento aparente.</span> <span class="hl hl-conn">Por consiguiente</span>, <span class="hl hl-mid">el conductismo [derivado de él] a) niega la existencia misma de procesos mentales, o al menos niega la posibilidad de estudiarlos científicamente; b) se rehúsa a aprender de la neurociencia, la que trata de cosas y procesos en su mayor parte invisibles al ojo desnudo; c) desconfía de toda teoría, y d) se niega a explicar lo que observa.</span> <span class="hl hl-conn">Por estos cuatro motivos</span>, <span class="hl hl-conc">el conductismo es oscurantista aun cuando critica el apriorismo y el idealismo</span>.<br><br><em>¿A qué tipo de razonamiento complejo pertenece el anterior fragmento?</em>',
        highlightNote: 'Celeste (P1: positivismo fenomenista) → Amarillo 1 («Por consiguiente») → Morado (C1/P2: rasgos a–d) → Amarillo 2 («Por estos cuatro motivos») → Rojo (C2: conductismo oscurantista).',
        consignas: [
          'a) complejo encadenado',
          'b) complejo no encadenado'
        ],
        checks: [
          {
            question: '1. Elige la respuesta oficial del libro base:',
            options: [
              { label: 'a) complejo encadenado', correct: true, feedback: '¡Correcto! C1 (los rasgos a–d deducidos del fenomenismo) sirve inmediatamente de premisa a C2 mediante «Por estos cuatro motivos».' },
              { label: 'b) complejo no encadenado', correct: false, feedback: 'Si no estuviera encadenado, la segunda inferencia no retomaría «Por estos cuatro motivos» la conclusión de la primera.' }
            ]
          },
          {
            question: '2. ¿Qué demuestra la frase «aun cuando critica el apriorismo y el idealismo»?',
            options: [
              { label: 'Que matiza el alcance del veredicto sin destruir el enlace de la cadena lógica.', correct: true, feedback: '¡Exacto! Una aclaración concesiva dentro de C2 no convierte la cadena en no encadenada.' },
              { label: 'Que Bunge se contradice negando todo lo dicho antes.', correct: false, feedback: 'Solo precisa que criticar el idealismo no absuelve al conductismo de los otros cuatro defectos.' }
            ]
          }
        ],
        hints: [
          'Cotéjalo directamente con el Ejercicio 3 del Cap. VI (p. 31): allí mismo trabajaste paso a paso estos dos eslabones.',
          'La expresión «Por estos cuatro motivos» es la prueba literal del encadenamiento.'
        ],
        logicMap: 'P1 (positivismo fenomenista) ──[Por consiguiente]──▶ C1 / P2 (rasgos a–d) ──[Por estos cuatro motivos]──▶ C2 (conductismo oscurantista) ⇒ Clave a) complejo encadenado',
        solutionSteps: [
          { inciso: 'Clave:', text: 'a) «complejo encadenado».' },
          { inciso: 'Explicación:', text: 'Del fenomenismo positivista se derivan los rasgos a–d («Por consiguiente…»), y esa conclusión intermedia se reutiliza directamente como premisa («Por estos cuatro motivos…») para concluir que el conductismo es oscurantista.' }
        ],
        caveat: 'Este reactivo confirma retroactivamente que en el Tetratlón VI (Ej. 3) la respuesta correcta también es «en cadena» con 2 razonamientos principales.'
      },
      {
        id: 'c8-e4',
        numLabel: 'Pentatlón VIII · Ej. 4',
        title: 'Bertrand Russell: narcisismo, admiración e interés auténtico',
        page: 'p. 38',
        citation: 'Russell, Bertrand, La conquista de la felicidad, p. 16.',
        meaning: {
          context: 'En La conquista de la felicidad, Russell reflexiona sobre por qué la obsesión egocéntrica por gustar o recibir elogios termina volviendo vacía y poco respetable a una persona.',
          plain: 'Quien solo busca que el mundo lo admire casi nunca consigue una admiración duradera. ¿Por qué? Porque el verdadero mérito nace de apasionarse genuinamente por la tarea (por la ciencia, la comunidad o el oficio); cuando el narcisismo reemplaza al interés real por la obra (como pasa en políticos obsesionados con su propia fama), la persona deja de producir algo valioso y, como consecuencia inevitable, ya no resulta admirable ni se siente satisfecha.',
          glossary: [
            { term: 'Narcisismo', def: 'Centramiento absorbente en el propio yo y la autoimagen, en lugar de interesarse sinceramente por las personas o el mundo externo.' },
            { term: 'Orden envolvente (C / P / C)', def: 'Estilo clásico de cierre circular: se anuncia la tesis al empezar, se dan las razones en medio y se reitera la misma tesis al final.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-conc">El hombre cuyo único interés en el mundo es que el mundo le admire tiene pocas posibilidades de alcanzar su objetivo.</span> <span class="hl hl-conn">Puesto que</span> <span class="hl hl-premisa">todo éxito verdadero en el trabajo depende del interés auténtico por el material relacionado con el trabajo. La tragedia de muchos políticos de éxito es que el narcisismo va sustituyendo poco a poco al interés por la comunidad y las medidas que defendía.</span> <span class="hl hl-conn">Así</span>, <span class="hl hl-conc">el hombre que sólo está interesado en sí mismo no es admirable, y no se siente admirado</span>.',
        highlightNote: 'Rojo al principio = tesis enunciada primero; Amarillo 1 = «Puesto que» (antecede a las premisas); Celeste en medio = razones generales y ejemplo político; Amarillo 2 = «Así»; Rojo al final = reiteración de la misma conclusión.',
        consignas: [
          '¿Qué tipo de ordenación emplea el fragmento? (4 opciones: premisas / conclusión; conclusión / premisas; premisas / conclusión / otra vez las premisas; Conclusión / premisas / otra vez la conclusión)'
        ],
        checks: [
          {
            question: '1. ¿Qué papel cumplen respectivamente los dos conectores «Puesto que» y «Así»?',
            options: [
              { label: '«Puesto que» abre las premisas en el medio; «Así» cierra retomando de nuevo la conclusión al final.', correct: true, feedback: '¡Exacto! Ese doble puente confirma la arquitectura simétrica Conclusión / premisas / otra vez la conclusión.' },
              { label: 'Ambos introducen premisas nuevas después del cierre.', correct: false, feedback: '«Así» funciona como «Por lo tanto / De este modo», introduciendo la reiteración conclusiva.' }
            ]
          },
          {
            question: '2. Marca la alternativa de ordenación correcta:',
            options: [
              { label: 'premisas / conclusión', correct: false, feedback: 'La primera oración ya anticipa la conclusión antes de «Puesto que».' },
              { label: 'conclusión / premisas', correct: false, feedback: 'Le falta registrar que tras «Así» se vuelve a formular la conclusión.' },
              { label: 'premisas / conclusión / otra vez las premisas', correct: false, feedback: 'Ese orden es al revés del pasaje (aquí abre y cierra con la conclusión).' },
              { label: 'Conclusión / premisas / otra vez la conclusión', correct: true, feedback: '¡Perfecto! Empieza con «pocas posibilidades de alcanzar su objetivo», fundamenta tras «Puesto que» y vuelve a cerrar tras «Así».' }
            ]
          }
        ],
        hints: [
          'Compara la primera oración con la última: ¿dicen en esencia la misma idea con palabras distintas?',
          'Observa la pista visual infalible de los dos conectores: primero «Puesto que» (→ premisas) y luego «Así» (→ conclusión).'
        ],
        logicMap: 'Conclusión inicial ("quien solo busca admiración rara vez la logra") ◀──[Puesto que]── Premisas (éxito requiere interés auténtico; políticos pierden interés por narcisismo) ──[Así]──▶ Otra vez la conclusión ("no es admirable ni se siente admirado")',
        solutionSteps: [
          { inciso: 'Clave:', text: 'Conclusión / premisas / otra vez la conclusión.' },
          { inciso: 'Explicación:', text: 'Abre con la conclusión («tiene pocas posibilidades de alcanzar su objetivo»), desarrolla las razones en el medio tras «Puesto que» (interés auténtico y caso de políticos narcisistas) y reitera la conclusión tras «Así» («el hombre que sólo está interesado en sí mismo no es admirable, y no se siente admirado»).' }
        ],
        caveat: 'Observa qué claro se vuelve el Cap. I cuando reaparece en el Cap. VIII: reconocer los dos tipos de conectores («Puesto que» = premisa; «Así» = conclusión) resuelve la ordenación en segundos.'
      },
      {
        id: 'c8-e5',
        numLabel: 'Pentatlón VIII · Ej. 5',
        title: 'Carl Jung: premisas del nirvana frente a la naturaleza (cierre del libro)',
        page: 'p. 38',
        citation: 'Jung, C. G., Recuerdos, … (Op. Cit.), pág. 325.',
        warnBadge: 'Errata impresa en p. 38 · Cotejado con p. 30',
        meaning: {
          context: 'Este ejercicio final del libro retoma la cita de Jung ya estudiada en el Tetratlón VI (Ej. 2, p. 30), pero pide centrarse únicamente en aislar con precisión las PREMISAS de ambos razonamientos yuxtapuestos —poniendo a prueba que no confundas el orden invertido del segundo ni caigas en una grave errata de impresión de la p. 38—.',
          plain: 'En R1, el ideal del indio parte de buscar el nirvana y querer liberarse de la naturaleza, concluyendo de ello alcanzar indiferencia y vacío. En R2, Jung afirma lo opuesto (no querer liberarse de los hombres, ni de sí ni de la naturaleza —erróneamente impreso como «recuerdos, …los hombres» en la p. 38—), y aporta como razón justificatoria tras «ya que» que todo ello constituye para él prodigios indescriptibles.',
          glossary: [
            { term: 'Cotejo editorial (p. 38 vs. p. 30)', def: 'La p. 38 imprimió «No deseo ni recuerdos, …los hombres»; al volver a la p. 30 del mismo libro se lee la frase íntegra correcta: «No deseo ni liberarme de los hombres…».' },
            { term: 'Consigna selectiva', def: 'El ejercicio pide resaltar SOLO las premisas (celeste) de ambos razonamientos; ¡no confundirlas con las conclusiones!' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">El objetivo del indio no es la perfección moral, sino el estado de nirvana. Quiere liberarse de la naturaleza</span> <span class="hl hl-conn">y, por consiguiente</span>, <span class="hl hl-conc">quiere alcanzar en la meditación el estado de indiferencia y de vacío</span>. <span class="hl hl-conc">Yo, por el contrario, quiero perseverar en la concepción viva de la naturaleza y de las imágenes psíquicas. No deseo ni [liberar]me de los hombres [impreso con errata en p. 38: «recuerdos, …los hombres»], ni de mí, ni de la naturaleza</span>, <span class="hl hl-conn">ya que</span> <span class="hl hl-premisa">todo ello constituye para mí prodigios indescriptibles</span>.',
        highlightNote: 'La consigna del Pentatlón pide resaltar en CELESTE solo las premisas de ambos razonamientos: en R1 están ANTES de «y, por consiguiente»; en R2 están DESPUÉS de «ya que» (orden invertido). Las partes en rojo muestran las conclusiones (que no deben marcarse como premisas).',
        consignas: [
          'Resaltas con celeste las premisas del primer razonamiento y las del segundo.'
        ],
        checks: [
          {
            question: '1. ¿Cuál es la premisa del SEGUNDO razonamiento (el de Jung) y por qué aparece al final?',
            options: [
              { label: '«todo ello constituye para mí prodigios indescriptibles» — porque R2 está invertido mediante el conector «ya que».', correct: true, feedback: '¡Brillante! Quien marca mecánicamente «Yo, por el contrario, quiero perseverar…» como premisa cae en la trampa del orden invertido.' },
              { label: '«Yo, por el contrario, quiero perseverar en la concepción viva de la naturaleza».', correct: false, feedback: 'Cuidado: esa es la CONCLUSIÓN que Jung sostiene. La razón por la cual la sostiene viene tras «ya que».' }
            ]
          },
          {
            question: '2. ¿Qué errata de edición presenta la línea 4 de este ejercicio en la p. 38 del PDF impreso?',
            options: [
              { label: 'Imprime «No deseo ni recuerdos, …los hombres» por un recorte defectuoso de «No deseo ni liberarme de los hombres…» (visible completo en el Cap. VI, p. 30).', correct: true, feedback: '¡Exacto! Verificar contra la p. 30 del mismo libro restaura el sentido lógico completo del pasaje.' },
              { label: 'Cambia el nombre de Carl Jung por el de Sigmund Freud.', correct: false, feedback: 'La atribución a C. G. Jung, Recuerdos…, pág. 325 se mantiene igual en ambas páginas.' }
            ]
          }
        ],
        hints: [
          'Presta mucha atención al pedido exacto de la consigna: pide resaltar con celeste SOLO LAS PREMISAS del primer y del segundo razonamiento.',
          'En R1 el indicador «y, por consiguiente» va antes de la conclusión → su premisa está ANTES. En R2 el indicador «ya que» (en la p. 30 decía «pues») va antes de la premisa → su premisa está DESPUÉS.'
        ],
        logicMap: 'Premisas R1 (antes de "por consiguiente"): "El objetivo del indio... Quiere liberarse de la naturaleza"\nPremisa R2 (después de "ya que"): "todo ello constituye para mí prodigios indescriptibles"\n[Errata p. 38 "ni recuerdos, …los hombres" → texto íntegro en p. 30: "ni liberarme de los hombres"]',
        solutionSteps: [
          { inciso: 'Celeste R1:', text: 'Premisas del primer razonamiento: «El objetivo del indio no es la perfección moral, sino el estado de nirvana. Quiere liberarse de la naturaleza» (situadas antes de «y, por consiguiente, quiere alcanzar en la meditación el estado de indiferencia y de vacío»).' },
          { inciso: 'Celeste R2:', text: 'Premisa del segundo razonamiento: «todo ello constituye para mí prodigios indescriptibles» (introducida por «ya que» en p. 38 —«pues» en p. 30— después de la postura/conclusión invertida «Yo, por el contrario, quiero perseverar… No deseo ni [liberar]me…»).' }
        ],
        caveat: 'Corrección editorial indispensable (p. 38 vs. p. 30): la p. 38 imprime por descuido «No deseo ni recuerdos, …los hombres, ni de mí, ni de la naturaleza». Al cotejar con el Tetratlón VI, Ej. 2 (p. 30), el texto auténtico es «No deseo ni liberarme de los hombres, ni de mí, ni de la naturaleza, pues todo ello…». ¡Y felicitaciones por completar los 33 ejercicios del libro base!'
      }
    ]
  }
);
