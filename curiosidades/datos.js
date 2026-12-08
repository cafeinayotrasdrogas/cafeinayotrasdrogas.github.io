/*
  Datos de la temática Curiosidad (curiosidades variadas del mundo: geografía,
  objetos, fechas, comida, símbolos…). No repite lo que ya tienen Animales,
  Ciencia, Historia, Etimología, Astrofísica o Estudios curiosos.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = ámbito y lugar o fecha del dato.
  - "nota" = el matiz: lo que se suele exagerar o lo que no se puede afirmar.
  - "revision": "revisado" = cotejado con la fuente enlazada (diciembre de 2026).
*/
window.DOSIS = {
  tema: "curiosidad",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Fechas · Inglaterra y México",
      titulo: "La Universidad de Oxford es más antigua que los aztecas",
      texto: [
        "En Oxford ya se enseñaba por lo menos en 1096. Tenochtitlan, la capital de los aztecas, se fundó hacia 1325: más de dos siglos después.",
        "Cuando los mexicas levantaron su ciudad sobre el lago de Texcoco, Oxford ya tenía estudiantes, maestros y peleas con los vecinos del pueblo."
      ],
      nota: "Oxford no tiene una fecha de fundación exacta: 1096 es el primer año en que hay constancia de enseñanza. Y comparamos con la fundación de Tenochtitlan; el imperio azteca como tal se formó aún más tarde, en 1428.",
      fuentes: [
        { texto: "Encyclopaedia Britannica, «What University Is Older Than the Aztec Empire?».", url: "https://www.britannica.com/one-good-fact/what-university-is-older-than-the-aztec-empire" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Geografía · Pacífico Sur",
      titulo: "En el punto Nemo, los humanos más cercanos están en el espacio",
      texto: [
        "El punto Nemo es el lugar del océano más alejado de cualquier tierra: unos 2.688 km hasta la isla más próxima. Se calculó en 1992 y se llama así por el capitán Nemo de Julio Verne.",
        "La Estación Espacial Internacional orbita a unos 400 km de altura. Así que, cuando pasa por encima, sus astronautas son las personas más cercanas a quien esté allí."
      ],
      nota: "Las agencias espaciales lo usan como «cementerio de naves»: allí hicieron caer, por ejemplo, la estación rusa Mir en 2001.",
      fuentes: [
        { texto: "BBC Sky at Night Magazine, «Point Nemo».", url: "https://www.skyatnightmagazine.com/earth-from-space/point-nemo" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Relojes · Francia",
      titulo: "El país con más husos horarios es Francia",
      texto: [
        "Francia usa 12 horas locales distintas, más que Rusia (11) o Estados Unidos (11).",
        "La Francia europea tiene una sola, pero sus territorios de ultramar están repartidos por el mundo: Polinesia Francesa, Nueva Caledonia, la Guayana, Reunión, San Pedro y Miquelón…"
      ],
      nota: "La cuenta no incluye el horario de verano. Si se cuenta, cuando San Pedro y Miquelón cambia la hora, salen 13.",
      fuentes: [
        { texto: "timeanddate.com, «Which Country Has the Most Time Zones?».", url: "https://www.timeanddate.com/time/country-with-the-most-time-zones.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Monumentos · París",
      titulo: "La torre Eiffel se inclina para huir del sol",
      texto: [
        "En un día soleado, el lado de la torre que da al sol se calienta y se dilata más que el de la sombra. Resultado: la cima se aparta del sol y, a lo largo del día, dibuja una curva de unos 15 centímetros.",
        "Con el calor también crece un poco, y con el frío encoge."
      ],
      nota: "Circula mucho que «en verano crece 15 cm». La web oficial de la torre habla de que gana o pierde «unos milímetros» de altura; los 15 cm son de la curva que hace la cima, no del crecimiento.",
      fuentes: [
        { texto: "Torre Eiffel (web oficial), «Why does the Eiffel Tower change size?».", url: "https://www.toureiffel.paris/en/news/history-and-culture/why-does-eiffel-tower-change-size" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Geografía · Ecuador",
      titulo: "El punto más alejado del centro de la Tierra no está en el Everest",
      texto: [
        "La Tierra no es una esfera perfecta: está un poco abombada por el ecuador. Por eso la cima del volcán Chimborazo, en Ecuador, queda más de 2 km más lejos del centro del planeta que la del Everest.",
        "El Everest sigue siendo la montaña más alta sobre el nivel del mar (8.848 m, frente a los 6.268 m del Chimborazo). Depende de desde dónde midas."
      ],
      nota: "Y si se mide desde la base, la más alta es el Mauna Kea, en Hawái: más de 10.000 m, casi todos bajo el mar.",
      fuentes: [
        { texto: "NOAA (EE. UU.), «What is the highest point on Earth as measured from Earth's center?».", url: "https://oceanservice.noaa.gov/facts/highestpoint.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comida · Botánica",
      titulo: "El plátano es una baya; la fresa, no",
      texto: [
        "Para la botánica, una baya es un fruto carnoso que sale de una flor con un solo ovario y tiene varias semillas dentro. El plátano, el tomate, la uva o el kiwi cumplen la definición.",
        "La fresa y la frambuesa no: vienen de flores con muchos ovarios. Los puntitos de la fresa son, en realidad, sus frutos de verdad, cada uno con una semilla."
      ],
      nota: "Es una cuestión de definición botánica: en la cocina y en el mercado, «baya» se sigue usando para frutos pequeños como la fresa, y nadie está equivocado.",
      fuentes: [
        { texto: "Live Science, «Why are bananas berries, but strawberries aren't?» (con declaraciones de Judy Jernstedt, Universidad de California en Davis).", url: "https://www.livescience.com/57477-why-are-bananas-considered-berries.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Agua · Siberia",
      titulo: "Un solo lago guarda la quinta parte del agua dulce líquida del mundo",
      texto: [
        "El lago Baikal, en Siberia, contiene alrededor del 20 % de todas las reservas de agua dulce del planeta que no están congeladas.",
        "Es también el lago más profundo (unos 1.700 m) y el más antiguo: se formó hace unos 25 millones de años."
      ],
      nota: "Las cifras son las de la UNESCO; la profundidad máxima medida suele darse como 1.642 m, y la UNESCO la redondea a 1.700.",
      fuentes: [
        { texto: "UNESCO, Patrimonio Mundial, «Lake Baikal».", url: "https://whc.unesco.org/en/list/754/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Mitos · China",
      titulo: "La Gran Muralla no se ve desde la Luna",
      texto: [
        "Es uno de los «datos» más repetidos y es falso. La NASA lo dice sin rodeos: la muralla no es visible desde la Luna.",
        "Ni siquiera desde la órbita baja, a unos 400 km, es fácil: es muy larga, pero estrecha y del mismo color que el terreno. Las fotos que la muestran desde el espacio se hacen con teleobjetivos potentes."
      ],
      nota: "Desde la órbita baja sí se distinguen a simple vista otras obras humanas, como ciudades iluminadas de noche o grandes aeropuertos.",
      fuentes: [
        { texto: "NASA, «Great Wall» (imagen y texto).", url: "https://www.nasa.gov/image-article/great-wall" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Fronteras · Bélgica y Países Bajos",
      titulo: "Un pueblo donde la frontera cruza las casas",
      texto: [
        "Baarle es en realidad dos municipios mezclados: Baarle-Hertog (Bélgica) está hecho de 22 trocitos rodeados por Baarle-Nassau (Países Bajos), y dentro de algunos de esos trocitos hay a su vez enclaves neerlandeses.",
        "La frontera, marcada con cruces blancas en el suelo, atraviesa calles, tiendas y hasta viviendas. Para saber de qué país es una casa, manda la puerta principal."
      ],
      nota: "Las cifras de enclaves varían según si se cuentan los de un solo lado o todos: 22 belgas y 8 neerlandeses (7 de ellos dentro de los belgas).",
      fuentes: [
        { texto: "Euronews, «This is the world's most complex border situation» (21-03-2018).", url: "https://www.euronews.com/2018/03/21/this-is-the-world-s-most-complex-border-situation" },
        { texto: "DutchNews, «Dutch destinations: untangle the history of Baarle-Nassau/Baarle-Hertog» (2021).", url: "https://www.dutchnews.nl/features/2021/08/dutch-destinations-untangle-the-history-of-baarle-nassau-baarle-hertog/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Medidas · Australia y la Luna",
      titulo: "Australia es más ancha que la Luna",
      texto: [
        "La Luna mide unos 3.475 km de diámetro. Australia, de este a oeste, casi 4.000 km.",
        "Así que, si pusieras la Luna encima de un mapa de Australia a la misma escala, sobraría continente por los lados."
      ],
      nota: "Solo vale para la anchura. La superficie de la Luna (unos 38 millones de km²) es casi cinco veces la de Australia.",
      fuentes: [
        { texto: "Snopes, «Is Australia Wider Than the Moon?» (diámetro lunar según la NASA).", url: "https://www.snopes.com/fact-check/australia-wider-than-earths-moon/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Inventos · Escocia, 1843",
      titulo: "El fax es más antiguo que el teléfono",
      texto: [
        "En 1843 el relojero escocés Alexander Bain patentó un sistema para reproducir a distancia, por cables, una imagen o un texto: el antepasado del fax.",
        "El teléfono de Bell llegó en 1876, más de 30 años después."
      ],
      nota: "Lo de Bain fue una patente y unos prototipos. El fax de uso comercial tardó: el primer servicio regular (el pantelégrafo de Caselli, en Francia) empezó en 1865.",
      fuentes: [
        { texto: "Encyclopaedia Britannica, «Alexander Bain, Scottish inventor».", url: "https://www.britannica.com/biography/Alexander-Bain-Scottish-inventor" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Símbolos · Escocia",
      titulo: "El animal nacional de Escocia es el unicornio",
      texto: [
        "Escocia tiene como animal nacional uno que no existe. El unicornio entró en el escudo real escocés hacia mediados del siglo XVI, y antes de 1603 lo sostenían dos unicornios.",
        "En 1603, cuando Jacobo VI de Escocia heredó también la corona inglesa, cambió uno de los unicornios por el león inglés. Por eso el escudo británico de hoy lleva un león y un unicornio."
      ],
      nota: "Simbolizaba pureza y fuerza. En el escudo suele aparecer encadenado; la explicación más repetida es que era tan salvaje que solo así se le podía dominar, pero no hay un documento que lo confirme.",
      fuentes: [
        { texto: "National Trust for Scotland, «The unicorn – Scotland's national animal».", url: "https://www.nts.org.uk/stories/the-unicorn-scotlands-national-animal" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Fronteras · Cerdaña",
      titulo: "Llívia se quedó en España por ser «villa»",
      texto: [
        "En el Tratado de los Pirineos (1659), España cedió a Francia 33 pueblos de la Cerdaña. Los negociadores españoles defendieron que Llívia no era un pueblo, sino una villa (título que tenía desde 1528), así que no entraba en el reparto.",
        "Francia lo aceptó en 1660. Desde entonces, Llívia es un trozo de España de unos 13 km² rodeado por Francia, unido al resto del país por una carretera de libre paso."
      ],
      nota: "Es la explicación tradicional y la que da la propia villa; no hemos podido cotejar el texto original del tratado de 1660.",
      fuentes: [
        { texto: "Xataka, «Hay una “ciudad” que se quedó en España por una palabra…».", url: "https://www.xataka.com/magnet/hay-ciudad-que-se-quedo-espana-palabra-hoy-trozo-territorio-espanol-rodeado-francia" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Mapas · Estados Unidos",
      titulo: "Alaska es a la vez el estado más occidental y el más oriental",
      texto: [
        "Las islas Aleutianas, en Alaska, se extienden tan al oeste que cruzan el meridiano 180. Así que, contando la longitud como este u oeste, el punto más occidental y el más oriental de Estados Unidos están los dos en Alaska.",
        "Y también el más septentrional: Point Barrow."
      ],
      nota: "Depende de cómo se mida. Si se cuenta la longitud de 0 a 360° o «lo que queda más a la derecha en el mapa», el punto más oriental pasa a ser Maine.",
      fuentes: [
        { texto: "Gobierno de Alaska, «About Alaska's geography».", url: "https://alaska.gov/Kids/learn/aboutgeography.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Clima · Antártida",
      titulo: "El desierto más grande del mundo está lleno de hielo",
      texto: [
        "Un desierto no se define por la arena o el calor, sino por lo poco que llueve o nieva. En el interior de la Antártida caen a veces unos 50 mm de agua al año.",
        "Por eso el desierto más grande del mundo es la Antártida: unos 14 millones de km². El Sáhara, el mayor desierto cálido, tiene unos 9,1 millones."
      ],
      nota: "El hielo que la cubre se ha ido acumulando durante muchísimo tiempo, precisamente porque casi no se derrite.",
      fuentes: [
        { texto: "Guinness World Records, «Largest desert».", url: "https://www.guinnessworldrecords.com/world-records/largest-desert-(cold)" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Fechas · Egipto",
      titulo: "Cleopatra vivió más cerca de la llegada a la Luna que de las pirámides",
      texto: [
        "La Gran Pirámide de Guiza se terminó a principios del siglo XXV antes de nuestra era. Cleopatra nació en el 69 a. C.: unos 2.400 años después.",
        "Entre su nacimiento y el primer paso en la Luna (1969) hay unos 2.040 años. Para ella, las pirámides ya eran más antiguas de lo que ella es para nosotros."
      ],
      nota: "Las fechas del antiguo Egipto tienen márgenes de décadas, pero ni con el cálculo más ajustado cambia el resultado.",
      fuentes: [
        { texto: "Encyclopaedia Britannica, «Great Pyramid of Giza».", url: "https://www.britannica.com/place/Great-Pyramid-of-Giza" }
      ],
      revision: "revisado"
    }
  ]
};
