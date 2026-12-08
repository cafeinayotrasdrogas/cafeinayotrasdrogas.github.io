/*
  Datos de la temática Wanderlust: cada día, un destino del mundo al que querrás viajar.
  Destinos de todos los continentes, con lo que los hace especiales y cuándo conviene ir.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y, al acabar, vuelve a empezar.
  - "cultura" = región · país.
  - "claves" = ficha corta (Cuándo ir, Ojo…), se pinta en [data-ficha].
  - "nota" = el matiz: lo que se suele exagerar o lo que no se puede afirmar.
  - "revision": "revisado" = cotejado con la fuente enlazada (diciembre de 2026).
  Las fechas de temporada son orientativas: el clima de cada año cambia.
*/
window.DOSIS = {
  tema: "wanderlust",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Altiplano · Bolivia",
      titulo: "Salar de Uyuni, el cielo bajo los pies",
      texto: [
        "Es el mayor desierto de sal del mundo: unos 10.582 km², a 3.656 metros de altitud.",
        "Cuando llueve, una capa fina de agua cubre la sal y el salar se convierte en un espejo: el horizonte desaparece y parece que caminas sobre las nubes. En la época seca, la sal endurecida dibuja polígonos hasta donde alcanza la vista."
      ],
      claves: [["Cuándo ir", "De diciembre a abril para el efecto espejo; de mayo a noviembre, salar seco y polígonos (y más frío)."]],
      nota: "El espejo no está garantizado: depende de que haya llovido lo justo. Con demasiada agua, algunas zonas no se pueden recorrer.",
      fuentes: [
        { texto: "Encyclopaedia Britannica, «Uyuni Salt Flat».", url: "https://www.britannica.com/topic/Uyuni-Salt-Flat" },
        { texto: "National Geographic, «How to see Salar de Uyuni».", url: "https://www.nationalgeographic.com/travel/article/how-to-see-salar-de-uyuni-salt-flats-bolivia" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Kioto · Japón",
      titulo: "Fushimi Inari, un túnel de miles de puertas rojas",
      texto: [
        "Por la ladera del monte Inari suben senderos cubiertos por unas 10.000 puertas torii de color bermellón, una detrás de otra, como un túnel.",
        "Cada puerta es una donación de una persona o una empresa, con su nombre escrito en el poste. Subir a la cima y volver lleva unas dos o tres horas, aunque puedes dar la vuelta cuando quieras."
      ],
      claves: [["Cuándo ir", "Abierto siempre y gratis, a cualquier hora. Primavera y otoño son las estaciones más agradables en Kioto."]],
      nota: "Nadie da una cifra exacta de torii: las fuentes oficiales hablan de «miles» o de «unas 10.000», y se donan y renuevan continuamente.",
      fuentes: [
        { texto: "Japan National Tourism Organization, «Fushimi Inari Taisha Shrine».", url: "https://www.japan.travel/en/spot/1128/" },
        { texto: "japan-guide.com, «Fushimi Inari Shrine».", url: "https://www.japan-guide.com/e//e3915.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Nordland · Noruega",
      titulo: "Lofoten, auroras en invierno y sol a medianoche en verano",
      texto: [
        "Estas islas están por encima del círculo polar ártico: picos de granito que salen directamente del mar, playas blancas y casitas rojas de pescadores.",
        "Entre finales de agosto y mediados de abril se pueden ver auroras boreales. Y entre el 28 de mayo y el 14 de julio, el sol no llega a ponerse."
      ],
      claves: [["Cuándo ir", "Septiembre a marzo para las auroras (noches oscuras); finales de mayo a mediados de julio para el sol de medianoche."]],
      nota: "Las auroras dependen de la actividad solar y de que no haya nubes, y en Lofoten el tiempo cambia mucho. Ninguna fecha las asegura.",
      fuentes: [
        { texto: "Visit Lofoten, «Midnight sun in Lofoten».", url: "https://visitlofoten.com/en/topic/midnight-sun-in-lofoten/" },
        { texto: "Visit Lofoten, «When, where, how to see the northern lights».", url: "https://visitlofoten.com/en/?p=108" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Desierto del Namib · Namibia",
      titulo: "Sossusvlei, dunas rojas en el desierto que bebe niebla",
      texto: [
        "En el mar de arena del Namib casi nunca llueve: la niebla que entra desde el Atlántico es la principal fuente de agua de sus plantas y animales.",
        "En Sossusvlei las dunas pasan de 300 metros. Al lado, en Deadvlei, siguen en pie árboles muertos hace siglos sobre una arcilla blanca, y no se pudren porque el aire es demasiado seco."
      ],
      claves: [["Cuándo ir", "De mayo a octubre (invierno seco): días de 20–25 °C y noches frías. Hay que entrar al amanecer para subir antes del calor."]],
      nota: "La altura de las dunas cambia según quién la mida: a Big Daddy se le dan entre 325 y 350 m. Y la edad de los árboles de Deadvlei se cita entre 600 y 900 años.",
      fuentes: [
        { texto: "UICN, World Heritage Outlook, «Namib Sand Sea».", url: "https://worldheritageoutlook.iucn.org/node/1175" },
        { texto: "Responsible Travel, «Sossusvlei and Deadvlei».", url: "https://www.responsibletravel.com/holidays/namibia/travel-guide/sossusvlei-and-deadvlei" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Misiones · Argentina y Brasil",
      titulo: "Iguazú, una herradura de agua de casi tres kilómetros",
      texto: [
        "El río Iguazú cae unos 80 metros a lo largo de casi tres kilómetros, repartido en decenas de saltos en forma de media luna, en plena selva.",
        "Desde las pasarelas de la Garganta del Diablo el agua cae tan cerca que la espuma te empapa. Se ve desde los dos países, y cada lado ofrece una vista distinta."
      ],
      claves: [["Cuándo ir", "Todo el año. De diciembre a febrero baja más agua (y más gente); de abril a junio y en agosto–septiembre, tiempo más seco y tranquilo."]],
      nota: "El número de saltos varía con el caudal del río: según la época se cuentan más o menos. Por eso aquí no damos una cifra exacta.",
      fuentes: [
        { texto: "UICN, World Heritage Outlook, «Iguazú National Park».", url: "https://worldheritageoutlook.iucn.org/node/1007" },
        { texto: "Responsible Travel, «Best time to visit Iguazú Falls».", url: "https://www.responsibletravel.com/holidays/iguazu-falls/travel-guide/best-time-to-visit-iguazu-falls" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Lika · Croacia",
      titulo: "Plitvice, lagos que construyen sus propias presas",
      texto: [
        "Dieciséis lagos grandes, y muchos más pequeños, bajan escalonados por un valle unidos por cascadas, con un agua entre turquesa y verde.",
        "Las presas que los separan son de toba: roca que crece poco a poco cuando la cal del agua se deposita sobre musgos y algas. Algunas barreras crecen varios milímetros al año, así que el paisaje sigue cambiando. Es Patrimonio Mundial desde 1979."
      ],
      claves: [["Cuándo ir", "Abril, mayo y octubre: menos gente y entradas más baratas. En julio y agosto, llega temprano."]],
      nota: "Cada barrera crece a su ritmo: medidas recientes dan unos 5,6 mm al año en la salida del lago Kozjak, y el triple en la del Prošćansko.",
      fuentes: [
        { texto: "Parque Nacional de los Lagos de Plitvice, «Tufa».", url: "https://np-plitvicka-jezera.hr/en/natural-and-cultural-heritage/natural-heritage/tufa/" },
        { texto: "National Geographic, «Everything you should know about Plitvice Lakes».", url: "https://www.nationalgeographic.com/travel/article/everything-you-should-know-about-plitvice-lakes-national-park-croatia" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Siem Reap · Camboya",
      titulo: "Angkor Wat, el mayor edificio religioso del mundo",
      texto: [
        "Lo construyó el rey jemer Suryavarman II entre 1113 y 1150, dedicado al dios hindú Vishnu. El recinto ocupa unas 162 hectáreas, rodeado por un foso enorme.",
        "Ver salir el sol tras sus cinco torres, reflejadas en el estanque, es uno de esos momentos que justifican madrugar en vacaciones."
      ],
      claves: [["Cuándo ir", "De noviembre a febrero: seco y menos caluroso (y más lleno). En julio y agosto hay menos gente, fosos llenos y templos cubiertos de musgo."]],
      nota: "Con el tiempo pasó a ser un templo budista, y lo sigue siendo. «El mayor» se refiere a superficie, según Guinness World Records.",
      fuentes: [
        { texto: "Guinness World Records, «Largest religious structure».", url: "https://www.guinnessworldrecords.com/world-records/largest-religious-structure" },
        { texto: "Lonely Planet, «Best time to visit Cambodia».", url: "https://www.lonelyplanet.com/articles/best-time-to-visit-cambodia" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Maranhão · Brasil",
      titulo: "Lençóis Maranhenses, el desierto lleno de lagunas",
      texto: [
        "Unos 1.500 km² de dunas blancas junto al Atlántico. Tras la temporada de lluvias, el agua se queda atrapada entre las dunas y forma miles de lagunas azules y verdes.",
        "No se filtran porque debajo de la arena hay una capa de sedimento compacto e impermeable. Desde 2024 es Patrimonio Mundial de la UNESCO."
      ],
      claves: [["Cuándo ir", "De mayo a septiembre, cuando las lagunas están más llenas. En noviembre están en su punto más seco."]],
      nota: "Aunque lo llamen desierto, tiene una temporada de lluvias intensas, de febrero a mayo: de ahí salen las lagunas, que encogen a lo largo de la estación seca.",
      fuentes: [
        { texto: "ICMBio (Parque Nacional), «Visitant guide».", url: "https://www.icmbio.gov.br/parnalencoismaranhenses/visitant-guide.html" },
        { texto: "Live Science, «Lençóis Maranhenses».", url: "https://www.livescience.com/planet-earth/rivers-oceans/lencois-maranhenses-brazils-dune-filled-expanse-that-sits-at-the-intersection-of-3-biomes" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Ma'an · Jordania",
      titulo: "Petra, la ciudad tallada en la roca rosa",
      texto: [
        "Los nabateos tallaron templos y tumbas directamente en las paredes de arenisca de un desfiladero. Se entra por el Siq, un cañón estrecho que de pronto se abre ante la fachada del Tesoro.",
        "Para Europa fue una ciudad perdida hasta el 22 de agosto de 1812, cuando el explorador suizo Johann Ludwig Burckhardt entró disfrazado, con la excusa de sacrificar una cabra en la tumba de Aarón."
      ],
      claves: [["Cuándo ir", "De marzo a mayo y de septiembre a noviembre, con unos 20–25 °C. Petra de noche: de domingo a jueves."]],
      nota: "«Perdida» solo para los europeos: los habitantes de la zona siempre la conocieron, y la guardaban de los forasteros.",
      fuentes: [
        { texto: "Universidad de Cambridge, «The man who discovered a lost wonder of the world».", url: "https://www.cam.ac.uk/research/news/the-man-who-discovered-a-lost-wonder-of-the-world" },
        { texto: "Visit Jordan (turismo oficial), «Best time to go to Petra».", url: "https://international.visitjordan.com/blog/external/7625/best-time-to-go-to-petra-jordan/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Fiordland · Nueva Zelanda",
      titulo: "Milford Sound, mejor con lluvia",
      texto: [
        "Este fiordo recibe más de 6.000 mm de lluvia al año, más de diez veces lo que cae en Madrid. Las paredes de roca caen a pico sobre el agua.",
        "Lo bonito es que, cuando llueve fuerte, aparecen cientos de cascadas temporales por todas las paredes. Algunas, como Fairy Falls, solo se ven durante la lluvia o justo después."
      ],
      claves: [["Cuándo ir", "Todo el año. Un día de lluvia no es mala suerte: es cuando más cascadas hay."]],
      nota: "Las cifras de lluvia varían por año y por estación de medida: se citan entre 6.000 y 7.000 mm de media.",
      fuentes: [
        { texto: "Te Ara, Enciclopedia de Nueva Zelanda, «Fiordland».", url: "https://teara.govt.nz/en/node/10316" },
        { texto: "RealNZ, «Milford Sound in the rain».", url: "https://www.realnz.com/en/blog/milford-sound-in-the-rain/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Rif · Marruecos",
      titulo: "Chefchaouen, la ciudad azul de las montañas",
      texto: [
        "Fundada en 1471 a los pies del Rif, fue refugio de moriscos expulsados de al-Ándalus. Su medina tiene casas, escaleras y callejones pintados de todos los tonos de azul.",
        "Es un color único entre las ciudades de Marruecos, y pasear sin rumbo por ella es el plan entero."
      ],
      claves: [["Cuándo ir", "Primavera y otoño, cuando la montaña no está ni helada ni a pleno sol."]],
      nota: "Nadie sabe con certeza por qué es azul. La explicación más repetida lo atribuye a familias judías llegadas en los años treinta; otra, de espantar mosquitos. Ninguna está confirmada.",
      fuentes: [
        { texto: "Encyclopaedia Britannica, «Chefchaouene».", url: "https://www.britannica.com/place/Chefchaouene" },
        { texto: "AFAR, «Why is Chefchaouen blue?».", url: "https://www.afar.com/magazine/why-is-chefchaouen-blue" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Quang Ninh · Vietnam",
      titulo: "Bahía de Ha Long, 1.600 islas de piedra caliza",
      texto: [
        "En el golfo de Tonkín asoman unas 1.600 islas e islotes de caliza, torres verdes que salen del agua esmeralda, muchas con cuevas.",
        "Se recorre en barco, y dormir a bordo para ver el amanecer entre los peñascos es la forma más tranquila de vivirla."
      ],
      claves: [["Cuándo ir", "Octubre y noviembre son los mejores meses. Evita agosto y septiembre (más riesgo de tormentas); en invierno suele haber bruma."]],
      nota: "Las tormentas pueden cerrar el puerto unos días incluso fuera de temporada: conviene dejar un día de margen.",
      fuentes: [
        { texto: "UICN, World Heritage Outlook, «Ha Long Bay – Cat Ba Archipelago».", url: "https://worldheritageoutlook.iucn.org/node/1128" },
        { texto: "Vietnam Tourism, «Best time to visit Ha Long Bay».", url: "https://www.vietnamtourism.com/en/best-time-to-visit-ha-long-bay-weather-month-by-month" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cuzco · Perú",
      titulo: "Machu Picchu, la ciudadela entre nubes",
      texto: [
        "La ciudadela inca está colgada en una cresta entre montañas, sobre el río Urubamba. Muchas mañanas amanece envuelta en niebla que se va levantando poco a poco.",
        "Se puede llegar en tren y autobús, o a pie por el Camino Inca, una ruta de varios días entre ruinas, selva de nubes y pasos de montaña."
      ],
      claves: [["Cuándo ir", "De mayo a octubre (temporada seca). En febrero el Camino Inca cierra por mantenimiento."]],
      nota: "Las entradas y los permisos del Camino Inca tienen cupo diario y se agotan meses antes en temporada alta.",
      fuentes: [
        { texto: "Andina (agencia estatal de Perú), «Inca Trail to Machu Picchu: sections closed in February».", url: "https://andina.pe/ingles/noticia-inca-trail-to-machu-picchu-learn-which-sections-will-be-closed-to-tourists-in-february-1060802.aspx" },
        { texto: "Intrepid Travel, «Best time to visit Machu Picchu».", url: "https://www.intrepidtravel.com/us/peru/machu-picchu/best-time-to-visit" }
      ],
      revision: "pendiente"
    },
    {
      cultura: "Anatolia central · Turquía",
      titulo: "Capadocia, chimeneas de hadas y globos al amanecer",
      texto: [
        "La ceniza de antiguos volcanes se convirtió en toba, una roca blanda que el viento y el agua han tallado en cientos de conos y pilares. En ellos se excavaron casas, iglesias bizantinas con frescos y hasta ciudades subterráneas como Derinkuyu.",
        "Al amanecer, decenas de globos despegan a la vez y flotan sobre los valles."
      ],
      claves: [["Cuándo ir", "Primavera y otoño. Los globos vuelan todo el año, pero solo si el viento lo permite."]],
      nota: "Los vuelos se cancelan a menudo por el viento: si quieres volar, resérvalo para tu primera mañana y así tendrás margen.",
      fuentes: [
        { texto: "UICN, World Heritage Outlook, «Göreme National Park and the Rock Sites of Cappadocia».", url: "https://worldheritageoutlook.iucn.org/node/1109" },
        { texto: "Go Türkiye (turismo oficial), «Cappadocia hot air balloons: things to know».", url: "https://goturkiye.com/cappadocia-hot-air-balloons-things-to-know-before-you-fly" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Rapa Nui · Chile",
      titulo: "Isla de Pascua, la de los moái",
      texto: [
        "En mitad del Pacífico hay unos 900 moái, las grandes estatuas de piedra de los antiguos rapanui. Unos 400 siguen en Rano Raraku, el volcán apagado de cuya roca se tallaron.",
        "Allí quedó también el más grande, sin terminar: Te Tokanga, de más de 21 metros."
      ],
      claves: [["Cuándo ir", "En la primera quincena de febrero se celebra la Tapati, la gran fiesta de la isla, con competiciones tradicionales."]],
      nota: "La cifra de moái cambia según quién los cuente (terminados, a medio tallar, caídos): unos 900 es la que da el turismo oficial de Chile.",
      fuentes: [
        { texto: "Chile Travel (turismo oficial), «Facts about the Rapa Nui moai».", url: "https://chile.travel/en/blog-en/facts-rapa-nui-moai" },
        { texto: "Chile Travel, «Tapati Rapa Nui».", url: "https://chile.travel/en/events/tapati-rapa-nui" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Alberta · Canadá",
      titulo: "Lago Moraine, un turquesa hecho de roca molida",
      texto: [
        "En el parque nacional de Banff, el lago Moraine brilla bajo diez picos nevados con un turquesa que parece retocado.",
        "El color viene de la «harina de roca»: los glaciares muelen la piedra y el agua del deshielo arrastra ese polvo finísimo hasta el lago, donde refleja la luz."
      ],
      claves: [["Cuándo ir", "De junio a mediados de octubre, cuando funciona el autobús de Parks Canada. La carretera está cerrada a coches particulares todo el año."]],
      nota: "Investigadores de la Universidad de Alberta avisan de que, al encogerse los glaciares, llega menos harina de roca y estos lagos van perdiendo su turquesa.",
      fuentes: [
        { texto: "Parks Canada, «Visiting Lake Louise and Moraine Lake».", url: "https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise" },
        { texto: "Universidad de Alberta, «Lakes in Canadian Rockies are losing their turquoise lustre».", url: "https://www.ualberta.ca/en/folio/2021/09/lakes-in-canadian-rockies-are-losing-their-turquoise-lustre-as-glaciers-fade-say-researchers.html" }
      ],
      revision: "revisado"
    }
  ]
};
