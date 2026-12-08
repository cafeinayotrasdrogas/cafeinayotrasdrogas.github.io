/*
  Datos de la temática Humor («Un café y empiezo» · Tu dosis diaria de humor).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y, al acabar, vuelve a empezar.
  - Dos tipos de entrada:
      · Citas: frase de un autor, traducida por nosotros, con la obra o el medio donde apareció
        y un enlace para comprobarla. Si la atribución es dudosa o falsa, se dice en "nota".
      · «Cosecha de la casa»: frases nuestras, sin fuentes (no las atribuimos a nadie).
  - "revision": "revisado" = atribución comprobada con la fuente enlazada (diciembre de 2026);
    "pendiente" = no hemos localizado la primera aparición (se avisa en la página).
*/
window.DOSIS = {
  tema: "humor",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Jerome K. Jerome · 1889",
      titulo: "Me encanta el trabajo: me fascina. Puedo pasarme horas sentado mirándolo.",
      texto: [
        "Lo escribió Jerome K. Jerome en «Tres hombres en una barca» (1889), una novela sobre tres amigos que se van de vacaciones por el Támesis y hacen lo posible por no remar.",
        "Más de un siglo después, la técnica sigue vigente: se coloca uno cerca de la montaña de tareas, con un café, y la contempla con mucho respeto."
      ],
      fuentes: [
        { texto: "Jerome K. Jerome, «Three Men in a Boat» (1889), cap. XV. Traducción nuestra.", url: "https://literaturepage.com/read/threemeninaboat-153.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "No tengo un problema con la cafeína. Tengo un problema sin ella.",
      texto: [
        "Esta es nuestra. La dejamos aquí por pura transparencia: la marca se llama «cafeína y otras drogas» y sería raro fingir que no."
      ]
    },
    {
      cultura: "Mark Twain · 1870",
      titulo: "No dejes para mañana lo que puedas hacer igual de bien pasado mañana.",
      texto: [
        "Mark Twain la puso como lema de su artículo «The Late Benjamin Franklin» (1870) y la firmó «B. F.», como si fuera de Benjamin Franklin. No lo es: es una burla de las máximas de Franklin, que según Twain amargaban la infancia de los niños a los que obligaban a cumplirlas.",
        "Según Twain, un niño no podía seguir ni un solo impulso natural sin tropezar con alguno de esos aforismos eternos. Lo entendemos."
      ],
      nota: "Se suele citar como si fuera de Franklin. Es de Twain, que se la atribuye a Franklin en broma.",
      fuentes: [
        { texto: "Mark Twain, «The Late Benjamin Franklin», The Galaxy, julio de 1870 (recogido en «Sketches New and Old», 1875). Traducción nuestra.", url: "https://gutenberg.org/files/3189/3189-h/3189-h.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Robert Benchley · 1930",
      titulo: "Cualquiera puede hacer cualquier cantidad de trabajo, siempre que no sea el que debería estar haciendo en ese momento.",
      texto: [
        "Robert Benchley, humorista de The New Yorker, lo publicó en 1930 en un artículo titulado «Cómo hacer las cosas: una semana en la vida de un escritor». En él cuenta que, para no escribir, ordenó la mesa, leyó revistas atrasadas y construyó una estantería.",
        "Hoy lo llamaríamos «procrastinación productiva». Él lo llamaba, con más honestidad, su método de trabajo."
      ],
      fuentes: [
        { texto: "R. Benchley, «How to Get Things Done», Chicago Tribune, 2-2-1930. Comprobado por Quote Investigator. Traducción nuestra.", url: "https://quoteinvestigator.com/2011/10/23/benchley-work/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "Esta reunión podría haber sido un correo. Y el correo podría haber sido nada.",
      texto: [
        "Nuestra. Dedicada a quien ya tiene la taza en la mano y la convocatoria abierta en la pantalla."
      ]
    },
    {
      cultura: "C. Northcote Parkinson · 1955",
      titulo: "El trabajo se expande hasta llenar el tiempo disponible para terminarlo.",
      texto: [
        "Es la «ley de Parkinson», y nació como sátira: el historiador británico C. Northcote Parkinson la publicó en un artículo anónimo de The Economist en 1955 para burlarse de cómo crecen las oficinas de la administración aunque el trabajo no crezca.",
        "Su corolario no oficial: si te dan una semana para un correo, el correo tardará una semana."
      ],
      nota: "Parkinson la escribió en tono de broma, pero se ha citado tanto que hoy se enseña casi como ley de gestión.",
      fuentes: [
        { texto: "C. N. Parkinson, «Parkinson's Law», The Economist, 19-11-1955 (resumen en Wikipedia). Traducción nuestra.", url: "https://en.wikipedia.org/wiki/Parkinson%27s_law" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Ambrose Bierce · 1911",
      titulo: "Paciencia: forma menor de desesperación, disfrazada de virtud.",
      texto: [
        "Es una entrada de «El diccionario del diablo», de Ambrose Bierce: un diccionario de verdad, con sus definiciones en orden alfabético, solo que todas escritas con mala uva.",
        "Bierce lo fue publicando por entregas en la prensa desde 1881 y lo reunió en libro en 1906 y 1911."
      ],
      fuentes: [
        { texto: "A. Bierce, «The Devil's Dictionary» (1911), entrada PATIENCE. Traducción nuestra.", url: "https://stoppingpoints.com/devils-dictionary/patience.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Douglas Hofstadter · 1979",
      titulo: "Siempre se tarda más de lo que esperas, incluso teniendo en cuenta la ley de Hofstadter.",
      texto: [
        "Es la «ley de Hofstadter», que se cita a sí misma. La formuló el científico cognitivo Douglas Hofstadter en «Gödel, Escher, Bach» (1979), hablando de los ordenadores que juegan al ajedrez: desde hacía años se decía que en diez años ganarían al campeón del mundo, y la fecha se iba alejando.",
        "Al final, Deep Blue ganó a Kaspárov en 1997. Bastante más tarde de lo esperado, claro."
      ],
      fuentes: [
        { texto: "D. Hofstadter, «Gödel, Escher, Bach» (1979), p. 152 (según Wikipedia). Traducción nuestra.", url: "https://en.wikipedia.org/wiki/Hofstadter%27s_law" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "Pongo la alarma cinco minutos antes para tener cinco minutos de negociación con la alarma.",
      texto: [
        "Nuestra. La alarma nunca cede, pero nosotros tampoco."
      ]
    },
    {
      cultura: "Oscar Wilde · 1892",
      titulo: "Puedo resistirlo todo, menos la tentación.",
      texto: [
        "La dice Lord Darlington en el primer acto de «El abanico de Lady Windermere» (1892), la comedia de Oscar Wilde. Es una de esas frases que funcionan igual de bien en un salón victoriano que delante de la bandeja de bollos de la oficina."
      ],
      fuentes: [
        { texto: "O. Wilde, «Lady Windermere's Fan» (1892), acto I. Traducción nuestra.", url: "https://standardebooks.org/ebooks/oscar-wilde/lady-windermeres-fan/text/act-1" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Groucho Marx… o no",
      titulo: "Estos son mis principios. Si no le gustan, tengo otros.",
      texto: [
        "Es probablemente la frase más famosa de Groucho Marx. Y lo más probable es que no sea suya.",
        "La versión más antigua que se conoce salió en 1873 en un periódico de Nueva Zelanda, el New Zealand Tablet, en boca de un anónimo «legislador estadounidense»: «Esos son mis principios, pero si no le gustan… ¡los puedo cambiar!». Groucho nació en 1890."
      ],
      nota: "Atribución falsa o, como poco, sin pruebas: el primer texto que la une a Groucho es de 1983, seis años después de su muerte. La frase ya circulaba antes de que él naciera.",
      fuentes: [
        { texto: "Quote Investigator, «These Are My Principles. If You Don't Like Them I Have Others».", url: "https://quoteinvestigator.com/2010/05/09/groucho-principles/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Peter Drucker · 1963",
      titulo: "No hay nada tan inútil como hacer con gran eficiencia lo que no habría que hacer en absoluto.",
      texto: [
        "Lo escribió Peter Drucker, el gurú de la gestión empresarial, en un artículo de la Harvard Business Review de 1963.",
        "Ideal para colgar junto a esa hoja de cálculo que lleva tres semanas perfeccionando alguien y que nadie ha pedido."
      ],
      fuentes: [
        { texto: "P. Drucker, «Managing for Business Effectiveness», Harvard Business Review, mayo de 1963. Comprobado por Quote Investigator. Traducción nuestra.", url: "https://quoteinvestigator.com/2017/02/09/efficient/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "El gato no tiene tareas pendientes. Y no piensa contarte cómo lo hace.",
      texto: [
        "Nuestra, inspirada en el gato de la taza, que mira la torre de tareas con una mezcla de curiosidad y superioridad moral."
      ]
    },
    {
      cultura: "Ambrose Bierce · 1911",
      titulo: "Consultar: buscar la desaprobación de otro para algo que ya has decidido.",
      texto: [
        "Otra de «El diccionario del diablo». Bierce era periodista en San Francisco y tenía fama de cascarrabias; le apodaban «Bitter Bierce», Bierce el amargo.",
        "Útil para la próxima vez que alguien te pregunte «¿tú qué harías?» con el billete ya comprado."
      ],
      fuentes: [
        { texto: "A. Bierce, «The Devil's Dictionary» (1911), entrada CONSULT. Traducción nuestra.", url: "https://jacklynch.net/Texts/devilsdictionary.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Douglas Adams · 1979",
      titulo: "El tiempo es una ilusión. La hora de comer, doblemente.",
      texto: [
        "Se la suelta Ford Prefect a su amigo Arthur en el pub, en el capítulo 2 de «Guía del autoestopista galáctico» (1979), de Douglas Adams, poco antes de que demuelan la Tierra. Arthur le contesta: «Muy profundo. Deberías mandarlo al Reader's Digest».",
        "Recomendamos aplicarla con moderación a partir de las 13.30."
      ],
      fuentes: [
        { texto: "D. Adams, «The Hitchhiker's Guide to the Galaxy» (1979), cap. 2. Traducción nuestra.", url: "https://www.wikiwand.com/en/quotes/Hitchhiker's_Guide_to_the_Galaxy" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Mark Twain · 1897",
      titulo: "La noticia de mi muerte ha sido una exageración.",
      texto: [
        "En 1897 se publicó en Nueva York que Mark Twain estaba moribundo y arruinado en Londres. Un periodista del New York Journal fue a verle y Twain le explicó que quien había estado enfermo era un primo suyo, ya recuperado. Y remató: «La noticia de mi muerte ha sido una exageración».",
        "Twain murió de verdad trece años después, en 1910."
      ],
      nota: "La versión famosa, «la noticia de mi muerte ha sido muy exagerada», no es la original: el «muy» lo añadieron periódicos y biografías posteriores.",
      fuentes: [
        { texto: "New York Journal, 2-6-1897, según Quote Investigator, «Reports of My Death Are Greatly Exaggerated».", url: "https://quoteinvestigator.com/2024/06/07/report-death/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "Hoy me he propuesto ser productivo. Llevo desde las nueve eligiendo la libreta.",
      texto: [
        "Nuestra. La libreta, por cierto, es preciosa."
      ]
    },
    {
      cultura: "Oscar Wilde · 1895",
      titulo: "Siempre paso los buenos consejos a otros. Es lo único que se puede hacer con ellos: a uno mismo nunca le sirven.",
      texto: [
        "La dice Lord Goring, el personaje más perezoso y encantador de «Un marido ideal» (1895), de Oscar Wilde, en el primer acto.",
        "Si alguien te ha regalado esta taza con una indirecta, ya sabes qué hacer con ella."
      ],
      fuentes: [
        { texto: "O. Wilde, «An Ideal Husband» (1895), acto I. Traducción nuestra.", url: "https://gutenberg.org/files/885/885-h/885-h.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Woody Allen · 1977",
      titulo: "Presentarse es el 80 % de la vida.",
      texto: [
        "La frase sale por primera vez en el New York Times en 1977, en boca de Marshall Brickman, coguionista de «Annie Hall»: «Como dice Woody: “Presentarse es el 80 % de la vida”». Allen estaba delante en esa entrevista.",
        "O sea: si ya estás aquí, con el café, llevas hecho el 80 %. El 20 % restante puede esperar a que se enfríe."
      ],
      nota: "Con el tiempo se convirtió en «el 80 % del éxito es presentarse», versión que el propio Allen dio por buena en una carta de 1989.",
      fuentes: [
        { texto: "S. Braudy, The New York Times, 21-8-1977, según Quote Investigator, «Showing Up Is 80 Percent of Life».", url: "https://quoteinvestigator.com/2013/06/10/showing-up/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Ambrose Bierce · 1911",
      titulo: "Pesado: persona que habla cuando tú quieres que escuche.",
      texto: [
        "En inglés, «bore». Bierce define así al pesado en «El diccionario del diablo», y cualquiera que haya pasado por una sobremesa larga sabe que no le falta razón.",
        "La definición tiene trampa: según ella, todos somos el pesado de alguien."
      ],
      fuentes: [
        { texto: "A. Bierce, «The Devil's Dictionary» (1911), entrada BORE. Traducción nuestra.", url: "https://jacklynch.net/Texts/devilsdictionary.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "Mi lista de tareas y yo tenemos una relación muy sana: ella crece y yo la apoyo.",
      texto: [
        "Nuestra. Y si miras la taza con atención, verás que la torre también la apoya una mesita."
      ]
    },
    {
      cultura: "Douglas Adams · atribuida",
      titulo: "Me encantan las fechas límite. Me encanta el silbido que hacen al pasar de largo.",
      texto: [
        "Se atribuye a Douglas Adams, el autor de «Guía del autoestopista galáctico», que era famoso por entregar tarde: para que terminara «Hasta luego, y gracias por todo el pescado» (1984), su editor, Sonny Mehta, se instaló con él en una suite de hotel y no lo dejó en paz hasta tener el manuscrito."
      ],
      nota: "Aparece en «The Salmon of Doubt» (2002), recopilación póstuma de textos y entrevistas de Adams, pero no hemos localizado dónde ni cuándo la dijo por primera vez. Además circula en varias versiones.",
      fuentes: [
        { texto: "Wikipedia, «Douglas Adams» (la cita figura allí como de origen desconocido; también lo del hotel).", url: "https://en.wikipedia.org/wiki/Douglas_Adams" },
        { texto: "Wikipedia, «The Salmon of Doubt» (sobre la recopilación).", url: "https://en.wikipedia.org/wiki/The_Salmon_of_Doubt" }
      ],
      revision: "pendiente"
    },
    {
      cultura: "Ambrose Bierce · 1911",
      titulo: "Disculparse: sentar las bases de una ofensa futura.",
      texto: [
        "Otra de «El diccionario del diablo», el libro perfecto para leer a sorbos, como el café: una definición, un trago."
      ],
      fuentes: [
        { texto: "A. Bierce, «The Devil's Dictionary» (1911), entrada APOLOGIZE. Traducción nuestra.", url: "https://jacklynch.net/Texts/devilsdictionary.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cosecha de la casa",
      titulo: "Un café y empiezo. Bueno, dos.",
      texto: [
        "La frase de la taza, en su versión sincera. Gracias por llegar hasta aquí: mañana, otra dosis."
      ]
    }
  ]
};
