/*
  Datos de la temática Estudios curiosos (estudios científicos interesantes).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = disciplina y año de publicación.
  - "revision": "revisado" = cotejado con el resumen o el texto del artículo;
    "pendiente" = solo con fuentes secundarias (nota de prensa), muestra el aviso.
*/
window.DOSIS = {
  tema: "estudios",
  inicio: "2026-12-05",
  muestra: true,
  datos: [
    {
      cultura: "Física de fluidos · 2012",
      titulo: "Por qué se derrama el café cuando andas",
      texto: [
        "Hans Mayer y Rouslan Krechetnikov, de la Universidad de California en Santa Bárbara, grabaron a personas caminando con tazas de café a distintas velocidades y con distintos niveles de llenado, y analizaron el movimiento del líquido.",
        "Su conclusión es que el derrame sale de una combinación de tres cosas: el tamaño habitual de las tazas, las propiedades del café (un líquido muy poco viscoso) y la forma en que se mueve el cuerpo al andar, que hace que el café oscile dentro de la taza. El estudio ganó el Ig Nobel de Dinámica de Fluidos de 2012."
      ],
      nota: "En entrevistas, los autores señalaron que acelerar de golpe es peor que andar rápido a ritmo constante, y que una tapa o llenar un poco menos ayudan. Esos consejos no aparecen en el resumen del artículo.",
      fuentes: [
        "H. C. Mayer y R. Krechetnikov, «Walking with coffee: Why does it spill?», Physical Review E 85, 046117 (2012). doi:10.1103/PhysRevE.85.046117",
        "Improbable Research, ganadores del Ig Nobel 2012 (Dinámica de Fluidos)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Neurociencia · 2010",
      titulo: "Un salmón muerto «pensó» en un escáner cerebral",
      texto: [
        "Craig Bennett y su equipo metieron en un escáner de resonancia magnética funcional un salmón atlántico de unos 46 cm que, según el artículo, «no estaba vivo en el momento del escaneo». Le enseñaron 48 fotos de personas en situaciones sociales y le «pidieron» que dijera qué sentían.",
        "Analizando los datos sin corregir las comparaciones múltiples, aparecieron vóxeles «activos» en el cerebro del pez. Con la corrección estadística adecuada, no quedó ninguno. El experimento era una advertencia: al comparar miles de puntos a la vez, algunos salen significativos por pura casualidad."
      ],
      fuentes: [
        "C. M. Bennett, A. A. Baird, M. B. Miller y G. L. Wolford, «Neural Correlates of Interspecies Perspective Taking in the Post-Mortem Atlantic Salmon: An Argument For Proper Multiple Comparisons Correction», Journal of Serendipitous and Unexpected Results 1 (1), 1-5 (2010).",
        "Improbable Research, ganadores del Ig Nobel 2012 (Neurociencia)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Neurociencia · 2000",
      titulo: "Los taxistas de Londres tienen el hipocampo distinto",
      texto: [
        "Para conseguir la licencia, los taxistas de Londres tienen que memorizar miles de calles. Eleanor Maguire y su equipo, del University College de Londres, compararon resonancias de 16 taxistas con las de personas que no conducían taxis.",
        "Los taxistas tenían más volumen en la parte posterior del hipocampo, una zona ligada a la memoria espacial, y menos en la anterior. Además, cuantos más años llevaban al volante, mayor era el volumen posterior del hipocampo derecho."
      ],
      nota: "Es una correlación en 16 personas. El estudio sugiere que el cerebro adulto cambia con el uso, pero no lo demuestra por sí solo; trabajos posteriores del mismo grupo siguieron a aspirantes a taxista durante su formación.",
      fuentes: [
        "E. A. Maguire et al., «Navigation-related structural change in the hippocampi of taxi drivers», PNAS 97 (8), 4398-4403 (2000). doi:10.1073/pnas.070039597"
      ],
      revision: "revisado"
    },
    {
      cultura: "Comportamiento animal · 2013",
      titulo: "Los escarabajos peloteros se orientan con la Vía Láctea",
      texto: [
        "Un escarabajo pelotero que se lleva su bola de estiércol necesita alejarse en línea recta del montón, donde otros intentarán robársela. Marie Dacke y su equipo comprobaron que, de noche, lo consiguen bajo un cielo estrellado, pero no cuando está nublado.",
        "En el planetario de Johannesburgo se orientaron igual de bien con el cielo estrellado completo que mostrando solo la Vía Láctea. Es la primera prueba de que un animal usa la Vía Láctea para orientarse. Ganó el Ig Nobel de Biología y Astronomía de 2013."
      ],
      fuentes: [
        "M. Dacke, E. Baird, M. Byrne, C. H. Scholtz y E. J. Warrant, «Dung Beetles Use the Milky Way for Orientation», Current Biology 23 (4), 298-300 (2013). doi:10.1016/j.cub.2012.12.034",
        "Improbable Research, ganadores del Ig Nobel 2013 (Biología y Astronomía)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Biomecánica · 2021",
      titulo: "Los wombats hacen cacas cúbicas",
      texto: [
        "El wombat común deja unas 80 a 100 heces al día con forma casi cúbica, de unos 2,5 cm de ancho. Patricia Yang, David Hu y su equipo, del Instituto Tecnológico de Georgia, diseccionaron intestinos de wombat y midieron su rigidez para entender cómo lo hacen.",
        "Las esquinas se forman en el último tramo del intestino, más o menos el último 17 %. Allí la pared tiene franjas más rígidas y otras más blandas, y al contraerse moldean las heces, que además están bastante secas. Los wombats las dejan sobre piedras y troncos para marcar territorio, y la forma ayuda a que no rueden."
      ],
      nota: "Que el cubo sirva para que no ruede es la hipótesis más citada, pero no está demostrada.",
      fuentes: [
        "P. J. Yang et al., «Intestines of non-uniform stiffness mold the corners of wombat feces», Soft Matter 17 (3), 475-488 (2021). doi:10.1039/d0sm01230k"
      ],
      revision: "revisado"
    },
    {
      cultura: "Psicología · 1995",
      titulo: "Unas palomas aprendieron a distinguir a Monet de Picasso",
      texto: [
        "Shigeru Watanabe y su equipo entrenaron palomas a picotear según si la diapositiva era un cuadro de Monet o uno de Picasso.",
        "Después acertaban con cuadros de esos pintores que no habían visto nunca, y generalizaban: clasificaban a Cézanne y Renoir con Monet, y a Braque y Matisse con Picasso. Curiosamente, poner los Monet del revés las confundía; poner los Picasso del revés, no."
      ],
      fuentes: [
        "S. Watanabe, J. Sakamoto y M. Wakita, «Pigeons' discrimination of paintings by Monet and Picasso», Journal of the Experimental Analysis of Behavior 63 (2), 165-174 (1995). doi:10.1901/jeab.1995.63-165"
      ],
      revision: "revisado"
    },
    {
      cultura: "Psicología · 2009 y 2011",
      titulo: "Decir palabrotas ayuda a aguantar el dolor",
      texto: [
        "Richard Stephens, de la Universidad de Keele, pidió a estudiantes que metieran la mano en agua helada tanto tiempo como pudieran, una vez repitiendo una palabrota y otra repitiendo una palabra neutra. Con la palabrota aguantaron más, y el corazón se les aceleró.",
        "En la repetición de 2011, con 71 estudiantes, la diferencia media fue de unos 31 segundos más con la palabrota. El primer estudio ganó el Ig Nobel de la Paz de 2010."
      ],
      nota: "Aguantaban más tiempo, pero el dolor que decían sentir no bajó de forma significativa.",
      fuentes: [
        "R. Stephens, J. Atkins y A. Kingston, «Swearing as a response to pain», NeuroReport 20 (12), 1056-1060 (2009).",
        "R. Stephens y C. Umland, «Swearing as a Response to Pain: Effect of Daily Swearing Frequency», The Journal of Pain 12 (12), 1274-1281 (2011)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Tribología · 2012",
      titulo: "Medir lo que resbala una piel de plátano",
      texto: [
        "Kiyoshi Mabuchi y su equipo pusieron pieles de plátano bocabajo sobre un suelo de linóleo, las pisaron con un zapato y midieron la fricción con un sensor de fuerza.",
        "El coeficiente de fricción salió de unos 0,07, muy bajo, parecido al de superficies bien lubricadas. Al microscopio vieron que, al aplastarse, la piel suelta un gel de polisacáridos que hace de lubricante. Ganó el Ig Nobel de Física de 2014."
      ],
      fuentes: [
        "K. Mabuchi, K. Tanaka, D. Uchijima y R. Sakai, «Frictional Coefficient under Banana Skin», Tribology Online 7 (3), 147-151 (2012). doi:10.2474/trol.7.147"
      ],
      revision: "revisado"
    },
    {
      cultura: "Reología · 2014",
      titulo: "¿Los gatos son líquidos?",
      texto: [
        "Marc-Antoine Fardin, físico especialista en reología (cómo fluye y se deforma la materia), escribió un artículo medio en broma sobre una pregunta seria: si un líquido es algo que adopta la forma de su recipiente, ¿son líquidos los gatos que se acomodan en cuencos y cajas?",
        "Su respuesta: depende del tiempo que mires. En reología, que algo se comporte como sólido o como líquido depende de cuánto tarda en adaptarse comparado con el tiempo de observación (el número de Deborah). Un gato que tarda unos segundos en llenar un cuenco es «líquido» si lo miras un minuto. Ganó el Ig Nobel de Física de 2017."
      ],
      fuentes: [
        "M.-A. Fardin, «On the Rheology of Cats», Rheology Bulletin 83 (2), 16-17 y 30 (2014).",
        "M.-A. Fardin, «Answering the question that won me the Ig Nobel: Are cats liquid?», The Conversation / PBS NewsHour (2017)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Urología · 2016",
      titulo: "Una montaña rusa para expulsar piedras del riñón",
      texto: [
        "David Wartinger, urólogo, oyó a varios pacientes contar que habían expulsado una piedra del riñón después de subir a una montaña rusa de Disney. Con Marc Mitchell imprimió en 3D un riñón de silicona transparente, le metió orina y tres piedras reales, y se lo llevó en una mochila a la atracción Big Thunder Mountain Railroad.",
        "Tras 20 viajes, las piedras salieron en el 64 % de los casos sentándose atrás y en el 17 % sentándose delante. Ganaron el Ig Nobel de Medicina de 2018."
      ],
      nota: "Es un modelo de silicona, no un ensayo con pacientes. Nadie debería sustituir el tratamiento médico por una montaña rusa.",
      fuentes: [
        "M. A. Mitchell y D. D. Wartinger, «Validation of a Functional Pyelocalyceal Renal Model for the Evaluation of Renal Calculi Passage While Riding a Roller Coaster», Journal of the American Osteopathic Association 116, 647-652 (2016).",
        "American Osteopathic Association, nota de prensa del 26 de septiembre de 2016."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Etología · 2011",
      titulo: "A las tortugas no se les pega el bostezo",
      texto: [
        "Los bostezos se contagian entre personas y en algunos animales, y se discute si eso tiene que ver con la empatía o es un simple reflejo. Para probarlo, Anna Wilkinson y su equipo eligieron un animal poco social: la tortuga de patas rojas.",
        "Entrenaron a una tortuga para que bostezara al ver un cuadrado rojo y se la pusieron delante a otras. En tres experimentos, también con vídeos, las demás no bostezaron más de lo normal. Concluyeron que el contagio del bostezo no es un reflejo automático. Ganó el Ig Nobel de Fisiología de 2011."
      ],
      fuentes: [
        "A. Wilkinson, N. Sebanz, I. Mandl y L. Huber, «No evidence of contagious yawning in the red-footed tortoise Geochelone carbonaria», Current Zoology 57 (4), 477-484 (2011)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Ganadería · 2009",
      titulo: "Las vacas con nombre dan más leche",
      texto: [
        "Catherine Douglas (entonces Bertenshaw) y Peter Rowlinson, de la Universidad de Newcastle, encuestaron a 516 ganaderos de vacas lecheras del Reino Unido sobre cómo trataban a sus animales.",
        "El 46 % llamaba a sus vacas por su nombre, y en esas granjas la producción de leche era unos 258 litros mayor que en las demás. Ganaron el Ig Nobel de Veterinaria de 2009."
      ],
      nota: "Es una encuesta: muestra una asociación, no que el nombre en sí haga dar más leche. Lo más probable es que refleje un trato más atento a cada animal.",
      fuentes: [
        "C. Bertenshaw y P. Rowlinson, «Exploring Stock Managers' Perceptions of the Human-Animal Relationship on Dairy Farms», Anthrozoös 22 (1), 59-69 (2009). doi:10.2752/175303708X390473",
        "Universidad de Newcastle, nota de prensa «Names give cows a lotta bottle» (2009)."
      ],
      revision: "pendiente"
    }
  ]
};
