/*
  Datos de la temática Historia («Veni, vidi, café.»).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = lugar y época. "titulo" = el dato en una frase.
  - "revision": "pendiente" muestra el aviso de dato de muestra.
*/
window.DOSIS = {
  tema: "historia",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "Egipto y Roma · 2560 a. C. – 30 a. C.",
      titulo: "Cleopatra vivió más cerca de la llegada a la Luna que de la Gran Pirámide",
      texto: [
        "La Gran Pirámide de Guiza se terminó hacia el 2560 a. C., en tiempos del faraón Keops. Cleopatra VII murió en el 30 a. C.: entre una y otra pasaron unos 2.500 años.",
        "Entre la muerte de Cleopatra y el alunizaje del Apolo 11, en 1969, pasaron unos 2.000. Para ella, las pirámides ya eran antigüedades."
      ],
      fuentes: [
        "Encyclopaedia Britannica, entradas «Pyramids of Giza» y «Cleopatra».",
        "NASA, «Apollo 11 Mission Overview»."
      ],
      nota: "La fecha de la Gran Pirámide es aproximada (las cronologías de Egipto antiguo varían unas décadas), pero no cambia la conclusión.",
      revision: "pendiente"
    },
    {
      cultura: "Vikingos · 1876",
      titulo: "Los cascos vikingos con cuernos los inventó la ópera",
      texto: [
        "No hay ni un solo casco de la época vikinga con cuernos. El único casco vikingo casi completo que se conoce, el de Gjermundbu (Noruega, hallado en 1943), es un sencillo casquete redondo con protector para los ojos.",
        "La imagen de los cuernos se popularizó en el siglo XIX, sobre todo con el vestuario que Carl Emil Doepler diseñó para el estreno de El anillo del nibelungo de Wagner en Bayreuth, en 1876."
      ],
      fuentes: [
        "R. Frank, «The Invention of the Viking Horned Helmet», en International Scandinavian and Medieval Studies in Memory of Gerd Wolfgang Weber (2000).",
        "Museo de Historia Cultural de la Universidad de Oslo, casco de Gjermundbu."
      ],
      nota: "Sí existen cascos con cuernos más antiguos en Escandinavia, como los de Veksø (Edad del Bronce, hacia el 900 a. C.), pero son unos 1.700 años anteriores a los vikingos y probablemente ceremoniales.",
      revision: "pendiente"
    },
    {
      cultura: "Terranova · año 1021",
      titulo: "Sabemos el año exacto en que los vikingos cortaron madera en América",
      texto: [
        "En L'Anse aux Meadows, en Terranova (Canadá), hay restos de un asentamiento nórdico excavado en los años sesenta. Era la prueba de que habían llegado a América, pero no se sabía cuándo exactamente.",
        "En 2021 un equipo dató tres trozos de madera cortados allí con herramientas de metal. Una tormenta solar del año 993 dejó una marca de carbono-14 en los anillos de los árboles; contando anillos a partir de ella, salió que la madera se cortó en el año 1021."
      ],
      fuentes: [
        "M. Kuitems et al., «Evidence for European presence in the Americas in AD 1021», Nature 601: 388–391 (2022; en línea en octubre de 2021).",
        "Parks Canada, Sitio histórico nacional de L'Anse aux Meadows."
      ],
      nota: "El 1021 es el año de la tala que se ha podido fechar, no necesariamente el de la primera llegada.",
      revision: "pendiente"
    },
    {
      cultura: "Tenochtitlan · siglo XVI",
      titulo: "Los aztecas no se llamaban a sí mismos aztecas",
      texto: [
        "Los fundadores de Tenochtitlan se llamaban mexicas (de ahí «México»). «Azteca» viene de Aztlan, su lugar de origen mítico, y apenas se usaba como nombre del pueblo.",
        "El término se generalizó mucho después, con autores de los siglos XVIII y XIX como Francisco Javier Clavijero, Alexander von Humboldt y William H. Prescott."
      ],
      fuentes: [
        "Encyclopaedia Britannica, entrada «Aztec».",
        "M. E. Smith, The Aztecs, 3.ª ed., Wiley-Blackwell (2012), cap. 1."
      ],
      nota: "Hoy los historiadores usan los dos nombres; «mexica» es el más preciso para el pueblo de Tenochtitlan.",
      revision: "pendiente"
    },
    {
      cultura: "Ciudad de México · 1790",
      titulo: "La Piedra del Sol pasó más de dos siglos enterrada bajo el Zócalo",
      texto: [
        "Tras la conquista, el gran monolito mexica quedó expuesto en la plaza mayor de la ciudad, hasta que a mediados del siglo XVI se mandó enterrar.",
        "Reapareció el 17 de diciembre de 1790, durante unas obras de nivelación del Zócalo. Mide unos 3,6 metros de diámetro y pesa unas 24 toneladas. Estuvo empotrada en una torre de la catedral casi un siglo antes de pasar al museo; hoy está en el Museo Nacional de Antropología."
      ],
      fuentes: [
        "A. de León y Gama, Descripción histórica y cronológica de las dos piedras… (México, 1792).",
        "Museo Nacional de Antropología (INAH), ficha de la Piedra del Sol."
      ],
      nota: "Quién ordenó enterrarla y en qué año exacto (se suele citar al arzobispo Alonso de Montúfar, hacia 1559) se apoya en crónicas posteriores y no es del todo seguro. Tampoco hay acuerdo sobre qué dios es la cara central: Tonatiuh o Tlaltecuhtli.",
      revision: "pendiente"
    },
    {
      cultura: "Egipto · hacia 1380 a. C.",
      titulo: "Un faraón anunciaba sus hazañas en escarabajos de piedra",
      texto: [
        "Amenhotep III mandó tallar escarabajos de piedra con textos en la base que contaban acontecimientos de su reinado: su boda con la reina Tiy, la llegada de una princesa extranjera o la excavación de un lago.",
        "Los más conocidos dicen que el rey cazó 102 leones con sus propias flechas en sus diez primeros años de reinado. Se han encontrado más de cien de estos escarabajos de caza, repartidos por Egipto y fuera de él: funcionaban como un comunicado oficial."
      ],
      fuentes: [
        "C. Blankenberg-van Delden, The Large Commemorative Scarabs of Amenhotep III, Brill (1969).",
        "Metropolitan Museum of Art, «Commemorative Scarab of Amenhotep III Recording a Lion Hunt»."
      ],
      nota: "La cifra de 102 leones es la que da el propio texto real: es propaganda, no un recuento independiente.",
      revision: "pendiente"
    },
    {
      cultura: "Japón · año 594",
      titulo: "El pilar central de una pagoda japonesa se taló hace más de 1.400 años",
      texto: [
        "La pagoda de cinco pisos del templo Hōryū-ji, en Nara, es una de las construcciones de madera más antiguas del mundo. En 2001, el análisis de los anillos de su pilar central (shinbashira) dio que el árbol se taló en el año 594.",
        "Ese pilar atraviesa la torre sin sostener los pisos: cada planta se mueve un poco por su cuenta en un terremoto. La idea inspiró el núcleo central de la torre Tokyo Skytree."
      ],
      fuentes: [
        "Nara National Research Institute for Cultural Properties, datación dendrocronológica del shinbashira (2001), recogida por la UNESCO en «Buddhist Monuments in the Horyu-ji Area».",
        "Nikken Sekkei, memoria del diseño estructural de Tokyo Skytree (2012)."
      ],
      nota: "El año 594 es la tala, no la construcción: la pagoda actual se levantó probablemente a finales del siglo VII, tras un incendio en 670. Por qué esa madera es más antigua sigue en discusión.",
      revision: "pendiente"
    },
    {
      cultura: "China · 1088",
      titulo: "La primera descripción clara de una brújula de aguja es china",
      texto: [
        "Hacia 1088, el sabio Shen Kuo describió en sus Ensayos de la piscina de los sueños una aguja frotada con un imán que apunta al sur, y anotó que no apunta exactamente al sur: es la primera mención conocida de la declinación magnética.",
        "Unos treinta años después, otro texto chino (Pingzhou ketan, de Zhu Yu, 1119) cuenta que los marinos la usaban cuando no veían el cielo. En Europa, la primera mención es de Alexander Neckam, hacia 1190."
      ],
      fuentes: [
        "J. Needham, Science and Civilisation in China, vol. 4, parte 1, Cambridge University Press (1962).",
        "Encyclopaedia Britannica, entrada «Compass»."
      ],
      nota: "Hay referencias chinas más antiguas a cucharas magnéticas para adivinación, pero su uso real y su fecha se discuten.",
      revision: "pendiente"
    },
    {
      cultura: "Inglaterra · hacia 1391",
      titulo: "Chaucer escribió un manual del astrolabio para su hijo de diez años",
      texto: [
        "Geoffrey Chaucer, el autor de Los cuentos de Canterbury, escribió también un Tratado del astrolabio. Lo dedica a «el pequeño Lewis, mi hijo», que tenía diez años, y explica que lo escribe en inglés porque el niño todavía no sabe bien latín.",
        "Es uno de los primeros textos técnicos escritos en inglés. El astrolabio que describe es una herencia de los astrónomos del mundo islámico, que lo perfeccionaron entre los siglos VIII y XI."
      ],
      fuentes: [
        "G. Chaucer, A Treatise on the Astrolabe, prólogo, en The Riverside Chaucer, ed. L. D. Benson, Oxford University Press (1987).",
        "Encyclopaedia Britannica, entrada «Astrolabe»."
      ],
      nota: "La fecha de 1391 se deduce de los cálculos del propio tratado. Chaucer anunció cinco partes y solo dejó dos, la segunda incompleta.",
      revision: "pendiente"
    },
    {
      cultura: "Menfis · 196 a. C.",
      titulo: "La piedra de Rosetta repite el mismo decreto en tres escrituras",
      texto: [
        "La piedra de Rosetta recoge un decreto de los sacerdotes de Menfis en honor del rey Ptolomeo V, del año 196 a. C. Está escrito tres veces: en jeroglíficos, en demótico (la escritura egipcia de uso diario) y en griego.",
        "Como el griego se podía leer, sirvió de llave. Jean-François Champollion anunció en 1822 cómo funcionaban los jeroglíficos: mezclan signos que suenan y signos que significan."
      ],
      fuentes: [
        "British Museum, «Everything you ever wanted to know about the Rosetta Stone».",
        "J.-F. Champollion, Lettre à M. Dacier (París, 1822)."
      ],
      nota: "Thomas Young había avanzado antes en el demótico y en los nombres de los cartuchos; el mérito no es solo de Champollion.",
      revision: "pendiente"
    },
    {
      cultura: "Europa medieval · siglo XIX",
      titulo: "En la Edad Media la gente culta ya sabía que la Tierra es redonda",
      texto: [
        "La esfericidad de la Tierra era conocida desde la Grecia clásica, y los autores medievales la daban por hecha: Beda, en el siglo VIII, o el manual De sphaera de Sacrobosco, que se usó en las universidades durante siglos.",
        "La discusión con Colón no era la forma de la Tierra, sino su tamaño: él la creía mucho más pequeña de lo que es. La idea de que los medievales creían en una Tierra plana se extendió en el siglo XIX, en parte por la biografía novelada de Colón de Washington Irving (1828)."
      ],
      fuentes: [
        "J. B. Russell, Inventing the Flat Earth: Columbus and Modern Historians, Praeger (1991).",
        "Juan de Sacrobosco, De sphaera mundi (hacia 1230)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Inglaterra y México · 1096–1325",
      titulo: "La Universidad de Oxford es más antigua que Tenochtitlan",
      texto: [
        "En Oxford ya se enseñaba en 1096, y la universidad creció rápido a partir de 1167, cuando Enrique II prohibió a los ingleses estudiar en París.",
        "Tenochtitlan, la capital mexica, se fundó según la tradición en 1325, más de dos siglos después."
      ],
      fuentes: [
        "University of Oxford, «Introduction and history».",
        "Encyclopaedia Britannica, entrada «Tenochtitlán»."
      ],
      nota: "Las dos fechas son aproximadas: Oxford no tiene acta de fundación y la de Tenochtitlan procede de las crónicas mexicas.",
      revision: "pendiente"
    }
  ]
};
