/*
  Datos de la temática «Una pregunta para la mesa» (Tu dosis diaria de conversación).
  - "inicio": día en que se muestra la pregunta 1. Cada día avanza una y, al acabar, vuelve a empezar.
  - Son preguntas para compartir en grupo (sobremesa, desayuno con amigos o familia), no de
    introspección individual (eso está en /diario). Casi todas son nuestras y no llevan fuentes.
  - Las marcadas «De las 36 preguntas» vienen del estudio de Aron y colaboradores (1997),
    traducidas y adaptadas a un grupo; llevan la fuente y el número de la pregunta original.
  - "cultura" = tipo de pregunta; "texto" = cómo jugarla y una ronda extra para alargarla.
*/
(function () {
  var ARON = { texto: "Aron, Melinat, Aron, Vallone y Bator (1997), «The experimental generation of interpersonal closeness», Personality and Social Psychology Bulletin 23(4): 363–377. Lista completa en Greater Good in Action (UC Berkeley).", url: "https://ggia.berkeley.edu/practice/36_questions_for_increasing_closeness" };
  var DOI = { texto: "Artículo original (DOI 10.1177/0146167297234003).", url: "https://doi.org/10.1177/0146167297234003" };
  function aron(n) { return [ { texto: "Pregunta " + n + " de 36, traducida y adaptada por nosotros. " + ARON.texto, url: ARON.url }, DOI ]; }

window.DOSIS = {
  tema: "conversación",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Para romper el hielo",
      titulo: "¿Cuál es el mejor plato que habéis comido en vuestra vida, y dónde?",
      texto: [
        "Vale cualquier cosa: un restaurante caro, un bocadillo en una estación o la tortilla de una abuela. Lo interesante suele ser el «dónde» y el «con quién».",
        "Ronda extra: ¿qué plato pediríais como última comida si no pudierais repetir nunca más?"
      ]
    },
    {
      cultura: "De las 36 preguntas",
      titulo: "Si pudierais invitar a cenar a cualquier persona del mundo, viva o muerta, ¿a quién sentaríais a esta mesa?",
      texto: [
        "Es la primera de las 36 preguntas que el psicólogo Arthur Aron usó en 1997 para estudiar cómo se crea cercanía entre desconocidos. En grupo funciona aún mejor: cada invitado dice a quién traería y por qué.",
        "Ronda extra: ¿qué le preguntaríais nada más sentarse?"
      ],
      fuentes: aron(1)
    },
    {
      cultura: "Para reír",
      titulo: "¿Cuál es la habilidad más inútil que tenéis y de la que, en secreto, estáis orgullosos?",
      texto: [
        "Mover una sola ceja, saberse de memoria un anuncio de los noventa, abrir botellas con cualquier cosa… Si se puede demostrar en la mesa, mejor.",
        "Ronda extra: ¿qué habilidad igual de inútil os gustaría aprender?"
      ]
    },
    {
      cultura: "Para recordar",
      titulo: "¿Qué canción os devuelve al instante a un verano concreto?",
      texto: [
        "Decid el año, el sitio y quién estaba. Si hay un móvil a mano, que suene.",
        "Ronda extra: ¿qué canción de este año creéis que os recordará a hoy dentro de veinte?"
      ]
    },
    {
      cultura: "Para soñar",
      titulo: "Si mañana tuvierais un año sabático pagado, ¿qué haríais con él?",
      texto: [
        "La única regla: no vale contestar «descansar» y ya. ¿Dónde viviríais, qué aprenderíais, con quién?",
        "Ronda extra: ¿qué parte de ese plan se podría empezar este mes, aunque sea en pequeño?"
      ]
    },
    {
      cultura: "De las 36 preguntas",
      titulo: "¿Cómo sería para vosotros un día perfecto, de la mañana a la noche?",
      texto: [
        "Es la cuarta de las 36 preguntas de Aron. Contadlo con detalle: a qué hora os despertáis, qué desayunáis, con quién estáis.",
        "Ronda extra: ¿se parece en algo a un día normal vuestro? ¿En qué?"
      ],
      fuentes: aron(4)
    },
    {
      cultura: "Para ir más hondo",
      titulo: "¿Qué consejo os dieron una vez que entonces no entendisteis y ahora sí?",
      texto: [
        "Suele salir alguien de la familia, un profesor o un jefe. Contad quién os lo dijo y cuándo os cayó la ficha.",
        "Ronda extra: ¿qué consejo daríais vosotros que sospecháis que nadie entenderá hasta dentro de unos años?"
      ]
    },
    {
      cultura: "Para reír",
      titulo: "¿Cuál es la mentira más absurda que os creísteis de pequeños?",
      texto: [
        "Que si te tragas una semilla te crece un árbol en la tripa, que si pones una cara rara y cambia el viento se te queda así para siempre… Cada familia tiene las suyas.",
        "Ronda extra: ¿hasta qué edad os la creísteis?"
      ]
    },
    {
      cultura: "Para romper el hielo",
      titulo: "¿Qué tres cosas os llevaríais a una isla desierta, sabiendo que la comida y el agua ya están resueltas?",
      texto: [
        "Sin trampas: nada de «un barco» ni «un teléfono con batería infinita».",
        "Ronda extra: ¿a quién de esta mesa os llevaríais y para qué?"
      ]
    },
    {
      cultura: "De las 36 preguntas",
      titulo: "Si mañana os despertarais con una cualidad o habilidad nueva, ¿cuál elegiríais?",
      texto: [
        "Es la duodécima de las 36 preguntas de Aron. Puede ser algo práctico (hablar japonés) o algo de carácter (no tener miedo a decir que no).",
        "Ronda extra: ¿qué haríais con ella la primera semana?"
      ],
      fuentes: aron(12)
    },
    {
      cultura: "Para recordar",
      titulo: "¿Cuál fue vuestro primer trabajo, y qué aprendisteis de él que todavía usáis?",
      texto: [
        "Vale el de verano, el de canguro o el de repartir propaganda. Casi siempre hay una anécdota detrás.",
        "Ronda extra: ¿cuál fue el peor jefe o el mejor compañero de aquella época?"
      ]
    },
    {
      cultura: "Para soñar",
      titulo: "Si pudierais vivir un mes en cualquier época de la historia, ¿cuál elegiríais?",
      texto: [
        "Pensad también en lo práctico: sin anestesia, sin café en según qué siglos, sin calefacción…",
        "Ronda extra: ¿qué objeto de hoy os llevaríais para sobrevivir?"
      ]
    },
    {
      cultura: "Para ir más hondo",
      titulo: "¿Qué es algo que hacíais de niños y que os gustaría volver a hacer?",
      texto: [
        "Pasar la tarde construyendo una cabaña, dibujar sin que salga bien, montar en bici sin rumbo…",
        "Ronda extra: ¿qué os impide hacerlo este fin de semana?"
      ]
    },
    {
      cultura: "Para reír",
      titulo: "Si vuestra vida fuera una película, ¿qué título tendría y quién haría de vosotros?",
      texto: [
        "Mejor si el resto de la mesa opina sobre el reparto.",
        "Ronda extra: ¿qué escena sería la del tráiler?"
      ]
    },
    {
      cultura: "Para romper el hielo",
      titulo: "¿Qué pequeña cosa os ha alegrado esta semana?",
      texto: [
        "Nada de grandes noticias: un café bien hecho, un mensaje inesperado, encontrar aparcamiento a la primera.",
        "Ronda extra: ¿a quién de los presentes le debéis alguna de esas pequeñas cosas?"
      ]
    },
    {
      cultura: "De las 36 preguntas",
      titulo: "Si una bola de cristal pudiera deciros la verdad sobre cualquier cosa, ¿qué le preguntaríais?",
      texto: [
        "Es la decimotercera de las 36 preguntas de Aron. Sobre vosotros, sobre el futuro, sobre un misterio de la historia… lo que queráis.",
        "Ronda extra: ¿hay algo que preferiríais no saber?"
      ],
      fuentes: aron(13)
    },
    {
      cultura: "Para recordar",
      titulo: "¿Cuál es el viaje que peor salió… y que mejor contáis?",
      texto: [
        "Vuelos perdidos, tormentas, malentendidos con el idioma: los desastres son las mejores historias de sobremesa.",
        "Ronda extra: ¿repetiríais ese viaje?"
      ]
    },
    {
      cultura: "Para soñar",
      titulo: "Si abrierais un pequeño negocio sin miedo a que saliera mal, ¿qué sería?",
      texto: [
        "Una librería con café, un puesto de empanadas, una tienda de tazas… Decid el nombre que le pondríais.",
        "Ronda extra: ¿quién de la mesa sería vuestro socio y por qué?"
      ]
    },
    {
      cultura: "Para ir más hondo",
      titulo: "¿Qué opinión habéis cambiado por completo en los últimos años?",
      texto: [
        "Sobre una comida, una persona, una forma de trabajar o algo más serio. Lo interesante es qué os hizo cambiar.",
        "Ronda extra: ¿de qué estáis muy seguros hoy que quizá cambiéis dentro de diez años?"
      ]
    },
    {
      cultura: "Para reír",
      titulo: "¿Qué superpoder tendríais si tuviera que ser un poco ridículo?",
      texto: [
        "Por ejemplo: saber siempre cuánto falta para que llegue el autobús, o que los aguacates estén en su punto justo cuando los abrís.",
        "Ronda extra: ¿qué nombre de superhéroe os pondríais?"
      ]
    },
    {
      cultura: "De las 36 preguntas",
      titulo: "¿Hay algo que llevéis mucho tiempo queriendo hacer? ¿Por qué no lo habéis hecho todavía?",
      texto: [
        "Es la decimocuarta de las 36 preguntas de Aron. La segunda parte es la que da para hablar.",
        "Ronda extra: ¿alguien de la mesa se apunta a hacerlo con vosotros?"
      ],
      fuentes: aron(14)
    },
    {
      cultura: "Para romper el hielo",
      titulo: "¿Qué estáis leyendo, viendo o escuchando ahora mismo que recomendaríais a esta mesa?",
      texto: [
        "Un libro, una serie, un pódcast, una canción. Una frase para convencer al resto, sin destripar nada.",
        "Ronda extra: ¿qué recomendación os hicieron y no os gustó nada?"
      ]
    },
    {
      cultura: "Para recordar",
      titulo: "¿Qué olor os lleva directamente a casa de vuestros abuelos (o a vuestra infancia)?",
      texto: [
        "Colonia, guiso, naftalina, pan, tierra mojada… Cada uno el suyo.",
        "Ronda extra: ¿qué receta de entonces os gustaría saber hacer?"
      ]
    },
    {
      cultura: "Para soñar",
      titulo: "Si pudierais dominar un oficio artesano de la noche a la mañana, ¿cuál sería?",
      texto: [
        "Carpintería, cerámica, encuadernación, relojería, panadería… ¿Qué haríais lo primero?",
        "Ronda extra: ¿a quién de la mesa le regalaríais vuestra primera pieza?"
      ]
    },
    {
      cultura: "De las 36 preguntas",
      titulo: "¿Qué es lo que más valoráis en una amistad?",
      texto: [
        "Es la decimosexta de las 36 preguntas de Aron. Dicha en grupo, y entre amigos, da para mucho.",
        "Ronda extra: ¿quién os ha enseñado más sobre eso?"
      ],
      fuentes: aron(16)
    },
    {
      cultura: "Para reír",
      titulo: "¿Cuál es vuestra opinión gastronómica más polémica?",
      texto: [
        "Tortilla con o sin cebolla, piña en la pizza, el café con hielo en invierno… Defendedla como si fuera un juicio.",
        "Ronda extra: que la mesa vote si la opinión es «aceptable» o «inaceptable»."
      ]
    },
    {
      cultura: "Para romper el hielo",
      titulo: "¿Qué palabra o expresión decís muchísimo sin daros cuenta?",
      texto: [
        "Mejor que la diga el resto de la mesa por vosotros: suelen saberla antes que uno mismo.",
        "Ronda extra: ¿de quién la copiasteis?"
      ]
    },
    {
      cultura: "Para recordar",
      titulo: "¿Cuál es el mejor regalo que os han hecho que no costó dinero?",
      texto: [
        "Una carta, un favor enorme, una tarde, una receta apuntada a mano…",
        "Ronda extra: ¿y el mejor que habéis hecho vosotros?"
      ]
    },
    {
      cultura: "Para soñar",
      titulo: "Dentro de diez años, ¿dónde os gustaría que fuese esta misma sobremesa?",
      texto: [
        "En qué casa, en qué ciudad, con quién más sentado a la mesa.",
        "Ronda extra: ¿qué tendría que pasar para que fuera así?"
      ]
    },
    {
      cultura: "Para ir más hondo",
      titulo: "¿Qué os gustaría que la gente supiera de vosotros sin tener que contarlo?",
      texto: [
        "Puede ser algo pequeño (que por las mañanas no sois personas hasta el café) o algo importante. Cada uno decide hasta dónde.",
        "Ronda extra: ¿qué creéis que la mesa sabe de vosotros y casi nadie más?"
      ]
    }
  ]
};
})();
