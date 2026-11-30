/*
  Datos de la temática Astrofísica.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "revision": "pendiente" muestra el aviso de dato de muestra.
*/
window.DOSIS = {
  tema: "astrofísica",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      titulo: "La luz del Sol tarda unos 8 minutos y 20 segundos",
      texto: [
        "La distancia media entre la Tierra y el Sol, la unidad astronómica, está fijada en 149 597 870 700 metros. La velocidad de la luz también es un valor exacto: 299 792 458 metros por segundo.",
        "Dividiendo una entre otra salen unos 499 segundos. Si el Sol se apagara, seguiríamos viéndolo durante algo más de ocho minutos."
      ],
      fuentes: [
        "Unión Astronómica Internacional, Resolución B2 (2012), definición de la unidad astronómica.",
        "BIPM, Sistema Internacional de Unidades, definición del metro."
      ],
      nota: "Es el tiempo medio. La órbita es ligeramente elíptica, así que en enero tarda unos segundos menos y en julio unos segundos más.",
      revision: "pendiente"
    },
    {
      titulo: "Las «estrellas fugaces» son granos de polvo",
      texto: [
        "Casi todos los meteoros que vemos en una noche despejada los produce un fragmento del tamaño de un grano de arena o una pequeña piedra. Entra en la atmósfera a decenas de kilómetros por segundo y se vaporiza a unos 80–120 km de altura.",
        "Lo que brilla no es la piedra, sino el aire que se calienta y se ioniza a su paso."
      ],
      fuentes: [
        "NASA Science, «Meteors & Meteorites».",
        "American Meteor Society, preguntas frecuentes sobre meteoros."
      ],
      revision: "pendiente"
    },
    {
      titulo: "En Venus el día sidéreo dura más que el año",
      texto: [
        "Venus tarda unos 243 días terrestres en dar una vuelta sobre sí mismo, y además gira al revés que casi todos los planetas. En dar una vuelta al Sol tarda unos 225 días.",
        "Así que una rotación completa de Venus dura más que su año."
      ],
      fuentes: [
        "NASA, Venus Fact Sheet (NSSDCA)."
      ],
      nota: "Si se mide de amanecer a amanecer, el día solar de Venus dura unos 117 días terrestres, menos que su año. Depende de qué «día» se cuente.",
      revision: "pendiente"
    },
    {
      titulo: "La Luna se aleja unos 3,8 cm cada año",
      texto: [
        "Los astronautas del Apolo 11, 14 y 15 dejaron en la Luna espejos retrorreflectores. Desde la Tierra se disparan pulsos de láser contra ellos y se mide cuánto tarda la luz en volver.",
        "Esas medidas muestran que la Luna se aleja unos 3,8 centímetros al año, por el efecto de las mareas, que frena la rotación de la Tierra y empuja a la Luna hacia fuera."
      ],
      fuentes: [
        "J. G. Williams y D. H. Boggs, «Secular tidal changes in lunar orbit and Earth rotation», Celestial Mechanics and Dynamical Astronomy 126 (2016).",
        "NASA, Lunar Laser Ranging."
      ],
      revision: "pendiente"
    },
    {
      titulo: "El fondo de microondas se confundió con excrementos de paloma",
      texto: [
        "En 1964, Arno Penzias y Robert Wilson captaban con una antena de los Laboratorios Bell un ruido de fondo que no conseguían eliminar. Llegaron a limpiar la antena de excrementos de las palomas que anidaban dentro.",
        "El ruido seguía allí porque venía de todas las direcciones del cielo: era el fondo cósmico de microondas, el resplandor que quedó del universo primitivo. Recibieron el Nobel de Física en 1978."
      ],
      fuentes: [
        "A. A. Penzias y R. W. Wilson, «A Measurement of Excess Antenna Temperature at 4080 Mc/s», Astrophysical Journal 142 (1965).",
        "NobelPrize.org, Premio Nobel de Física 1978."
      ],
      revision: "pendiente"
    },
    {
      titulo: "El primer púlsar se apodó «hombrecillos verdes»",
      texto: [
        "En 1967, la estudiante de doctorado Jocelyn Bell Burnell detectó en Cambridge una señal de radio que se repetía cada 1,33 segundos con una regularidad asombrosa. Medio en broma, el equipo la etiquetó LGM-1, de little green men.",
        "Resultó ser una estrella de neutrones girando a gran velocidad: un púlsar. El Nobel de Física de 1974 fue para Antony Hewish y Martin Ryle, y no para ella, algo que todavía se discute."
      ],
      fuentes: [
        "A. Hewish, S. J. Bell et al., «Observation of a Rapidly Pulsating Radio Source», Nature 217 (1968).",
        "NobelPrize.org, Premio Nobel de Física 1974."
      ],
      revision: "pendiente"
    },
    {
      titulo: "El Sol es casi toda la masa del sistema solar",
      texto: [
        "Alrededor del 99,8 % de toda la masa del sistema solar está en el Sol. Casi todo lo demás es Júpiter, que tiene más del doble de masa que el resto de planetas juntos."
      ],
      fuentes: [
        "NASA, Sun Fact Sheet y Jupiter Fact Sheet (NSSDCA)."
      ],
      revision: "pendiente"
    },
    {
      titulo: "Saturno es menos denso que el agua",
      texto: [
        "La densidad media de Saturno es de unos 0,69 gramos por centímetro cúbico, menos que el agua (1 g/cm³). Es el único planeta del sistema solar con una densidad media tan baja."
      ],
      fuentes: [
        "NASA, Saturn Fact Sheet (NSSDCA)."
      ],
      nota: "La imagen de Saturno «flotando en una bañera» es solo una forma de explicarlo. Es una media: su núcleo es mucho más denso que el agua.",
      revision: "pendiente"
    },
    {
      titulo: "El Olimpo de Marte mide más del doble que el Everest",
      texto: [
        "Olympus Mons, en Marte, es un volcán en escudo de unos 22 kilómetros de altura sobre el nivel de referencia marciano y unos 600 kilómetros de diámetro. Es uno de los volcanes más grandes conocidos del sistema solar.",
        "El Everest mide 8849 metros sobre el nivel del mar."
      ],
      fuentes: [
        "NASA Science, «Olympus Mons».",
        "Medición oficial del Everest de China y Nepal (2020)."
      ],
      nota: "Las dos alturas se miden desde referencias distintas (nivel del mar en la Tierra, nivel de referencia en Marte), así que la comparación es aproximada.",
      revision: "pendiente"
    },
    {
      titulo: "Una cucharadita de estrella de neutrones",
      texto: [
        "Una estrella de neutrones concentra más masa que el Sol en una esfera de unos 20 kilómetros de diámetro. Su materia es tan densa que un trozo del tamaño de un terrón de azúcar pesaría en la Tierra cientos de millones de toneladas, del orden de mil millones según la NASA."
      ],
      fuentes: [
        "NASA Goddard, «Neutron Stars» (Imagine the Universe)."
      ],
      nota: "La densidad cambia mucho del exterior al centro de la estrella, así que la cifra es un orden de magnitud, no un valor exacto.",
      revision: "pendiente"
    },
    {
      titulo: "Una astrónoma dio la regla para medir el universo",
      texto: [
        "En 1912, Henrietta Swan Leavitt, que trabajaba en el Observatorio de Harvard, publicó que las estrellas cefeidas más luminosas tardan más en completar su ciclo de brillo.",
        "Con esa relación se puede calcular a qué distancia está una cefeida. Edwin Hubble la usó para demostrar, en 1924–1925, que la nebulosa de Andrómeda está muy fuera de la Vía Láctea y es otra galaxia."
      ],
      fuentes: [
        "H. S. Leavitt y E. C. Pickering, «Periods of 25 Variable Stars in the Small Magellanic Cloud», Harvard College Observatory Circular 173 (1912).",
        "E. Hubble, «Cepheids in Spiral Nebulae», presentado ante la American Astronomical Society (1 de enero de 1925)."
      ],
      revision: "pendiente"
    },
    {
      titulo: "El choque con Andrómeda ya no es seguro",
      texto: [
        "Andrómeda se acerca a la Vía Láctea a unos 110 kilómetros por segundo. Durante años se dio por hecho que chocarían dentro de unos 4500 millones de años.",
        "Un estudio de 2025, con datos de los telescopios Hubble y Gaia, rebaja la probabilidad de fusión en los próximos 10 000 millones de años a cerca del 50 %."
      ],
      fuentes: [
        "R. P. van der Marel et al., Astrophysical Journal 753 (2012).",
        "T. Sawala et al., «No certainty of a Milky Way–Andromeda collision», Nature Astronomy (2025)."
      ],
      nota: "Las cifras dependen de medidas de movimiento con bastante incertidumbre y pueden volver a cambiar.",
      revision: "pendiente"
    }
  ]
};
