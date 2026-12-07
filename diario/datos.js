/*
  Diario para conocerte: una propuesta de escritura cada día.
  - "inicio": día en que se muestra la propuesta 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar (30 propuestas = un mes).
  - "cultura" = tipo de propuesta y tiempo orientativo.
  - Las propuestas basadas en una técnica, un estudio o un autor llevan su
    origen en "nota" y la referencia en "fuentes". Las demás son propias.
  - "revision": "revisado" = referencia cotejada con el artículo o la fuente;
    "pendiente" = citada sin cotejar aún con una edición concreta (muestra aviso).
*/
window.DOSIS = {
  tema: "diario",
  inicio: "2026-12-07",
  muestra: true,
  datos: [
    {
      cultura: "Cerrar el día · 10 minutos",
      titulo: "Tres cosas que hoy salieron bien",
      texto: [
        "Escribe tres cosas que hoy salieron bien. Pueden ser grandes o diminutas: un café a tiempo, una conversación, algo que por fin terminaste.",
        "Al lado de cada una, escribe por qué crees que pasó. Qué pusiste tú, qué pusieron otros, qué fue suerte. Esa segunda parte es la que importa."
      ],
      nota: "Es el ejercicio «tres cosas buenas» de Martin Seligman y su equipo. En su estudio, voluntarios por internet lo hicieron cada noche durante una semana y, de media, se sentían algo más felices y con menos síntomas depresivos hasta seis meses después; mejoraron más quienes siguieron haciéndolo por su cuenta. Es un estudio con voluntarios: no es una promesa.",
      fuentes: [
        "M. E. P. Seligman, T. A. Steen, N. Park y C. Peterson, «Positive psychology progress: Empirical validation of interventions», American Psychologist 60 (5), 410-421 (2005). doi:10.1037/0003-066X.60.5.410"
      ],
      revision: "revisado"
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "Lo que crees saber de ti",
      texto: [
        "Escribe tres frases que «sabes» de ti: «soy impaciente», «no se me dan bien los números», «yo no soy de pedir ayuda».",
        "Para cada una: ¿desde cuándo lo crees? ¿Quién te lo dijo primero? ¿Cuándo fue la última vez que se cumplió, y cuándo la última que no?"
      ],
      nota: "«Conócete a ti mismo» (γνῶθι σεαυτόν) estaba inscrito en el templo de Apolo en Delfos, según Pausanias, y Platón lo cita en el Protágoras como una de las máximas de los sabios.",
      fuentes: [
        "Pausanias, Descripción de Grecia, libro X, 24, 1.",
        "Platón, Protágoras, 343b."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Escritura libre · 15 minutos",
      titulo: "Lo que llevas tiempo sin contar",
      texto: [
        "Escribe durante quince minutos seguidos sobre algo que te importa de verdad y que no sueles contar. Lo que pasó y, sobre todo, lo que sentiste entonces y lo que sientes ahora.",
        "No corrijas, no releas mientras escribes, no cuides la letra. Nadie más va a leerlo."
      ],
      nota: "Es la «escritura expresiva» de James Pennebaker. En su primer estudio (1986), 46 universitarios escribieron 15 minutos durante cuatro días seguidos. Quienes escribieron sobre una experiencia difícil y sus emociones dijeron tener menos problemas de salud meses después, aunque justo al terminar se sentían peor. Un metaanálisis posterior encontró un efecto medio pequeño. Si el tema te desborda, para: esto no sustituye a una terapia.",
      fuentes: [
        "J. W. Pennebaker y S. K. Beall, «Confronting a traumatic event: Toward an understanding of inhibition and disease», Journal of Abnormal Psychology 95 (3), 274-281 (1986).",
        "J. Frattaroli, «Experimental disclosure and its moderators: A meta-analysis», Psychological Bulletin 132 (6), 823-865 (2006)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Mirar dentro · 5 minutos",
      titulo: "Una lista rápida de cosas pequeñas que te gustan",
      texto: [
        "Pon cinco minutos en el reloj y escribe sin parar cosas pequeñas que te gustan. Olores, sonidos, comidas, horas del día, gestos de otra gente. Intenta llegar a veinte.",
        "Al final, rodea las que hace más de un mes que no te das."
      ]
    },
    {
      cultura: "Tu historia · 15 minutos",
      titulo: "El punto más alto",
      texto: [
        "Piensa en un momento de tu vida que recuerdes como uno de los mejores. Descríbelo como una escena: dónde estabas, con quién, qué pasó, qué pensabas y qué sentías.",
        "Después: ¿por qué crees que se te quedó grabado? ¿Qué dice ese momento de quién eras, o de quién eres?"
      ],
      nota: "Es una de las «escenas clave» de la Entrevista de la Historia de Vida del psicólogo Dan McAdams, que estudia cómo construimos nuestra identidad contándonos nuestra vida como un relato.",
      fuentes: [
        "D. P. McAdams, «The Life Story Interview – II», Foley Center for the Study of Lives, Northwestern University (revisión de 2007)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Las personas · 10 minutos",
      titulo: "Las personas que te han hecho",
      texto: [
        "Elige tres personas que te han hecho ser como eres, para bien o para regular.",
        "De cada una, no escribas lo que te enseñó en general: busca un gesto, una frase o una escena concreta. ¿Qué haces hoy que viene de ahí?"
      ]
    },
    {
      cultura: "Por la mañana · 10 minutos",
      titulo: "¿Qué bien haré hoy?",
      texto: [
        "Escribe una cosa buena que quieres hacer hoy. Para ti, para alguien cercano o para un desconocido. Que sea concreta y que quepa en el día.",
        "Esta noche, vuelve a la página y contesta a la pregunta de vuelta: ¿qué bien he hecho hoy?"
      ],
      nota: "En su Autobiografía, Benjamin Franklin cuenta que se organizaba el día con un horario que empezaba con la pregunta «What good shall I do this day?» y terminaba, tras «examinar el día», con «What good have I done to-day?».",
      fuentes: [
        "B. Franklin, Autobiografía (escrita entre 1771 y 1790), segunda parte, el plan de orden del día. Texto en inglés: Standard Ebooks, «The Autobiography of Benjamin Franklin»."
      ],
      revision: "revisado"
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "Ponle a lo que sientes el nombre exacto",
      texto: [
        "Piensa en cómo te has sentido hoy y busca la palabra precisa. No «bien» ni «mal»: ¿alivio, nostalgia, frustración, vergüenza, ternura, celos, cansancio, orgullo?",
        "Escribe la emoción, dónde la notas en el cuerpo y qué la despertó. Si hay más de una a la vez, nómbralas todas."
      ],
      nota: "En un experimento de Matthew Lieberman y su equipo, 30 personas en un escáner veían caras con emociones. Elegir la palabra de la emoción («enfado», «miedo») redujo la actividad de la amígdala más que elegir un nombre de chico o de chica. Es un experimento de laboratorio con fotos, no un estudio sobre diarios: sugiere, no demuestra, que nombrar lo que sientes ayuda.",
      fuentes: [
        "M. D. Lieberman, N. I. Eisenberger, M. J. Crockett, S. M. Tom, J. H. Pfeifer y B. M. Way, «Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli», Psychological Science 18 (5), 421-428 (2007)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Lo que valoras · 10 minutos",
      titulo: "Lo que envidias, como brújula",
      texto: [
        "Piensa en alguien a quien envidias un poco. Escribe qué tiene exactamente: no «su vida», sino el detalle.",
        "¿Lo quieres tú, o quieres lo que crees que trae (tiempo, calma, reconocimiento, libertad)? ¿Hay alguna forma pequeña de acercarte a eso sin ser esa persona?"
      ]
    },
    {
      cultura: "Hacia delante · 20 minutos",
      titulo: "Tu mejor yo posible",
      texto: [
        "Imagina tu vida dentro de unos años, si todo hubiera ido tan bien como razonablemente podía ir: te has esforzado y has conseguido lo que te importaba.",
        "Descríbela con detalle, como un día cualquiera: dónde te despiertas, con quién estás, a qué dedicas el tiempo. Al final, subraya una sola cosa que ya depende de ti."
      ],
      nota: "Es el ejercicio del «mejor yo posible» de Laura King. En su estudio, 81 universitarios escribieron 20 minutos durante cuatro días seguidos; escribir sobre sus metas resultó menos molesto que escribir sobre un trauma y se asoció con más bienestar semanas después.",
      fuentes: [
        "L. A. King, «The health benefits of writing about life goals», Personality and Social Psychology Bulletin 27 (7), 798-807 (2001)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Las personas · 10 minutos",
      titulo: "Una conversación pendiente",
      texto: [
        "¿Hay algo que llevas tiempo sin decirle a alguien? Un agradecimiento, una disculpa, un «esto me dolió», un «te echo de menos».",
        "Escríbelo aquí tal como lo dirías, sin filtros. No hace falta enviarlo. Después, pregúntate qué te frena y si eso sigue teniendo sentido."
      ]
    },
    {
      cultura: "Hacia ti · 15 minutos",
      titulo: "Una carta de alguien que te quiere bien",
      texto: [
        "Escribe algo de ti que te hace sentir que no estás a la altura: tu cuerpo, tu trabajo, cómo eres con los demás. Anota lo que sientes al pensarlo, tal cual.",
        "Ahora imagina a una amiga o un amigo que te conoce entero, con lo bueno y lo flojo, y te quiere sin condiciones. Escríbete una carta desde sus ojos sobre eso mismo. Guárdala y reléela más tarde, despacio."
      ],
      nota: "Es un ejercicio de la psicóloga Kristin Neff, investigadora de la autocompasión: tratarte con la misma comprensión que darías a alguien a quien quieres, sin dejar de ver lo que quieres cambiar.",
      fuentes: [
        { texto: "K. Neff, «Exercise 3: Exploring self-compassion through writing», self-compassion.org.", url: "https://self-compassion.org/exercises/exercise-3-exploring-self-compassion-through-writing" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cerrar el día · 10 minutos",
      titulo: "Lo que te ha dado energía, y lo que te la ha quitado",
      texto: [
        "Haz dos columnas con lo que ha pasado esta semana: a un lado, lo que te dejó con más energía de la que tenías; al otro, lo que te la chupó.",
        "Mira las listas un rato. ¿Hay algo que te sorprenda? ¿Qué pasaría si la semana que viene movieras una sola cosa de columna?"
      ]
    },
    {
      cultura: "Tu historia · 15 minutos",
      titulo: "El punto de giro",
      texto: [
        "Busca un momento en el que algo cambió en ti: una decisión, una conversación, una pérdida, un viaje. No hace falta que se notara por fuera.",
        "Cuéntalo como una escena. ¿Qué había antes y qué hubo después? ¿Lo viste como un giro en ese momento, o solo al mirar atrás?"
      ],
      nota: "Otra de las «escenas clave» de la Entrevista de la Historia de Vida de Dan McAdams, junto al punto más alto y el más bajo.",
      fuentes: [
        "D. P. McAdams, «The Life Story Interview – II», Foley Center for the Study of Lives, Northwestern University (revisión de 2007)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "Escríbete en tercera persona",
      texto: [
        "Piensa en algo que te preocupa ahora mismo. Escribe sobre ello usando tu nombre en lugar de «yo»: «Marta está nerviosa porque…».",
        "Sigue así un rato. ¿Qué le dirías a esa persona? ¿Qué ves desde ahí que no veías desde dentro?"
      ],
      nota: "Ethan Kross y su equipo vieron, en siete estudios con 585 personas, que hablarse a uno mismo con el propio nombre o en segunda o tercera persona, en vez de «yo», ayuda a tomar distancia: quienes lo hacían antes de hablar en público sentían menos angustia y le daban menos vueltas después.",
      fuentes: [
        "E. Kross et al., «Self-talk as a regulatory mechanism: How you do it matters», Journal of Personality and Social Psychology 106 (2), 304-324 (2014). doi:10.1037/a0035173"
      ],
      revision: "revisado"
    },
    {
      cultura: "Lo que valoras · 15 minutos",
      titulo: "Tus tres palabras",
      texto: [
        "Elige tres palabras que nombren lo que más te importa en la vida: libertad, cuidado, honestidad, belleza, calma, aprender…",
        "Para cada una, escribe un momento reciente en el que actuaste de acuerdo con ella y otro en el que no. ¿Qué pasó en el segundo?"
      ]
    },
    {
      cultura: "Por la mañana · 20 minutos",
      titulo: "Tres páginas sin pensar",
      texto: [
        "Nada más empezar el día, llena tres páginas a mano con lo que te pase por la cabeza, aunque sea «no sé qué escribir, tengo sueño».",
        "No es para releerlo ni para que quede bonito. Es para vaciar el ruido antes de empezar."
      ],
      nota: "Son las «páginas matutinas» de la escritora Julia Cameron, de su libro El camino del artista. Es la propuesta de una autora para desbloquear la creatividad, no un método evaluado en estudios científicos.",
      fuentes: [
        "J. Cameron, The Artist's Way (1992); en español, El camino del artista."
      ],
      revision: "revisado"
    },
    {
      cultura: "Tu historia · 10 minutos",
      titulo: "Carta a quien eras hace diez años",
      texto: [
        "Escríbele a la persona que eras hace diez años. Qué le contarías de cómo ha ido todo, qué le agradecerías, qué le pedirías que dejara de temer.",
        "Y una cosa que todavía no le contarías, porque tiene que descubrirla sola."
      ]
    },
    {
      cultura: "Hacia delante · 15 minutos",
      titulo: "Un deseo y su obstáculo",
      texto: [
        "Escribe un deseo para las próximas semanas que sea difícil pero posible. Imagina con detalle el mejor resultado.",
        "Ahora busca el obstáculo que más probablemente te lo impida, pero dentro de ti: una costumbre, un miedo, una excusa. Termina con un plan: «Si aparece [obstáculo], entonces haré [acción]»."
      ],
      nota: "Es el método WOOP (deseo, resultado, obstáculo, plan) de la psicóloga Gabriele Oettingen, que combina imaginar lo que quieres con mirar de frente lo que te frena.",
      fuentes: [
        "G. Oettingen, Rethinking Positive Thinking: Inside the New Science of Motivation (2014).",
        { texto: "WOOP, web oficial del método.", url: "https://woopmylife.org/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "Tu enfado de hoy",
      texto: [
        "Piensa en algo que te haya molestado hoy o esta semana, aunque sea una tontería.",
        "Debajo de un enfado suele haber algo que te importa: respeto, tiempo, justicia, que te tengan en cuenta. ¿Qué estaba protegiendo el tuyo?"
      ]
    },
    {
      cultura: "Hacia delante · 10 minutos",
      titulo: "Prepárate para el día",
      texto: [
        "¿Qué situación o qué persona de hoy sabes que te va a costar?",
        "Escribe cómo quieres responder tú, no cómo quieres que se comporten los demás. ¿Qué parte depende de ti y cuál no?"
      ],
      nota: "Marco Aurelio empezaba sus Meditaciones, cuadernos escritos para sí mismo, con un ejercicio parecido: al amanecer se recordaba que ese día se cruzaría con gente entrometida, ingrata o insolente, y que nada de eso podía dañar lo que dependía de él.",
      fuentes: [
        "Marco Aurelio, Meditaciones, libro II, 1."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Las personas · 10 minutos",
      titulo: "Cinco cosas que agradecer esta semana",
      texto: [
        "Escribe cinco cosas de esta semana por las que te sientas agradecida o agradecido. Cuanto más concretas, mejor: no «mi familia», sino «que mi hermano me llamara el martes».",
        "Elige una y escribe qué habría cambiado si no hubiera pasado."
      ],
      nota: "Robert Emmons y Michael McCullough pidieron a universitarios que anotaran cada semana hasta cinco cosas por las que estaban agradecidos, y compararon con otros que anotaban contrariedades o sucesos neutros. El grupo de la gratitud valoró mejor su vida en conjunto.",
      fuentes: [
        "R. A. Emmons y M. E. McCullough, «Counting blessings versus burdens: An experimental investigation of gratitude and subjective well-being in daily life», Journal of Personality and Social Psychology 84 (2), 377-389 (2003)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Lo que valoras · 10 minutos",
      titulo: "Una idea que has cambiado",
      texto: [
        "Escribe algo que antes creías con firmeza y ahora no: sobre la gente, sobre el trabajo, sobre ti.",
        "¿Qué te hizo cambiar: una persona, un hecho, el tiempo? ¿Hay alguna idea de las de ahora que sospeches que también cambiará?"
      ]
    },
    {
      cultura: "Tu historia · 15 minutos",
      titulo: "Los capítulos de tu libro",
      texto: [
        "Si tu vida fuera un libro, ¿en cuántos capítulos la dividirías? Ponle título a cada uno y una línea sobre de qué va.",
        "¿En qué capítulo estás ahora? ¿Cómo te gustaría que se titulara el siguiente?"
      ],
      nota: "Montaigne abrió sus Ensayos (1580) avisando al lector de que el tema del libro era él mismo: «je suis moi-même la matière de mon livre» («yo mismo soy la materia de mi libro»). Dividir la vida en capítulos es también la primera parte de la Entrevista de la Historia de Vida de Dan McAdams.",
      fuentes: [
        "M. de Montaigne, Ensayos, «Al lector» (1580).",
        "D. P. McAdams, «The Life Story Interview – II», Foley Center for the Study of Lives, Northwestern University (revisión de 2007)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "Lo que haces cuando nadie mira",
      texto: [
        "¿A qué dedicas el tiempo cuando no tienes que demostrar nada a nadie? Lo que eliges un domingo sin planes, lo que lees, lo que buscas en el móvil.",
        "¿Qué dice eso de lo que te gusta de verdad? ¿Cabe más de eso en tu semana?"
      ]
    },
    {
      cultura: "Tu historia · 15 minutos",
      titulo: "Un momento bajo, visto desde hoy",
      texto: [
        "Escoge un momento difícil que ya esté lo bastante lejos como para mirarlo con calma. No el peor: uno que puedas sostener hoy.",
        "Cuéntalo brevemente y luego escribe qué hiciste para salir, quién estuvo, y qué sabes ahora que entonces no sabías."
      ],
      nota: "El «punto más bajo» es otra escena clave de la Entrevista de la Historia de Vida de Dan McAdams. Si al escribir algo te remueve demasiado, déjalo: no hace falta llegar hasta el fondo hoy.",
      fuentes: [
        "D. P. McAdams, «The Life Story Interview – II», Foley Center for the Study of Lives, Northwestern University (revisión de 2007)."
      ],
      revision: "revisado"
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "Tu cuestionario",
      texto: [
        "Contesta rápido, sin pensarlo demasiado: tu idea de la felicidad; tu principal defecto; lo que más aprecias en tus amistades; dónde te gustaría vivir; el don que te gustaría tener.",
        "Guarda la página. Dentro de un año, contesta otra vez sin mirar y compara."
      ],
      nota: "Son preguntas del llamado «cuestionario Proust». No lo inventó Marcel Proust: era un juego de salón con álbumes de «confesiones» y él lo respondió dos veces, de adolescente y hacia los veinte años. Sus respuestas se conservaron y le dieron el nombre.",
      fuentes: [
        "Respuestas de Marcel Proust a dos álbumes de «confesiones», en la adolescencia y hacia los veinte años (fechas aproximadas)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Lo que valoras · 10 minutos",
      titulo: "Lo que ya no quieres cargar",
      texto: [
        "Escribe algo que llevas encima y ya no te sirve: una costumbre, una expectativa ajena, una idea de cómo «deberías» ser.",
        "¿Para qué te sirvió en su día? ¿Qué harías con el espacio que deja si lo soltaras?"
      ]
    },
    {
      cultura: "Mirar dentro · 10 minutos",
      titulo: "El lugar donde eres más tú",
      texto: [
        "Describe un sitio, real o recordado, donde te sientes más tú. Con los cinco sentidos: qué ves, qué suena, a qué huele, qué tocas, qué temperatura hace.",
        "¿Qué tiene ese lugar que no tienen los demás? ¿Puedes llevarte un poco de eso a tu día?"
      ]
    },
    {
      cultura: "Cerrar el día · 10 minutos",
      titulo: "El juicio de cada noche",
      texto: [
        "Repasa tu día de la mañana a la noche, sin prisa y sin dureza, como quien revisa las cuentas.",
        "¿Qué hiciste bien? ¿Qué harías de otra manera? ¿Qué te llevas para mañana?"
      ],
      nota: "Séneca cuenta en Sobre la ira que el filósofo Sextio se preguntaba cada noche qué mal suyo había curado ese día, a qué defecto se había resistido y en qué era mejor, y que él mismo, cuando apagaban la luz, repasaba su día entero.",
      fuentes: [
        "Séneca, Sobre la ira (De ira), libro III, 36."
      ],
      revision: "pendiente"
    }
  ]
};
