/*
  Datos de la temática Misterios de las profundidades: cada día, un misterio (o un misterio resuelto)
  del océano profundo: criaturas, lugares, sonidos y expediciones.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y, al acabar, vuelve a empezar.
  - "cultura" = zona del océano · lugar.
  - "claves" = ficha corta (Profundidad…), se pinta en [data-ficha].
  - "nota" = el matiz: lo que se suele exagerar o lo que todavía no se sabe.
  - "revision": "revisado" = cotejado con la fuente enlazada (diciembre de 2026).
*/
window.DOSIS = {
  tema: "misterios de las profundidades",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Zona abisal · fondo marino",
      titulo: "Conocemos mejor la Luna que nuestro propio fondo marino",
      texto: [
        "En junio de 2025, el proyecto internacional Seabed 2030 anunció que solo el 27,3 % del fondo de los océanos está cartografiado con técnicas modernas, es decir, medido de verdad con sonar desde un barco.",
        "El resto lo conocemos por estimaciones desde satélite, que solo distinguen relieves de varios kilómetros. En cambio, la superficie de la Luna y la de Marte están cartografiadas enteras, y con más detalle."
      ],
      claves: [["Profundidad", "El océano tiene unos 3.700 m de profundidad media."]],
      nota: "La comparación con la Luna es cierta en resolución, pero no del todo justa: mapear bajo el agua exige sonar, porque la luz y el radar no atraviesan kilómetros de océano.",
      fuentes: [
        { texto: "The Nippon Foundation, «27.3% of World’s Ocean Floor Now Mapped in Seabed 2030 Project» (2025).", url: "https://tnfsa.nippon-foundation.or.jp/news/2756701" },
        { texto: "Hydro International, «The race to map the ocean floor: tackling the remaining 70%».", url: "https://www.hydro-international.com/content/article/the-race-to-map-the-ocean-floor-tackling-the-remaining-70" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Columna de agua · bahía de Monterrey",
      titulo: "Tres de cada cuatro animales del mar brillan",
      texto: [
        "Investigadores del MBARI revisaron 240 inmersiones de robots submarinos en la bahía de Monterrey (California), desde la superficie hasta los 4.000 m, y contaron más de 350.000 animales.",
        "Resultado: unas tres cuartas partes (el 76 %) pueden producir su propia luz. Entre las medusas y los sifonóforos, casi todos; entre los peces y los calamares, más o menos la mitad."
      ],
      claves: [["Profundidad", "De la superficie a 4.000 m."]],
      nota: "El dato es de una sola zona, la bahía de Monterrey, y cuenta animales de más de 1 cm. No es un censo de todo el océano.",
      fuentes: [
        { texto: "Martini, S. y Haddock, S. H. D. (2017). Quantification of bioluminescence from the surface to the deep sea demonstrates its predominance as an ecological trait. Scientific Reports, 7, 45750.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5379559/" },
        { texto: "MBARI, nota de prensa (10 de abril de 2017).", url: "https://www.mbari.org/?p=86796" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Fosa de Izu-Ogasawara · Japón",
      titulo: "El pez más profundo jamás filmado",
      texto: [
        "En agosto de 2022, una cámara con cebo filmó un pez babosa del género Pseudoliparis nadando a 8.336 metros de profundidad, en la fosa de Izu-Ogasawara, al sur de Japón.",
        "En la misma expedición se capturaron dos peces babosa a 8.022 m en la fosa de Japón: los primeros peces recogidos por debajo de los 8.000 metros. Lejos de parecer monstruos, son pequeños, rosados y gelatinosos."
      ],
      claves: [["Profundidad", "8.336 m (filmado) · 8.022 m (capturado)."]],
      nota: "No se sabe con exactitud a qué especie pertenecía el pez filmado.",
      fuentes: [
        { texto: "University of Western Australia, «Scientists break new record after finding world’s deepest fish» (abril de 2023).", url: "https://uwa.edu.au/news/Article/2023/April/Scientists-break-new-record-after-finding-worlds-deepest-fish" },
        { texto: "Natural History Museum (Londres), «Deepest ever fish filmed at depth of 8,336 metres».", url: "https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Fosa de Java · Indonesia",
      titulo: "El pulpo Dumbo que vive a casi 7 km",
      texto: [
        "En abril de 2019, una cámara posada en el fondo de la fosa de Java grabó un pulpo a 6.957 metros: el más profundo jamás visto. Parece un pulpo Dumbo, del género Grimpoteuthis, que nada batiendo unas aletas que recuerdan a las orejas del elefante de Disney.",
        "El récord anterior, una foto de 1971 frente a Barbados, estaba a unos 5.100 m: casi dos kilómetros más arriba. Según los autores, el hallazgo amplía el hábitat posible de los pulpos del 75 % al 99 % del fondo marino."
      ],
      claves: [["Profundidad", "6.957 m."]],
      nota: "Solo se le vio en vídeo, no se capturó, así que no se sabe qué especie es: podría ser una nueva.",
      fuentes: [
        { texto: "Jamieson, A. J. y Vecchione, M. (2020). First in situ observation of Cephalopoda at hadal depths. Marine Biology, 167, 82.", url: "https://link.springer.com/article/10.1007/s00227-020-03701-1" },
        { texto: "Hakai Magazine, «How low can an octopus go?».", url: "https://hakaimagazine.com/news/how-low-can-an-octopus-go/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Abismo Challenger · fosa de las Marianas",
      titulo: "Veinte minutos en el punto más hondo de la Tierra",
      texto: [
        "El 23 de enero de 1960, Jacques Piccard y el teniente de la Marina estadounidense Don Walsh bajaron en el batiscafo Trieste al abismo Challenger. Tardaron 4 horas y 47 minutos en llegar.",
        "Pasaron unos 20 minutos en el fondo, aunque el barro que levantaron les tapó casi toda la vista. Por el camino, a unos 9.900 m, oyeron un golpe: se había agrietado una ventana, por el cambio de temperatura, no por la presión."
      ],
      claves: [["Profundidad", "El fondo del abismo Challenger está a unos 10.900 m; las mediciones varían en decenas de metros."]],
      nota: "Contaron que vieron un «pez plano» en el fondo, pero hoy se cree que fue un error: el pez más profundo visto hasta hoy estaba a 8.336 metros.",
      fuentes: [
        { texto: "Naval History and Heritage Command, «H-041-6: Trieste and the First Dive to Deepest Part of the Oceans, January 1960».", url: "https://history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-041/h-041-6.html" },
        { texto: "NOAA Ocean Exploration, «Ambient Sound at Full Ocean Depth: Eavesdropping on the Challenger Deep».", url: "https://oceanexplorer.noaa.gov/explorations/16challenger/welcome.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Zona batial · islas Ogasawara",
      titulo: "El calamar gigante, filmado por fin en su casa",
      texto: [
        "Durante siglos fue un monstruo de leyenda conocido solo por cadáveres varados. En julio de 2012, una expedición frente a las islas Ogasawara (Japón) lo filmó vivo en su hábitat por primera vez.",
        "La clave fue un cebo de luz: la cámara Medusa, de la bióloga Edith Widder, imitaba el destello de una medusa en apuros. Antes solo había fotos fijas en el fondo (de 2004) y un vídeo de un ejemplar en la superficie."
      ],
      claves: [["Profundidad", "La cámara colgaba a unos 700 m."]],
      nota: "Las hembras más grandes pasan de los 10 m contando los dos tentáculos largos, pero muchas cifras que circulan por ahí están infladas.",
      fuentes: [
        { texto: "Nature News, «Giant squid filmed in its natural environment» (2013).", url: "https://www.nature.com/articles/nature.2013.12202" },
        { texto: "NOAA Research, «This is the second time a giant squid has been captured on camera in its deepwater habitat» (2019).", url: "https://research.noaa.gov/?p=22838" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Golfo de México · fondo marino",
      titulo: "Lagos bajo el mar, con orilla y todo",
      texto: [
        "En el fondo del golfo de México hay lagos: charcas de una salmuera muchas veces más salada que el agua del mar. Como es más densa, no se mezcla, y forma una superficie y una orilla propias.",
        "La salmuera es mortal para casi cualquier animal que se meta en ella, pero en la orilla crecen bancos de mejillones que viven gracias al metano disuelto."
      ],
      claves: [["Tamaño", "Desde un metro hasta unos 20 km de largo."]],
      nota: "A uno de ellos lo apodaron «el jacuzzi de la desesperación», pero es un mote periodístico, no un nombre científico.",
      fuentes: [
        { texto: "NOAA Ocean Exploration, «Brine Pool».", url: "https://oceanexplorer.noaa.gov/explorations/02mexico/background/brinepool/brinepool.html" },
        { texto: "Nautilus Live (Ocean Exploration Trust), «Brine Pool: Hot Tub of Despair» (vídeo, 2015).", url: "https://nautiluslive.org/video/2015/06/01/brine-pool-hot-tub-despair" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Zona de mínimo de oxígeno · Pacífico",
      titulo: "El calamar vampiro come nieve",
      texto: [
        "Con ese nombre (Vampyroteuthis infernalis, «calamar vampiro del infierno») cabría esperar un depredador feroz. Pues no: se alimenta de «nieve marina», los copos de restos de algas, animales muertos y excrementos que caen desde arriba.",
        "Despliega uno o dos filamentos finos, hasta ocho veces más largos que su cuerpo, a los que se pegan las partículas. Luego las envuelve en moco y se las lleva a la boca."
      ],
      claves: [["Dónde", "En aguas profundas casi sin oxígeno, donde pocos depredadores pueden vivir."]],
      nota: "Tiene el tamaño de un balón de fútbol americano. No es un calamar ni un pulpo: es el último superviviente de un linaje propio.",
      fuentes: [
        { texto: "Hoving, H. J. T. y Robison, B. H. (2012). Vampire squid: detritivores in the oxygen minimum zone. Proceedings of the Royal Society B, 279, 4559–4567.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3479720" },
        { texto: "MBARI, «MBARI researchers discover what vampire squids eat (it’s not what you think)».", url: "https://www.mbari.org/news/mbari-researchers-discover-what-vampire-squids-eat-its-not-what-you-think/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cañón de Monterrey · California",
      titulo: "Gusanos que se comen los huesos de las ballenas",
      texto: [
        "Cuando una ballena muere y cae al fondo, alimenta a todo un ecosistema durante años. En 2002, sobre los huesos de una ballena a casi 2.900 m en el cañón de Monterrey, apareció algo nuevo: Osedax, los «gusanos devoradores de huesos».",
        "No tienen boca ni estómago. Meten unas «raíces» verdes en el hueso, y bacterias que viven dentro de ellas digieren las grasas. Y las hembras llevan dentro decenas de machos diminutos que nunca pasan del tamaño de una larva."
      ],
      claves: [["Profundidad", "Unos 2.891 m."]],
      fuentes: [
        { texto: "Rouse, G. W., Goffredi, S. K. y Vrijenhoek, R. C. (2004). Osedax: bone-eating marine worms with dwarf males. Science, 305, 668–671." },
        { texto: "MBARI, «Whale carcass yields bone-devouring worms».", url: "https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cañones de Ningaloo · Australia",
      titulo: "¿El animal más largo del mundo? Una colonia",
      texto: [
        "En abril de 2020, el robot submarino del buque Falkor filmó en los cañones de Ningaloo, frente a Australia Occidental, un sifonóforo gigante del género Apolemia enroscado en espiral como un ovillo de hilo.",
        "Los científicos calcularon que mediría unos 46 metros: el mayor Apolemia jamás registrado y, quizá, el animal más largo conocido. En la misma expedición encontraron hasta 30 especies posiblemente nuevas."
      ],
      claves: [["Dónde", "Cañones submarinos frente a Australia Occidental, en el Índico."]],
      nota: "Ojo: un sifonóforo no es un animal único, sino una colonia de miles de individuos clónicos especializados. Y los 46 m son una estimación a partir del vídeo.",
      fuentes: [
        { texto: "Schmidt Ocean Institute / Western Australian Museum, nota de prensa en EurekAlert! (9 de abril de 2020).", url: "https://www.eurekalert.org/news-releases/784165" },
        { texto: "Smithsonian Magazine, «Watch this giant, eerie, string-like sea creature hunt for food in the Indian Ocean».", url: "https://www.smithsonianmag.com/smart-news/giant-eerie-string-creature-hunting-food-indian-ocean-180974647/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Atlántico Norte · Groenlandia",
      titulo: "Un tiburón que podría haber nacido antes que Newton",
      texto: [
        "El tiburón de Groenlandia vive en aguas frías y profundas del Atlántico Norte y crece menos de un centímetro al año. En 2016, un equipo midió el radiocarbono del centro del cristalino de los ojos de 28 hembras para calcular su edad.",
        "La mayor, de cinco metros, tendría entre 272 y 512 años. Es el vertebrado más longevo conocido, y las hembras no serían adultas hasta los 150 años, más o menos."
      ],
      claves: [["Crece", "Menos de 1 cm al año."]],
      nota: "La horquilla es enorme: la estimación central ronda los 390 años, pero con un margen de más de cien. No se sabe la edad exacta de ningún ejemplar.",
      fuentes: [
        { texto: "Nielsen, J. et al. (2016). Eye lens radiocarbon reveals centuries of longevity in the Greenland shark (Somniosus microcephalus). Science, 353, 702–704.", url: "https://pubmed.ncbi.nlm.nih.gov/27516602/" },
        { texto: "Nature News, «Greenland shark may live 400 years, smashing longevity record» (2016).", url: "https://www.nature.com/articles/nature.2016.20406" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Zona abisal · Pacífico central",
      titulo: "¿Oxígeno fabricado en la oscuridad?",
      texto: [
        "En 2024, un equipo dirigido por Andrew Sweetman publicó que, a unos 4.000 metros, en el fondo del Pacífico, el oxígeno aumentaba dentro de sus cámaras de medición en lugar de gastarse. Lo llamaron «oxígeno oscuro», porque allí no llega la luz para que haya fotosíntesis.",
        "Proponen que lo producen los nódulos polimetálicos, unas piedras ricas en metales, separando el agua con una pequeña corriente eléctrica, como una pila. Es un asunto delicado: esos nódulos son justo lo que quiere extraer la minería submarina."
      ],
      claves: [["Profundidad", "Unos 4.000 m, en la zona Clarion-Clipperton."]],
      nota: "No está confirmado. Otros científicos y una empresa minera lo discuten, y el propio equipo prepara nuevas expediciones para comprobarlo. Por ahora, es un misterio abierto.",
      fuentes: [
        { texto: "Sweetman, A. K. et al. (2024). Evidence of dark oxygen production at the abyssal seafloor. Nature Geoscience, 17, 737–739.", url: "https://open.bu.edu/items/70d9678d-5147-4957-a71d-56db6e7d7044" },
        { texto: "Smithsonian Magazine, «Scientists who found mysterious “dark oxygen” on the ocean floor plan a new expedition hoping to settle disputes».", url: "https://www.smithsonianmag.com/smart-news/scientists-who-found-mysterious-dark-oxygen-on-the-ocean-floor-plan-a-new-expedition-hoping-to-settle-disputes-180985889/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Zona crepuscular · Pacífico",
      titulo: "El pez con la cabeza transparente",
      texto: [
        "El pez barril (Macropinna microstoma) tiene la cabeza cubierta por un escudo transparente, como la cúpula de una cabina, y dentro se ven sus ojos: dos tubos verdes.",
        "Esos ojos giran. Mira hacia arriba para ver las siluetas de sus presas contra la poca luz que llega, y los gira hacia delante para atraparlas. Puede que el escudo le proteja de las células urticantes de los sifonóforos a los que roba comida."
      ],
      claves: [["Profundidad", "Entre unos 460 y 800 m."]],
      nota: "Lo del escudo como protección es una hipótesis de los científicos del MBARI, no algo demostrado.",
      fuentes: [
        { texto: "Robison, B. H. y Reisenbichler, K. R. (2008). Macropinna microstoma and the paradox of its tubular eyes. Copeia, 2008(4)." },
        { texto: "MBARI, «Barreleye» (ficha del animal).", url: "https://www.mbari.org/animal/barreleye/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Dorsal de las Galápagos · Pacífico",
      titulo: "El día que encontramos vida sin sol",
      texto: [
        "El 17 de febrero de 1977, el sumergible Alvin bajó a unos 2.500 metros cerca de las islas Galápagos para estudiar fuentes de agua caliente en el fondo. Los geólogos no esperaban vida, y se encontraron almejas de 30 cm, mejillones, cangrejos y gusanos de tubo con la punta roja.",
        "Todo ese oasis se alimenta de bacterias que sacan energía de sustancias químicas del agua de las fuentes, como el sulfuro de hidrógeno, no de la luz del sol. Cambió la idea de dónde puede haber vida."
      ],
      claves: [["Profundidad", "Unos 2.500 m."]],
      nota: "En aquella expedición no iba ningún biólogo: eran geólogos y oceanógrafos, y conservaron los animales en vodka, el único conservante que tenían a bordo.",
      fuentes: [
        { texto: "Woods Hole Oceanographic Institution, «1977: Astounding Discoveries» (historia de las fuentes hidrotermales).", url: "https://www.whoi.edu/feature/history-hydrothermal-vents/discovery/1977.html" },
        { texto: "NPR, «The deep-sea find that changed biology» (2011).", url: "https://www.npr.org/2011/12/05/142678239/the-deep-sea-find-that-changed-biology" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Zona batipelágica · todos los océanos",
      titulo: "El rape abisal y el macho que se funde con la hembra",
      texto: [
        "En algunas especies de rape de las profundidades, el macho, diminuto, muerde a la hembra y ya no la suelta: sus tejidos se funden y acaban compartiendo la sangre. Él pasa a depender de ella para alimentarse.",
        "En los casos extremos, la hembra mide más de 60 veces lo que el macho y pesa alrededor de medio millón de veces más. En 2020 se descubrió el truco: esas especies han perdido buena parte de los genes que hacen que el cuerpo rechace tejidos ajenos."
      ],
      claves: [["Especies", "Se conocen unas 160 especies de rapes abisales; no todas se fusionan."]],
      fuentes: [
        { texto: "Swann, J. B. et al. (2020). The immunogenetics of sexual parasitism. Science, 369, 1608–1615.", url: "https://pubmed.ncbi.nlm.nih.gov/32732279/" },
        { texto: "University of Washington News, «Deep-sea anglerfishes have evolved a new type of immune system» (2020).", url: "https://www.washington.edu/news/2020/07/30/deep-sea-anglerfishes-have-evolved-a-new-type-of-immune-system/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Zona crepuscular · todos los océanos",
      titulo: "La mayor migración del planeta ocurre cada noche",
      texto: [
        "Cada noche, miles de millones de pequeños peces, gambas, medusas y otros animales suben desde las profundidades hacia la superficie para comer al amparo de la oscuridad. Antes del amanecer, vuelven a bajar.",
        "Lo hacen todos los días, en todos los océanos. Además, al volver a la profundidad se llevan consigo carbono de la superficie, así que este ir y venir ayuda a guardar carbono en el fondo."
      ],
      claves: [["Recorrido", "Cientos de metros arriba y abajo, cada día."]],
      nota: "Es la mayor migración de la Tierra por número de animales, pero cada uno recorre poca distancia.",
      fuentes: [
        { texto: "NOAA Ocean Exploration, «What is the largest migration on Earth?».", url: "https://oceanexplorer.noaa.gov/facts/vertical-migration.html" },
        { texto: "NASA, «NASA-French space laser measures massive migration of ocean animals».", url: "https://www.nasa.gov/news-release/nasa-french-space-laser-measures-massive-migration-of-ocean-animals/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Pacífico Sur · hidrófonos",
      titulo: "El «Bloop», el sonido que no era un monstruo",
      texto: [
        "En 1997, unos hidrófonos de la NOAA que escuchaban volcanes submarinos en el Pacífico Sur captaron un sonido grave y potentísimo, distinto a todo lo conocido. Se oyó en sensores separados por miles de kilómetros y lo apodaron «Bloop».",
        "Durante años se especuló con un animal gigante. En 2005, con hidrófonos más cerca de la Antártida, se resolvió: era un «sismo de hielo», el crujido de un iceberg rompiéndose y desprendiéndose de un glaciar."
      ],
      claves: [["Dónde", "Pacífico Sur, con origen probable en la costa antártica."]],
      nota: "Un misterio resuelto: no hay ningún animal conocido capaz de hacer un sonido tan fuerte.",
      fuentes: [
        { texto: "NOAA Ocean Service, «What is the Bloop?».", url: "https://oceanservice.noaa.gov/facts/bloop.html" },
        { texto: "NOAA PMEL Acoustics Program, «Bloop».", url: "https://pmel.noaa.gov/acoustics/sounds/bloop.html" }
      ],
      revision: "revisado"
    }
  ]
};
