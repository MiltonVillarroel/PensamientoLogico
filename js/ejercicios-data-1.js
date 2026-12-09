/* ===================================================
   BANCO DEL LIBRO BASE — CAPÍTULOS I AL IV (16 EJERCICIOS)
   Fuente verbatim y claves alineadas con Pensamiento Lógico-5
   y los Solucionarios Docentes de las Clases 1, 2, 3 y 6.
   =================================================== */
window.PLP_CHAPTERS = window.PLP_CHAPTERS || [];

window.PLP_CHAPTERS.push(
  /* =========================================================
     CAPÍTULO I — LA ARGUMENTACIÓN (TETRATLÓN I, pp. 10–11)
     ========================================================= */
  {
    id: 'cap1',
    roman: 'I',
    title: 'Capítulo I · La Argumentación',
    pages: 'pp. 10–11',
    subtitle: 'Tetratlón I (4 ejercicios) · Premisas, conclusión, indicadores lógicos y ordenación',
    summary: 'Antes de evaluar si un argumento es bueno o malo, el primer paso es reconocer qué parte funciona como apoyo (premisa), qué afirmación se intenta sostener (conclusión) y qué palabra conecta ambas partes.',
    keyRule: 'Regla de oro del capítulo: no confíes en la posición física en el párrafo. Pregunta siempre «¿qué afirma defender el autor?» (conclusión) y «¿qué razones da para ello?» (premisas). Conectores como «entonces», «de ese modo» o «de tal manera» anuncian la conclusión; conectores como «ya que» o «porque» anuncian las premisas.',
    exercises: [
      {
        id: 'c1-e1',
        numLabel: 'Tetratlón I · Ej. 1',
        title: 'Freud y la fórmula del instinto de muerte',
        page: 'p. 10',
        citation: 'Freud, Sigmund, Esquema del psicoanálisis, I, cap. 2; Obras completas, 3 vols., Biblioteca Nueva, Madrid, 1968, vol. 3, pp. 1014-1015.',
        warnBadge: 'Matiz condicional (Copi)',
        meaning: {
          context: 'En su última gran síntesis teórica, Freud intenta justificar una hipótesis polémica del psicoanálisis: además de las pulsiones de vida, existiría una tendencia regresiva («instinto de muerte»).',
          plain: 'Freud parte de una suposición biológica evolutiva (lo vivo apareció después de la materia inerte y nació de ella) para mostrar que su fórmula general sobre los instintos —que tienden a regresar a un estado anterior— encaja perfectamente con la muerte entendida como regreso a lo inorgánico.',
          glossary: [
            { term: 'Lo inanimado', def: 'Materia sin vida (mineral o inorgánica) previa al surgimiento de los organismos vivos.' },
            { term: 'Instinto / pulsión de muerte', def: 'En Freud, tendencia interna de lo vivo a deshacer tensiones y retornar al reposo inorgánico.' },
            { term: 'Supuesto condicionado', def: 'Punto de partida hipotético («Si aceptamos que…»); no equivale por sí mismo a un hecho ya probado.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Si aceptamos que las cosas vivientes llegaron después que las inanimadas y surgieron de estas últimas</span>, <span class="hl hl-conn">entonces</span> <span class="hl hl-conc">el instinto de muerte responde a la fórmula que al respecto hemos propuesto, que los instintos tienden hacia una vuelta al estado primitivo o anterior</span>.',
        highlightNote: 'Celeste = supuesto o premisa condicionada; Amarillo = «entonces» (conector que precede a la conclusión propuesta); Rojo = tesis que Freud pretende hacer encajar.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Qué tipo de conector inferencial emplea el fragmento?',
          'd) ¿Qué tipo de ordenación emplea el fragmento?'
        ],
        checks: [
          {
            question: '1. ¿Qué papel cumple la palabra «entonces» en este fragmento según la lectura del libro?',
            options: [
              { label: 'Antecede a las premisas o razones del autor.', correct: false, feedback: 'Fíjate en lo que viene después de «entonces»: la fórmula sobre el instinto de muerte, que es justo lo que Freud quiere respaldar.' },
              { label: 'Antecede a la conclusión (o consecuencia propuesta).', correct: true, feedback: '¡Exacto! En la estructura «Si [supuesto], entonces [tesis]», el indicador «entonces» introduce la conclusión condicionada.' },
              { label: 'Solo sirve como adorno literario sin valor lógico.', correct: false, feedback: 'No es un adorno: marca la transición desde el supuesto biológico hacia la tesis psicoanalítica.' }
            ]
          },
          {
            question: '2. ¿Qué ordenación presenta la estructura del texto y qué precaución exige Copi & Cohen?',
            options: [
              { label: 'Conclusión / premisas; además prueba empíricamente la verdad del psicoanálisis.', correct: false, feedback: 'El orden es al revés y tampoco prueba empíricamente nada porque abre con un «Si aceptamos…».' },
              { label: 'Premisas (supuesto) / conclusión propuesta; queda condicionado a que aceptemos el punto de partida.', correct: true, feedback: '¡Muy bien! Primero aparece el supuesto y luego la conclusión. Como empieza con «Si aceptamos…», la derivación queda condicionada.' }
            ]
          }
        ],
        hints: [
          'Observa la pareja clásica «Si [A], entonces [B]». Lo que va tras «Si» opera como condición de apoyo; lo que va tras «entonces» es la tesis propuesta.',
          'En el análisis estricto de lógica proposicional (Copi & Cohen, pp. 46–47), una oración condicional aislada no afirma categóricamente ninguna de sus dos partes; en el ejercicio del libro funciona como «supuesto → conclusión propuesta».'
        ],
        logicMap: 'Supuesto ("cosas vivientes surgieron de inanimadas") ──[entonces]──▶ Conclusión propuesta ("instinto de muerte responde a vuelta al estado anterior")',
        solutionSteps: [
          { inciso: 'a)', text: 'Supuesto/Premisa (celeste): «Si aceptamos que las cosas vivientes llegaron después que las inanimadas y surgieron de estas últimas». Conclusión propuesta (rojo): «el instinto de muerte responde a la fórmula que al respecto hemos propuesto, que los instintos tienden hacia una vuelta al estado primitivo o anterior».' },
          { inciso: 'b)', text: 'Indicador lógico (amarillo): «entonces» (articulado en el par «si aceptamos… entonces…»).' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión propuesta.' },
          { inciso: 'd)', text: 'Ordenación: supuesto o premisa → conclusión propuesta.' }
        ],
        caveat: 'Precisión didáctica: «Si aceptamos» deja el punto de partida condicionado. Para tener un argumento categórico completo haría falta afirmar explícitamente como premisa que ese supuesto se cumple en la realidad.'
      },
      {
        id: 'c1-e2',
        numLabel: 'Tetratlón I · Ej. 2',
        title: 'Erich Fromm y la esencia del respeto',
        page: 'p. 10',
        citation: 'Fromm, Erich. El arte de amar, s. d., s. f., p. 34.',
        meaning: {
          context: 'En su obra clásica El arte de amar, el psicoanalista humanista Erich Fromm distingue cuatro pilares del amor maduro: cuidado, responsabilidad, respeto y conocimiento.',
          plain: 'Fromm advierte que hacerse «responsable» de alguien puede volverse control o posesión si falta respeto. Luego define respeto como mirar con atención al otro tal como realmente es (sin moldearlo a nuestro antojo) para apoyarlo en su propio crecimiento, y de allí deduce que respetar excluye explotarlo.',
          glossary: [
            { term: 'Respicere', def: 'Verbo latino que significa «mirar hacia» o «mirar con atención», raíz etimológica de «respeto».' },
            { term: 'Posesividad', def: 'Actitud de adueñarse del otro como si fuera un objeto bajo control propio.' },
            { term: 'Explotación', def: 'Usar a una persona meramente como instrumento o medio para fines propios.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">La responsabilidad podría degenerar fácilmente en dominación y posesividad, si no fuera por un tercer componente del amor, el respeto. Respeto no significa temor y sumisa reverencia; denota, de acuerdo con la raíz de la palabra (respicere = mirar), la capacidad de ver a una persona tal cual es, tener conciencia de su individualidad única. Respetar significa preocuparse para que la persona crezca y se desarrolle tal cual es.</span> <span class="hl hl-conn">De ese modo</span>, <span class="hl hl-conc">el respeto implica la ausencia de explotación</span>.',
        highlightNote: 'La primera oración contextualiza el problema; las definiciones etimológica y práctica del respeto (celeste) sostienen la deducción final introducida por «De ese modo» (amarillo) hacia la ausencia de explotación (rojo).',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Qué tipo de conector inferencial emplea el fragmento?',
          'd) ¿Qué tipo de ordenación emplea el fragmento?'
        ],
        checks: [
          {
            question: '1. ¿Qué frase expresa la conclusión que Fromm extrae de su definición de respeto?',
            options: [
              { label: '«Respeto no significa temor y sumisa reverencia».', correct: false, feedback: 'Esa es parte de la aclaración conceptual previa (qué NO es respeto), usada para construir la premisa.' },
              { label: '«El respeto implica la ausencia de explotación».', correct: true, feedback: '¡Correcto! Viene inmediatamente después del indicador «De ese modo» y cierra la idea como consecuencia lógica.' },
              { label: '«Respicere = mirar».', correct: false, feedback: 'Es la raíz etimológica dentro de las razones previas.' }
            ]
          },
          {
            question: '2. ¿Qué función tiene la expresión «De ese modo» y cuál es la ordenación?',
            options: [
              { label: 'Antecede a la conclusión · Orden: premisas / conclusión.', correct: true, feedback: '¡Perfecto! Primero aparecen las definiciones (premisas) y el cierre con «De ese modo» introduce la conclusión.' },
              { label: 'Antecede a las premisas · Orden: conclusión / premisas.', correct: false, feedback: 'Si antecediera a las premisas, lo que sigue tendría que justificar lo anterior, pero «la ausencia de explotación» se deriva de mirar y dejar crecer al otro.' }
            ]
          }
        ],
        hints: [
          'Lee la última oración y reemplaza mentalmente «De ese modo» por «Por lo tanto». ¿Tiene exactamente el mismo sentido conclusivo?',
          'La oración inicial sitúa por qué hace falta el respeto; el corazón de la razón está en ver al otro «tal cual es» y preocuparse de que se desarrolle según su propia individualidad.'
        ],
        logicMap: 'Premisas (respetar = ver al otro tal cual es y cuidar su propio desarrollo) ──[De ese modo]──▶ Conclusión (respeto implica ausencia de explotación)',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): contexto sobre el riesgo de posesividad + caracterización del respeto como mirar al otro tal cual es, reconocer su individualidad única y procurar su desarrollo propio. Conclusión (rojo): «el respeto implica la ausencia de explotación».' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «De ese modo».' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión.' },
          { inciso: 'd)', text: 'Ordenación: premisas → conclusión.' }
        ],
        caveat: 'Vínculo implícito útil en examen: explotar a alguien es instrumentalizarlo para los propios fines, lo cual contradice directamente «procurar que crezca y se desarrolle tal cual es».'
      },
      {
        id: 'c1-e3',
        numLabel: 'Tetratlón I · Ej. 3',
        title: 'Freud: Eros y Ananké como pilares de la cultura',
        page: 'p. 11',
        citation: 'Freud, Sigmund, El malestar en la cultura, s. d., s. f., p. 28.',
        meaning: {
          context: 'En El malestar en la cultura, Freud analiza qué fuerzas empujaron a los seres humanos primitivos a dejar el aislamiento y formar sociedades estables y duraderas.',
          plain: 'Freud afirma que dos fuerzas convergentes fundaron la convivencia humana: la necesidad material de sobrevivir trabajando juntos y el deseo afectivo/sexual que mantenía unida a la pareja y a la madre con su hijo. Por eso personifica ambos factores con dos nombres griegos clásicos —Eros (amor) y Ananké (necesidad)— y los llama «padres de la cultura humana».',
          glossary: [
            { term: 'Eros', def: 'En la mitología griega y en Freud, el dios o fuerza del amor, la unión erótica y los vínculos vitales.' },
            { term: 'Ananké', def: 'Deidad griega de la necesidad inevitable o apremio material de la realidad externa (obligación del trabajo).' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">La vida de los hombres en común adquirió doble fundamento: por un lado, la obligación del trabajo impuesta por las necesidades exteriores; por el otro, el poderío del amor, que impedía al hombre prescindir de su objeto sexual, la mujer, y a ésta, de esa parte separada de su seno que es el hijo.</span> <span class="hl hl-conn">De tal manera</span>, <span class="hl hl-conc">Eros y Ananké (amor y necesidad) se convirtieron en los padres de la cultura humana, cuyo primer resultado fue el de facilitar la vida en común a mayor número de seres.</span>',
        highlightNote: 'Celeste = las dos fuerzas concretas explicadas (trabajo por necesidad y lazo afectivo familiar); Amarillo = «De tal manera»; Rojo = síntesis conclusiva que corona a Eros y Ananké como padres de la cultura.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Qué tipo de conector inferencial emplea el fragmento?',
          'd) ¿Qué tipo de ordenación emplea el fragmento?'
        ],
        checks: [
          {
            question: '1. ¿Cuál es el conector lógico que enlaza la explicación histórica con la conclusión?',
            options: [
              { label: '«por un lado / por el otro»', correct: false, feedback: 'Esos ordenan la enumeración de las dos premisas, no conectan premisas con conclusión.' },
              { label: '«De tal manera»', correct: true, feedback: '¡Correcto! Resume el doble fundamento expuesto antes para extraer la síntesis conclusiva.' },
              { label: '«cuyo primer resultado fue»', correct: false, feedback: 'Introduce una consecuencia histórica complementaria dentro de la frase final.' }
            ]
          },
          {
            question: '2. ¿Qué tipo de conector y qué ordenación corresponden?',
            options: [
              { label: 'Conector que antecede a las premisas · Orden: conclusión / premisas.', correct: false, feedback: 'Primero describe la necesidad del trabajo y el lazo del amor; solo al final concluye que Eros y Ananké son los padres de la cultura.' },
              { label: 'Conector que antecede a la conclusión · Orden: premisas / conclusión.', correct: true, feedback: '¡Exacto! Primero van los dos fundamentos empíricos y luego la conclusión introducida por «De tal manera».' }
            ]
          }
        ],
        hints: [
          'No te dejes distraer por las metáforas griegas («padres de la cultura»): la primera oración da los hechos concretos (trabajo y lazo familiar) y la segunda los resume con nombres griegos.',
          'Reemplaza «De tal manera» por «Por consiguiente» para verificar que precede a la conclusión.'
        ],
        logicMap: 'Premisas (necesidad del trabajo + vínculo amoroso familiar) ──[De tal manera]──▶ Conclusión (Eros y Ananké fundaron la cultura humana)',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): las necesidades exteriores impusieron la obligación del trabajo y el amor sostuvo los lazos hombre-mujer y madre-hijo. Conclusión (rojo): Eros y Ananké (amor y necesidad) se convirtieron en los padres de la cultura humana (y facilitaron la convivencia de más personas).' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «De tal manera».' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a la conclusión.' },
          { inciso: 'd)', text: 'Ordenación: premisas → conclusión.' }
        ],
        caveat: 'No confundir marcadores enumerativos dentro de las premisas («por un lado», «por el otro») con el conector inferencial principal («De tal manera»).'
      },
      {
        id: 'c1-e4',
        numLabel: 'Tetratlón I · Ej. 4',
        title: 'Bertrand Russell y la diversidad de intereses',
        page: 'p. 11',
        citation: 'Russell, Bertrand, La conquista de la felicidad, Debolsillo, España, 2003, p. 97.',
        warnBadge: 'Orden invertido (¡cuidado con «si»!)',
        meaning: {
          context: 'El filósofo y matemático británico Bertrand Russell aconseja en La conquista de la felicidad evitar poner todo el sentido de la vida en un único proyecto u obsesión.',
          plain: 'Russell sostiene que alguien con intereses variados (arte, amigos, trabajo, pasatiempos, lectura) es menos vulnerable a la mala suerte, porque si una de esas áreas fracasa o se pierde, todavía cuenta con otras fuentes de alegría donde apoyarse.',
          glossary: [
            { term: 'Caprichos del destino', def: 'Giros imprevistos o adversidades que no podemos controlar del todo (enfermedad, despido, pérdida).' },
            { term: 'Orden invertido', def: 'Forma de redactar en la que se dice primero la idea defendida (conclusión) y después el porqué (premisa).' }
          ]
        },
        annotatedHtml: '<span class="hl hl-conc">Cuantas más cosas le interesen a un hombre, más oportunidades de felicidad tendrá, y menos expuesto estará a los caprichos del destino</span>, <span class="hl hl-conn">ya que</span> <span class="hl hl-premisa">si le falla una de las cosas siempre puede recurrir a otra</span>.',
        highlightNote: 'Rojo al inicio = conclusión defendida por Russell; Amarillo = «ya que» (indica que lo siguiente es la razón); Celeste al final = premisa justificatoria (donde «si» es una condición interna).',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) Resaltas en el fragmento con amarillo el conector lógico que interconecta las premisas y la conclusión.',
          'c) ¿Qué tipo de conector inferencial emplea el fragmento?',
          'd) ¿Qué tipo de ordenación emplea el fragmento?'
        ],
        checks: [
          {
            question: '1. ¿Cuál de las dos cláusulas del párrafo es la CONCLUSIÓN que Russell quiere demostrar?',
            options: [
              { label: '«si le falla una de las cosas siempre puede recurrir a otra».', correct: false, feedback: 'Esa es la razón práctica que explica por qué no quedamos vulnerables. Va después de «ya que».' },
              { label: '«Cuantas más cosas le interesen a un hombre, más oportunidades de felicidad tendrá, y menos expuesto estará a los caprichos del destino».', correct: true, feedback: '¡Muy bien! Aunque aparece primero en el texto, es la tesis que Russell fundamenta después.' }
            ]
          },
          {
            question: '2. ¿Cuál es el conector principal entre razón y tesis, y qué ordenación tiene el párrafo?',
            options: [
              { label: 'Conector «ya que» (antecede a las premisas) · Orden: conclusión / premisas.', correct: true, feedback: '¡Excelente! Evitaste la trampa mecánica de pensar que toda conclusión va siempre al final.' },
              { label: 'Conector «si» (antecede a la conclusión) · Orden: premisas / conclusión.', correct: false, feedback: '¡Cuidado! Aquí «si» está subordinado dentro de la premisa («si le falla una…»). El nexo entre tesis y razón es «ya que».' }
            ]
          }
        ],
        hints: [
          'Pregúntate: «¿Por qué tendría alguien más oportunidades de felicidad y menos vulnerabilidad?» La respuesta directa a ese «por qué» es la premisa.',
          'Fíjate en la coma seguida de «ya que». Todo indicador causal como «ya que», «porque» o «puesto que» apunta hacia la premisa.'
        ],
        logicMap: 'Conclusión (más intereses → más felicidad y menos vulnerabilidad) ◀──[ya que]── Premisa (si falla una cosa, puede recurrir a otra)',
        solutionSteps: [
          { inciso: 'a)', text: 'Conclusión (rojo, al inicio): «Cuantas más cosas le interesen a un hombre, más oportunidades de felicidad tendrá, y menos expuesto estará a los caprichos del destino». Premisa (celeste, al final): «si le falla una de las cosas siempre puede recurrir a otra».' },
          { inciso: 'b)', text: 'Conector lógico (amarillo): «ya que».' },
          { inciso: 'c)', text: 'Tipo de conector: antecede a las premisas.' },
          { inciso: 'd)', text: 'Ordenación: conclusión / premisas.' }
        ],
        caveat: 'Trampa clásica: confundir la palabra «si» dentro de la premisa con un indicador global. Aquí el puente entre premisa y conclusión es «ya que».'
      }
    ]
  },

  /* =========================================================
     CAPÍTULO II — DEMOSTRACIÓN Y REFUTACIÓN (TETRATLÓN II, pp. 14–15)
     ========================================================= */
  {
    id: 'cap2',
    roman: 'II',
    title: 'Capítulo II · Demostración y Refutación',
    pages: 'pp. 14–15',
    subtitle: 'Tetratlón II (4 ejercicios) · Tesis refutada, contratesis y análisis crítico de argumentos',
    summary: 'Demostrar es aportar razones a favor de una tesis; refutar es ofrecer contraargumentos para rechazar o limitar una tesis ajena. Nunca hay que confundir «lo que el autor ataca» con «lo que el autor defiende», ni suponer que refutar una mala razón demuestra automáticamente lo opuesto.',
    keyRule: 'Regla de oro del capítulo: distingue siempre 3 piezas en una refutación: (1) la tesis adversaria atacada, (2) los contraargumentos usados para atacarla y (3) la contratesis que propone el autor. Que alguien rechace «A» no significa que rechace todo aspecto relacionado con «A» (ojo con las concesiones como «sin embargo»).',
    exercises: [
      {
        id: 'c2-e1',
        numLabel: 'Tetratlón II · Ej. 1',
        title: 'Jung y la aplicabilidad cultural de las teorías psicológicas',
        page: 'p. 14',
        citation: 'Jung, Carl Gustav, s. d., s. f. (citado en Pensamiento Lógico-5, p. 14).',
        warnBadge: 'Requiere lectura crítica histórica',
        meaning: {
          context: 'Este polémico pasaje histórico refleja afirmaciones de C. G. Jung de los años 1930 sobre diferencias psicológicas asociadas a grupos culturales o «raciales» (aludiendo implícitamente al psicoanálisis freudiano frente a otros contextos).',
          plain: 'En el fragmento, Jung rechaza la pretensión de que las conclusiones de una psicología surgida en un grupo específico (a la que llama «psicología judía», aludiendo al círculo freudiano) sirvan universalmente para todos los pueblos, comparándolo con el rechazo que sentiría un europeo ante una psicología china o india e invocando supuestas diferencias en la «psique colectiva».',
          glossary: [
            { term: 'Psique colectiva', def: 'Concepto junguiano para aludir a patrones mentales compartidos cultural o históricamente por una colectividad.' },
            { term: 'Lectura crítica vs. adhesión', def: 'Analizar la estructura lógica de una cita histórica NO implica aceptar como ciertos sus supuestos raciales ni su valor científico.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-ref">Es un error completamente imperdonable el aceptar las conclusiones de una psicología judía como generalmente válidas.</span> <span class="hl hl-premisa">Nadie soñaría con tomar psicología china o india como aplicable a nosotros. Con el comienzo de la diferenciación racial, se han desarrollado también diferencias esenciales en la psique colectiva.</span> <span class="hl hl-conn">Por esta razón</span> <span class="hl hl-conc">no podemos trasplantar el espíritu de una raza extranjera de un modo global a nuestra propia mentalidad sin lesionar ésta</span>.',
        highlightNote: 'Ámbar = tesis que Jung declara «error imperdonable» (tesis refutada); Celeste = comparación con China/India y supuesto de diferenciación racial en la psique colectiva; Amarillo = «Por esta razón»; Rojo = contratesis o cierre prohibitivo.',
        consignas: [
          'a) ¿Quién refuta?',
          'b) ¿Cuál es la tesis refutada?',
          'c) ¿Cuáles son los argumentos con que se refuta?',
          'd) ¿Cuál es la contratesis que propondría el refutador?'
        ],
        checks: [
          {
            question: '1. ¿Qué tesis exacta está refutando el pasaje?',
            options: [
              { label: 'Que las conclusiones de esa psicología («judía») tengan validez universal para todo grupo.', correct: true, feedback: '¡Exacto! Eso es precisamente lo que califica de «error completamente imperdonable» al comenzar.' },
              { label: 'Que exista la psicología china o india en el mundo.', correct: false, feedback: 'No niega que existan; las usa como comparación para rechazar su aplicabilidad universal.' }
            ]
          },
          {
            question: '2. Desde el pensamiento lógico actual, ¿qué falla crítica tiene este argumento aunque su estructura sea de refutación?',
            options: [
              { label: 'Que el origen étnico o geográfico de un autor no refuta la validez científica ni empírica de una teoría.', correct: true, feedback: '¡Exacto! Evaluar la estructura del texto es una cosa; sus generalizaciones raciales carecen de evidencia controlada y caen en descalificación por origen.' },
              { label: 'Que como Jung era psiquiatra famoso, su argumento es automáticamente verdadero.', correct: false, feedback: 'Eso sería apelar a la autoridad sin revisar evidencias.' }
            ]
          }
        ],
        hints: [
          'Busca en la primera línea qué llama el autor «un error completamente imperdonable»: esa afirmación negada es la tesis refutada.',
          'Recuerda separar la tarea descriptiva (qué dijo Jung en la cita) de la evaluación crítica (si sus premisas sobre «razas» son científicamente sostenibles).'
        ],
        logicMap: 'Tesis refutada ("psicología X es generalmente válida") ◀── contraargumento ("diferencias en psique colectiva / comparación China-India") ── Contratesis ("no debe aplicarse globalmente a otro grupo")',
        solutionSteps: [
          { inciso: 'a)', text: 'Quién refuta: Carl Gustav Jung (autor atribuido por el libro base).' },
          { inciso: 'b)', text: 'Tesis refutada: que las conclusiones de la psicología identificada mediante una categoría étnica («psicología judía») sean generalmente válidas para todo grupo.' },
          { inciso: 'c)', text: 'Argumentos con que refuta: compara con la negativa a aplicar psicología china o india, postula supuestas diferencias esenciales en la psique colectiva ligadas a la diferenciación racial y afirma que trasplantar ese espíritu lesionaría la mentalidad receptora.' },
          { inciso: 'd)', text: 'Contratesis reconstruida: las conclusiones de una psicología ligada a un grupo determinado no serían aplicables globalmente a otro grupo.' }
        ],
        caveat: 'Observación académica clave (Solucionario Clase 2): Las categorías y generalizaciones raciales de esta cita requieren análisis crítico y no deben asumirse como hechos psicológicos establecidos. El origen cultural de una teoría no decide su verdad o falsedad; hacen falta datos y condiciones contrastables.'
      },
      {
        id: 'c2-e2',
        numLabel: 'Tetratlón II · Ej. 2',
        title: 'Bertrand Russell: disentir del entorno no implica trastorno',
        page: 'p. 14',
        citation: 'Russell, Bertrand. La conquista de la felicidad, Debolsillo, España, 2003, p. 82.',
        meaning: {
          context: 'Russell critica un psicologismo exagerado de su época que patologizaba cualquier conflicto familiar o social llamándolo «inadaptación» o «trastorno».',
          plain: 'Si un joven vive rodeado de personas ignorantes, fanáticas o crueles y choca con ellas —por ejemplo, aceptando la ciencia evolutiva frente a padres que la condenan—, ese conflicto muestra lucidez e integridad, no enfermedad mental.',
          glossary: [
            { term: 'Teoría de la evolución', def: 'Teoría biológica científica (Darwin) sobre la evolución de las especies; aquí usada como contraejemplo de verdad objetiva.' },
            { term: '«Necesariamente» / «tiene que»', def: 'Términos de exigencia absoluta: basta un solo contraejemplo real para refutar una regla universal absoluta.' }
          ]
        },
        annotatedHtml: 'En esta época del psicoanálisis es habitual suponer que <span class="hl hl-ref">si algún joven no está en armonía con su entorno, tiene que deberse a algún trastorno psicológico</span>. En mi opinión, <span class="hl hl-conn">esto es un completo error</span>. <span class="hl hl-premisa">Supongamos, por ejemplo, que los padres de un joven creen que la teoría de la evolución es abominable. En un caso así, solo se necesita inteligencia para discrepar de ellos. No estar en armonía con el propio entorno es una desgracia, de acuerdo, pero no siempre es una desgracia que haya que evitar a toda costa.</span> <span class="hl hl-conc">Cuando el entorno es estúpido, lleno de prejuicios o cruel, no estar en armonía con él es un mérito.</span>',
        highlightNote: 'Ámbar = tesis habitual refutada («tiene que deberse a un trastorno»); Amarillo = rechazo explícito («esto es un completo error»); Celeste = ejemplo de los padres antievolucionistas + distinción desgracia/evitable; Rojo = contratesis sobre el mérito en entornos dañinos.',
        consignas: [
          'a) ¿Quién refuta?',
          'b) ¿Cuál es la tesis refutada?',
          'c) ¿Cuáles son los argumentos con que se refuta?',
          'd) ¿Cuál es la contratesis que propondría el refutador?'
        ],
        checks: [
          {
            question: '1. ¿Qué palabra vuelve vulnerable a la tesis que Russell ataca?',
            options: [
              { label: '«tiene que deberse a algún trastorno psicológico» (carácter absoluto/necesario).', correct: true, feedback: '¡Exacto! Cuando alguien afirma que algo ocurre «siempre» o «necesariamente», un solo contraejemplo razonable basta para refutarlo.' },
              { label: '«es habitual suponer».', correct: false, feedback: 'Eso solo describe que mucha gente piensa así; lo refutado es la relación necesaria entre discrepancia y trastorno.' }
            ]
          },
          {
            question: '2. ¿Significa la contratesis de Russell que estar en conflicto con todo entorno sea siempre bueno?',
            options: [
              { label: 'Sí, para Russell todo joven rebelde siempre tiene la razón.', correct: false, feedback: '¡Cuidado con exagerar! Russell mismo concede que suele ser una desgracia, y limita el «mérito» a entornos estúpidos, prejuiciosos o crueles.' },
              { label: 'No; solo refuta el «necesariamente» y precisa que en entornos prejuiciosos o crueles disentir es un mérito.', correct: true, feedback: '¡Correcto! Matizar el alcance exacto evita caer en la falacia del extremo opuesto.' }
            ]
          }
        ],
        hints: [
          'Fíjate en cómo actúa el caso del joven y sus padres: funciona como un contraejemplo directo contra el «tiene que deberse».',
          'Nota la concesión intermedia («es una desgracia, de acuerdo, pero no siempre…»): prepara la afirmación final matizada.'
        ],
        logicMap: 'Tesis refutada ("si hay falta de armonía → necesariamente hay trastorno") ◀── contraejemplo (discrepar por aceptar la evolución con inteligencia) ── Contratesis ("no siempre implica trastorno; ante prejuicios o crueldad es mérito")',
        solutionSteps: [
          { inciso: 'a)', text: 'Quién refuta: Bertrand Russell.' },
          { inciso: 'b)', text: 'Tesis refutada: que si un joven no está en armonía con su entorno, necesariamente («tiene que») deba tener un trastorno psicológico.' },
          { inciso: 'c)', text: 'Argumentos con que refuta: propone el contraejemplo de un joven cuyos padres rechazan la evolución —donde disentir requiere solo inteligencia— y aclara que, aunque el desencuentro sea penoso, ante entornos estúpidos, prejuiciosos o crueles no es algo que haya que evitar a toda costa.' },
          { inciso: 'd)', text: 'Contratesis: la falta de armonía con el entorno no implica necesariamente un trastorno psicológico; puede expresar lucidez intelectual y llegar a ser un mérito frente a entornos crueles o prejuiciosos.' }
        ],
        caveat: 'Precisión clave: el contraejemplo destruye el «siempre / necesariamente» de la tesis adversaria, pero NO demuestra que toda discrepancia juvenil sea inteligente o virtuosa.'
      },
      {
        id: 'c2-e3',
        numLabel: 'Tetratlón II · Ej. 3',
        title: 'Mario Bunge: crítica al conductismo (con concesión)',
        page: 'pp. 14–15',
        citation: 'Bunge, Mario. Ser, saber, hacer, Paidós-UNAM, México, 2002, p. 96.',
        warnBadge: 'Concesión con «Sin embargo»',
        meaning: {
          context: 'El filósofo de la ciencia Mario Bunge evalúa críticamente al conductismo clásico (Watson, Skinner) por rechazar los procesos mentales internos y la teoría neurocientífica.',
          plain: 'Bunge enumera cuatro defectos científicos del conductismo (negar la mente o su estudio, ignorar la neurociencia, desconfiar de la teoría y limitarse a describir sin explicar) para llamarlo «oscurantista»; pero inmediatamente aclara con honradez intelectual que, a pesar de esas fallas, sus autores lograron aportes valiosos en memoria, aprendizaje, rigor experimental y terapia.',
          glossary: [
            { term: 'Oscurantista', def: 'Posición que frena el avance del conocimiento profundo o prohíbe investigar un ámbito real (aquí, los procesos mentales internos).' },
            { term: 'Apriorismo / idealismo', def: 'Posturas filosóficas que pretenden conocer al margen de la experiencia o reducen lo real a meras ideas.' },
            { term: 'Concesión argumentativa', def: 'Reconocer méritos reales del adversario («Sin embargo, estos defectos no les impidieron…») sin abandonar la crítica principal.' }
          ]
        },
        annotatedHtml: '… el conductismo <span class="hl hl-premisa">a) niega la existencia misma de procesos mentales, o al menos niega la posibilidad de estudiarlos científicamente; b) se rehúsa a aprender de la neurociencia, la que trata de cosas y procesos en su mayor parte invisibles al ojo desnudo; c) desconfía de toda teoría, y d) se niega a explicar lo que observa</span>. <span class="hl hl-conn">Por estos cuatro motivos</span>, <span class="hl hl-conc">el conductismo es oscurantista aun cuando critica el apriorismo y el idealismo</span>. <span class="hl hl-ref">[Tesis implícita refutada: que ese enfoque baste como psicología científica completa.]</span> <span class="hl hl-mid">Sin embargo, estos defectos no les impidieron a Watson, Skinner (ambos conductistas) y otros hacer importantes descubrimientos en el campo de la memoria y del aprendizaje, así como mejorar el rigor en la experimentación psicológica e inaugurar la terapia del comportamiento, que, aunque limitada, es exitosa</span>.',
        highlightNote: 'Celeste = 4 razones críticas (a–d); Amarillo = «Por estos cuatro motivos»; Rojo = juicio crítico principal («es oscurantista»); Morado = matiz de equilibrio («Sin embargo…» reconoce aportes concretos).',
        consignas: [
          'a) ¿Quién refuta?',
          'b) ¿Cuál es la tesis refutada?',
          'c) ¿Cuáles son los argumentos con que se refuta?',
          'd) ¿Cuál es la contratesis que propondría el refutador?'
        ],
        checks: [
          {
            question: '1. ¿Qué error frecuente hay que evitar al identificar «la tesis refutada» (inciso b) en este fragmento?',
            options: [
              { label: 'Confundir «el conductismo es oscurantista» (que es lo que Bunge DEFIENDE) con la tesis refutada.', correct: true, feedback: '¡Brillante! Bunge no refuta que el conductismo sea oscurantista: él SOSTIENE eso frente a la tesis implícita de que el conductismo sería un enfoque científico suficiente.' },
              { label: 'Pensar que Bunge pertenece a la escuela conductista clásica.', correct: false, feedback: 'Bunge es un crítico filosófico del positivismo conductista, aunque reconozca aportes técnicos.' }
            ]
          },
          {
            question: '2. ¿Por qué sería falso decir que Bunge sostiene «el conductismo no aportó nada útil a la psicología»?',
            options: [
              { label: 'Porque en la última oración tras «Sin embargo» reconoce logros reales en memoria, aprendizaje, rigor experimental y terapia.', correct: true, feedback: '¡Exacto! Leer hasta el punto final evita caricaturizar al autor.' },
              { label: 'Porque Bunge jamás escribió críticas contra Skinner.', correct: false, feedback: 'En la primera mitad del fragmento sí critica explícitamente al conductismo como oscurantista.' }
            ]
          }
        ],
        hints: [
          'Cuando un texto no cita textualmente la frase del rival, pregúntate: «¿Contra qué afirmación implicaría esto que el conductismo es oscurantista?» (Contra la pretensión de que es un modelo científico completo de la psique).',
          'Revisa siempre las oraciones con «Sin embargo» o «aun cuando»: restringen el alcance de la tesis crítica para volverla más justa y defendible.'
        ],
        logicMap: 'Tesis implícita refutada ("conductismo basta como ciencia psicológica") ◀── 4 objeciones (a–d) ── Contratesis ("es oscurantista e insuficiente, pese a aportes experimentales y terapéuticos")',
        solutionSteps: [
          { inciso: 'a)', text: 'Quién refuta: Mario Bunge.' },
          { inciso: 'b)', text: 'Tesis refutada (reconstruida desde el contexto): que el enfoque conductista descrito constituya una explicación científica suficiente y rigurosa de la vida mental y la conducta.' },
          { inciso: 'c)', text: 'Argumentos: (a) niega los procesos mentales o su estudio científico; (b) rechaza aportes de la neurociencia; (c) desconfía de toda teoría; (d) se limita a describir sin explicar lo observado.' },
          { inciso: 'd)', text: 'Contratesis: el conductismo es oscurantista y limitado como marco explicativo general de lo psicológico, aunque haya logrado importantes aportes en memoria, aprendizaje, rigor experimental y terapia conductual.' }
        ],
        caveat: 'Regla anti-caricatura: no atribuir a Bunge «el conductismo no hizo ningún aporte»; la concesión final tras «Sin embargo» demuestra lo contrario.'
      },
      {
        id: 'c2-e4',
        numLabel: 'Tetratlón II · Ej. 4',
        title: 'Jean Piaget: por qué estudiar todas las fases sin comienzos absolutos',
        page: 'p. 15',
        citation: 'Piaget, Jean. La epistemología genética, A. Redondo Editor, Barcelona, 1970, pp. 9-10.',
        meaning: {
          context: 'Piaget funda la «epistemología genética» para explicar cómo evoluciona el conocimiento desde el bebé hasta la ciencia avanzada. Algunos críticos pensaban que estudiar los «orígenes» implicaba reducir todo saber a la infancia inicial.',
          plain: 'Piaget responde demostrando que buscar las raíces del conocimiento no consiste en dar un privilegio mágico al «primer instante», porque en realidad nunca hay un punto cero absoluto; todo avance se construye sobre logros previos, y por eso hay que seguir toda la secuencia de fases para entender cómo funcionan sus mecanismos.',
          glossary: [
            { term: 'Epistemología genética', def: 'Estudio del origen («génesis») y desarrollo progresivo de las capacidades de conocimiento.' },
            { term: 'Comienzo absoluto', def: 'Un supuesto punto cero inicial salido de la nada, sin etapas anteriores que lo preparen.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Lo característica de la epistemología genética es tratar de descubrir las raíces de los distintos tipos de conocimiento desde sus formas más elementales y seguir su desarrollo en los niveles ulteriores inclusive hasta el pensamiento científico. […] La gran elección que nos proporciona el estudio de la (o de las) génesis es que no existen comienzos absolutos. En otros términos, es necesario decir, o todo es génesis, incluida la construcción de una teoría nueva en el estado más actual de las ciencias, o que la génesis retrocede indefinidamente, […].</span> <span class="hl hl-conn">Por tanto</span>, <span class="hl hl-conc">afirmar la necesidad de remontarse a la génesis no significa de ninguna manera conceder un privilegio a tal o cual fase considerada como primera, hablando en absoluto; consiste, por el contrario, en recordar la existencia de una construcción indefinida y sobre todo en insistir sobre el de que, para comprender las razones y el mecanismo, es preciso conocer todas las fases al máximo</span>.',
        highlightNote: 'Celeste = premisas (definición de epistemología genética + tesis de ausencia de comienzos absolutos); Amarillo = «Por tanto»; Rojo = tesis principal que Piaget demuestra.',
        consignas: [
          'a) ¿Cuál es la tesis que se pretende demostrar?',
          'b) ¿Cuáles son los argumentos que se ofrecen a favor de la tesis?',
          'c) ¿Cuál es la ordenación de las premisas y conclusión con que se construye la demostración del fragmento?'
        ],
        checks: [
          {
            question: '1. ¿Qué demuestra Piaget a partir de la frase «no existen comienzos absolutos»?',
            options: [
              { label: 'Que solo importa estudiar a los recién nacidos y olvidar la ciencia moderna.', correct: false, feedback: 'Justo lo contrario: niega dar un privilegio exclusivo a una supuesta primera fase.' },
              { label: 'Que remontarse a la génesis no privilegia una primera fase absoluta, sino que exige conocer todas las fases para entender la construcción.', correct: true, feedback: '¡Correcto! Esa es la tesis compleja que abre después del conector «Por tanto».' }
            ]
          },
          {
            question: '2. ¿Qué ordenación estructural tiene esta demostración?',
            options: [
              { label: 'Premisas → conclusión.', correct: true, feedback: '¡Sí! Primero caracteriza su enfoque y la continuidad sin comienzos absolutos; luego concluye con «Por tanto».' },
              { label: 'Conclusión → premisas.', correct: false, feedback: 'Observa dónde está el «Por tanto»: aparece antes del último gran bloque.' }
            ]
          }
        ],
        hints: [
          'Observa que aquí la consigna cambia de refutación a DEMOSTRACIÓN: busca el conector «Por tanto» hacia la mitad del párrafo.',
          'Ten presente que la primera oración define el método de Piaget y prepara el terreno para su conclusión sobre la «construcción indefinida».'
        ],
        logicMap: 'Premisas (conocimiento evoluciona por etapas; no hay comienzos absolutos) ──[Por tanto]──▶ Tesis demostrada (no se privilegia una fase 1ª absoluta; hay que estudiar todas las fases)',
        solutionSteps: [
          { inciso: 'a)', text: 'Tesis demostrada: remontarse a la génesis del conocimiento no equivale a privilegiar una supuesta primera fase absoluta, sino a reconocer una construcción continua y la necesidad de estudiar todas las fases para comprender sus razones y mecanismos.' },
          { inciso: 'b)', text: 'Argumentos a favor: (1) los conocimientos tienen formas elementales que evolucionan hasta la ciencia; (2) estudiar la génesis muestra que no hay comienzos absolutos (o todo es génesis —incluso una teoría científica actual— o retrocede indefinidamente).' },
          { inciso: 'c)', text: 'Ordenación: premisas → conclusión («Por tanto» introduce la conclusión desarrollada hasta el cierre).' }
        ],
        caveat: 'Detalle de lectura: aunque el libro dice «La gran elección» (errata tipográfica del original por «lección»), se entiende claramente que la consecuencia que arroja estudiar la génesis es la inexistencia de comienzos absolutos.'
      }
    ]
  },

  /* =========================================================
     CAPÍTULO III — INDUCCIÓN (TETRATLÓN III, pp. 17–19)
     ========================================================= */
  {
    id: 'cap3',
    roman: 'III',
    title: 'Capítulo III · Inducción',
    pages: 'pp. 17–19',
    subtitle: 'Tetratlón III (4 ejercicios) · De casos singulares a generalizaciones probables y lectura honesta de muestras',
    summary: 'La inducción parte de observaciones o casos particulares para proyectar una conclusión general con grado probable (no necesario). Además, no todo párrafo incluye una muestra estadística formal.',
    keyRule: 'Regla de oro del capítulo: en el Tetratlón III distingue siempre dos planos (Solucionario Clase 3): (1) si el texto presenta una muestra empírica con individuos y proporciones, o si solo usa ejemplos conceptuales/reflexiones teóricas; y (2) no inventes muestras ni porcentajes donde el autor no los da.',
    exercises: [
      {
        id: 'c3-e1',
        numLabel: 'Tetratlón III · Ej. 1',
        title: 'Gardner, Goodman y la lectura del garabato',
        page: 'pp. 17–18',
        citation: 'Gardner, Howard. Arte, mente y cerebro, Paidós, Argentina, 1997, p. 77.',
        warnBadge: 'Ejemplos conceptuales (no muestra)',
        meaning: {
          context: 'Howard Gardner cita al filósofo Nelson Goodman para explicar por qué el arte y los símbolos no dependen solo de las líneas físicas dibujadas, sino de cómo los interpretamos.',
          plain: 'Un mismo trazo en zigzag no significa nada por sí solo: en un informe financiero funciona como gráfica de acciones de bolsa, mientras que en una lámina de Hokusai funciona como perfil de montañas. La conclusión es que el sentido de un signo nace del contexto visual y de la mente del observador.',
          glossary: [
            { term: 'Hokusai', def: 'Célebre pintor y grabador japonés (siglo XVIII-XIX), famoso por obras como La gran ola y vistas del monte Fuji.' },
            { term: 'Ergo', def: 'Palabra latina equivalente a «por lo tanto» o «en consecuencia».' },
            { term: 'Ejemplos vs. muestra', def: 'Citar dos usos ilustrativos no equivale a haber medido estadísticamente a un grupo de personas.' }
          ]
        },
        annotatedHtml: 'Comenzamos este capítulo con un garabato, con una simple línea en zigzag trazada en una hoja de papel. ¿Pero es esta línea algo más que un garabato? ¿Es un símbolo? ¿Un símbolo artístico? Y si llega a la categoría de símbolo artístico, ¿qué valor tiene? Según el filósofo Nelson Goodman, <span class="hl hl-premisa">la categoría de este garabato depende por entero de la interpretación que se le dé. Si el garabato representa algo -por ejemplo, el registro mensual de la cotización de ciertas acciones en el mercado bursátil entonces funciona como un símbolo. Si forma parte de un dibujo -como el perfil de una cadena montañosa en un grabado de Hokusai-, entonces funciona como símbolo artístico.</span> <span class="hl hl-conn">Ergo</span>, <span class="hl hl-conc">el modo en que se "lee" el garabato depende del contexto en que se encuentra, del marco gráfico que lo rodea y del particular "contexto mental" del observador</span>.',
        highlightNote: 'Celeste = tesis interpretativa de Goodman ilustrada con dos ejemplos concretos (bolsa y grabado); Amarillo = «Ergo»; Rojo = conclusión general sobre la lectura dependiente del contexto.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) ¿La conclusión debería ser necesaria o sólo probable?',
          'c) ¿Cuáles son los casos singulares que fungen de premisas?',
          'd) ¿La conclusión habla de la totalidad de los casos o sólo de una gran mayoría?'
        ],
        checks: [
          {
            question: '1. ¿Qué conector marca el paso a la conclusión en este fragmento y qué significa?',
            options: [
              { label: '«Ergo» (equivale a «por lo tanto / en consecuencia»).', correct: true, feedback: '¡Exacto! Justo después de los dos ejemplos con «Si…», «Ergo» introduce la conclusión.' },
              { label: '«¿Pero es esta línea algo más…?»', correct: false, feedback: 'Esas preguntas iniciales abren el problema; no conectan premisas con conclusión.' }
            ]
          },
          {
            question: '2. ¿Conviene describir los casos del pasaje (bolsa y grabado de Hokusai) como una «muestra estadística»?',
            options: [
              { label: 'Sí, porque son dos personas distintas encuestadas.', correct: false, feedback: 'No son participantes encuestados, sino dos ejemplos conceptuales de uso de un trazo.' },
              { label: 'No; son dos ejemplos ilustrativos de usos de una línea, así que apoyan una conclusión probable y conceptual, no necesaria ni estadística.', correct: true, feedback: '¡Correcto! Reconocer cuándo NO hay una muestra experimental es una habilidad crítica esencial.' }
            ]
          }
        ],
        hints: [
          'Localiza la palabra latina «Ergo» en las últimas líneas: todo lo que sigue sintetiza la tesis.',
          'Para el inciso d), compara lo que afirma la frase («el modo en que se lee el garabato…» en general) con lo que realmente respaldan solo dos ejemplos.'
        ],
        logicMap: 'Premisas (ejemplos: línea en gráfica bursátil / línea en grabado de Hokusai + principio de Goodman) ──[Ergo]──▶ Conclusión general (lectura depende del contexto gráfico y mental)',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): principio de Goodman (la categoría depende de la interpretación) + los dos ejemplos del garabato como cotización bursátil y como perfil montañoso de Hokusai. Conclusión (rojo): el modo en que se «lee» el garabato depende del contexto, del marco gráfico y del contexto mental del observador.' },
          { inciso: 'b)', text: 'Solo probable / revisable: desde dos ejemplos ilustrativos no se obtiene necesidad lógica formal; además, formula una postura filosófico-conceptual sin experimento cuantitativo.' },
          { inciso: 'c)', text: 'Casos que fungen de premisas: (1) el registro bursátil mensual y (2) el perfil montañoso en un grabado de Hokusai. Precisión: son ejemplos conceptuales de uso de una línea, no una muestra estadística de sujetos.' },
          { inciso: 'd)', text: 'Alcance: la conclusión está formulada en términos generales sobre cualquier lectura de un garabato (sin limitarse a «la mayoría» ni reportar frecuencia estadística), aunque sus ejemplos solos no bastan para demostrar una ley sin excepciones.' }
        ],
        caveat: 'No convertir dos ejemplos artísticos/gráficos en un muestreo experimental. Distingue el alcance pretendido por la frase del respaldo real ofrecido.'
      },
      {
        id: 'c3-e2',
        numLabel: 'Tetratlón III · Ej. 2',
        title: 'Freud: el yo como depósito primitivo de libido',
        page: 'p. 18',
        citation: 'Freud, Sigmund, Más allá del principio del placer, s. d., s. f., p. 34.',
        meaning: {
          context: 'Al inicio de su obra, Freud asociaba la «libido» (energía afectivo-sexual) solo con el interés por otras personas u «objetos». Aquí corrige esa idea tras observar cómo la atención afectiva puede replegarse hacia uno mismo.',
          plain: 'Gracias a la observación clínica y al estudio de la primera infancia, el psicoanálisis vio que la libido también vuelve al propio yo (introversión). De ahí concluye primero que el yo es el reservorio original de la libido y, por tanto, un objeto amoroso más —de hecho, el más importante—.',
          glossary: [
            { term: 'Libido', def: 'En Freud, energía psíquica vinculada a los impulsos afectivos y sexuales.' },
            { term: 'Introversión de la libido', def: 'Retiro del interés libidinal desde objetos externos hacia la propia persona o yo.' },
            { term: 'Narcisista', def: 'Calificativo de la libido cuando permanece invertida en el propio yo en lugar de dirigirse hacia afuera.' }
          ]
        },
        annotatedHtml: 'Nuestros conocimientos progresaron considerablemente cuando el psicoanálisis pudo observar más de cerca el yo psicológico, que al principio no le era conocido más qué como una instancia represora, censora y capacitada para la constitución de dispositivos protectores y formaciones reaccionales. Espíritus críticos y de penetrante mirada habían indicado ya hace tiempo el error en que se incurría limitando el concepto de la libido a la energía del instinto sexual dirigido hacia el objeto. Más olvidaron comunicar de dónde procedía su mejor conocimiento y no supieron derivar de él nada útil para el análisis. <span class="hl hl-premisa">Un prudente y reflexivo progreso demostró a la observación psicoanalítica cuán regularmente es retirada la libido del objeto y vuelta hacia el yo (introversión). Estudiando el desarrollo de la libido del niño en su fase más temprana,</span> <span class="hl hl-mid">llegamos al conocimiento de que el yo es el verdadero y primitivo depósito de la libido, la cual parte luego de él para llegar hasta el objeto.</span> <span class="hl hl-conc">El yo pasó, <span class="hl hl-conn">por tanto</span>, a ocupar un puesto entre los objetos sexuales y fue reconocido en el acto como el más significativo de ellos.</span> Cuando la libido permanecía así en el yo, se la denominó narcisista.',
        highlightNote: 'Celeste = observaciones sobre introversión y fase infantil; Morado = paso intermedio («el yo es el verdadero y primitivo depósito…»); Amarillo = «por tanto»; Rojo = conclusión principal (el yo como objeto sexual más significativo).',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) ¿La conclusión debería ser necesaria o sólo probable?',
          'c) ¿Cuáles son los casos singulares que fungen de premisas?',
          'd) ¿La conclusión habla de la totalidad de los casos o sólo de una gran mayoría?'
        ],
        checks: [
          {
            question: '1. ¿Qué frase introduce el conector «por tanto» hacia el cierre del pasaje?',
            options: [
              { label: '«El yo pasó… a ocupar un puesto entre los objetos sexuales y fue reconocido… como el más significativo de ellos».', correct: true, feedback: '¡Exacto! Parte del reconocimiento previo de que el yo es el depósito primitivo de la libido para concluir su lugar central.' },
              { label: '«Cuando la libido permanecía así en el yo, se la denominó narcisista».', correct: false, feedback: 'Esa oración solo introduce un nombre técnico («narcisista») para ese fenómeno.' }
            ]
          },
          {
            question: '2. ¿Presenta el texto pacientes individuales enumerados o un tamaño de muestra definido?',
            options: [
              { label: 'Sí, cita 24 niños y adultos observados.', correct: false, feedback: 'Eso pasaba en el prototipo de Ardila y Bunge sobre Vaughan (p. 17), no aquí. Aquí no se individualizan sujetos ni cantidades.' },
              { label: 'No; invoca observaciones clínicas y estudio infantil en términos generales, sin detallar personas ni selección muestral.', correct: true, feedback: '¡Correcto! Por eso la conclusión es revisable/probable dentro del análisis psicoanalítico, sin inventar cifras.' }
            ]
          }
        ],
        hints: [
          'Distingue el trasfondo histórico del comienzo del párrafo (lo que se ignoraba antes) del núcleo probatorio (observación de la introversión + estudio del niño).',
          'Nota que «llegamos al conocimiento de que el yo es el verdadero depósito» sirve ya como tesis intermedia que empuja a «por tanto».'
        ],
        logicMap: 'Premisas (introversión observada + desarrollo infantil temprano) ──▶ [yo = depósito primitivo] ──[por tanto]──▶ Conclusión (yo = objeto sexual más significativo)',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): observación psicoanalítica de cómo regularmente la libido retorna al yo (introversión) y estudio de su fase infantil más temprana. Conclusión (rojo): el yo es el depósito primitivo de la libido y, por tanto («por tanto»), ocupa un puesto entre los objetos sexuales como el más significativo de ellos.' },
          { inciso: 'b)', text: 'Solo probable / teóricamente revisable: depende de observaciones clínicas interpretadas dentro de una teoría; no es lógicamente necesaria.' },
          { inciso: 'c)', text: 'Casos mencionados: observaciones sobre introversión y desarrollo infantil temprano, pero sin individualizar personas, cantidades ni procedimiento de selección (no inventar una muestra).' },
          { inciso: 'd)', text: 'Alcance: presenta una caracterización general de la dinámica del yo y la libido, sin restringirse expresamente a «la mayoría» ni reportar porcentaje poblacional.' }
        ],
        caveat: 'Regla anti-invención: si el autor no dice cuántos niños observó, tu solución debe indicar honestamente que no se especifican sujetos ni muestra cuantificada.'
      },
      {
        id: 'c3-e3',
        numLabel: 'Tetratlón III · Ej. 3',
        title: 'Fromm: conocimiento objetivo y esencia en el amor',
        page: 'p. 19',
        citation: 'Fromm, Erich, La condición humana actual, Paidós, Barcelona, 1989, p. 106.',
        warnBadge: 'Fragmento conceptual y cauteloso',
        meaning: {
          context: 'Fromm explica cómo la psicología sana contribuye al amor verdadero no mediante teorías abstractas sobre desconocidos, sino ayudando a mirar sin autoengaño a quien amamos.',
          plain: 'Muchas veces amamos una fantasía idealizada que proyectamos sobre el otro, no a la persona real. Conocernos y conocerla objetivamente disuelve esas ilusiones deformadas y abre —«tal vez»— la puerta a comprender profundamente su esencia a través del amor.',
          glossary: [
            { term: 'Conocer objetivamente', def: 'Percibir a la persona real con sus luces y límites, más allá de proyecciones o ilusiones propias.' },
            { term: '«Puede» y «tal vez»', def: 'Marcadores modales de posibilidad y cautela: indican que el autor NO está haciendo una afirmación absoluta ni matemática.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-mid">El conocimiento psicológico puede ser una condición para lograr el conocimiento total en el acto de amor.</span> <span class="hl hl-premisa">Debo conocer a la otra persona y a mí mismo objetivamente para poder ver su realidad, o, más bien, para poder superar las ilusiones, la imagen irracionalmente deformada que tengo de él. Si conozco a un ser humano tal como es, o si en verdad sé lo que no es,</span> <span class="hl hl-conn">entonces</span> <span class="hl hl-conc">podré conocerlo tal vez en su esencia última, mediante el acto de amor</span>.',
        highlightNote: 'Morado = tesis inicial de alcance posible; Celeste = razones (conocer objetivamente para disolver ilusiones); Amarillo = «entonces»; Rojo = cierre prudente («podré conocerlo tal vez…»).',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) ¿La conclusión debería ser necesaria o sólo probable?',
          'c) ¿Cuáles son los casos singulares que fungen de premisas?',
          'd) ¿La conclusión habla de la totalidad de los casos o sólo de una gran mayoría?'
        ],
        checks: [
          {
            question: '1. ¿Qué tono de fuerza lógica imprimen las palabras «puede» y «tal vez» en el texto?',
            options: [
              { label: 'Necesidad matemática absoluta e infalible.', correct: false, feedback: '«Puede» y «tal vez» expresan exactamente lo contrario: posibilidad abierta y cautela.' },
              { label: 'Posibilidad y cautela (conclusión no necesaria ni medida estadísticamente).', correct: true, feedback: '¡Exacto! El propio Fromm modera lo que concluye con «tal vez».' }
            ]
          },
          {
            question: '2. ¿Existen «casos singulares observados» en este pasaje o es una reflexión conceptual?',
            options: [
              { label: 'Es una reflexión conceptual general: «la otra persona» designa un término genérico, no un sujeto individual observado en una muestra.', correct: true, feedback: '¡Correcto! Reconocer esto demuestra lectura crítica real en vez de forzar el molde estadístico donde no aplica.' },
              { label: 'Sí, narra la historia de un paciente concreto llamado «él».', correct: false, feedback: '«Él» retoma gramaticalmente a «la otra persona» en abstracto, no a un estudio de caso individual.' }
            ]
          }
        ],
        hints: [
          'Nota que la oración 1 ya anuncia la tesis que la última oración vuelve a formular tras «Si conozco… entonces…».',
          'En los incisos c) y d), explica claramente por qué este fragmento no encaja como generalización estadística de muestras.'
        ],
        logicMap: 'Premisas (superar imagen deformada con conocimiento objetivo propio y del otro) ──[entonces]──▶ Conclusión posible ("podré conocerlo tal vez en su esencia mediante el amor")',
        solutionSteps: [
          { inciso: 'a)', text: 'Tesis inicial: el conocimiento psicológico puede ser condición para lograr conocimiento total en el amor. Premisas (celeste): necesito conocer objetivamente al otro y a mí mismo para superar ilusiones deformadas. Conclusión (rojo): «entonces podré conocerlo tal vez en su esencia última, mediante el acto de amor».' },
          { inciso: 'b)', text: 'No es necesaria ni tiene probabilidad medida estadísticamente: «puede» y «tal vez» la formulan como posibilidad cautelosa.' },
          { inciso: 'c)', text: 'No hay casos singulares narrados ni muestra empírica; «la otra persona» refiere de modo general a cualquier ser humano.' },
          { inciso: 'd)', text: 'Plantea una posibilidad relacional general, sin aportar evidencia para elegir empíricamente entre «todos» y «la mayoría».' }
        ],
        caveat: 'Aclaración docente (Solucionario Clase 3): La estructura del texto es conceptual y condicional, no un muestreo inductivo clásico. Señalarlo con fundamento vale más que inventar casos.'
      },
      {
        id: 'c3-e4',
        numLabel: 'Tetratlón III · Ej. 4',
        title: 'Fromm: explicaciones parciales frente al análisis integral',
        page: 'p. 19',
        citation: 'Fromm, Erich, Psicoanálisis de la sociedad contemporánea, FCE, México, 1964, pp. 224-225.',
        meaning: {
          context: 'Fromm analiza por qué distintos autores del siglo XIX y XX proponían explicaciones rivales sobre la crisis y el sufrimiento humano moderno.',
          plain: 'Unos culpaban solo a la falta de democracia política; otros (marxistas), solo a la explotación económica; otros (Tolstoi, Burckhardt), solo a la decadencia moral; y Freud, solo a la represión instintiva. Fromm concluye que cualquier teoría que aísle un único factor excluyendo a los demás se vuelve desequilibrada y errónea; la verdadera tarea es estudiar cómo se influyen mutuamente.',
          glossary: [
            { term: 'Enajenación', def: 'Sentimiento de desconexión o pérdida de control sobre la propia vida, el trabajo o el sentido humano.' },
            { term: 'Sufragio universal', def: 'Derecho de toda la ciudadanía adulta a votar sin restricciones de riqueza o clase.' },
            { term: 'Análisis desequilibrado', def: 'Explicación unilateral o reduccionista que toma una sola parte de la realidad por el todo.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Aunque en sus comienzos el siglo XIX propendía a ver las causas de todos los males en la falta de libertad política, y especialmente en la del sufragio universal, los socialistas, y especialmente los marxistas, subrayaban la significación de los factores económicos. Creían que la enajenación del hombre era consecuencia de su papel como objeto de explotación y uso. Pensadores como Tolstoi y Burckhardt, por otra parte, señalaban el empobrecimiento espiritual y moral como causa de la decadencia del hombre occidental; Freud pensaba que el conflicto del hombre moderno era la excesiva represión de sus impulsos instintivos y las manifestaciones neuróticas resultantes.</span> Pero <span class="hl hl-conc">toda explicación que analice un solo sector con exclusión de los demás carece de equilibrio y, <span class="hl hl-conn">por lo tanto</span>, es errónea.</span> <span class="hl hl-mid">Las explicaciones socioeconómicas, espirituales y psicológicas miran el mismo fenómeno desde puntos de vista diferentes, y la verdadera tarea de un análisis teórico es ver cómo esos diferentes aspectos se relacionan entre sí y cómo actúan los unos en los otros.</span>',
        highlightNote: 'Celeste = repaso de cuatro enfoques parciales (político, económico, espiritual, psicoanalítico); Amarillo = «por lo tanto»; Rojo = conclusión crítica universal; Morado = propuesta integradora de cierre.',
        consignas: [
          'a) Resaltas en el fragmento con celeste las premisas y con rojo la conclusión.',
          'b) ¿La conclusión debería ser necesaria o sólo probable?',
          'c) ¿Cuáles son los casos singulares que fungen de premisas?',
          'd) ¿La conclusión habla de la totalidad de los casos o sólo de una gran mayoría?'
        ],
        checks: [
          {
            question: '1. ¿Qué sostiene exactamente la conclusión introducida después del «Pero» y «por lo tanto»?',
            options: [
              { label: 'Que Freud tenía razón sobre los impulsos instintivos frente a Marx.', correct: false, feedback: 'Freud es mencionado precisamente como otro de los enfoques unilaterales cuando se excluye a los demás sectores.' },
              { label: 'Que toda explicación unilateral que excluye los demás sectores carece de equilibrio y es errónea, debiendo estudiarse cómo interactúan todos.', correct: true, feedback: '¡Exacto! Integra la crítica al reduccionismo con la tarea de estudiar sus influencias mutuas.' }
            ]
          },
          {
            question: '2. ¿Qué alcance tiene la frase «toda explicación que analice un solo sector…» y cómo se respalda?',
            options: [
              { label: 'La frase se formula con alcance universal («toda explicación»), apoyándose en 4 ejemplos históricos de teorías, no en un recuento de todos los autores posibles.', correct: true, feedback: '¡Brillante distinción! Diferenciar la pretensión universal de la frase respecto del apoyo conceptual/ejemplar es clave.' },
              { label: 'Habla solo de una minoría estadística medida en encuesta.', correct: false, feedback: '«Toda explicación» es universal, aunque tampoco hay encuesta estadística.' }
            ]
          }
        ],
        hints: [
          'Fíjate en la palabra «Pero» seguida de «toda explicación que analice un solo sector…»: ahí gira el párrafo desde la exposición histórica hacia la evaluación crítica de Fromm.',
          'Cuidado con enumerar los 4 ejemplos teóricos (político, marxismo, Tolstoi/Burckhardt, Freud) como si fueran 4 pacientes individuales.'
        ],
        logicMap: 'Premisas (4 enfoques históricos parciales: político, económico, espiritual, freudiano) ──[Pero … por lo tanto]──▶ Conclusión crítica ("toda explicación unilateral es errónea") + Tarea ("ver cómo interactúan")',
        solutionSteps: [
          { inciso: 'a)', text: 'Premisas (celeste): las cuatro explicaciones parciales citadas (política/sufragio, económica/marxista, espiritual/Tolstoi-Burckhardt y represión/Freud). Conclusión (rojo + propuesta final): toda explicación que analiza un solo sector excluyendo los demás carece de equilibrio y, «por lo tanto», es errónea; la verdadera tarea es estudiar cómo se relacionan e influyen entre sí.' },
          { inciso: 'b)', text: 'Evaluación teórica argumentada (no es demostración de necesidad por muestreo ni probabilidad estadística numérica).' },
          { inciso: 'c)', text: 'Casos citados: los cuatro enfoques o corrientes teóricas mencionadas como ejemplos doctrinales, no una muestra de individuos observados.' },
          { inciso: 'd)', text: 'Alcance: la crítica tiene alcance universal («toda explicación que analice un solo sector…»); el texto no afirma «la mayoría» ni prueba esa universalidad mediante recuento exhaustivo.' }
        ],
        caveat: 'Distingue claramente la conclusión crítica («es errónea») de la propuesta metodológica («ver cómo se relacionan entre sí»). Ambas articulan la tesis final de Fromm.'
      }
    ]
  },

  /* =========================================================
     CAPÍTULO IV — RAZONAMIENTO POR ANALOGÍA (TETRATLÓN IV, pp. 22–23)
     ========================================================= */
  {
    id: 'cap4',
    roman: 'IV',
    title: 'Capítulo IV · Razonamiento por Analogía',
    pages: 'pp. 22–23',
    subtitle: 'Tetratlón IV (4 ejercicios) · Origen, destino, atributos observados y propiedad inferida probablemente',
    summary: 'La analogía argumentativa compara dos o más objetos o casos (origen y destino) con varios atributos semejantes ya conocidos para inferir con probabilidad que el destino comparte además otro atributo observado en el origen.',
    keyRule: 'Regla de oro del capítulo: separa rigurosamente (1) los atributos observados/presupuestos que van en las PREMISAS de (2) el nuevo atributo todavía inferido que aparece solo en la CONCLUSIÓN. No confundas metáfora literaria (solo ilustra) con argumento analógico (extrae conclusión probable).',
    exercises: [
      {
        id: 'c4-e1',
        numLabel: 'Tetratlón IV · Ej. 1',
        title: 'Charles Darwin: humanos, monos y sensibilidad nerviosa',
        page: 'p. 22',
        citation: 'Darwin, Charles. El Origen del Hombre, Mercurio, Lima, 1978, p. 8.',
        warnBadge: 'No confundir rasgo observado con rasgo inferido',
        meaning: {
          context: 'En El origen del hombre, Darwin reúne observaciones naturalistas (entre ellas las de Alfred Brehm sobre mandriles) para mostrar continuidad biológica y evolutiva entre el ser humano y otros primates.',
          plain: 'Darwin describe cómo muchos monos disfrutan café, té, tabaco y alcohol, cómo se embriagan haciendo muecas y cómo al día siguiente sufren una resaca idéntica a la nuestra (cabeza entre las manos, rechazo al vino/cerveza y antojo de jugo de limón). De esa semejanza de conductas deduce probablemente que sus nervios gustativos y su sistema nervioso reaccionan como los humanos.',
          glossary: [
            { term: 'Bebidas espirituosas', def: 'Expresión clásica para referirse a licores o bebidas alcohólicas destiladas.' },
            { term: 'Mandriles', def: 'Especie africana de primates cercopitécidos de gran tamaño citados por Brehm.' },
            { term: '«Prueban» (en Darwin)', def: 'Aquí no equivale a certeza matemática ni disección anatómica directa, sino a apoyo comparativo probable.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">Muchas especies de monos tienen un pronunciado gusto por el té, el café y las bebidas espirituosas; fuman también el tabaco con placer, como he tenido ocasión de observar yo mismo. Brehm asegura que los habitantes del África del Norte oriental cazan los mandriles poniendo, en los lugares que frecuentan, vasos conteniendo una cerveza fuerte, con la que se embriagan. Ha observado algunos de estos animales cautivos, en estado de embriaguez, y da un relato curioso de las extrañas gesticulaciones a que se entregan. Al día siguiente parecen encontrarse sombríos y de mal humor, cogiéndose la cabeza entre las manos y presentando una expresión lastimera; se apartan con disgusto cuando se les ofrece cerveza o vino, y sólo apetecen jugo de limón.</span> <span class="hl hl-conc">Estos hechos, poco importantes, prueban, <span class="hl hl-conn">por consiguiente</span>, cuán semejantes son los nervios del gusto en el hombre y los monos, y cuán parecidamente puede ser afectado el sistema nervioso de ambos.</span>',
        highlightNote: 'Celeste = relatos de conducta observada (consumo, embriaguez, resaca) presupuestos como paralelos al humano; Amarillo = «por consiguiente»; Rojo = conclusión inferida sobre nervios del gusto y sistema nervioso.',
        consignas: [
          'a) ¿Cuántos y cuáles son los objetos comparados?',
          'b) ¿Cuántos y cuáles son los atributos comparados?',
          'c) Resalta con verde las premisas de partida para el razonamiento analógico.',
          'd) Resalta con verde la conclusión del razonamiento analógico.'
        ],
        checks: [
          {
            question: '1. ¿Qué papel lógico cumple la «semejanza de los nervios del gusto y del sistema nervioso» en este texto?',
            options: [
              { label: 'Es una observación anatómica hecha al microscopio antes de empezar el razonamiento.', correct: false, feedback: '¡Cuidado! El texto solo observa conductas ante café, tabaco y cerveza; no realiza ninguna disección.' },
              { label: 'Es la propiedad INFERIDA en la conclusión a partir de las semejanzas conductuales observadas.', correct: true, feedback: '¡Exacto! Separar lo observado en conducta de lo inferido en anatomía es la clave de este ejercicio.' }
            ]
          },
          {
            question: '2. ¿Cuáles son las dos clases u «objetos» comparados por Darwin?',
            options: [
              { label: 'Los monos (incluidos los mandriles) y el ser humano.', correct: true, feedback: '¡Correcto! El libro menciona mandriles como parte del conjunto de los monos frente al ser humano.' },
              { label: 'El café, el tabaco, la cerveza y el jugo de limón.', correct: false, feedback: 'Esas son las sustancias empleadas para observar los gustos y reacciones, no los organismos comparados.' }
            ]
          }
        ],
        hints: [
          'Agrupa los atributos conductuales en familias claras (consumo de estimulantes, embriaguez, resaca/rechazo al alcohol) para no confundir sustancias con rasgos fisiológicos.',
          'Localiza «Estos hechos, poco importantes, prueban, por consiguiente…»: ahí termina el relato de casos y empieza la inferencia analógica.'
        ],
        logicMap: 'Monos + Humanos comparten conducta [gusto té/café/tabaco/alcohol, embriaguez, resaca y preferencia por limón] ──[por consiguiente]──▶ Inferencia probable: nervios del gusto y sistema nervioso semejantes',
        solutionSteps: [
          { inciso: 'a)', text: 'Objetos comparados (2 clases): los monos (mencionando mandriles como caso) y los seres humanos (no se da un número cerrado de individuos).' },
          { inciso: 'b)', text: 'Atributos observados/presupuestos (3 familias): (1) gusto/consumo de té, café, tabaco y alcohol; (2) embriaguez con gesticulaciones; (3) malestar al día siguiente («resaca»: actitud sombría, cabeza entre manos, rechazo al alcohol y apetencia por jugo de limón). (Ojo: la semejanza de nervios y sistema nervioso es lo inferido, no un atributo observado).' },
          { inciso: 'c)', text: 'Premisas: desde «Muchas especies de monos tienen un pronunciado gusto…» hasta «…y sólo apetecen jugo de limón» (junto con el presupuesto comparativo implícito de reacciones equivalentes en humanos).' },
          { inciso: 'd)', text: 'Conclusión: «Estos hechos, poco importantes, prueban, por consiguiente, cuán semejantes son los nervios del gusto en el hombre y los monos, y cuán parecidamente puede ser afectado el sistema nervioso de ambos».' }
        ],
        caveat: 'Precisión crítica: que Darwin escriba «prueban» refleja estilo narrativo histórico; el fragmento sostiene una analogía conductual probable, no una demostración fisiológica de identidad completa.'
      },
      {
        id: 'c4-e2',
        numLabel: 'Tetratlón IV · Ej. 2',
        title: 'Howard Gardner: canto de las aves y sistemas simbólicos',
        page: 'p. 22',
        citation: 'Gardner, Howard. Las Inteligencias Múltiples, FCE, México, 1999, p. 81.',
        meaning: {
          context: 'Howard Gardner investiga cómo los seres humanos dominan destrezas culturales complejas (lenguaje, música, matemática) sin partir de cero biológicamente.',
          plain: 'En muchas aves, aprender a cantar no es ni puro instinto rígido ni puro aprendizaje en blanco: requiere predisposición cerebral combinada con práctica exploratoria y escucha del ambiente. Gardner propone que, de modo análogo, algunos principios descubiertos allí podrían iluminar algún día cómo los humanos aprendemos sistemas simbólicos culturales.',
          glossary: [
            { term: 'Interjuego', def: 'Interacción dinámica mutua entre varios factores (lo innato del cerebro + la práctica + el entorno).' },
            { term: 'Sistemas simbólicos culturales', def: 'Lenguaje hablado/escrito, notación musical, símbolos matemáticos y códigos sociales aprendidos en cultura.' },
            { term: 'Hipótesis heurística', def: 'Idea prometedora que orienta futuras investigaciones, formulada con prudencia («algún día», «algunos»).' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">El aprendizaje de los cantos de las aves aporta un modelo intrigante de la forma en que los organismos llegan a dominar una clase muy particular de habilidad por medio del interjuego de la estimulación ambiental, práctica exploratoria y una predisposición a desarrollar determinadas estructuras del sistema nervioso.</span> <span class="hl hl-conc">Considero, <span class="hl hl-conn">en consecuencia</span>, que algún día podrán llegar a aplicarse algunos de los principios involucrados en el aprendizaje del canto de aves a los procesos con los cuales los organismos superiores (incluyendo a los seres humanos) llegan a dominar los sistemas cognoscitivos y simbólicos de su propio ambiente cultural</span>.',
        highlightNote: 'Celeste = modelo de origen (canto de aves + 3 ejes de desarrollo); Amarillo = «en consecuencia»; Rojo = conclusión prospectiva cauta sobre sistemas simbólicos humanos.',
        consignas: [
          'a) ¿Cuántos y cuáles son los objetos comparados?',
          'b) ¿Cuántos y cuáles son los atributos comparados?',
          'c) Resalta con verde las premisas de partida para el razonamiento analógico.',
          'd) Resalta con verde la conclusión del razonamiento analógico.'
        ],
        checks: [
          {
            question: '1. ¿Cuáles son los dos dominios comparados por Gardner?',
            options: [
              { label: 'El aprendizaje del canto de las aves (origen) y el dominio de sistemas cognoscitivos/simbólicos culturales en organismos superiores y humanos (destino).', correct: true, feedback: '¡Exacto! Compara dos procesos de adquisición de habilidades complejas.' },
              { label: 'El canto de las aves y la teoría evolutiva de Darwin.', correct: false, feedback: 'Gardner no menciona a Darwin aquí; proyecta el modelo aviario hacia sistemas simbólicos humanos.' }
            ]
          },
          {
            question: '2. ¿Por qué esta conclusión analógica es particularmente cautelosa y académicamente sólida?',
            options: [
              { label: 'Porque afirma que hablar castellano es idéntico biológicamente a piar.', correct: false, feedback: 'Nunca afirma identidad total; eso sería exagerar una analogía.' },
              { label: 'Porque usa matizadores («algún día», «podrán», «algunos de los principios») evitando exagerar el alcance.', correct: true, feedback: '¡Correcto! Reconoce el carácter probable y heurístico de la comparación.' }
            ]
          }
        ],
        hints: [
          'La primera oración contiene íntegro el modelo de origen y sus 3 ejes de desarrollo.',
          'La segunda oración empieza con «Considero, en consecuencia…»: ahí se traslada la analogía hacia los organismos superiores y el ser humano.'
        ],
        logicMap: 'Origen (canto de aves: estimulación ambiental + práctica exploratoria + predisposición nerviosa) ──[en consecuencia]──▶ Destino (algún día principios aplicables a sistemas simbólicos humanos)',
        solutionSteps: [
          { inciso: 'a)', text: 'Objetos comparados (2 dominios/procesos): (1) el aprendizaje del canto en las aves (origen) y (2) el dominio de sistemas cognoscitivos y simbólicos culturales en organismos superiores, incluidos los seres humanos (destino).' },
          { inciso: 'b)', text: 'Atributos o ejes del modelo (3 factores): (1) estimulación ambiental, (2) práctica exploratoria y (3) predisposición a desarrollar ciertas estructuras del sistema nervioso.' },
          { inciso: 'c)', text: 'Premisas: primera oración completa («El aprendizaje de los cantos de las aves aporta un modelo… del sistema nervioso.»).' },
          { inciso: 'd)', text: 'Conclusión: «Considero, en consecuencia, que algún día podrán llegar a aplicarse algunos de los principios involucrados… de su propio ambiente cultural».' }
        ],
        caveat: 'No confundir analogía funcional con identidad: proyectar principios de aprendizaje no equivale a afirmar que el lenguaje humano funcione igual que el canto de un pájaro.'
      },
      {
        id: 'c4-e3',
        numLabel: 'Tetratlón IV · Ej. 3',
        title: 'Carl Jung: física de la energía y procesos psíquicos',
        page: 'p. 23',
        citation: 'Jung, C. G., Recuerdos, sueños, pensamientos, Seix Barral, Buenos Aires, 2002, pp. 247-248.',
        meaning: {
          context: 'Mientras Freud tendía a concebir la libido principalmente en clave sexual, Jung propuso ampliar el concepto de energía psíquica inspirándose en cómo la física trata distintas manifestaciones bajo una misma idea de energía.',
          plain: 'En física, la luz, el calor y la electricidad parecen cosas distintas, pero se unifican bajo el concepto de «energía» (que varía en intensidad). Jung aplica la misma idea a la mente humana: en vez de pelear si el impulso base es solo sexo, hambre o poder, propone ver los impulsos humanos como distintas manifestaciones de una energía psíquica común.',
          glossary: [
            { term: 'Energética general', def: 'Marco unificador de la física del s. XIX-XX que estudia transformaciones e intensidades de energía por encima de formas particulares.' },
            { term: 'Valores de intensidad', def: 'Magnitudes graduables («en más o menos») en lugar de simples etiquetas fijas de todo o nada.' }
          ]
        },
        annotatedHtml: '<span class="hl hl-premisa">También en la física se habla de energía y sus modos de manifestarse, como la electricidad, la luz, el calor, etc. Lo mismo sucede en psicología. También se trata aquí en primer lugar de energía (es decir de valores de intensidad, en más o menos), y sus maneras de manifestarse pueden ser muy diversas.</span> <span class="hl hl-mid">A través de la concepción energética de la libido surge una cierta unificación de las concepciones, mientras que en el trasfondo se hallan las cuestiones en controversia frecuente acerca de la naturaleza de la libido —si es sexualidad, fuerza, hambre u otra cosa. Mi objetivo era realizar una unificación, también en psicología, como se expresa en ciencias naturales bajo la forma de una energética general. […]</span> <span class="hl hl-conc">Consideraba, por ejemplo, los impulsos humanos como manifestaciones de procesos energéticos y, <span class="hl hl-conn">por lo tanto</span>, fuerzas análogas al calor, la luz, etc.</span>',
        highlightNote: 'Celeste = paralelismo explícito entre física y psicología (intensidad y diversidad de manifestaciones); Morado = contexto de unificación teórica; Amarillo = «por lo tanto»; Rojo = conclusión analógica sobre los impulsos humanos.',
        consignas: [
          'a) ¿Cuántos y cuáles son los objetos comparados?',
          'b) ¿Cuántos y cuáles son los atributos comparados?',
          'c) Resalta con verde las premisas de partida para el razonamiento analógico.',
          'd) Resalta con verde la conclusión del razonamiento analógico.'
        ],
        checks: [
          {
            question: '1. ¿Qué dos propiedades principales comparte, según Jung, el ámbito físico con el psicológico en las premisas?',
            options: [
              { label: 'Variación de intensidad («en más o menos») y diversidad de modos de manifestarse (como calor/luz frente a sexualidad/hambre).', correct: true, feedback: '¡Correcto! Esas son las dos correspondencias centrales que motivan la unificación conceptual.' },
              { label: 'Que las emociones humanas se miden exactamente en voltios y grados Celsius.', correct: false, feedback: 'Eso confundiría una analogía conceptual con identidad física de unidades de medida.' }
            ]
          },
          {
            question: '2. ¿Qué advierte el análisis crítico frente a este tipo de analogía psicológica?',
            options: [
              { label: 'Que concebir los impulsos por analogía con la energía no prueba que «energía psíquica» sea una magnitud física real ni permite importar leyes físicas sin evidencia propia.', correct: true, feedback: '¡Exacto! Las analogías conceptuales inspiran modelos, pero exigen definiciones y pruebas empíricas propias en psicología.' },
              { label: 'Que demuestra por deducción las leyes de la termodinámica aplicadas a la mente.', correct: false, feedback: 'Al contrario: la analogía nunca deduce ni demuestra leyes físicas dentro de otra disciplina.' }
            ]
          }
        ],
        hints: [
          'Fíjate en la frase «Lo mismo sucede en psicología»: ahí queda explícita la comparación entre los dos ámbitos.',
          'Si agregas «el propósito de unificación bajo un concepto general» como tercer rasgo, aclara que se apoya en los dos anteriores.'
        ],
        logicMap: 'Física (energía = intensidad + formas diversas: luz/calor) ◀══▶ Psicología (impulsos/libido) ──[por lo tanto]──▶ Conclusión: impulsos como fuerzas energéticas análogas',
        solutionSteps: [
          { inciso: 'a)', text: 'Objetos comparados (2 ámbitos): los fenómenos o procesos energéticos en la física y los procesos psíquicos en la psicología (libido e impulsos humanos).' },
          { inciso: 'b)', text: 'Atributos comparados: (1) presencia de energía entendida como valores de intensidad («en más o menos»); (2) diversidad de modos de manifestación (electricidad/luz/calor en física frente a sexualidad/fuerza/hambre en psicología). Puede añadirse (3) la posibilidad de unificación teórica bajo una «energética general».' },
          { inciso: 'c)', text: 'Premisas: desde «También en la física se habla de energía…» hasta «…bajo la forma de una energética general» (resaltando la base física y el paralelismo inicial de los modos de manifestación).' },
          { inciso: 'd)', text: 'Conclusión: «Consideraba, por ejemplo, los impulsos humanos como manifestaciones de procesos energéticos y, por lo tanto, fuerzas análogas al calor, la luz, etc.».' }
        ],
        caveat: 'Límite metodológico: una analogía conceptual entre psicología y física no convierte a los afectos en energía física medible ni autoriza a trasladar fórmulas físicas sin validación empírica independiente.'
      },
      {
        id: 'c4-e4',
        numLabel: 'Tetratlón IV · Ej. 4',
        title: 'Albert Bandura: predicción sobre otro niño (experimento del muñeco Bobo)',
        page: 'p. 23',
        citation: 'Salazar et al., Pensamiento Lógico-5, p. 23 · Respaldo empírico verificado: Bandura, Ross & Ross (1961), DOI: 10.1037/h0045925.',
        warnBadge: 'Enlace del libro caído · Ficha verificada',
        meaning: {
          context: 'El libro impreso remitía a un enlace antiguo de YouTube actualmente no disponible (no se puede asumir su contenido exacto sin inventarlo). Por rigor académico (Solucionario Clase 6), resolvemos usando una ficha verificada del estudio clásico de Albert Bandura, Dorothea Ross y Sheila Ross (1961) sobre aprendizaje por observación.',
          plain: 'En ese experimento histórico, niños preescolares observaron a un adulto tratar agresivamente (o no agresivamente) a un muñeco inflable «Bobo», y luego fueron llevados solos a una sala de juegos sin el adulto. Quienes vieron violencia imitaron significativamente más conductas agresivas. La analogía nos pide pensar: si repetimos exactamente esas condiciones con otro niño preescolar nuevo, ¿qué podemos esperar?',
          glossary: [
            { term: 'Aprendizaje vicario / por modelado', def: 'Adquirir conductas nuevas observando a otra persona (modelo) y las consecuencias de sus actos.' },
            { term: 'Grupo de control', def: 'Grupo de comparación que no recibe la exposición experimental (sin modelo) para medir si el efecto se debe realmente al experimento.' },
            { term: 'Tendencia grupal vs. determinismo', def: 'Que un grupo muestre mayor promedio de imitación hace probable la respuesta en un nuevo caso similar, pero NO la vuelve inevitable.' }
          ]
        },
        annotatedHtml: 'Observa el experimento del psicólogo canadiense Albert Bandura sobre el aprendizaje de la agresividad por parte de los niños en el siguiente sitio web: http://www.youtube.com/watch?v=uMwOexrV6fM<br><br>Ahora bien, las características de nuestro razonamiento analógico, <span class="hl hl-premisa">al realizar el experimento con otro niño</span>, sería el siguiente: <span class="hl hl-conc">[Escenario analógico guiado: si el nuevo niño comparte edad preescolar, exposición al modelo agresivo y sala de juego posterior sin el modelo, entonces es probable que imite conductas agresivas observadas]</span>.',
        highlightNote: 'Dado que la cita original solo plantea la instrucción y un enlace vencido, el análisis compara a los niños observados en Bandura et al. (1961) (origen) con el nuevo niño hipotético en situación análoga (destino).',
        supportCardHtml: '<strong>Ficha empírica verificada — Bandura, Ross y Ross (1961):</strong> Participaron <strong>72 niños en edad preescolar</strong> (36 niños y 36 niñas). Se compararon exposición a un modelo adulto agresivo (física y verbalmente ante el muñeco), un modelo no agresivo y un grupo de control sin modelo. Al pasar luego a otra sala sin el adulto, quienes observaron el modelo agresivo mostraron significativamente mayor imitación agresiva (<a href="https://doi.org/10.1037/h0045925" target="_blank" rel="noopener noreferrer">DOI: 10.1037/h0045925</a>).',
        consignas: [
          'a) ¿Cuántos y cuáles son los objetos comparados?',
          'b) ¿Cuántos y cuáles son los atributos comparados?',
          'c) Redacta/resalta las premisas de partida del razonamiento analógico.',
          'd) Redacta/resalta la conclusión del razonamiento analógico.'
        ],
        checks: [
          {
            question: '1. ¿Qué error típico hay que evitar al señalar los «objetos comparados» (origen y destino)?',
            options: [
              { label: 'Confundir al modelo adulto con el niño que observa; el origen son los niños observados en el estudio y el destino es el nuevo niño.', correct: true, feedback: '¡Exacto! Predecimos la conducta de un niño a partir de otros niños en condiciones similares, no comparando al adulto con el niño.' },
              { label: 'Comparar el video de YouTube contra el muñeco Bobo.', correct: false, feedback: 'Son elementos del diseño o soporte, no los sujetos cuya respuesta comparamos.' }
            ]
          },
          {
            question: '2. ¿Cómo debe formularse la conclusión analógica sobre el nuevo niño?',
            options: [
              { label: '«Con total seguridad y sin excepción, el nuevo niño golpeará exactamente igual al muñeco».', correct: false, feedback: 'Eso convierte una tendencia estadística/analógica probable en determinismo absoluto, lo cual es inválido.' },
              { label: '«Es probable que el nuevo niño también imite algunas conductas agresivas observadas del modelo».', correct: true, feedback: '¡Perfecto! Conserva la cautela probabilística propia de la analogía y de los datos de Bandura et al. (1961).' }
            ]
          }
        ],
        hints: [
          'Asegúrate de no incluir la «imitación agresiva futura» dentro de las semejanzas YA observadas del nuevo niño: ¡eso es justo lo que todavía no hemos visto y vamos a inferir!',
          'En condiciones pertinentes incluye: edad preescolar, exposición al modelo adulto agresivo y oportunidad posterior de jugar en un ambiente similar.'
        ],
        logicMap: 'Origen (niños de Bandura 1961: preescolares + vieron modelo agresivo + sala sin modelo ──▶ imitaron) + Destino (nuevo niño con esas 3 condiciones) ──▶ Conclusión probable (nuevo niño probablemente imitará conductas agresivas)',
        solutionSteps: [
          { inciso: 'a)', text: 'Objetos comparados: los niños participantes en el estudio original (casos de origen) y el nuevo niño del experimento replicado (caso de destino).' },
          { inciso: 'b)', text: 'Atributos compartidos observados/planteados: (1) etapa de desarrollo preescolar; (2) exposición a un modelo adulto con conducta agresiva; (3) oportunidad posterior de juego en ausencia del modelo. (La conducta imitativa del nuevo niño es la propiedad todavía inferida).' },
          { inciso: 'c)', text: 'Premisas: P1: Los niños del estudio original mostraron mayor imitación agresiva tras ver al modelo agresivo. P2: El nuevo niño comparte etapa preescolar, exposición comparable y situación de juego posterior.' },
          { inciso: 'd)', text: 'Conclusión: Es probable que el nuevo niño también imite alguna conducta agresiva observada (expectativa revisable, no certeza determinista).' }
        ],
        caveat: 'Transparencia metodológica: al no estar accesible el video original en YouTube, no se deben inventar escenas del enlace roto; nos apoyamos en los datos publicados y verificables de Bandura et al. (1961).'
      }
    ]
  }
);
