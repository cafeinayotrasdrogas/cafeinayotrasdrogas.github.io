/*
  Datos de la temática Sesgos cognitivos («Tu dosis diaria de autoengaño»).
  Cada dato cita el estudio original. Si un resultado se ha discutido o
  no se ha replicado bien, se dice en "nota".
*/
window.DOSIS = {
  tema: "autoengaño",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "Efecto dotación",
      titulo: "Tu taza vale más porque es tuya",
      texto: [
        "En un experimento clásico se regalaron tazas a la mitad de un grupo de estudiantes. A los que la tenían se les preguntó por cuánto la venderían, y a los demás, cuánto pagarían por ella.",
        "Los dueños pedían de media más del doble de lo que los compradores estaban dispuestos a pagar. Basta con poseer algo para valorarlo más."
      ],
      fuentes: ["D. Kahneman, J. L. Knetsch y R. H. Thaler, «Experimental Tests of the Endowment Effect and the Coase Theorem», Journal of Political Economy 98 (1990)."],
      revision: "pendiente"
    },
    {
      cultura: "Anclaje",
      titulo: "Una ruleta trucada cambia tus cálculos",
      texto: [
        "Tversky y Kahneman giraban delante de los participantes una rueda de la fortuna amañada para pararse en 10 o en 65. Después les pedían estimar el porcentaje de países africanos en la ONU.",
        "Quienes habían visto el 10 respondían de media un 25 %; quienes habían visto el 65, un 45 %. Un número claramente aleatorio arrastraba la respuesta."
      ],
      fuentes: ["A. Tversky y D. Kahneman, «Judgment under Uncertainty: Heuristics and Biases», Science 185 (1974)."],
      revision: "pendiente"
    },
    {
      cultura: "Ceguera por falta de atención",
      titulo: "El gorila que nadie vio",
      texto: [
        "Simons y Chabris pidieron a voluntarios que contaran los pases de un equipo en un vídeo de baloncesto. A mitad del vídeo, una persona disfrazada de gorila cruza la escena.",
        "Alrededor de la mitad de los participantes no vio al gorila. Cuando la atención está ocupada, lo inesperado puede pasar delante de los ojos sin registrarse."
      ],
      fuentes: ["D. J. Simons y C. F. Chabris, «Gorillas in our midst: sustained inattentional blindness for dynamic events», Perception 28 (1999)."],
      revision: "pendiente"
    },
    {
      cultura: "Sesgo de confirmación",
      titulo: "La regla del 2-4-6",
      texto: [
        "Peter Wason dio a sus participantes la serie 2-4-6 y les pidió descubrir la regla que la generaba proponiendo otras series. La regla era simplemente «tres números en orden creciente».",
        "La mayoría probaba series que encajaban con su hipótesis, como 8-10-12, en lugar de buscar ejemplos que pudieran desmentirla. Muchos anunciaban con seguridad una regla equivocada."
      ],
      fuentes: ["P. C. Wason, «On the failure to eliminate hypotheses in a conceptual task», Quarterly Journal of Experimental Psychology 12 (1960)."],
      revision: "pendiente"
    },
    {
      cultura: "Efecto marco",
      titulo: "Salvar a 200 o dejar morir a 400",
      texto: [
        "En el problema de la «enfermedad asiática», se pedía elegir entre dos planes ante una epidemia que mataría a 600 personas. Presentados como vidas salvadas, el 72 % prefería el plan seguro.",
        "Con las mismas cifras presentadas como muertes, el 78 % prefería el plan arriesgado. Las opciones eran idénticas; solo cambiaba cómo se contaban."
      ],
      fuentes: ["A. Tversky y D. Kahneman, «The Framing of Decisions and the Psychology of Choice», Science 211 (1981)."],
      revision: "pendiente"
    },
    {
      cultura: "Efecto Dunning-Kruger",
      titulo: "Los que menos saben se creen buenos",
      texto: [
        "Kruger y Dunning pusieron pruebas de lógica, gramática y humor a estudiantes y luego les pidieron estimar su resultado. Los del cuartil más bajo, que puntuaban de media en torno al percentil 12, creían estar alrededor del 62."
      ],
      fuentes: ["J. Kruger y D. Dunning, «Unskilled and unaware of it», Journal of Personality and Social Psychology 77 (1999)."],
      nota: "Parte del efecto podría ser un artefacto estadístico (regresión a la media y el hecho de que casi todos nos creemos por encima de la media). Se discute cuánto es psicología y cuánto matemáticas.",
      revision: "pendiente"
    },
    {
      cultura: "Efecto de verdad ilusoria",
      titulo: "Repetir algo lo hace parecer cierto",
      texto: [
        "En 1977, Hasher y sus colegas pidieron a voluntarios que valoraran si unas frases eran verdaderas, en tres sesiones separadas por semanas. Las frases que se repetían se juzgaban cada vez más ciertas, fueran verdaderas o falsas.",
        "Estudios posteriores encontraron el efecto incluso cuando la persona sabía la respuesta correcta."
      ],
      fuentes: [
        "L. Hasher, D. Goldstein y T. Toppino, «Frequency and the conference of referential validity», Journal of Verbal Learning and Verbal Behavior 16 (1977).",
        "L. K. Fazio et al., «Knowledge does not protect against illusory truth», Journal of Experimental Psychology: General 144 (2015)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Falacia de planificación",
      titulo: "Siempre tardamos más de lo previsto",
      texto: [
        "Se pidió a estudiantes que estimaran cuándo terminarían su trabajo de fin de carrera. De media calcularon unos 34 días, pero tardaron unos 56.",
        "Incluso su estimación para el «peor caso posible» se quedó corta para la mayoría."
      ],
      fuentes: ["R. Buehler, D. Griffin y M. Ross, «Exploring the ‘planning fallacy’», Journal of Personality and Social Psychology 67 (1994)."],
      revision: "pendiente"
    },
    {
      cultura: "Sesgo retrospectivo",
      titulo: "«Ya lo sabía»",
      texto: [
        "Baruch Fischhoff dio a varios grupos la descripción de un episodio histórico. A algunos les dijo cómo terminó, y a otros no.",
        "Los que conocían el desenlace lo consideraban mucho más probable de lo que lo estimaban los demás, y no se daban cuenta de que esa información les había influido."
      ],
      fuentes: ["B. Fischhoff, «Hindsight ≠ foresight», Journal of Experimental Psychology: Human Perception and Performance 1 (1975)."],
      revision: "pendiente"
    },
    {
      cultura: "Efecto espectador",
      titulo: "El humo que nadie quiso ver",
      texto: [
        "Latané y Darley llenaron poco a poco de humo una sala donde los participantes rellenaban un cuestionario. Estando solos, el 75 % salió a avisar.",
        "Con dos cómplices que fingían no inmutarse, solo lo hizo el 10 %. Ante la duda, miramos lo que hacen los demás."
      ],
      fuentes: ["B. Latané y J. M. Darley, «Group inhibition of bystander intervention in emergencies», Journal of Personality and Social Psychology 10 (1968)."],
      nota: "El caso de Kitty Genovese (1964), que suele contarse junto a este efecto, se exageró: el New York Times reconoció en 2016 que la cifra de 38 testigos impasibles no era exacta.",
      revision: "pendiente"
    },
    {
      cultura: "Falso consenso",
      titulo: "Creemos que los demás piensan como nosotros",
      texto: [
        "Lee Ross pidió a estudiantes que se pasearan por el campus con un cartel que decía «Eat at Joe's». Tanto los que aceptaban como los que se negaban creían que la mayoría haría lo mismo que ellos."
      ],
      fuentes: ["L. Ross, D. Greene y P. House, «The ‘false consensus effect’», Journal of Experimental Social Psychology 13 (1977)."],
      revision: "pendiente"
    },
    {
      cultura: "Punto ciego del sesgo",
      titulo: "Los sesgados son siempre los demás",
      texto: [
        "Pronin y sus colegas explicaron varios sesgos a sus participantes y les preguntaron cuánto los sufrían ellos y cuánto la persona media. Casi todos se veían menos sesgados que los demás.",
        "Saber que existen los sesgos no basta para notarlos en uno mismo. Por eso esta taza te da una dosis cada día."
      ],
      fuentes: ["E. Pronin, D. Y. Lin y L. Ross, «The Bias Blind Spot», Personality and Social Psychology Bulletin 28 (2002)."],
      revision: "pendiente"
    }
  ]
};
