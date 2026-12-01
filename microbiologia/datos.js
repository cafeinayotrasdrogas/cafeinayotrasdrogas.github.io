/*
  Datos de la temática Microbiología («El mundo invisible»).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = protagonista y fecha. "titulo" = el dato en una frase.
  - "revision": "pendiente" muestra el aviso de dato de muestra.
*/
window.DOSIS = {
  tema: "microbiología",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "Tu propio cuerpo · estimación de 2016",
      titulo: "Llevas más o menos tantas bacterias como células propias",
      texto: [
        "Durante décadas se repitió que en el cuerpo humano hay diez bacterias por cada célula humana. La cifra venía de un cálculo aproximado de los años setenta que nadie había rehecho.",
        "En 2016, Ron Sender, Shai Fuchs y Ron Milo volvieron a contar. Para un hombre de referencia de 70 kg salen unos 38 billones de bacterias (casi todas en el colon) frente a unos 30 billones de células humanas: una proporción cercana a 1,3 a 1, no 10 a 1."
      ],
      fuentes: [
        "R. Sender, S. Fuchs y R. Milo, «Revised Estimates for the Number of Human and Bacteria Cells in the Body», PLoS Biology 14(8): e1002533 (2016)."
      ],
      nota: "Es una estimación con mucho margen. Los propios autores señalan que una sola deposición puede inclinar la balanza hacia las células humanas.",
      revision: "pendiente"
    },
    {
      cultura: "Fanny Hesse · Alemania, 1881",
      titulo: "El agar de los laboratorios salió de una cocina",
      texto: [
        "Los primeros cultivos de bacterias se hacían sobre gelatina, que se derrite con el calor y que muchas bacterias digieren. Walther Hesse, que trabajaba con Robert Koch, tenía ese problema.",
        "Su mujer, Fanny Hesse, le sugirió el agar, un gelificante sacado de algas que ella usaba para sus jaleas y que había conocido por una vecina que vivió en Java. Aguanta el calor y casi ninguna bacteria lo come. Hoy sigue siendo la base de las placas de cultivo."
      ],
      fuentes: [
        "A. P. Hitchens y M. C. Leikind, «The Introduction of Agar-agar into Bacteriology», Journal of Bacteriology 37(5): 485–493 (1939).",
        "Science History Institute, biografía de Fanny Angelina Hesse."
      ],
      nota: "Fanny Hesse nunca publicó sobre ello ni recibió reconocimiento en vida. Lo conocemos sobre todo por el relato familiar recogido en 1939.",
      revision: "pendiente"
    },
    {
      cultura: "Robert Koch · Berlín, 24 de marzo de 1882",
      titulo: "El Día Mundial de la Tuberculosis celebra una conferencia",
      texto: [
        "El 24 de marzo de 1882, Robert Koch presentó en la Sociedad de Fisiología de Berlín la bacteria que causa la tuberculosis, entonces una de las primeras causas de muerte en Europa.",
        "Para verla tuvo que inventar una tinción nueva, porque el bacilo apenas tomaba los colorantes de la época. En 1982, al cumplirse cien años, esa fecha se propuso como Día Mundial de la Tuberculosis, y hoy lo celebra la OMS."
      ],
      fuentes: [
        "R. Koch, «Die Aetiologie der Tuberculose», Berliner Klinische Wochenschrift 19: 221–230 (1882).",
        "Organización Mundial de la Salud, página del Día Mundial de la Tuberculosis."
      ],
      nota: "",
      revision: "pendiente"
    },
    {
      cultura: "Louis Pasteur · París, 1859–1862",
      titulo: "Un matraz con cuello de cisne derribó la generación espontánea",
      texto: [
        "Se discutía desde la Antigüedad si la vida podía surgir sola de la materia en descomposición. Pasteur hirvió caldo en matraces cuyo cuello había estirado y curvado como el de un cisne.",
        "El aire entraba, pero el polvo y los microbios quedaban atrapados en la curva. El caldo seguía limpio durante meses; si rompía el cuello, se llenaba de vida en pocos días. Los microbios venían de fuera, no del caldo."
      ],
      fuentes: [
        "L. Pasteur, «Mémoire sur les corpuscules organisés qui existent dans l'atmosphère», Annales des sciences naturelles (Zoologie), 4.ª serie, 16: 5–98 (1861, publicado en 1862)."
      ],
      nota: "Algunos matraces atribuidos a aquellos experimentos se conservan en el Instituto Pasteur de París.",
      revision: "pendiente"
    },
    {
      cultura: "Lynn Margulis · 1967",
      titulo: "Tus mitocondrias fueron bacterias libres",
      texto: [
        "Las mitocondrias, las centrales de energía de tus células, tienen su propio ADN circular y se dividen por su cuenta, como las bacterias. Lynn Margulis defendió en 1967 que eran bacterias que un día quedaron dentro de otra célula y nunca salieron.",
        "La idea se tomó al principio como una rareza; su artículo fue rechazado por muchas revistas. Hoy es la explicación aceptada: los análisis genéticos sitúan el origen de las mitocondrias en un grupo de bacterias, las alfaproteobacterias."
      ],
      fuentes: [
        "L. Sagan (Margulis), «On the origin of mitosing cells», Journal of Theoretical Biology 14(3): 225–274 (1967).",
        "J. M. Archibald, «Endosymbiosis and Eukaryotic Cell Evolution», Current Biology 25(19): R911–R921 (2015)."
      ],
      nota: "La idea tenía precursores, como Konstantin Mereschkowski a principios del siglo XX. La parte de su teoría sobre el origen de cilios y flagelos no se ha confirmado.",
      revision: "pendiente"
    },
    {
      cultura: "Cianobacterias · hace unos 2.400 millones de años",
      titulo: "El oxígeno que respiras lo empezaron a fabricar bacterias",
      texto: [
        "La Tierra primitiva casi no tenía oxígeno libre. Las cianobacterias fueron las primeras en hacer la fotosíntesis que parte el agua y suelta oxígeno.",
        "Hace unos 2.400 millones de años el oxígeno empezó a acumularse en la atmósfera: es la llamada Gran Oxidación. Y los cloroplastos de las plantas descienden de cianobacterias, así que también la fotosíntesis vegetal es, en origen, bacteriana."
      ],
      fuentes: [
        "T. W. Lyons, C. T. Reinhard y N. J. Planavsky, «The rise of oxygen in Earth's early ocean and atmosphere», Nature 506: 307–315 (2014)."
      ],
      nota: "Cuándo empezaron a producir oxígeno las cianobacterias, y cuánto antes de la Gran Oxidación, sigue en debate.",
      revision: "pendiente"
    },
    {
      cultura: "Prochlorococcus · descrita en 1988",
      titulo: "El ser fotosintético más abundante se descubrió en 1988",
      texto: [
        "Prochlorococcus es una cianobacteria marina de menos de una milésima de milímetro. Es tan pequeña que pasó desapercibida hasta que Sallie Chisholm y su equipo la identificaron en 1988.",
        "Se calcula que hay unos 3 × 10²⁷ en los océanos (un 3 seguido de 27 ceros), lo que la convierte en el organismo fotosintético más abundante del planeta."
      ],
      fuentes: [
        "S. W. Chisholm et al., «A novel free-living prochlorophyte abundant in the oceanic euphotic zone», Nature 334: 340–343 (1988).",
        "P. Flombaum et al., «Present and future global distributions of the marine Cyanobacteria Prochlorococcus and Synechococcus», PNAS 110(24): 9824–9829 (2013)."
      ],
      nota: "La cifra global es una estimación a partir de muestreos y modelos, no un recuento.",
      revision: "pendiente"
    },
    {
      cultura: "Deinococcus radiodurans · 1956",
      titulo: "Una bacteria que aguanta mil veces la radiación que mata a una persona",
      texto: [
        "En 1956, en un experimento para esterilizar carne enlatada con radiación, una bacteria sobrevivió. Era Deinococcus radiodurans.",
        "Soporta unos 5.000 grays sin perder viabilidad; para un ser humano, unos 5 grays pueden ser mortales. Su truco no es evitar el daño, sino reparar con enorme eficacia su ADN roto en cientos de pedazos."
      ],
      fuentes: [
        "A. W. Anderson et al., «Studies on a radio-resistant micrococcus», Food Technology 10: 575–578 (1956).",
        "M. M. Cox y J. R. Battista, «Deinococcus radiodurans — the consummate survivor», Nature Reviews Microbiology 3: 882–892 (2005)."
      ],
      nota: "Las cifras son para radiación aguda en laboratorio. Lo de «mil veces» es redondeo: la dosis letal humana depende de cómo y en cuánto tiempo se reciba.",
      revision: "pendiente"
    },
    {
      cultura: "Yellowstone · 1969",
      titulo: "Una bacteria de una fuente termal hace posibles las PCR",
      texto: [
        "En 1969, Thomas Brock y Hudson Freeze describieron Thermus aquaticus, aislada de las fuentes termales de Yellowstone, que vive cómoda a unos 70 °C.",
        "Su enzima para copiar ADN, la Taq polimerasa, no se destruye al calentarla. Eso permitió automatizar la PCR, la técnica que multiplica fragmentos de ADN y que usan desde los laboratorios forenses hasta los test de diagnóstico."
      ],
      fuentes: [
        "T. D. Brock y H. Freeze, «Thermus aquaticus gen. n. and sp. n., a nonsporulating extreme thermophile», Journal of Bacteriology 98(1): 289–297 (1969).",
        "R. K. Saiki et al., «Primer-directed enzymatic amplification of DNA with a thermostable DNA polymerase», Science 239: 487–491 (1988)."
      ],
      nota: "La PCR la ideó Kary Mullis (Nobel de Química en 1993); la Taq la hizo práctica.",
      revision: "pendiente"
    },
    {
      cultura: "Streptomyces · el suelo",
      titulo: "El olor a tierra mojada lo fabrican bacterias",
      texto: [
        "Ese olor a tierra después de la lluvia se debe en buena parte a la geosmina, una molécula que producen bacterias del suelo como Streptomyces. Nuestra nariz la detecta en cantidades minúsculas.",
        "En 2020 se vio para qué podría servirles: la geosmina atrae a los colémbolos, pequeños animales del suelo que se comen las colonias y dispersan sus esporas."
      ],
      fuentes: [
        "N. N. Gerber y H. A. Lechevalier, «Geosmin, an earthy-smelling substance isolated from actinomycetes», Applied Microbiology 13(6): 935–938 (1965).",
        "P. G. Becher et al., «Developmentally regulated volatiles geosmin and 2-methylisoborneol attract a soil arthropod to Streptomyces bacteria promoting spore dispersal», Nature Microbiology 5: 821–829 (2020)."
      ],
      nota: "El «petricor», el olor de la lluvia sobre roca seca, incluye además aceites de plantas y otras sustancias; la geosmina es solo una parte.",
      revision: "pendiente"
    },
    {
      cultura: "Thiomargarita magnifica · Guadalupe, 2022",
      titulo: "Una sola bacteria del tamaño de una pestaña",
      texto: [
        "En los manglares de la isla de Guadalupe, en el Caribe, apareció una bacteria que se ve a simple vista: filamentos blancos de alrededor de un centímetro, y algunos de hasta dos.",
        "Thiomargarita magnifica es unas 5.000 veces más larga que una bacteria típica. Además guarda su ADN en compartimentos con membrana, algo que se creía casi exclusivo de las células complejas."
      ],
      fuentes: [
        "J.-M. Volland et al., «A centimeter-long bacterium with DNA contained in metabolically active, membrane-bound organelles», Science 376: 1453–1458 (2022)."
      ],
      nota: "La comparación con una pestaña es aproximada: las pestañas miden alrededor de un centímetro.",
      revision: "pendiente"
    },
    {
      cultura: "El café · beneficio húmedo",
      titulo: "Tu café pasa por una fermentación antes de tostarse",
      texto: [
        "Cuando el café se procesa por vía húmeda, los granos se despulpan y se dejan reposar en tanques durante horas, a veces un día o más. Ahí bacterias y levaduras descomponen el mucílago pegajoso que los envuelve.",
        "Esos microbios cambian la química del grano y, según varios estudios, también el aroma de la taza. Algunos productores experimentan hoy con fermentaciones controladas, igual que se hace con el vino."
      ],
      fuentes: [
        "F. De Bruyn et al., «Exploring the Impacts of Postharvest Processing on the Microbiota and Metabolite Profiles during Green Coffee Bean Production», Applied and Environmental Microbiology 83(1): e02398-16 (2017).",
        "R. F. Schwan y G. H. Fleet (eds.), Cocoa and Coffee Fermentations, CRC Press (2014)."
      ],
      nota: "Cuánto pesa la fermentación en el sabor final, frente a la variedad, el tueste o la preparación, aún se discute.",
      revision: "pendiente"
    }
  ]
};
