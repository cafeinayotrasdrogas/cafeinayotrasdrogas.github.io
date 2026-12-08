/*
  Datos de la temática Pájaros: cada día, un dato sobre aves, comprobado y con su fuente.
  Las aves de la taza son norteamericanas (cardenal, azulejo, ampelis, oropéndola, arrendajo azul,
  jilguero, carbonero y pico); los datos son de aves de todo el mundo.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y, al acabar, vuelve a empezar.
  - "cultura" = nombre común · nombre científico.
  - "claves" = ficha corta (Dónde vive), se pinta en [data-ficha].
  - "nota" = el matiz: lo que se suele exagerar o lo que no se puede afirmar.
  - "revision": "revisado" = cotejado con la fuente enlazada (diciembre de 2026).
*/
window.DOSIS = {
  tema: "pájaros",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Carbonero cabecinegro · Poecile atricapillus",
      titulo: "Cuantos más «di», más peligroso es el depredador",
      texto: [
        "El carbonero de la taza (el de capucha y babero negros, abajo a la derecha) se llama en inglés «chickadee» por su reclamo: «chic-a-di-di-di». Y ese «di» final no es un adorno.",
        "Un estudio de la Universidad de Washington analizó más de 5.000 reclamos de alarma ante 15 depredadores vivos. Cuanto más pequeño y ágil era el depredador (y por tanto más peligroso para un carbonero), más notas «di» añadían. Ante un mochuelo, uno llegó a encadenar 23."
      ],
      claves: [["Dónde vive", "Bosques y jardines de Canadá y del norte de Estados Unidos, todo el año."]],
      nota: "Las 23 notas son el máximo que se oyó, no lo normal. Lo que se demostró es la tendencia: más «di» cuanto mayor es la amenaza.",
      fuentes: [
        { texto: "Templeton, Greene y Davis, Science, 2005 · nota de la Universidad de Washington.", url: "https://www.washington.edu/news/2005/06/23/chickadees-alarm-calls-carry-information-about-size-threat-of-predator/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Charrán ártico · Sterna paradisaea",
      titulo: "El viaje más largo de cualquier animal",
      texto: [
        "Cría en el Ártico y pasa el invierno en la Antártida: vive dos veranos al año.",
        "En 2010, unos geolocalizadores de apenas 1,4 gramos midieron el viaje de ida y vuelta de 11 charranes de Groenlandia e Islandia: de media, 70.900 km al año. A lo largo de su vida, que puede pasar de 30 años, recorre el equivalente a ir tres veces a la Luna y volver."
      ],
      claves: [["Dónde vive", "Costas árticas en verano; el océano Antártico durante el invierno del norte."]],
      nota: "Lo de la Luna es un cálculo de los autores para un charrán que viva 30 años; muchos no llegan a esa edad.",
      fuentes: [
        { texto: "Egevang et al., «Tracking of Arctic terns Sterna paradisaea reveals longest animal migration», PNAS, 2010.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2836663/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cardenal norteño · Cardinalis cardinalis",
      titulo: "La hembra del cardenal también canta, y desde el nido",
      texto: [
        "En muchas aves de Norteamérica solo canta el macho. En el cardenal, el rojo de la izquierda de la taza, la hembra también canta.",
        "Suele hacerlo sentada en el nido, y parece que así avisa al macho de cuándo tiene que traer comida (y de cuándo mantenerse lejos: su rojo llamaría la atención de los depredadores)."
      ],
      claves: [["Dónde vive", "Este y centro de Norteamérica hasta Centroamérica. Es el ave oficial de siete estados de EE. UU."]],
      nota: "El rojo no lo fabrica el cuerpo: sale de los carotenoides de las bayas y frutos que come.",
      fuentes: [
        { texto: "National Audubon Society, «10 Fun Facts About the Northern Cardinal».", url: "https://www.audubon.org/magazine/10-fun-facts-about-northern-cardinal" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Vencejo común · Apus apus",
      titulo: "Diez meses sin tocar el suelo",
      texto: [
        "Un equipo de la Universidad de Lund puso registradores de vuelo a 19 vencejos que crían en Suecia. Durante los diez meses que pasan fuera de la época de cría, estuvieron en el aire más del 99 % del tiempo.",
        "Algunos no se posaron ni una sola vez en todo ese tiempo: comen insectos al vuelo y, probablemente, duermen planeando."
      ],
      claves: [["Dónde vive", "Cría en Europa y Asia (en España, en los aleros de casi cualquier ciudad) e inverna en África."]],
      nota: "Lo de dormir en el aire es una hipótesis de los autores: no lo midieron. Y no todos aguantan sin posarse; algunos pasaron noches enteras en un árbol en pleno invierno.",
      fuentes: [
        { texto: "Hedenström et al., Current Biology, 2016 · nota de prensa en EurekAlert.", url: "https://www.eurekalert.org/news-releases/564751" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Arrendajo azul · Cyanocitta cristata",
      titulo: "El arrendajo azul no es azul",
      texto: [
        "Su pigmento es la melanina, que da marrones, grises y negros. El azul es un efecto de la luz: unas estructuras microscópicas con bolsas de aire en las plumas dispersan sobre todo la luz azul.",
        "Si miras una pluma a contraluz, el azul desaparece y se ve marrón claro. Al azulejo de la taza (el del pecho naranja) le pasa lo mismo."
      ],
      claves: [["Dónde vive", "Bosques y jardines del este y centro de Norteamérica."]],
      nota: "También es un gran imitador: copia el grito de varios halcones. No se sabe con seguridad para qué; una idea es espantar a otros pájaros de la comida.",
      fuentes: [
        { texto: "National Audubon Society, «10 Fun Facts About the Blue Jay».", url: "https://www.audubon.org/magazine/10-fun-facts-about-blue-jay" },
        { texto: "Cornell Lab of Ornithology, «How Birds Make Colorful Feathers».", url: "https://academy.allaboutbirds.org/how-birds-make-colorful-feathers/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Aguja colipinta · Limosa lapponica",
      titulo: "13.560 km sin parar, con cinco meses de edad",
      texto: [
        "El 13 de octubre de 2022, una aguja colipinta joven con un emisor por satélite salió de Alaska. Once días y una hora después aterrizó en Tasmania: 13.560 km sobre el Pacífico sin posarse ni una vez, sin comer y sin beber.",
        "Es el vuelo sin escalas más largo registrado en un ave."
      ],
      claves: [["Dónde vive", "Cría en la tundra ártica; esta población inverna en Australia y Nueva Zelanda."]],
      nota: "Es el récord medido. Como solo se sigue a unas pocas aves con emisor, es posible que otras hagan vuelos aún más largos sin que nadie lo sepa.",
      fuentes: [
        { texto: "Guinness World Records, «Longest non-stop migration by a bird».", url: "https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird" },
        { texto: "BirdLife Australia, «Move over E7».", url: "https://birdlife.org.au/media/move-over-e7/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Búhos y lechuzas · Strigiformes",
      titulo: "Por qué un búho gira la cabeza 270 grados",
      texto: [
        "Sus ojos son enormes y están fijos en el cráneo: no pueden moverlos. Para mirar a un lado tienen que girar la cabeza entera, hasta 270 grados.",
        "Un giro así nos rompería las arterias del cuello. Un equipo de la Universidad Johns Hopkins descubrió cómo lo evitan: tienen arterias de reserva y vasos que se ensanchan para almacenar sangre mientras la cabeza está girada, así el cerebro y los ojos no se quedan sin riego."
      ],
      claves: [["Dónde viven", "En todos los continentes menos la Antártida."]],
      nota: "No giran 360 grados, como se suele decir: el máximo son unos 270 hacia cada lado.",
      fuentes: [
        { texto: "National Geographic, «How Owls Twist Their Heads Almost 360 Degrees».", url: "https://www.nationalgeographic.com/animals/article/how-owls-twist-heads-almost-360-degrees" },
        { texto: "Johns Hopkins University, «Owls rotate heads without injury».", url: "https://hub.jhu.edu/2013/01/31/owls-rotate-heads-without-injury" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Ampelis americano · Bombycilla cedrorum",
      titulo: "La cola naranja que trajo un arbusto",
      texto: [
        "El ampelis de la taza (el pardo del copete, en el centro) tiene la punta de la cola amarilla. Pero desde hace unas décadas aparecen ampelis con la punta naranja.",
        "La causa es la dieta: si mientras les crecen las plumas comen frutos de madreselvas no nativas, plantadas en jardines, el pigmento de esas bayas tiñe la cola de naranja."
      ],
      claves: [["Dónde vive", "Casi toda Norteamérica; en invierno baja hasta Centroamérica siguiendo las bayas."]],
      nota: "Las gotitas rojas de las alas, como de cera, son las que le dan nombre en inglés («waxwing»). Para qué sirven no está claro.",
      fuentes: [
        { texto: "National Geographic, «Cedar Waxwing».", url: "https://www.nationalgeographic.com/animals/birds/facts/cedar-waxwing" },
        { texto: "Witmer, «Consequences of an alien shrub on the plumage coloration and ecology of Cedar Waxwings», The Auk, 1996.", url: "https://sora.unm.edu/sites/default/files/journals/auk/v113n04/p0735-p0743.pdf" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cuervo de Nueva Caledonia · Corvus moneduloides",
      titulo: "Un cuervo que monta herramientas por piezas",
      texto: [
        "Estos cuervos de una isla del Pacífico fabrican ganchos con ramitas y hojas para sacar larvas de los troncos.",
        "En 2018, en un experimento con una caja de comida, a ocho cuervos se les dieron palitos demasiado cortos para llegar. Cuatro los encajaron entre sí, sin que nadie les enseñara, para hacer uno más largo. Una de ellas, Mango, llegó a unir cuatro piezas. Hasta entonces solo se había visto en humanos y grandes simios."
      ],
      claves: [["Dónde vive", "Solo en Nueva Caledonia y una isla vecina, en el Pacífico sur."]],
      nota: "Fue en cautividad y con piezas preparadas por los investigadores. En libertad no se ha visto que fabriquen herramientas compuestas.",
      fuentes: [
        { texto: "Sociedad Max Planck, «New Caledonian crows can create compound tools».", url: "https://www.mpg.de/12401947/1024-verh-060830-new-caledonian-crows-compound-tools" },
        { texto: "von Bayern et al., «Compound tool construction by New Caledonian crows», Scientific Reports, 2018.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6200727" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Metalura negra · Metallura phoebe",
      titulo: "El colibrí que se enfría hasta 3,3 °C cada noche",
      texto: [
        "Un colibrí gasta tanta energía que no puede pasar la noche sin comer a temperatura normal. Su truco es el letargo (torpor): baja la temperatura del cuerpo y casi apaga el metabolismo.",
        "En los Andes de Perú, a más de 3.000 metros, se midió a 26 colibríes de seis especies. Una metalura negra bajó a 3,3 °C: la temperatura corporal más baja registrada en un ave."
      ],
      claves: [["Dónde vive", "Laderas altas y secas de los Andes, sobre todo en Perú."]],
      nota: "El letargo duró entre 5 y 10 horas por noche. Al amanecer tardan un rato en calentarse y volver a volar.",
      fuentes: [
        { texto: "Cornell Lab of Ornithology, «The Coolest Hummingbird, as Measured by an Actual Thermometer».", url: "https://www.allaboutbirds.org/news/?p=46446" },
        { texto: "Wolf et al., «Extreme and variable torpor among high-elevation Andean hummingbird species», Biology Letters, 2020.", url: "https://repository.up.ac.za/handle/2263/82850" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Jilguero yanqui · Spinus tristis",
      titulo: "Un pájaro casi vegetariano que vence a los parásitos",
      texto: [
        "El amarillo de la taza come casi solo semillas, y por eso cría muy tarde, en julio y agosto, cuando hay más cardos maduros.",
        "Los tordos cabecicafés ponen sus huevos en nidos ajenos para que otros críen a sus pollos. En un nido de jilguero eso les sale mal: el pollo del tordo no sobrevive con una dieta de semillas."
      ],
      claves: [["Dónde vive", "Casi toda Norteamérica. En invierno el macho pierde el amarillo y se vuelve pardo."]],
      nota: "Casi vegetariano, no del todo: de vez en cuando también come algún insecto.",
      fuentes: [
        { texto: "National Audubon Society, «10 Fun Facts About the American Goldfinch».", url: "https://www.audubon.org/magazine/10-fun-facts-about-american-goldfinch" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Halcón peregrino · Falco peregrinus",
      titulo: "El animal más rápido del planeta (en picado)",
      texto: [
        "En vuelo normal no es especialmente rápido. Pero cuando caza, pliega las alas y se lanza en picado sobre otras aves.",
        "En esos picados supera los 320 km/h, según un estudio aerodinámico de 2014. Ningún otro animal se mueve tan rápido."
      ],
      claves: [["Dónde vive", "En todos los continentes menos la Antártida. También en ciudades, donde anida en rascacielos y catedrales."]],
      nota: "Guinness da como récord 389 km/h, de una halcona adiestrada, Frightful, soltada desde una avioneta a más de 5.000 metros en 1999. Algunos ornitólogos dudan de que refleje un picado natural, así que nos quedamos con «más de 320».",
      fuentes: [
        { texto: "Ponitz et al., «Diving-flight aerodynamics of a peregrine falcon», PLoS ONE, 2014 (en BioNumbers, Harvard).", url: "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112867" },
        { texto: "Guinness World Records, «Fastest bird (diving)».", url: "https://guinnessworldrecords.com/world-records/70929-fastest-bird-diving" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Pájaros carpinteros · Picidae",
      titulo: "La cabeza del pájaro carpintero no amortigua: es un martillo",
      texto: [
        "Durante años se dijo que su cráneo era esponjoso para absorber los golpes. En 2022 se analizaron más de 100 picotazos grabados en vídeo de alta velocidad y se vio lo contrario: la cabeza se comporta como un martillo rígido.",
        "Amortiguar le haría perder fuerza. Lo que le salva es el tamaño: un cerebro tan pequeño aguanta mucho mejor la sacudida, que en los golpes normales queda lejos del umbral de conmoción."
      ],
      claves: [["Dónde viven", "En casi todo el mundo, salvo Australia, Nueva Zelanda, Madagascar y los polos. El de la taza es un pico pubescente."]],
      nota: "Se estudiaron tres especies grandes (pico picapinos, picamaderos negro y picamaderos norteamericano), no el pequeño pico de la taza.",
      fuentes: [
        { texto: "Van Wassenbergh et al., «Woodpeckers minimize cranial absorption of shocks», Current Biology, 2022.", url: "https://pubmed.ncbi.nlm.nih.gov/35839762/" },
        { texto: "Nota de prensa en EurekAlert.", url: "https://www.eurekalert.org/news-releases/957444" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Ave lira soberbia · Menura novaehollandiae",
      titulo: "El pájaro que canta con las voces de otros",
      texto: [
        "El macho de ave lira canta hasta cuatro horas al día en época de cría, y casi todo lo que canta son imitaciones: de unas 20 especies, como la cucaburra.",
        "Las imitaciones se aprenden de generación en generación. Las aves liras llevadas a Tasmania en los años 30 siguieron imitando durante décadas a un pájaro que allí no existe."
      ],
      claves: [["Dónde vive", "Bosques húmedos del sureste de Australia."]],
      nota: "El famoso vídeo de un ave lira imitando una motosierra o una cámara de fotos es de aves criadas en cautividad. No hay grabaciones conocidas de aves salvajes imitando máquinas.",
      fuentes: [
        { texto: "National Audubon Society, «The Lyrebird».", url: "https://audubon.org/news/the-lyrebird" },
        { texto: "The Conversation, «Lyrebirds mimicking chainsaws: fact or lie?».", url: "https://theconversation.com/lyrebirds-mimicking-chainsaws-fact-or-lie-22529" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Urraca · Pica pica",
      titulo: "¿Se reconoce la urraca en el espejo?",
      texto: [
        "En 2008, un estudio alemán pegó una pegatina de color en el cuello de cinco urracas, en un sitio que solo podían ver en un espejo. Algunas intentaron quitársela al verse reflejadas.",
        "Fue noticia: parecía el primer animal que no es mamífero en superar la «prueba del espejo», que hasta entonces solo pasaban algunos simios, delfines y elefantes."
      ],
      claves: [["Dónde vive", "Europa y gran parte de Asia; muy común en España, también en ciudades."]],
      nota: "No está confirmado. En 2020, un equipo español repitió el experimento con más urracas y no encontró pruebas de que se reconocieran. Hacen falta más estudios.",
      fuentes: [
        { texto: "Prior, Schwarz y Güntürkün, «Mirror-induced behavior in the magpie», PLoS Biology, 2008.", url: "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.0060202" },
        { texto: "Soler et al., Journal of Comparative Psychology, 2020 (réplica).", url: "https://pubmed.ncbi.nlm.nih.gov/32406720/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Albatros de Laysan · Phoebastria immutabilis",
      titulo: "Wisdom, el ave salvaje más vieja que se conoce",
      texto: [
        "En 1956, el biólogo Chandler Robbins anilló a una hembra de albatros que incubaba un huevo en el atolón de Midway, en el Pacífico. Ya era adulta.",
        "Casi setenta años después, Wisdom sigue volviendo a criar: en 2024 puso otro huevo con unos 74 años. Se calcula que ha puesto entre 50 y 60 huevos y sacado adelante hasta 30 pollos."
      ],
      claves: [["Dónde vive", "Cría en islas del noroeste de Hawái; el resto del año vuela sobre el Pacífico Norte."]],
      nota: "Su edad es una estimación prudente: como ya criaba en 1956, se le calcularon al menos 5 años entonces. Podría ser algo mayor.",
      fuentes: [
        { texto: "Popular Science, «Record-breaking 75-year-old mother bird prepares to nest».", url: "https://www.popsci.com/environment/oldest-mother-bird-wisdom/" },
        { texto: "Guinness World Records, «Oldest wild bird».", url: "https://www.guinnessworldrecords.com/world-records/oldest-wild-bird" }
      ],
      revision: "revisado"
    }
  ]
};
