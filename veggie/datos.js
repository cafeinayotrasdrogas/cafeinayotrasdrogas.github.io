/*
  Datos de la temática Recetas veggie («Tu receta veggie de cada día»).
  - "inicio": día en que se muestra la receta 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = origen y tipo de plato.
  - Cantidades, tiempos y pasos sacados de la receta citada en "fuentes";
    los pasos están redactados con nuestras palabras, sin añadir ingredientes.
  - "revision": "revisado" = cotejada con la receta original enlazada.
*/
window.DOSIS = {
  tema: "veggie",
  inicio: "2026-12-05",
  muestra: true,
  datos: [
    {
      cultura: "Sevilla · Legumbres",
      titulo: "Garbanzos con espinacas",
      texto: [
        "Tapa clásica de los bares de Sevilla y plato de Cuaresma. El secreto está en la majada: ajo y pan fritos, triturados con comino, cilantro, pimentón y un punto de vinagre."
      ],
      raciones: "4", tiempo: "40 min", dificultad: "Fácil",
      ingredientes: [
        "500 g de garbanzos cocidos",
        "400 g de espinacas congeladas",
        "2 dientes de ajo",
        "1 rebanada de pan de hogaza",
        "5 g de comino molido",
        "5 g de cilantro molido",
        "5 g de pimentón dulce",
        "Una pizca de pimienta blanca molida",
        "60 g de salsa de tomate",
        "30 g de vinagre de manzana",
        "100 ml de agua",
        "100 g de aceite de oliva virgen extra",
        "Sal"
      ],
      pasos: [
        "Cuece las espinacas en una cazuela con dos dedos de agua a fuego medio, unos 15 minutos, sin dejar que se quede seca. Escúrrelas bien y pícalas.",
        "Fríe los ajos en el aceite hasta que se doren y pásalos al vaso de la batidora. Dora el pan en el mismo aceite y añádelo al vaso con las especias, la salsa de tomate, una pizca de sal, el vinagre, el agua y la mitad del aceite. Tritura: es la majada.",
        "Calienta el resto del aceite en una cazuela grande y saltea las espinacas un par de minutos. Añade la majada y cocina 2 minutos más.",
        "Incorpora los garbanzos, saltea 5 minutos, prueba de sal y sirve."
      ],
      nota: "Tal cual es vegana. La fuente sugiere coronarla con un huevo frito si te apetece.",
      fuentes: [
        { texto: "Carmen Tía Alia, «Garbanzos con espinacas: la receta más fácil y tradicional del gran potaje andaluz», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-vegetarianas/garbanzos-con-espinacas-receta-tradicional" },
        { texto: "Directo al Paladar, «Esta receta es un clásico de la Cuaresma sevillana…».", url: "https://www.directoalpaladar.com/recetas-de-legumbres/esta-receta-clasico-cuaresma-sevillana-facil-barata-rapida-lleva-legumbres-bandera" }
      ],
      revision: "revisado"
    },
    {
      cultura: "España · Tapa",
      titulo: "Champiñones al ajillo",
      texto: [
        "La tapa que nunca falla: champiñones, buen aceite, ajo y perejil. Se hacen en un cuarto de hora y se sirven muy calientes, a poder ser en cazuela de barro."
      ],
      raciones: "4", tiempo: "35 min", dificultad: "Fácil",
      ingredientes: [
        "1 kg de champiñones",
        "100 ml de aceite de oliva virgen extra",
        "3 dientes de ajo",
        "10 ml de zumo de limón",
        "Perejil fresco",
        "Sal y pimienta",
        "1 guindilla cayena (opcional)"
      ],
      pasos: [
        "Cepilla los champiñones y déjalos un momento en agua fría con el zumo de limón. Acláralos y sécalos enseguida con un paño. Corta los grandes y deja enteros los pequeños.",
        "Calienta el aceite en una sartén de fondo grueso o en una cazuela de barro y dora ligeramente el ajo laminado o picado.",
        "Añade los champiñones, la sal y, si quieres que pique, la cayena.",
        "Cocina 10 minutos a fuego medio y luego unos 5 minutos a fuego fuerte, removiendo para que se hagan por igual.",
        "Sirve muy caliente con perejil picado por encima."
      ],
      fuentes: [
        { texto: "Esther Clemente, «Receta de champiñones al ajillo: la tapa clásica que nunca falla», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/champinones-al-ajillo-receta/amp" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Mediterráneo · Ensalada",
      titulo: "Ensalada de higos, queso de cabra y nueces",
      texto: [
        "Higos en cuartos sobre rúcula y brotes de espinaca, con queso de cabra desmigado, nueces y una vinagreta dulce de melaza o miel de caña. Quince minutos y ni un fuego encendido."
      ],
      raciones: "2", tiempo: "15 min", dificultad: "Fácil",
      ingredientes: [
        "8 higos",
        "55 g de queso de cabra cremoso o de rulo",
        "5 nueces",
        "Rúcula y brotes de espinaca",
        "5 ml de mostaza de Dijon",
        "5 ml de vinagre de Módena",
        "2,5 ml de zumo de limón",
        "15 ml de melaza o miel de caña",
        "45 ml de aceite de oliva virgen extra",
        "Sal y pimienta negra molida"
      ],
      pasos: [
        "Para la vinagreta, mezcla en un cuenco la mostaza, el vinagre, el limón, la melaza, la sal y una pizca de pimienta. Añade el aceite poco a poco, batiendo, hasta que quede homogénea.",
        "Lava y seca los higos con cuidado, quítales el rabito y córtalos en cuartos.",
        "Lava y escurre la rúcula y las espinacas (trocéalas si las hojas son grandes) y trocea las nueces.",
        "Pon las hojas en una fuente y reparte encima los higos, las nueces y el queso en trozos grandes.",
        "Aliña con la vinagreta y rectifica de sal y pimienta."
      ],
      nota: "Muchos quesos se cuajan con cuajo animal. Si eres estrictamente vegetariano, busca en la etiqueta «cuajo vegetal» o «coagulante microbiano».",
      fuentes: [
        { texto: "Liliana Fuchs, «Ensalada de higos, queso de cabra y nueces con vinagreta de melaza», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-ensaladas/ensalada-de-higos-queso-de-cabra-y-nueces-con-vinagreta-de-melaza" }
      ],
      revision: "revisado"
    },
    {
      cultura: "La Mancha · Verduras",
      titulo: "Pisto manchego",
      texto: [
        "Cebolla, pimientos, calabacín y tomate pochados sin prisa en aceite de oliva. No tiene ningún truco más que la paciencia: casi dos horas a fuego suave hasta que todo queda jugoso y sin caldo suelto."
      ],
      raciones: "4", tiempo: "2 h 5 min",
      ingredientes: [
        "2 dientes de ajo",
        "250 g de cebolla",
        "200 g de pimiento verde",
        "200 g de pimiento rojo",
        "300 g de calabacín",
        "4 tomates",
        "Aceite de oliva virgen extra, generoso",
        "Sal y pimienta negra molida"
      ],
      pasos: [
        "Escalda los tomates 15-20 segundos en agua hirviendo (con una cruz en la base), pásalos a agua helada, pélalos y tritúralos.",
        "Pica fino el ajo y la cebolla. Corta el resto de verduras en dados pequeños y parecidos, cada una por separado.",
        "Pocha el ajo y la cebolla en abundante aceite a fuego suave 15 minutos.",
        "Añade los pimientos y pocha 15 minutos más.",
        "Incorpora el calabacín y el tomate, sazona, tapa y deja pochar al menos hora y media.",
        "Destapa, sube un poco el fuego y cuece unos 15 minutos más, hasta que se evapore el agua. Sirve enseguida."
      ],
      fuentes: [
        { texto: "Carmen Tía Alia, «Pisto manchego, la receta tradicional para aprovechar al máximo la cosecha de la huerta», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-verduras-y-hortalizas/pisto-manchego-receta" }
      ],
      revision: "revisado"
    },
    {
      cultura: "España · Verduras",
      titulo: "Alcachofas confitadas",
      texto: [
        "Alcachofas cubiertas de aceite de oliva y cocinadas a muy baja temperatura durante horas, hasta que se deshacen en la boca. Se guardan en la nevera en su propio aceite."
      ],
      raciones: "2", tiempo: "De 2 a 3 h",
      ingredientes: [
        "8 alcachofas",
        "1 litro de aceite de oliva virgen extra",
        "2 dientes de ajo",
        "1 hoja de laurel"
      ],
      pasos: [
        "Limpia las alcachofas: corta y pela el tallo, quita las hojas duras de fuera, corta las puntas, repasa la base con un cuchillo y pártelas por la mitad.",
        "Ponlas en una cazuela con el ajo y el laurel y cúbrelas con el aceite.",
        "Lleva el aceite a 65 °C a fuego muy bajo (mejor con termómetro; sin él, que esté caliente pero sin hervir nunca) y mantenlo así unas 3 horas. Si se calienta de más, aparta la cazuela unos minutos.",
        "Versión más rápida: hasta 80 °C como máximo durante unas 2 horas, probando media hora antes del final.",
        "Deja enfriar el aceite, vuelve a cubrir con él las alcachofas y guárdalas en la nevera. Escúrrelas bien antes de servir."
      ],
      nota: "La receta original incluye ajo y laurel pero no dice en qué momento se añaden; aquí los ponemos desde el principio, con el aceite.",
      fuentes: [
        { texto: "Carmen Tía Alia, «Alcachofas confitadas que se deshacen en la boca: receta en olla de cocción lenta (y también de forma tradicional)», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/alcachofas-confitadas-que-se-deshacen-boca-receta-olla-coccion-lenta-tambien-forma-tradicional" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Liguria · Salsa",
      titulo: "Pesto genovés al mortero",
      texto: [
        "La receta que difunde el Consorzio del Pesto Genovese: albahaca, ajo, piñones, sal gorda, dos quesos curados y aceite, trabajados en mortero. Da para aliñar unos 600 g de pasta."
      ],
      raciones: "Para 600 g de pasta",
      ingredientes: [
        "50 g de albahaca de hoja pequeña (Basilico Genovese DOP)",
        "Medio vaso de aceite de oliva virgen extra, mejor de la Riviera ligur",
        "6 cucharadas de Parmigiano Reggiano DOP rallado (o Grana Padano)",
        "2 cucharadas de pecorino sardo (Fiore Sardo) rallado",
        "2 dientes de ajo",
        "1 cucharada de piñones",
        "Unos granos de sal gorda"
      ],
      pasos: [
        "Lava la albahaca en agua fría y sécala sobre un paño.",
        "En el mortero, machaca el ajo (un diente por cada 30 hojas de albahaca) con unos granos de sal hasta hacer una crema.",
        "Añade los piñones y sigue machacando.",
        "Ve añadiendo la albahaca poco a poco, con un movimiento circular suave que rompa las hojas sin aplastarlas.",
        "Incorpora los dos quesos.",
        "Termina añadiendo el aceite en hilo. Si queda muy espeso, alárgalo con un poco del agua caliente de cocer la pasta."
      ],
      nota: "El Parmigiano Reggiano y el Fiore Sardo se elaboran con cuajo animal, así que la receta tradicional no es estrictamente vegetariana. Con quesos de cuajo vegetal queda muy rica, aunque ya no es la receta del Consorzio.",
      fuentes: [
        { texto: "Consorzio del Pesto Genovese, «Pesto Genovese, the authentic Basil Pesto sauce recipe», Mangiare in Liguria.", url: "https://www.mangiareinliguria.it/pesto-genovese/pesto-genovese-recipe" },
        { texto: "Camera di Commercio di Genova, «Pesto genovese al mortaio» (Il Genovese, Giornata Mondiale dell'Alimentazione 2021).", url: "https://www.ge.camcom.gov.it/it/promuovi/prodotti-tipici/eventi-e-notizie-prodotti-tipici-1/16-ottobre-2021-giornata-mondiale-dellalimentazione-gma-fao/le-ricette-sostenibili-genova-gourmet/il-genovese-pesto-al-mortaio" }
      ],
      revision: "revisado"
    },
    {
      cultura: "España · Huevos",
      titulo: "Tortilla de patatas con cebolla",
      texto: [
        "Patata confitada despacio en aceite, cebolla pochada a fuego muy bajo y seis huevos. Esta es la versión con cebolla."
      ],
      raciones: "4", tiempo: "45 min", dificultad: "Media",
      ingredientes: [
        "700 g de patatas",
        "300 g de cebolla",
        "6 huevos",
        "Aceite de oliva abundante",
        "Sal"
      ],
      pasos: [
        "Pela la cebolla, córtala en juliana y póchala en una sartén a fuego muy bajo unos 30 minutos, removiendo de vez en cuando: debe ablandarse sin dorarse.",
        "Mientras, pela las patatas, córtalas en láminas finas e iguales y déjalas 15 minutos en agua.",
        "Pon abundante aceite en una sartén y añade las patatas antes de que se caliente. Fríelas muy despacio para que se confiten; a los 10 minutos puedes subir el fuego para dorar algunas.",
        "Escurre bien las patatas y la cebolla y júntalas en un bol grande. Bate los huevos, viértelos encima y mezcla con un tenedor.",
        "Cuaja la tortilla en una sartén con una cucharada de aceite, 3 o 4 minutos por cada lado, dándole la vuelta cuando la base esté hecha."
      ],
      fuentes: [
        { texto: "Pakus, «Tortilla de patatas con cebolla: receta tradicional española paso a paso», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-huevos-y-tortillas/empezando-en-la-cocina-receta-de-tortilla-de-patatas-con-cebolla" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cataluña · Verduras asadas",
      titulo: "Escalivada",
      texto: [
        "Berenjena, pimiento rojo, cebolla, tomate y una cabeza de ajos, asados enteros, pelados y aliñados con su propio jugo. Tradicionalmente se asa en las brasas; esta versión se hace al horno."
      ],
      raciones: "4", tiempo: "2 h 15 min", dificultad: "Fácil",
      ingredientes: [
        "1 berenjena",
        "1 pimiento rojo",
        "2 cebollas",
        "3 tomates",
        "1 cabeza de ajos",
        "Aceite de oliva virgen extra",
        "Sal gorda"
      ],
      pasos: [
        "Lava y seca la berenjena, el pimiento y los tomates. Quita la capa exterior a las cebollas y a los ajos. Pincha la berenjena con un cuchillo para que no reviente.",
        "Pon todo menos los tomates en una bandeja, riega con aceite y hornea 1 hora a 170 °C (horno precalentado).",
        "Da la vuelta a las verduras, añade los tomates y hornea 30 minutos más. Los tiempos dependen del tamaño, sobre todo de las cebollas.",
        "Comprueba que todo está tierno y deja enfriar. Pela el pimiento y la berenjena y quítales las semillas.",
        "Quita las capas de fuera de la cebolla y córtala. Saca los ajos asados de su piel apretando.",
        "Coloca todo en una fuente con una pizca de sal gorda y el jugo del asado. Sirve frío o templado."
      ],
      nota: "Hay quien le añade bacalao desmigado o anchoas; esta es la versión solo de verduras, que es la base de la receta.",
      fuentes: [
        { texto: "Carmen Tía Alia, «Receta de escalivada: el gran plato de verduras de la cocina catalana», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/receta-de-escalivada" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Córdoba · Crema fría",
      titulo: "Salmorejo cordobés",
      texto: [
        "Tomate, pan, aceite, ajo y sal. Cinco ingredientes y una batidora para una crema espesa, naranja, que aguanta encima la guarnición sin hundirla."
      ],
      raciones: "6", tiempo: "45 min", dificultad: "Fácil",
      ingredientes: [
        "1 kg de tomates",
        "200 g de pan de hogaza (mejor telera cordobesa)",
        "150 ml de aceite de oliva virgen extra",
        "1 diente de ajo",
        "Sal",
        "Para servir: huevo duro picado y unas gotas de aceite"
      ],
      pasos: [
        "Lava los tomates, quítales el pedúnculo y tritúralos. No hace falta pelarlos ni quitarles las semillas si después pasas el puré por un colador fino.",
        "Pon el pan en un bol, cúbrelo con el puré de tomate y déjalo empapar unos 10 minutos.",
        "Añade el ajo y tritura hasta tener una crema espesa. Según lo jugosos que sean los tomates, ajusta la cantidad de pan.",
        "Añade el aceite y la sal y vuelve a triturar hasta que quede uniforme, naranja y lo bastante espeso para sostener la guarnición.",
        "Sirve frío con huevo duro picado y unas gotas de aceite."
      ],
      nota: "La guarnición tradicional lleva también virutas de jamón; para la versión vegetariana se deja solo el huevo y el aceite.",
      fuentes: [
        { texto: "Pakus, «Receta de salmorejo cordobés tradicional: cómo hacerlo para que te quede perfecto», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/receta-de-salmorejo-cordobes-tradicional" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Andalucía · Tapa",
      titulo: "Berenjenas fritas con miel",
      texto: [
        "Bastones de berenjena con una capa finísima de harina, fritos en aceite muy caliente y regados con miel en el último momento. Tradicionalmente, con miel de caña."
      ],
      raciones: "Para 2 berenjenas", tiempo: "1 h (casi todo en remojo)", dificultad: "Media",
      ingredientes: [
        "2 berenjenas",
        "250 ml de agua con gas",
        "50 g de harina de trigo",
        "80 ml de miel (tradicionalmente, miel de caña)",
        "150 ml de aceite de oliva virgen extra para freír",
        "Sal"
      ],
      pasos: [
        "Lava las berenjenas y córtalas en bastones.",
        "Ponlas en remojo en agua con sal y remueve para quitarles el amargor.",
        "Escúrrelas y déjalas en el agua con gas unos 30-40 minutos.",
        "Escúrrelas y pásalas por harina, sacudiendo para que quede solo una capa fina.",
        "Fríelas en abundante aceite muy caliente, en tandas pequeñas para que no baje la temperatura.",
        "Sírvelas al momento, sin escurrir, con la miel por encima o aparte para que cada uno se sirva."
      ],
      nota: "La miel de abeja no es vegana. La miel de caña, en cambio, no viene de las abejas sino de la caña de azúcar; en Frigiliana (Málaga) sigue en activo la fábrica de miel de caña Nuestra Señora del Carmen.",
      fuentes: [
        { texto: "Maria Llanos, «Berenjenas fritas con miel: receta fácil para que te salga como en los restaurantes andaluces, bien crujientes», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-aperitivos/berenjenas-con-miel-receta" },
        { texto: "Directo al Paladar, «A una hora de Málaga, este pueblo blanco es la escapada de primavera perfecta (y tiene una fábrica única en Europa)».", url: "https://www.directoalpaladar.com/viajes/a-hora-malaga-este-pueblo-blanco-escapada-primavera-perfecta-tiene-fabrica-unica-europa/amp" }
      ],
      revision: "revisado"
    },
    {
      cultura: "La Mancha · Ensalada templada",
      titulo: "Asadillo manchego",
      texto: [
        "Pimientos rojos y verdes asados, pelados en tiras y envueltos en la pulpa de un tomate muy maduro, aliñados con su propio jugo, aceite y vinagre de Jerez."
      ],
      raciones: "4", tiempo: "1 h 45 min (1 h de reposo)", dificultad: "Fácil",
      ingredientes: [
        "2 pimientos rojos de asar",
        "2 pimientos verdes (italianos, o uno ancho)",
        "1 tomate muy maduro",
        "Aceite de oliva virgen extra",
        "Vinagre de Jerez",
        "Sal",
        "1 diente de ajo y comino molido (opcionales)"
      ],
      pasos: [
        "Limpia los pimientos y ponlos en una fuente de horno con el tomate. Riega con aceite y hornea a 190 °C 40 minutos, dándoles la vuelta a mitad.",
        "Saca los pimientos y el tomate y cuela el jugo del asado: será la base del aliño.",
        "Mete los pimientos en un recipiente cerrado o en una bolsa durante una hora, hasta que se enfríen; así la piel sale sola.",
        "Pela los pimientos y córtalos en tiras no muy finas. Pela y despepita el tomate, aplástalo y mézclalo con los pimientos.",
        "Bate el jugo reservado con aceite y vinagre al gusto, aliña y sala. Si quieres, añade un ajo majado y comino."
      ],
      fuentes: [
        { texto: "Pakus, «Receta de asadillo manchego, la guarnición ideal para carnes y pescados», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/receta-ensalada-pimientos-asados-asadillo-manchego-guarnicion-ideal-para-carnes-pescados" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Málaga · Sopa fría",
      titulo: "Ajoblanco malagueño",
      texto: [
        "Almendra cruda, pan del día anterior, ajo, aceite, vinagre y agua fría, emulsionados como una mayonesa. Se sirve muy frío, con uvas blancas."
      ],
      raciones: "4", tiempo: "15 min", dificultad: "Fácil",
      ingredientes: [
        "150 g de miga de pan del día anterior",
        "500 ml de agua fría",
        "100 g de almendras crudas",
        "100 ml de aceite de oliva virgen extra (y unas gotas para servir)",
        "1 diente de ajo",
        "2 cucharadas de vinagre",
        "Sal",
        "Para servir: uvas blancas peladas y sin pepitas (y, si quieres, bolitas de melón)"
      ],
      pasos: [
        "Trocea el pan y déjalo unos minutos en el agua fría hasta que se empape bien.",
        "Tritura el pan con su agua, las almendras, el ajo, el vinagre y la sal hasta que quede muy fino.",
        "Con la batidora en marcha, añade el aceite poco a poco para que emulsione, como una mayonesa.",
        "Guárdalo en la nevera y sírvelo muy frío, con unas gotas de aceite y las uvas por encima."
      ],
      fuentes: [
        { texto: "Maria Jose, «Receta del clásico ajoblanco: el padre de todos los gazpachos», Directo al Paladar.", url: "https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/ajoblanco-malagueno-receta" }
      ],
      revision: "revisado"
    }
  ]
};
