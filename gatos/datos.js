/*
  Datos de la temática Gatos («Tu dato diario para comprender mejor a tu peludo»): comportamiento y biología
  del gato doméstico, para entender mejor al que vive contigo.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = ámbito del dato (comunicación, biología, historia…).
  - "nota" = el matiz: el tamaño del estudio, lo que no demuestra o lo que se suele exagerar.
  - "revision": "revisado" = cotejado con la fuente enlazada (diciembre de 2026).
  No son consejos veterinarios: ante cualquier duda de salud, al veterinario.
*/
window.DOSIS = {
  tema: "gato",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Comunicación · el parpadeo lento",
      titulo: "Si le parpadeas despacio, es probable que te lo devuelva",
      texto: [
        "Entornar los ojos y cerrarlos despacio es un gesto que los gatos hacen cuando están tranquilos. En 2020, un equipo de la Universidad de Sussex pidió a varios dueños que se lo hicieran a sus gatos: los gatos respondieron entornando los ojos bastante más que cuando el dueño no hacía nada.",
        "En un segundo experimento, una persona desconocida probó lo mismo. Tras el parpadeo lento, los gatos no solo parpadeaban más: también se acercaban más a la mano que les tendía."
      ],
      nota: "Fueron 18 gatos en cada experimento. Los autores lo interpretan como una señal positiva, pero avisan de que en la comparación la persona no miraba al gato, así que parte del efecto podría deberse a la mirada y no al parpadeo.",
      fuentes: [
        { texto: "Humphrey, T. et al. (2020). «The role of cat eye narrowing movements in cat–human communication». Scientific Reports, 10.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7536207/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · el ronroneo",
      titulo: "El ronroneo no necesita que el cerebro marque cada vibración",
      texto: [
        "Durante décadas se pensó que el gato ronronea porque el cerebro ordena a los músculos de la laringe contraerse una y otra vez, unas 20 o 30 veces por segundo.",
        "En 2023, un equipo de Viena comprobó que una laringe de gato, aislada y solo con aire pasando, puede producir esas vibraciones tan graves por sí sola. La clave parece estar en unas almohadillas de tejido dentro de las cuerdas vocales que las hacen más pesadas, como las cuerdas gordas de un bajo."
      ],
      nota: "El experimento se hizo con laringes de gatos fallecidos por otras causas. Demuestra que el ronroneo es posible sin ese pulso nervioso, no que en el gato vivo los músculos no intervengan.",
      fuentes: [
        { texto: "Herbst, C. T. et al. (2023). «Domestic cat larynges can produce purring frequencies without neural input». Current Biology. Resumen en Phys.org.", url: "https://phys.org/news/2023-10-cat-larynx-purring-cyclical-neural.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cognición · su nombre",
      titulo: "Tu gato reconoce su nombre (otra cosa es que venga)",
      texto: [
        "En 2019, un equipo de la Universidad de Tokio puso a decenas de gatos a escuchar una serie de palabras con el mismo ritmo que su nombre. Con cada palabra se iban aburriendo y reaccionaban menos; al oír su propio nombre, movían de nuevo las orejas o la cabeza.",
        "Pasaba incluso cuando el nombre lo decía una persona desconocida. Distinguir su nombre no significa que respondan acudiendo: la respuesta típica era un giro de orejas, no un paseo hasta ti."
      ],
      nota: "En un café de gatos, donde los clientes llaman a todos por su nombre, los gatos no distinguían bien su nombre del de sus compañeros.",
      fuentes: [
        { texto: "Saito, A. et al. (2019). «Domestic cats (Felis catus) discriminate their names from other words». Scientific Reports, 9.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6449508" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comunicación · la voz",
      titulo: "Te escucha distinto cuando le hablas «en gato»",
      texto: [
        "Casi todo el mundo cambia la voz al hablar a su gato: más aguda y más cantarina. Un estudio francés de 2022 grabó a dueños hablando así y hablando normal, y se lo puso a sus gatos.",
        "Con la voz «para gatos» del dueño, la mayoría reaccionaba más: orejas, movimiento, pupilas. Con la de un desconocido, en cualquiera de los dos tonos, apenas había cambio. El tono especial funciona, pero sobre todo si es tuyo."
      ],
      nota: "Fueron 16 gatos de interior. Es una muestra pequeña y los autores piden repetirlo con más gatos y más acostumbrados a desconocidos.",
      fuentes: [
        { texto: "De Mouzon, C. et al. (2022). «Discrimination of cat-directed speech from human-directed speech in a population of indoor companion cats». Animal Cognition. Resumen en Phys.org.", url: "https://phys.org/news/2022-10-cats-distinguish-speech-humans.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cognición · dónde estás",
      titulo: "Tu gato lleva la cuenta de dónde estás aunque no te vea",
      texto: [
        "En un experimento de la Universidad de Kioto, los gatos oían a su dueño llamarlos desde un altavoz junto a la puerta. Después, la voz del dueño sonaba desde otro altavoz al otro lado de la habitación, como si se hubiera teletransportado.",
        "Esa «teletransportación» era lo que más los sorprendía. La interpretación: el gato se imagina dónde estás por tu voz, y le choca que de pronto estés en otro sitio."
      ],
      nota: "Fueron 50 gatos. Con los maullidos de otro gato conocido el resultado no fue tan claro, así que puede que el efecto valga sobre todo para la voz del dueño.",
      fuentes: [
        { texto: "Takagi, S. et al. (2021). «Socio-spatial cognition in cats: Mentally mapping owner's location from voice». PLOS ONE, 16(11).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8580247/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Vínculo · apego",
      titulo: "Dos de cada tres gatos tienen contigo un apego «seguro»",
      texto: [
        "Para medir el apego de los bebés se usa una prueba clásica: el cuidador sale un momento de una sala desconocida y vuelve. En 2019 se hizo lo mismo con gatos y sus dueños, en la Universidad Estatal de Oregón.",
        "Alrededor del 65 % de los gatos, tanto crías como adultos, mostró apego seguro: al volver el dueño, lo saludaban y luego seguían explorando tranquilos. Es casi la misma proporción que se ve en los bebés humanos."
      ],
      nota: "Que un gato sea más independiente no quiere decir que no esté apegado: el estudio mide cómo usa al dueño como «base segura», no cuántos mimos pide.",
      fuentes: [
        { texto: "Vitale, K. R., Behnke, A. C. y Udell, M. A. R. (2019). «Attachment bonds between domestic cats and humans». Current Biology, 29(18). Resumen en ScienceDaily.", url: "https://www.sciencedaily.com/releases/2019/09/190923111229.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Vínculo · preferencias",
      titulo: "La mitad de los gatos de un estudio prefirió a una persona antes que la comida",
      texto: [
        "Tras unas horas sin cada cosa, a 38 gatos (de casa y de refugio) se les ofreció elegir entre comida, juguetes, olores y un rato de atención humana.",
        "La mitad eligió antes que nada la interacción con la persona, por delante incluso de la comida."
      ],
      nota: "Los gustos variaban mucho de un gato a otro: no todos prefieren a las personas. Y es un único estudio, con una muestra pequeña.",
      fuentes: [
        { texto: "Vitale Shreve, K. R., Mehrkam, L. R. y Udell, M. A. R. (2017). «Social interaction, food, scent or toys? A formal assessment of domestic pet and shelter cat preferences». Behavioural Processes. Resumen en Phys.org.", url: "https://phys.org/news/2017-03-cats-humans-thought.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comunicación · el maullido",
      titulo: "Entre gatos adultos apenas se maúllan: el maullido es sobre todo para ti",
      texto: [
        "Los gatitos maúllan a su madre. Pero, de adultos, los gatos casi no se maúllan entre ellos: se comunican sobre todo con olores, posturas y miradas.",
        "Con las personas, en cambio, maúllan mucho. Una explicación muy extendida es que conservan ese reclamo de cría porque con nosotros funciona: es la forma más eficaz de que un humano les haga caso."
      ],
      nota: "Que apenas se maúllan entre adultos está bien documentado; que el maullido se haya «reciclado» para tratar con humanos es una interpretación razonable, no un hecho demostrado.",
      fuentes: [
        { texto: "The Conversation, «Why cats meow at humans more than each other».", url: "https://theconversation.com/why-cats-meow-at-humans-more-than-each-other-232865" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comunicación · la cola",
      titulo: "La cola en alto es un saludo amistoso",
      texto: [
        "En una colonia de gatos de Roma, los investigadores vieron que los gatos se acercaban a otros con la cola levantada sobre todo en encuentros amistosos, y que después solían frotarse.",
        "Con las personas pasa lo mismo: casi todos los gatos se acercan a quien conocen con la cola en vertical y las orejas hacia delante, como hacen las crías al recibir a su madre."
      ],
      nota: "Entre gatos, un estudio de 2021 encontró que la posición de las orejas predice mejor cómo acabará el encuentro que la cola. La cola alta es buena señal, pero no lo dice todo.",
      fuentes: [
        { texto: "Deputte, B. L. et al. (2021). «Heads and Tails: An Analysis of Visual Signals in Cats». Animals, 11(9). Resume también a Cafazzo y Natoli (2009).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8469685" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cognición · señalar",
      titulo: "Si señalas con el dedo, tu gato también sabe mirar adonde apuntas",
      texto: [
        "Siempre se ha dicho que los perros entienden el gesto de señalar. En 2005, un equipo húngaro probó lo mismo con gatos: escondieron comida en uno de dos cuencos y señalaron el bueno.",
        "Los gatos acertaron tanto como los perros. La diferencia apareció cuando la comida era imposible de alcanzar: los perros miraban a la persona pidiendo ayuda mucho más que los gatos."
      ],
      nota: "Que lo sepan hacer no quiere decir que tengan ganas de hacerlo cada vez: el estudio mide si pueden, no si les apetece.",
      fuentes: [
        { texto: "Miklósi, Á. et al. (2005). «A comparative study of the use of visual communicative signals in interactions between dogs and humans and cats and humans». Journal of Comparative Psychology, 119(2).", url: "https://pubmed.ncbi.nlm.nih.gov/15982161/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · el gusto",
      titulo: "Tu gato no puede saborear el dulce",
      texto: [
        "Para notar el dulce hace falta un receptor formado por dos piezas. En los gatos, el gen de una de ellas (Tas1r2) está roto: le falta un trozo y no llega a fabricarse.",
        "Ocurre también en tigres y guepardos. Encaja con lo que ya se veía en pruebas de comportamiento: los gatos no prefieren el agua azucarada a la normal. Para un carnívoro estricto, el dulce no era una señal útil."
      ],
      nota: "Si tu gato se interesa por un bollo, será por la grasa, la textura o el olor, no por el azúcar.",
      fuentes: [
        { texto: "Li, X. et al. (2005). «Pseudogenization of a sweet-receptor gene accounts for cats' indifference toward sugar». PLoS Genetics, 1(1).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1183522" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · cómo beben",
      titulo: "Tu gato bebe engañando a la gravedad cuatro veces por segundo",
      texto: [
        "El gato dobla la punta de la lengua hacia abajo y apenas roza el agua con la parte de arriba. Al subirla muy deprisa arrastra una columnita de agua y cierra la boca justo antes de que caiga.",
        "Lo hace unas cuatro veces por segundo, demasiado rápido para verlo a simple vista. Lo descubrieron con cámaras de alta velocidad investigadores del MIT en 2010."
      ],
      nota: "Los tigres y otros felinos grandes hacen lo mismo, pero más despacio, porque su lengua es mayor.",
      fuentes: [
        { texto: "Reis, P. M. et al. (2010). «How cats lap: water uptake by Felis catus». Science, 330. Resumen en MIT News.", url: "https://news.mit.edu/2010/cat-lapping-1112.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · patas",
      titulo: "Los gatos también son diestros o zurdos (y depende del sexo)",
      texto: [
        "Un estudio de la Universidad de Queen's (Belfast) observó a 44 gatos en casa: con qué pata alcanzaban la comida, con cuál bajaban el primer escalón o pisaban al entrar al arenero.",
        "La mayoría tenía una pata preferida. Y en conjunto, los machos tiraban más de la izquierda y las hembras de la derecha."
      ],
      nota: "Es una tendencia de grupo, no una regla: hay machos diestros y hembras zurdas. Todos los gatos del estudio estaban castrados o esterilizados.",
      fuentes: [
        { texto: "McDowell, L. J., Wells, D. L. y Hepper, P. G. (2018). «Lateralization of spontaneous behaviours in the domestic cat». Animal Behaviour, 135.", url: "https://pureadmin.qub.ac.uk/ws/files/137163922/Animal_Behaviour_Pure.pdf" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Química · la hierba gatera",
      titulo: "Revolcarse en hierba gatera podría ser un repelente de mosquitos",
      texto: [
        "Cuando un gato se frota y se revuelca sobre hierba gatera o sobre «matatabi» (una planta japonesa), se impregna el pelo de unas sustancias llamadas iridoides, como el nepetalactol.",
        "Un estudio de 2021 comprobó que ese nepetalactol repele mosquitos: a los gatos impregnados se les posaban en la cabeza aproximadamente la mitad que a los que no."
      ],
      nota: "Los propios autores lo presentan como una explicación probable de por qué se ha conservado esta conducta, no como algo demostrado. Y no todos los gatos reaccionan a estas plantas.",
      fuentes: [
        { texto: "Uenoyama, R. et al. (2021). «The characteristic response of domestic cats to plant iridoids allows them to gain chemical defense against mosquitoes». Science Advances, 7(4).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7817105" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Historia · Chipre",
      titulo: "Hace 9.500 años, alguien se enterró con su gato",
      texto: [
        "En el yacimiento neolítico de Shillourokambos, en Chipre, apareció en 2004 la tumba de una persona con ofrendas y, a unos 40 centímetros, un gato enterrado entero.",
        "En Chipre no había gatos salvajes: alguien tuvo que llevarlos en barca desde el continente. Es una de las pruebas más antiguas de una relación estrecha entre humanos y gatos."
      ],
      nota: "Era un gato montés, más grande que los de hoy, no un gato doméstico tal como lo conocemos. El hallazgo muestra una relación especial, no que ya estuvieran domesticados.",
      fuentes: [
        { texto: "Vigne, J.-D. et al. (2004). «Early taming of the cat in Cyprus». Science, 304. Resumen en ScienceDaily.", url: "https://www.sciencedaily.com/releases/2004/04/040409092827.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Mitos · las caídas",
      titulo: "Lo de que caen siempre de pie tiene trampa",
      texto: [
        "Los gatos tienen un reflejo para girarse en el aire y aterrizar sobre las patas. Un estudio de 1987 con 132 gatos que habían caído de edificios en Nueva York encontró algo raro: los que caían desde más de unos seis pisos tenían menos lesiones que los que caían desde menos.",
        "Una explicación propuesta es que, tras unos pisos, alcanzan su velocidad máxima de caída, se relajan y reparten mejor el golpe."
      ],
      nota: "Hay un sesgo enorme: a la clínica llegaban los gatos heridos, no los que morían en el acto. Ninguna altura es segura: las ventanas y balcones abiertos son un peligro real para ellos.",
      fuentes: [
        { texto: "Whitney, W. O. y Mehlhaff, C. J. (1987). «High-rise syndrome in cats». Journal of the American Veterinary Medical Association, 191(11).", url: "https://pubmed.ncbi.nlm.nih.gov/3692980/" },
        { texto: "Wikipedia, «High-rise syndrome» (sobre la altura y el sesgo de supervivencia).", url: "https://en.wikipedia.org/wiki/High-rise_syndrome" }
      ],
      revision: "revisado"
    }
  ]
};
