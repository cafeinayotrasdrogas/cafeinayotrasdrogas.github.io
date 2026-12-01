/*
  Datos de la temática Meteorología («Hoy, 100 % de probabilidad de café.»).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = lugar y fecha. "titulo" = el dato en una frase.
  - "revision": "pendiente" muestra el aviso de dato de muestra.
*/
window.DOSIS = {
  tema: "meteorología",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "Jericó, Vermont · 15 de enero de 1885",
      titulo: "El primer copo de nieve fotografiado lo retrató un granjero de 19 años",
      texto: [
        "Wilson Bentley acopló una cámara de fuelle a un microscopio y, tras meses de pruebas, consiguió la primera fotografía de un cristal de nieve el 15 de enero de 1885, en la granja de su familia.",
        "Siguió casi medio siglo: fotografió más de 5.000 copos. En 1931 publicó con el físico William J. Humphreys el libro Snow Crystals, con más de 2.400 imágenes. Murió ese mismo año, de una neumonía que pilló caminando bajo una tormenta de nieve."
      ],
      fuentes: [
        "Smithsonian Institution Archives, «Wilson A. Bentley: Pioneering Photographer of Snowflakes».",
        "W. A. Bentley y W. J. Humphreys, Snow Crystals, McGraw-Hill (1931)."
      ],
      nota: "Bentley defendía que no hay dos copos iguales. Para copos grandes y ramificados es prácticamente seguro, pero en 1988 la investigadora Nancy Knight encontró dos cristales pequeños y simples que parecían idénticos.",
      revision: "pendiente"
    },
    {
      cultura: "Australia · 1964",
      titulo: "El olor a lluvia tiene nombre desde 1964: petricor",
      texto: [
        "Dos químicos australianos, Isabel Joy Bear y Richard Thomas, analizaron ese olor de la tierra seca cuando le caen las primeras gotas y lo llamaron petrichor: del griego petra, piedra, e ichor, el fluido que corría por las venas de los dioses.",
        "Una parte importante del olor es la geosmina, una molécula que fabrican bacterias del suelo como Streptomyces. La nariz humana la detecta a concentraciones bajísimas."
      ],
      fuentes: [
        "I. J. Bear y R. G. Thomas, «Nature of argillaceous odour», Nature 201, 993-995 (1964).",
        "N. N. Gerber y H. A. Lechevalier, «Geosmin, an earthy-smelling substance isolated from actinomycetes», Applied Microbiology 13, 935-938 (1965)."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "Cualquier tormenta",
      titulo: "Un rayo calienta el aire unas cinco veces más que la superficie del Sol",
      texto: [
        "En una fracción de segundo, un rayo calienta el aire por el que pasa hasta unos 28.000 °C. La superficie del Sol está a unos 5.500 °C.",
        "Ese calentamiento tan brusco hace que el aire se expanda de golpe, como una explosión. Esa onda es el trueno."
      ],
      fuentes: [
        "National Weather Service (NOAA), «Understanding Lightning: Thunder».",
        "NASA, «Sun: Facts»."
      ],
      nota: "La cifra que da el Servicio Meteorológico de EE. UU. es 50.000 °F; varía según el rayo.",
      revision: "pendiente"
    },
    {
      cultura: "Londres · 1 de agosto de 1861",
      titulo: "La palabra «forecast» y el primer parte del tiempo los inventó el capitán del Beagle",
      texto: [
        "Robert FitzRoy, el capitán que llevó a Darwin alrededor del mundo, fundó en 1854 la oficina meteorológica británica, la actual Met Office. Recibía por telégrafo datos de estaciones de la costa y con ellos hacía mapas del tiempo.",
        "El 1 de agosto de 1861 The Times publicó su primera previsión diaria. Él mismo acuñó el término forecast para dejar claro que era un pronóstico, no una profecía."
      ],
      fuentes: [
        "Met Office, «Robert FitzRoy» (Library and Archive).",
        "Met Office, «Our history»."
      ],
      nota: "Los fallos de sus previsiones le valieron muchas burlas en la prensa. Tras su muerte en 1865 se suspendieron unos años.",
      revision: "pendiente"
    },
    {
      cultura: "Física de las gotas",
      titulo: "Las gotas de lluvia no tienen forma de lágrima",
      texto: [
        "Las gotas pequeñas, de menos de un milímetro, son casi esferas. Al crecer, el aire que las frena al caer las aplasta por debajo y acaban con forma de pan de hamburguesa.",
        "Si pasan de unos 4,5 milímetros, la resistencia del aire las deforma tanto que se rompen en gotas más pequeñas. La forma de lágrima solo existe en los dibujos."
      ],
      fuentes: [
        "U.S. Geological Survey, Water Science School, «The Shape of a Raindrop»."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "El Azizia, Libia · 1922–2012",
      titulo: "El récord de calor más famoso del mundo se anuló 90 años después",
      texto: [
        "Durante 90 años, el récord mundial de temperatura fue de 58 °C, medidos en El Azizia (Libia) el 13 de septiembre de 1922. En 2012, un comité de la Organización Meteorológica Mundial lo invalidó.",
        "Concluyó que el observador era inexperto, que el termómetro era poco adecuado y que probablemente lo leyó mal, y que el lugar, sobre suelo asfaltado, no representaba bien la zona. El récord pasó a los 56,7 °C de Furnace Creek, en el Valle de la Muerte (EE. UU.), del 10 de julio de 1913."
      ],
      fuentes: [
        "K. I. El Fadli et al., «World Meteorological Organization assessment of the purported world record 58 °C temperature extreme at El Azizia, Libya», Bulletin of the American Meteorological Society 94 (2013).",
        "OMM, Archivo de Extremos Meteorológicos y Climáticos, «Temperatura más alta»."
      ],
      nota: "Algunos meteorólogos también ponen en duda la medida de 1913 del Valle de la Muerte, pero la OMM la mantiene como récord oficial.",
      revision: "pendiente"
    },
    {
      cultura: "Cualquier cielo de verano",
      titulo: "Una nube de algodón pesa unas 500 toneladas",
      texto: [
        "Un cúmulo típico de un kilómetro cúbico contiene alrededor de medio gramo de agua líquida por metro cúbico. Sumado, salen unas 500 toneladas, más o menos lo que unos cien elefantes.",
        "No cae porque ese peso está repartido en gotitas diminutas, de centésimas de milímetro, que las corrientes de aire ascendente sostienen con facilidad."
      ],
      fuentes: [
        "U.S. Geological Survey, Water Science School, «How Much Does a Cloud Weigh?» (cálculo de la meteoróloga Peggy LeMone, NCAR)."
      ],
      nota: "Es una estimación de orden de magnitud: depende del tamaño de la nube y de cuánta agua lleve.",
      revision: "pendiente"
    },
    {
      cultura: "De Texas a Kansas City · 22 de octubre de 2017",
      titulo: "El rayo más largo medido recorrió 829 kilómetros",
      texto: [
        "Un «megarrelámpago» cruzó el cielo durante una tormenta en el centro de EE. UU., desde el este de Texas hasta cerca de Kansas City: 829 kilómetros, lo mismo que hay en línea recta de Barcelona a Sevilla.",
        "Nadie lo vio entero en su día. Se descubrió al reanalizar los datos del satélite GOES-16, y la Organización Meteorológica Mundial lo certificó como récord en 2025."
      ],
      fuentes: [
        "OMM, «WMO certifies megaflash lightning record in USA» (2025)."
      ],
      nota: "La medida tiene un margen de unos 8 kilómetros. El récord anterior, de 768 km, era de 2020.",
      revision: "pendiente"
    },
    {
      cultura: "Grecia · hacia el 340 a. C.",
      titulo: "La palabra «meteorología» viene de un libro de Aristóteles que también hablaba de cometas y terremotos",
      texto: [
        "Aristóteles escribió los Meteorológicos, un tratado sobre ta metéora, «las cosas que están en lo alto». Ahí entraban la lluvia, el granizo, el viento y el arcoíris, pero también los cometas, las estrellas fugaces, la Vía Láctea y los terremotos.",
        "Por eso los «meteoros» de la astronomía y la «meteorología» del parte del tiempo comparten nombre."
      ],
      fuentes: [
        "Aristóteles, Meteorológicos, trad. M. Candel Sanmartín, Biblioteca Clásica Gredos (1996).",
        "Encyclopaedia Britannica, entrada «Meteorologica»."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "Estación Vostok, Antártida · 21 de julio de 1983",
      titulo: "La temperatura más baja medida en la Tierra es de −89,2 °C",
      texto: [
        "La midió la estación rusa (entonces soviética) de Vostok, a unos 3.500 metros de altitud sobre el hielo de la Antártida Oriental, en pleno invierno austral.",
        "A esa temperatura, el aliento se congela casi al instante y el gasóleo normal se vuelve una pasta."
      ],
      fuentes: [
        "OMM, Archivo de Extremos Meteorológicos y Climáticos, «Temperatura más baja»."
      ],
      nota: "Con satélites se han detectado zonas de la meseta antártica a unos −98 °C, pero es la temperatura de la superficie de la nieve, no la del aire medida con termómetro, así que no cuenta como récord oficial.",
      revision: "pendiente"
    },
    {
      cultura: "Nueva York · cada verano",
      titulo: "Un rayo sí cae dos veces en el mismo sitio: el Empire State recibe unos 20 al año",
      texto: [
        "El dicho es falso. Los rayos buscan los puntos altos y conductores, así que un rascacielos o una antena reciben descargas una y otra vez.",
        "Según el Servicio Meteorológico de EE. UU., al Empire State Building le caen de media unos 20 a 25 rayos al año. Su pararrayos los lleva a tierra sin daños."
      ],
      fuentes: [
        "National Weather Service (NOAA), «Lightning Myths».",
        "NOAA, «5 striking facts versus myths about lightning you should know»."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "Cherrapunji, India · 1860–1861",
      titulo: "En un solo año llovieron allí más de 26 metros de agua",
      texto: [
        "Entre el 1 de agosto de 1860 y el 31 de julio de 1861 se recogieron en Cherrapunji, en las colinas de Meghalaya, 26.461 milímetros de lluvia: es el récord mundial para doce meses seguidos.",
        "La culpa es del monzón: el aire húmedo del golfo de Bengala choca con las colinas, sube, se enfría y descarga. En Madrid caen unos 420 milímetros en un año entero."
      ],
      fuentes: [
        "OMM, Archivo de Extremos Meteorológicos y Climáticos, «Mayor precipitación en 12 meses».",
        "AEMET, valores climatológicos normales de Madrid, Retiro (1981-2010)."
      ],
      nota: "La vecina Mawsynram tiene la media anual más alta del mundo, de unos 11.900 mm.",
      revision: "pendiente"
    }
  ]
};
