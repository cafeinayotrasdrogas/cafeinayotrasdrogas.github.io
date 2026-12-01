/*
  Datos de la temática Filosofía («Pienso, luego café.»).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = autor y época. "titulo" = la idea en una frase.
  - "revision": "pendiente" muestra el aviso de dato de muestra.
*/
window.DOSIS = {
  tema: "filosofía",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "René Descartes · 1637",
      titulo: "«Pienso, luego existo» se escribió primero en francés",
      texto: [
        "Descartes decidió dudar de todo lo que pudiera ponerse en duda: los sentidos, el mundo, incluso las matemáticas. Lo único que resistía era que, mientras dudaba, él estaba pensando.",
        "La frase apareció por primera vez en francés, «je pense, donc je suis», en el Discurso del método (1637). La versión latina «cogito, ergo sum» llegó después, en los Principios de la filosofía (1644)."
      ],
      fuentes: [
        "R. Descartes, Discurso del método (1637), cuarta parte.",
        "R. Descartes, Principia philosophiae (1644), I, 7."
      ],
      nota: "En las Meditaciones (1641), su obra más conocida sobre la duda, la fórmula exacta no aparece: allí escribe «ego sum, ego existo» («yo soy, yo existo»).",
      revision: "pendiente"
    },
    {
      cultura: "Sócrates · Atenas, 399 a. C.",
      titulo: "Sócrates nunca dijo «Solo sé que no sé nada»",
      texto: [
        "En la Apología de Platón, Sócrates cuenta que el oráculo de Delfos dijo que nadie era más sabio que él. Para entenderlo, interrogó a quienes pasaban por sabios.",
        "Su conclusión fue más modesta que la frase famosa: él no sabía nada valioso, pero al menos no creía saberlo, y en eso les sacaba ventaja."
      ],
      fuentes: ["Platón, Apología de Sócrates, 21a–23b (el pasaje clave es 21d)."],
      nota: "«Solo sé que no sé nada» es una paráfrasis posterior; la fórmula literal no está en Platón. Y Sócrates no escribió nada: lo conocemos por Platón, Jenofonte y otros.",
      revision: "pendiente"
    },
    {
      cultura: "Zhuangzi · China, siglo IV a. C.",
      titulo: "¿Zhuangzi soñó con una mariposa, o una mariposa sueña que es Zhuangzi?",
      texto: [
        "Zhuangzi soñó que era una mariposa que revoloteaba feliz, sin saber que era Zhuangzi. Al despertar, no tenía claro si era un hombre que había soñado ser mariposa o una mariposa que soñaba ser hombre.",
        "El texto no lo resuelve: termina hablando de «la transformación de las cosas». Dos mil años antes de Descartes, la pregunta de cómo distinguir el sueño de la vigilia ya estaba planteada."
      ],
      fuentes: ["Zhuangzi, capítulo 2, «Qiwulun» («Sobre la igualdad de las cosas»), pasaje final."],
      nota: "El libro que lleva su nombre es una compilación: los especialistas atribuyen al propio Zhuangzi sobre todo los siete primeros capítulos, entre ellos este.",
      revision: "pendiente"
    },
    {
      cultura: "Plutarco · siglo I d. C.",
      titulo: "Si cambias todas las tablas de un barco, ¿sigue siendo el mismo barco?",
      texto: [
        "Plutarco cuenta que los atenienses conservaron durante siglos el barco de Teseo, sustituyendo cada tabla podrida por una nueva. Los filósofos lo usaban como ejemplo de discusión: unos decían que seguía siendo el mismo barco y otros que no.",
        "Thomas Hobbes le añadió una vuelta más: si alguien guarda las tablas viejas y monta con ellas otro barco, ¿cuál de los dos es el de Teseo?"
      ],
      fuentes: [
        "Plutarco, Vida de Teseo, 23, 1.",
        "T. Hobbes, De corpore (1655), parte II, cap. 11, § 7."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Guillermo de Ockham · siglo XIV",
      titulo: "La «navaja de Ockham» no está escrita así en Ockham",
      texto: [
        "La navaja de Ockham aconseja no suponer más cosas de las necesarias para explicar algo. Se suele citar como «entia non sunt multiplicanda praeter necessitatem».",
        "Esa frase no aparece en sus obras. Ockham escribió formulaciones parecidas, como «numquam ponenda est pluralitas sine necessitate» («nunca hay que suponer pluralidad sin necesidad»). La versión famosa se documenta en el siglo XVII, en el teólogo irlandés John Punch."
      ],
      fuentes: [
        "Guillermo de Ockham, Comentario a las Sentencias, I, dist. 27, q. 2.",
        "Stanford Encyclopedia of Philosophy, «William of Ockham», sección sobre la navaja."
      ],
      nota: "El nombre de «navaja» también es muy posterior a Ockham. La idea, además, no es exclusiva suya: aparece antes en Aristóteles y en otros escolásticos.",
      revision: "pendiente"
    },
    {
      cultura: "David Hume · 1748",
      titulo: "Que el sol haya salido siempre no prueba que salga mañana",
      texto: [
        "Hume señaló que todo lo que sabemos por experiencia se apoya en suponer que el futuro se parecerá al pasado. Y esa suposición no se puede demostrar sin dar vueltas en círculo: solo se apoya, otra vez, en la experiencia.",
        "Su conclusión no fue dejar de fiarse de la experiencia, sino reconocer que lo hacemos por costumbre, no porque la razón lo garantice. Es el llamado problema de la inducción."
      ],
      fuentes: [
        "D. Hume, Investigación sobre el entendimiento humano (1748), sección IV.",
        "D. Hume, Tratado de la naturaleza humana (1739), libro I, parte III."
      ],
      nota: "El ejemplo del sol aparece en la sección IV de la Investigación: que el sol no salga mañana no implica ninguna contradicción.",
      revision: "pendiente"
    },
    {
      cultura: "Auguste Rodin · 1880",
      titulo: "El Pensador no nació como filósofo, sino como poeta",
      texto: [
        "La escultura que inspira esta taza la concibió Rodin hacia 1880 para lo alto de La puerta del infierno, un gran portal basado en la Divina comedia. Representaba a Dante contemplando su obra.",
        "Al principio se llamó «El poeta». El nombre de «El pensador» se lo pusieron después, y Rodin la amplió como obra independiente a principios del siglo XX."
      ],
      fuentes: [
        "Musée Rodin, ficha de «Le Penseur» (musee-rodin.fr).",
        "National Gallery of Art (Washington), ficha de «The Thinker (Le Penseur)»."
      ],
      nota: "Según el Musée Rodin, el nuevo nombre se atribuye a los fundidores, que notaron su parecido con «El pensador» de Miguel Ángel. Ese detalle no lo he podido confirmar en una segunda fuente.",
      revision: "pendiente"
    },
    {
      cultura: "Platón · siglo IV a. C.",
      titulo: "En la caverna de Platón, el que sale es el que parece loco",
      texto: [
        "Platón imagina prisioneros encadenados que solo ven sombras proyectadas en una pared y creen que son la realidad. Uno se libera, sale y ve el mundo iluminado por el sol.",
        "El detalle que suele olvidarse es el final: cuando vuelve a contarlo, sus ojos ya no se hacen a la oscuridad, los demás se ríen de él y, dice Platón, si pudieran lo matarían."
      ],
      fuentes: ["Platón, República, libro VII, 514a–517a."],
      nota: "Ese final suele leerse como una alusión a la condena de Sócrates, aunque Platón no lo dice explícitamente.",
      revision: "pendiente"
    },
    {
      cultura: "Edmund Gettier · 1963",
      titulo: "Un artículo de tres páginas puso en duda qué es saber",
      texto: [
        "Desde Platón se aceptaba a menudo que saber algo es tener una creencia verdadera y justificada. En 1963, Edmund Gettier publicó un artículo de unas tres páginas con dos contraejemplos.",
        "En ellos alguien cree algo verdadero, con buenas razones, pero acierta por casualidad. Casi nadie diría que eso es saber. Desde entonces, los «casos Gettier» son un tema central de la teoría del conocimiento."
      ],
      fuentes: ["E. Gettier, «Is Justified True Belief Knowledge?», Analysis 23 (6), 1963, pp. 121–123."],
      nota: "La definición de saber como «creencia verdadera justificada» suele remontarse al Teeteto de Platón, pero allí se discute y acaba rechazada.",
      revision: "pendiente"
    },
    {
      cultura: "Michel de Montaigne · siglo XVI",
      titulo: "El lema de Montaigne era una pregunta: «¿Qué sé yo?»",
      texto: [
        "Montaigne adoptó como divisa la pregunta «Que sais-je?», acompañada de una balanza: la imagen de un juicio que se queda en equilibrio, sin inclinarse.",
        "Lo explica en su ensayo más largo, la «Apología de Raimundo Sabunde», donde defiende el escepticismo de los antiguos pirrónicos frente a la confianza en la razón."
      ],
      fuentes: [
        "M. de Montaigne, Ensayos, libro II, cap. 12, «Apología de Raimundo Sabunde».",
        "Cambridge University Library, exposición sobre Montaigne, «Sebond and scepticism»."
      ],
      nota: "Se suele fechar la medalla con la balanza en 1576, pero no he podido confirmar el año en una fuente primaria.",
      revision: "pendiente"
    },
    {
      cultura: "Zenón de Elea · siglo V a. C.",
      titulo: "Según Zenón, Aquiles nunca alcanza a la tortuga",
      texto: [
        "Aquiles da ventaja a una tortuga. Cuando llega a donde estaba la tortuga, ella ya ha avanzado un poco; cuando llega a ese nuevo punto, ha avanzado otro poco, y así sin fin.",
        "Zenón no creía que Aquiles perdiera: quería mostrar que nuestras ideas sobre el movimiento y el infinito eran contradictorias. La respuesta matemática habitual, que una suma de infinitos tramos puede dar una distancia finita, llegó muchos siglos después."
      ],
      fuentes: ["Aristóteles, Física, VI, 9, 239b14–29."],
      nota: "El libro de Zenón se perdió. Conocemos sus paradojas sobre todo por Aristóteles, que las resume para rebatirlas.",
      revision: "pendiente"
    },
    {
      cultura: "Philippa Foot · 1967",
      titulo: "El famoso dilema del tranvía apareció casi de pasada",
      texto: [
        "Un tranvía sin frenos va a atropellar a cinco personas; si el conductor cambia de vía, matará a una. La filósofa británica Philippa Foot lo planteó en 1967 como un ejemplo más, en un artículo sobre el aborto y la doctrina del doble efecto.",
        "El nombre de «problema del tranvía» se lo dio Judith Jarvis Thomson en 1976, y fue ella quien añadió variantes como la de empujar a alguien desde un puente."
      ],
      fuentes: [
        "P. Foot, «The Problem of Abortion and the Doctrine of the Double Effect», Oxford Review 5, 1967.",
        "J. J. Thomson, «Killing, Letting Die, and the Trolley Problem», The Monist 59, 1976.",
        "J. J. Thomson, «The Trolley Problem», Yale Law Journal 94, 1985."
      ],
      nota: "La variante del puente (el «hombre gordo») suele citarse a partir del artículo de Thomson de 1985.",
      revision: "pendiente"
    }
  ]
};
