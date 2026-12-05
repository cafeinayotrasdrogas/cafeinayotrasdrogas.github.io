/*
  Datos de la temática Recetas veggie («Tu receta veggie de cada día»).
  - "inicio": día en que se muestra la receta 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = país o región de origen y tipo de plato.
  - Recetas de la casa: versiones caseras de platos vegetarianos de otros
    países, escritas por nosotros (sin fuente concreta, a petición de Ana).
*/
window.DOSIS = {
  tema: "veggie",
  inicio: "2026-12-05",
  muestra: true,
  datos: [
    {
      cultura: "Magreb · Huevos",
      titulo: "Shakshuka",
      texto: [
        "Huevos escalfados en una salsa espesa de tomate, pimiento rojo y comino, servidos en la misma sartén. Se come mojando pan, sin cubiertos y sin prisa."
      ],
      raciones: "2", tiempo: "35 min", dificultad: "Fácil",
      ingredientes: [
        "1 cebolla",
        "1 pimiento rojo",
        "2 dientes de ajo",
        "400 g de tomate triturado",
        "1 cucharadita de comino molido",
        "1 cucharadita de pimentón dulce",
        "Una pizca de guindilla o harissa (opcional)",
        "4 huevos",
        "3 cucharadas de aceite de oliva",
        "Sal, pimienta y un puñado de perejil o cilantro",
        "Pan para mojar"
      ],
      pasos: [
        "Pica la cebolla y el pimiento en tiras finas y póchalos en el aceite, en una sartén amplia, unos 10 minutos a fuego medio.",
        "Añade el ajo picado, el comino, el pimentón y la guindilla, y remueve un minuto sin que se quemen.",
        "Incorpora el tomate, sala y deja que se haga unos 10-12 minutos, hasta que espese.",
        "Haz cuatro huecos con una cuchara y casca un huevo en cada uno. Tapa y cocina a fuego suave 5-7 minutos, hasta que la clara cuaje y la yema siga líquida.",
        "Termina con pimienta y las hierbas picadas y lleva la sartén a la mesa con el pan."
      ]
    },
    {
      cultura: "India · Legumbres",
      titulo: "Dal de lentejas rojas",
      texto: [
        "Lentejas rojas cocidas hasta deshacerse en una crema amarilla con cúrcuma, y por encima el tadka: especias fritas en aceite caliente que se echan al final y chisporrotean."
      ],
      raciones: "4", tiempo: "35 min", dificultad: "Fácil",
      ingredientes: [
        "250 g de lentejas rojas",
        "1 litro de agua",
        "1 cucharadita de cúrcuma",
        "1 tomate",
        "Sal",
        "Para el tadka: 3 cucharadas de aceite o ghee, 1 cucharadita de semillas de comino, 1 cebolla pequeña, 3 dientes de ajo, 1 trozo de jengibre fresco, 1 guindilla verde y ½ cucharadita de garam masala",
        "Cilantro fresco y zumo de limón para servir",
        "Arroz basmati o pan naan para acompañar"
      ],
      pasos: [
        "Lava las lentejas en un colador hasta que el agua salga casi limpia.",
        "Cuécelas en el agua con la cúrcuma y el tomate picado unos 20 minutos, removiendo de vez en cuando y quitando la espuma, hasta que se deshagan. Bátelas un poco con unas varillas y sala.",
        "Para el tadka, calienta el aceite en una sartén pequeña y echa el comino. Cuando chisporrotee, añade la cebolla picada y dórala; después el ajo, el jengibre rallado y la guindilla, un minuto más.",
        "Apaga el fuego, añade el garam masala y vuelca todo sobre las lentejas.",
        "Sirve con cilantro picado, unas gotas de limón y arroz o pan."
      ],
      nota: "Con aceite en vez de ghee, el plato es vegano."
    },
    {
      cultura: "Perú · Entrante",
      titulo: "Papa a la huancaína",
      texto: [
        "Patatas cocidas en rodajas bajo una salsa cremosa y amarilla de queso fresco y ají amarillo, que pica poco y sabe mucho. Se sirve fría, con huevo duro y aceitunas negras."
      ],
      raciones: "4", tiempo: "40 min", dificultad: "Fácil",
      ingredientes: [
        "6 patatas medianas (mejor amarillas)",
        "3 ajíes amarillos frescos o 3 cucharadas de pasta de ají amarillo",
        "200 g de queso fresco",
        "150 ml de leche evaporada",
        "4 galletas saladas tipo cracker",
        "½ diente de ajo",
        "3 cucharadas de aceite vegetal",
        "Sal",
        "Para servir: 2 huevos duros, aceitunas negras y hojas de lechuga"
      ],
      pasos: [
        "Cuece las patatas con piel en agua con sal hasta que se atraviesen con un cuchillo, unos 20-25 minutos. Déjalas templar, pélalas y córtalas en rodajas gruesas.",
        "Si usas ají fresco, quítale semillas y venas y saltéalo con el ajo en una cucharada de aceite un par de minutos.",
        "Tritura el ají con el ajo, el queso, la leche, las galletas, el resto del aceite y una pizca de sal hasta tener una salsa lisa. Si queda espesa, añade leche; si queda líquida, otra galleta.",
        "Pon las hojas de lechuga en una fuente, encima las patatas y cúbrelas con la salsa.",
        "Decora con los huevos duros en cuartos y las aceitunas."
      ],
      nota: "La pasta de ají amarillo se encuentra en tiendas latinas y en algunos supermercados. Muchos quesos frescos llevan cuajo animal: mira la etiqueta si te importa."
    },
    {
      cultura: "Italia · Arroz",
      titulo: "Risotto de setas",
      texto: [
        "Arroz de grano redondo que suelta su almidón poco a poco, cazo a cazo de caldo, hasta quedar cremoso y suelto a la vez. Las setas secas dan el fondo; las frescas, la textura."
      ],
      raciones: "4", tiempo: "45 min", dificultad: "Media",
      ingredientes: [
        "320 g de arroz arborio o carnaroli",
        "300 g de setas frescas variadas (champiñón, shiitake, ostra…)",
        "15 g de boletus secos",
        "1,2 litros de caldo de verduras caliente",
        "1 cebolla pequeña o 2 chalotas",
        "1 diente de ajo",
        "100 ml de vino blanco seco",
        "40 g de mantequilla",
        "60 g de queso parmesano rallado (o un curado de cuajo vegetal)",
        "Aceite de oliva, sal, pimienta y perejil"
      ],
      pasos: [
        "Hidrata los boletus 20 minutos en un vaso de agua caliente. Escúrrelos, pícalos y cuela el agua para añadirla al caldo.",
        "Saltea las setas frescas troceadas en una sartén con aceite y ajo a fuego fuerte, sala y reserva.",
        "En una cazuela, pocha la cebolla picada con un poco de aceite y la mitad de la mantequilla. Añade el arroz y tuéstalo un par de minutos, removiendo.",
        "Moja con el vino y deja que se evapore. Añade los boletus y empieza a echar el caldo de cazo en cazo, removiendo a menudo y esperando a que se absorba antes de añadir más, unos 16-18 minutos.",
        "Cuando el arroz esté al dente, incorpora las setas salteadas, aparta del fuego y añade el resto de la mantequilla y el queso. Remueve con energía, tapa 2 minutos y sirve con pimienta y perejil."
      ],
      nota: "El parmesano tradicional se hace con cuajo animal; hay quesos curados de cuajo vegetal que funcionan igual de bien."
    },
    {
      cultura: "Japón · Verduras",
      titulo: "Berenjena con miso (nasu dengaku)",
      texto: [
        "Mitades de berenjena asadas hasta quedar como mantequilla, glaseadas con miso dulce y gratinadas un minuto. Un plato pequeño de izakaya con muchísimo sabor."
      ],
      raciones: "2", tiempo: "30 min", dificultad: "Fácil",
      ingredientes: [
        "2 berenjenas medianas",
        "2 cucharadas de aceite neutro",
        "3 cucharadas de miso (blanco o rojo)",
        "1 cucharada de mirin",
        "1 cucharada de sake (o agua)",
        "1 cucharada de azúcar",
        "Semillas de sésamo y cebolleta para servir"
      ],
      pasos: [
        "Parte las berenjenas por la mitad a lo largo y haz cortes en rombo en la pulpa, sin llegar a la piel.",
        "Píntalas con el aceite y ásalas boca abajo en una sartén tapada a fuego medio, o en el horno a 200 °C, unos 15-20 minutos, hasta que estén muy tiernas.",
        "Mientras, mezcla en un cazo el miso, el mirin, el sake y el azúcar, y caliéntalo un minuto removiendo hasta que brille.",
        "Unta la pulpa de las berenjenas con la salsa y gratínalas 2-3 minutos en el grill, vigilando que no se quemen.",
        "Sirve con sésamo y cebolleta picada."
      ],
      nota: "Es vegana tal cual."
    },
    {
      cultura: "México · Desayuno",
      titulo: "Chilaquiles rojos",
      texto: [
        "Totopos de tortilla bañados en una salsa de tomate y chile guajillo justo antes de servir, para que queden entre crujientes y blanditos. Con crema, queso, cebolla y, si quieres, un huevo encima."
      ],
      raciones: "3", tiempo: "30 min", dificultad: "Fácil",
      ingredientes: [
        "8 tortillas de maíz (mejor del día anterior)",
        "Aceite para freír",
        "3 chiles guajillo secos",
        "3 tomates maduros",
        "¼ de cebolla y 1 diente de ajo",
        "200 ml de caldo de verduras o agua",
        "Sal",
        "Para servir: crema agria o nata ácida, queso fresco desmenuzado, aros de cebolla morada, cilantro y aguacate",
        "Huevos fritos (opcional)"
      ],
      pasos: [
        "Corta las tortillas en triángulos y fríelas en aceite caliente hasta que estén doradas y crujientes. Escúrrelas sobre papel y sálalas. También puedes hornearlas a 200 °C con un poco de aceite.",
        "Quita tallos y semillas a los chiles y tuéstalos unos segundos por cada lado en una sartén seca. Remójalos 10 minutos en agua caliente.",
        "Tritura los chiles escurridos con los tomates, la cebolla, el ajo y el caldo.",
        "Fríe la salsa en una cazuela con una cucharada de aceite y deja que hierva suave 8-10 minutos. Sala.",
        "Echa los totopos en la salsa, mezcla un minuto y sirve enseguida con la crema, el queso, la cebolla, el cilantro, el aguacate y el huevo."
      ]
    },
    {
      cultura: "Turquía · Verduras",
      titulo: "Imam bayıldı",
      texto: [
        "Berenjenas enteras abiertas como un barco y rellenas de cebolla, tomate y ajo pochados en mucho aceite de oliva. Su nombre significa «el imán se desmayó». Se sirve templada o fría."
      ],
      raciones: "4", tiempo: "1 h 15 min", dificultad: "Media",
      ingredientes: [
        "4 berenjenas medianas y alargadas",
        "2 cebollas",
        "4 dientes de ajo",
        "2 tomates maduros",
        "1 pimiento verde",
        "100 ml de aceite de oliva (y algo más para freír)",
        "1 cucharadita de azúcar",
        "Sal y un buen puñado de perejil",
        "150 ml de agua caliente"
      ],
      pasos: [
        "Pela las berenjenas a tiras, dejándolas a rayas. Ponlas 20 minutos en agua con sal, escúrrelas y sécalas bien.",
        "Fríelas enteras en aceite, girándolas, hasta que se doren y empiecen a ablandarse. Colócalas en una fuente de horno.",
        "En una sartén, pocha con los 100 ml de aceite la cebolla en juliana y el pimiento unos 10 minutos. Añade el ajo laminado, el tomate pelado y picado, el azúcar y la sal, y cocina 5 minutos más. Apaga y añade el perejil picado.",
        "Abre cada berenjena con un corte a lo largo, sin llegar a los extremos, y rellénalas con el sofrito.",
        "Riega la fuente con el agua caliente, tapa con papel de aluminio y hornea a 180 °C unos 40 minutos. Deja templar antes de servir."
      ],
      nota: "Es vegana. Está aún mejor al día siguiente, a temperatura ambiente."
    },
    {
      cultura: "Líbano · Ensalada",
      titulo: "Fattoush",
      texto: [
        "La ensalada de aprovechamiento del pan de pita del día anterior: tostado y crujiente, mezclado con verduras frescas, menta y un aliño ácido de limón y zumaque."
      ],
      raciones: "4", tiempo: "25 min", dificultad: "Fácil",
      ingredientes: [
        "2 panes de pita",
        "1 lechuga romana",
        "2 tomates",
        "1 pepino",
        "6 rabanitos",
        "3 cebolletas",
        "1 pimiento verde pequeño",
        "Un buen puñado de perejil y otro de menta fresca",
        "Para el aliño: 5 cucharadas de aceite de oliva, el zumo de 1 limón, 1 diente de ajo machacado, 1 cucharada de zumaque y sal",
        "1 cucharada de melaza de granada (opcional)"
      ],
      pasos: [
        "Abre las pitas, córtalas en trozos, úntalas con un poco de aceite y tuéstalas en el horno a 200 °C 8-10 minutos, hasta que estén doradas y crujientes.",
        "Trocea la lechuga y corta el tomate, el pepino, los rabanitos, la cebolleta y el pimiento en trozos pequeños. Pica las hierbas.",
        "Bate el aceite, el limón, el ajo, el zumaque, la sal y la melaza de granada.",
        "Mezcla las verduras con las hierbas y el aliño, añade el pan justo antes de servir para que no se ablande y espolvorea un poco más de zumaque."
      ],
      nota: "El zumaque es una especia granate y ácida que se vende molida en tiendas de especias y de productos de Oriente Medio. Sin él, añade más limón."
    },
    {
      cultura: "Grecia · Horno",
      titulo: "Spanakopita",
      texto: [
        "Pastel de capas finísimas de masa filo, crujientes y doradas, con un relleno de espinacas, feta, cebolleta y eneldo. Se come caliente o a temperatura ambiente."
      ],
      raciones: "6", tiempo: "1 h 10 min", dificultad: "Media",
      ingredientes: [
        "1 kg de espinacas frescas (o 600 g congeladas)",
        "1 manojo de cebolletas",
        "1 manojo de eneldo fresco y otro de perejil",
        "250 g de queso feta",
        "2 huevos",
        "Nuez moscada, pimienta y una pizca de sal",
        "1 paquete de masa filo (unas 12 láminas)",
        "100 ml de aceite de oliva o mantequilla derretida"
      ],
      pasos: [
        "Lava las espinacas, trocéalas y saltéalas en tandas en una cazuela grande hasta que se reduzcan. Escúrrelas apretando bien para quitarles toda el agua.",
        "Pocha la cebolleta picada en un poco de aceite 5 minutos y mézclala con las espinacas, las hierbas picadas, el feta desmenuzado, los huevos batidos, la nuez moscada y la pimienta. Prueba antes de salar, porque el feta ya es salado.",
        "Pinta un molde de unos 20 × 30 cm y coloca la mitad de las láminas de filo una a una, pintando cada capa con aceite y dejando que sobresalgan por los bordes.",
        "Extiende el relleno, dobla los bordes hacia dentro y cubre con el resto de láminas, pintadas igual. Marca las porciones con un cuchillo y salpica la superficie con unas gotas de agua.",
        "Hornea a 180 °C unos 45 minutos, hasta que esté bien dorada. Deja reposar 10 minutos antes de cortar."
      ],
      nota: "Tapa la masa filo con un paño húmedo mientras trabajas, porque se seca y se rompe enseguida."
    },
    {
      cultura: "Corea · Arroz",
      titulo: "Bibimbap de verduras",
      texto: [
        "Un bol de arroz con verduras salteadas por separado, cada una en su montoncito, un huevo frito encima y salsa de gochujang. Se mezcla todo en la mesa justo antes de comer."
      ],
      raciones: "2", tiempo: "45 min", dificultad: "Media",
      ingredientes: [
        "300 g de arroz de grano corto cocido",
        "1 zanahoria",
        "1 calabacín pequeño",
        "150 g de espinacas",
        "150 g de brotes de soja",
        "150 g de setas shiitake o champiñones",
        "2 huevos",
        "Aceite de sésamo, aceite neutro, salsa de soja, ajo y sal",
        "Para la salsa: 2 cucharadas de gochujang, 1 cucharada de aceite de sésamo, 1 cucharadita de azúcar, 1 cucharadita de vinagre de arroz y 1 cucharada de agua",
        "Semillas de sésamo"
      ],
      pasos: [
        "Mezcla los ingredientes de la salsa y reserva.",
        "Escalda las espinacas y los brotes de soja por separado 1 minuto en agua hirviendo, escúrrelos y alíñalos cada uno con unas gotas de aceite de sésamo, un poco de ajo rallado y sal.",
        "Corta la zanahoria y el calabacín en bastones finos y saltéalos por separado con un poco de aceite neutro y sal. Saltea las setas en láminas con un chorrito de salsa de soja.",
        "Fríe los huevos dejando la yema líquida.",
        "Reparte el arroz caliente en dos boles, coloca encima las verduras en montoncitos, el huevo en el centro, sésamo y una cucharada de salsa. Mezcla todo antes de comer."
      ],
      nota: "Si tienes un bol de piedra o una cazuela de hierro, calienta en ella el arroz con aceite de sésamo hasta que se forme costra por debajo: es el dolsot bibimbap."
    },
    {
      cultura: "Francia · Verduras",
      titulo: "Ratatouille",
      texto: [
        "El guiso de verano de la Provenza: berenjena, calabacín, pimiento, cebolla y tomate con ajo y hierbas, cocinados despacio en aceite de oliva. Mejora de un día para otro."
      ],
      raciones: "4", tiempo: "1 h 15 min", dificultad: "Fácil",
      ingredientes: [
        "1 berenjena",
        "2 calabacines",
        "1 pimiento rojo y 1 amarillo",
        "1 cebolla grande",
        "3 dientes de ajo",
        "4 tomates maduros (o 400 g de tomate triturado)",
        "6 cucharadas de aceite de oliva",
        "1 ramita de tomillo, 1 hoja de laurel y unas hojas de albahaca",
        "Sal y pimienta"
      ],
      pasos: [
        "Corta la berenjena, los calabacines y los pimientos en dados de unos 2 cm, y la cebolla en trozos algo más pequeños.",
        "Saltea por separado, en un poco de aceite y a fuego vivo, la berenjena, el calabacín y el pimiento, hasta que tomen color. Sala cada tanda y resérvalas.",
        "En una cazuela, pocha la cebolla con el resto del aceite 10 minutos, añade el ajo picado y luego el tomate pelado y troceado, el tomillo y el laurel. Cocina 10 minutos.",
        "Incorpora todas las verduras, tapa y deja a fuego muy suave unos 40 minutos, removiendo con cuidado de vez en cuando.",
        "Rectifica de sal y pimienta, retira el laurel y el tomillo y añade la albahaca rota con las manos. Sirve caliente, templada o fría."
      ],
      nota: "Es vegana. Saltear cada verdura por separado es lo que hace que no acabe en puré."
    },
    {
      cultura: "Marruecos · Guiso",
      titulo: "Tajín de verduras con garbanzos",
      texto: [
        "Verduras de raíz y calabaza guisadas despacio con garbanzos, especias cálidas y orejones, que se deshacen en una salsa dulce y especiada. Con cuscús o con pan."
      ],
      raciones: "4", tiempo: "1 h", dificultad: "Fácil",
      ingredientes: [
        "1 cebolla",
        "2 dientes de ajo",
        "1 trozo de jengibre fresco",
        "2 zanahorias",
        "300 g de calabaza",
        "1 calabacín",
        "2 patatas pequeñas",
        "400 g de garbanzos cocidos",
        "200 g de tomate triturado",
        "8 orejones de albaricoque",
        "1 cucharadita de comino, 1 de cúrcuma, 1 de canela y 1 de pimentón dulce",
        "400 ml de caldo de verduras",
        "4 cucharadas de aceite de oliva",
        "Sal, cilantro fresco y almendras tostadas para servir"
      ],
      pasos: [
        "Pocha la cebolla picada en el aceite, en un tajín o una cazuela de fondo grueso, unos 8 minutos. Añade el ajo y el jengibre rallados y las especias, y remueve un minuto.",
        "Incorpora el tomate y cocina 5 minutos.",
        "Añade la zanahoria y la patata en trozos grandes y el caldo. Tapa y cuece a fuego suave 15 minutos.",
        "Agrega la calabaza y el calabacín en trozos, los garbanzos escurridos y los orejones. Sala, tapa y deja 20 minutos más, hasta que todo esté tierno y la salsa haya espesado.",
        "Sirve con cilantro picado y almendras tostadas por encima, acompañado de cuscús o pan."
      ],
      nota: "Es vegana."
    }
  ]
};
