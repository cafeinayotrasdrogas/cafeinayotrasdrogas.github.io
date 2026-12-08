/*
  Datos de la temática Perros («Tu dato diario para comprender mejor a tu peludo»): comportamiento y biología
  del perro, para entender mejor al que vive contigo.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = ámbito del dato (comunicación, biología, historia…).
  - "nota" = el matiz: el tamaño del estudio, lo que no demuestra o lo que se suele exagerar.
  - "revision": "revisado" = cotejado con la fuente enlazada (diciembre de 2026).
  No son consejos veterinarios: ante cualquier duda de salud, al veterinario.
*/
window.DOSIS = {
  tema: "perro",
  inicio: "2026-12-08",
  muestra: true,
  datos: [
    {
      cultura: "Anatomía · la mirada",
      titulo: "Los «ojitos de cordero» de tu perro tienen músculo propio",
      texto: [
        "Los perros tienen un músculo junto al ojo que levanta la parte interior de la ceja y hace que los ojos parezcan más grandes y tristes. Los lobos, de los que descienden, casi no lo tienen.",
        "Un estudio de 2019 comparó la anatomía de perros y lobos y, además, grabó cómo miraban a una persona desconocida: los perros hacían ese gesto de cejas mucho más, y con más intensidad."
      ],
      nota: "Se diseccionaron solo seis perros y cuatro lobos. La idea de que la domesticación favoreció ese músculo porque nos enternece es una hipótesis: el músculo no fosiliza y no se puede seguir su historia.",
      fuentes: [
        { texto: "Kaminski, J. et al. (2019). «Evolution of facial muscle anatomy in dogs». PNAS, 116(29). Resumen en PBS NOVA.", url: "https://www.pbs.org/wgbh/nova/article/puppy-dog-eyes" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cognición · señalar",
      titulo: "Con ocho semanas, un cachorro ya entiende que señalas algo",
      texto: [
        "En la Universidad de Arizona probaron con 375 cachorros de 8 semanas, futuros perros de asistencia: una persona señalaba uno de dos vasos, y debajo de ese había premio.",
        "Muchos acertaron más de lo que daría el azar, sin entrenamiento y casi sin experiencia con personas. Y más del 40 % de las diferencias entre cachorros se explicaba por la genética."
      ],
      nota: "Todos eran labradores, golden retriever o cruces de ambos, criados para asistencia. En otras razas o crianzas el resultado puede cambiar.",
      fuentes: [
        { texto: "Bray, E. E. et al. (2021). «Early-emerging and highly heritable sensitivity to human communication in dogs». Current Biology. Resumen de la Universidad de Arizona.", url: "https://news.arizona.edu/node/24034" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Vínculo · la oxitocina",
      titulo: "Cuando os miráis, sube la oxitocina en los dos",
      texto: [
        "En un estudio japonés de 2015, dueños y perros pasaron media hora juntos. Los dueños cuyos perros los miraban más tiempo tuvieron mayor subida de oxitocina, la hormona asociada al vínculo. Y los perros también.",
        "Con lobos criados por personas no pasaba: apenas sostenían la mirada y no hubo subida de oxitocina."
      ],
      nota: "Al administrar oxitocina a los perros, solo las hembras miraron más a sus dueños, y no se sabe por qué. Además, el grupo de lobos era pequeño (once).",
      fuentes: [
        { texto: "Nagasawa, M. et al. (2015). «Oxytocin-gaze positive loop and the coevolution of human-dog bonds». Science, 348. Resumen en National Geographic.", url: "https://www.nationalgeographic.com/science/article/through-this-chemical-loop-dogs-win-our-hearts" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comunicación · la cola",
      titulo: "No es lo mismo menear la cola hacia la derecha que hacia la izquierda",
      texto: [
        "Un equipo italiano grabó a 30 perros mientras veían a su dueño, a un desconocido, a un gato o a un perro grande desconocido.",
        "Ante su dueño, la cola se movía más hacia la derecha (desde el punto de vista del perro). Ante el perro desconocido, más hacia la izquierda. La hipótesis: cada lado del cerebro gestiona emociones distintas."
      ],
      nota: "La diferencia es tan pequeña que solo se ve analizando el vídeo. No sirve para «leer» a tu perro a ojo: mejor fíjate en todo el cuerpo.",
      fuentes: [
        { texto: "Quaranta, A., Siniscalchi, M. y Vallortigara, G. (2007). «Asymmetric tail-wagging responses by dogs to different emotive stimuli». Current Biology, 17(6). Resumen en Nature News.", url: "https://www.nature.com/news/2007/070319/full/news070319-6.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comportamiento · la «culpa»",
      titulo: "Esa cara de culpable responde a tu bronca, no a lo que hizo",
      texto: [
        "En 2009, Alexandra Horowitz pidió a varios dueños que prohibieran a su perro una golosina y salieran de la sala. Luego les decía si el perro se la había comido o no… aunque a veces les mentía.",
        "Los perros ponían cara de culpables (orejas atrás, mirada esquiva, cola baja) cuando el dueño les reñía, se la hubieran comido o no. Lo que predecía la cara era la regañina, no la travesura."
      ],
      nota: "No demuestra que los perros no sientan nada parecido a la culpa; demuestra que ese gesto no sirve para saber si han hecho algo. Fueron 14 perros.",
      fuentes: [
        { texto: "Horowitz, A. (2009). «Disambiguating the ‘guilty look’: Salient prompts to a familiar dog behaviour». Behavioural Processes, 81(3).", url: "https://pubmed.ncbi.nlm.nih.gov/19520245/" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Cognición · palabras",
      titulo: "Chaser, la border collie que se sabía el nombre de 1.022 juguetes",
      texto: [
        "Durante tres años, el psicólogo John Pilley enseñó a su perra Chaser el nombre de más de mil juguetes. En pruebas controladas, le pedía uno al azar y ella lo traía de entre un montón.",
        "Además agrupaba objetos por categorías («pelota», «frisbee») y, ante un juguete nuevo con un nombre nuevo, deducía cuál era por descarte."
      ],
      nota: "Chaser era excepcional y tuvo un entrenamiento diario intensivo. La mayoría de los perros aprende pocas palabras de objetos, aunque entiendan muy bien gestos y rutinas.",
      fuentes: [
        { texto: "Pilley, J. W. y Reid, A. K. (2011). «Border collie comprehends object names as verbal referents». Behavioural Processes, 86(2). Resumen en ScienceDaily.", url: "https://www.sciencedaily.com/releases/2011/01/110106144252.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Comunicación · la voz",
      titulo: "La voz de bebé que le pones funciona… sobre todo con cachorros",
      texto: [
        "Casi todos hablamos a los perros más agudo y más cantarín. Un estudio de 2017 grabó esas frases y se las puso a perros de un refugio.",
        "Nueve de cada diez cachorros reaccionaron más a la voz aguda que a la normal. En los perros adultos, en cambio, no hubo diferencia clara."
      ],
      nota: "Fueron 10 cachorros y 10 adultos, con grabaciones de desconocidos. Otros estudios con perros adultos han dado resultados distintos, así que en los mayores la cuestión sigue abierta.",
      fuentes: [
        { texto: "Ben-Aderet, T. et al. (2017). «Dog-directed speech: why do we use it and do dogs pay attention to it?». Proceedings of the Royal Society B, 284.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5247504" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Olfato · el estrés",
      titulo: "Unos perros entrenados distinguieron por el olor si una persona estaba estresada",
      texto: [
        "En la Universidad de Queen's (Belfast), 36 voluntarios hicieron una prueba estresante: restar de 17 en 17 desde 9.000, en voz alta y con prisas. Se recogieron muestras de su aliento y su sudor antes y después.",
        "Cuatro perros entrenados eligieron la muestra «estresada» en el 94 % de los intentos."
      ],
      nota: "Solo cuatro perros llegaron a la prueba y estaban entrenados para ello. Muestra que el estrés tiene un olor detectable, no que todos los perros lo noten ni qué hacen con esa información.",
      fuentes: [
        { texto: "Wilson, C. et al. (2022). «Dogs can discriminate between human baseline and psychological stress condition odours». PLOS ONE, 17(9).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9518869" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Olfato · la nariz",
      titulo: "Al olfatear, tu perro echa el aire hacia los lados para no espantar el olor",
      texto: [
        "Cuando un perro husmea el suelo, el aire que expulsa sale por las ranuras laterales de la nariz, hacia abajo y hacia los lados, no hacia delante.",
        "Así no sopla el rastro que está oliendo y, además, esos chorros remueven el aire y atraen más olor hacia la nariz. Por dentro, una vía aparte lleva el aire a la zona del olfato, separada de la de respirar."
      ],
      nota: "Se estudió con modelos de la nariz y simulaciones de flujo, a partir de escáneres de perros reales.",
      fuentes: [
        { texto: "Craven, B. A., Paterson, E. G. y Settles, G. S. (2010). «The fluid dynamics of canine olfaction». Journal of the Royal Society Interface, 7.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2871809" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · cómo beben",
      titulo: "Tu perro bebe con un cucharón… al revés",
      texto: [
        "El perro mete la lengua en el agua y la dobla hacia abajo, hacia la mandíbula, como un cucharón invertido. Al sacarla con una aceleración enorme, arrastra una columna de agua hacia arriba.",
        "Muerde esa columna en el aire y vuelve a empezar. Lo que se cae por los lados es la razón de que beban de forma tan escandalosa."
      ],
      nota: "Los gatos usan un truco parecido, pero sin hundir la lengua: apenas rozan la superficie. Los perros aceleran la lengua mucho más.",
      fuentes: [
        { texto: "Gart, S. et al. (2015). «Dogs lap using acceleration-driven open pumping». PNAS, 112(52). Resumen de Virginia Tech.", url: "https://news.vt.edu/articles/2015/12/121515-engineering-dogresearch.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · la vista",
      titulo: "Tu perro ve en color, pero no distingue bien el rojo del verde",
      texto: [
        "Los perros no ven en blanco y negro. Tienen dos tipos de conos (nosotros, tres): uno para los azules y otro para los amarillos.",
        "Rojos, naranjas y verdes les parecen tonos parecidos de amarillo apagado. Una pelota roja sobre césped verde es más difícil de ver para él que una azul."
      ],
      nota: "Lo del blanco y negro es un mito: su visión del color se parece a la de una persona con daltonismo rojo-verde.",
      fuentes: [
        { texto: "Neitz, J., Geist, T. y Jacobs, G. H. (1989). «Color vision in the dog». Visual Neuroscience, 3. Resumido por The Kennel Club.", url: "https://www.royalkennelclub.com/media/3932/annex-a-colour-vision-in-the-dog.pdf" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Biología · la dieta",
      titulo: "Los perros digieren el almidón mejor que los lobos",
      texto: [
        "Los lobos tienen dos copias del gen AMY2B, que fabrica la amilasa, la enzima que digiere el almidón. Los perros tienen entre 4 y 30.",
        "En los perros estudiados, la actividad de esa enzima era muy superior. Probablemente fue una adaptación a vivir junto a los primeros agricultores y comer sus restos."
      ],
      nota: "Que se adaptara por convivir con la agricultura es la explicación más aceptada, pero no la única. Y que lo digieran mejor no significa que el pan sea buena comida para ellos.",
      fuentes: [
        { texto: "Axelsson, E. et al. (2013). «The genomic signature of dog domestication reveals adaptation to a starch-rich diet». Nature, 495. Resumen en National Geographic.", url: "https://www.nationalgeographic.com/science/article/people-and-dogs-a-genetic-love-story" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Edad · años de perro",
      titulo: "Lo de multiplicar por siete no funciona",
      texto: [
        "Un estudio de 2020 comparó cómo cambian con la edad unas marcas químicas del ADN en 104 labradores y en personas. Salió otra fórmula: edad humana = 16 × ln(edad del perro) + 31.",
        "Según ella, un perro de un año equivale a una persona de unos 30, y uno de 12, a una de unos 70. Envejecen muy deprisa al principio y más despacio después."
      ],
      nota: "Solo se estudiaron labradores. En razas pequeñas o gigantes la equivalencia puede ser otra.",
      fuentes: [
        { texto: "Wang, T. et al. (2020). «Quantitative translation of dog-to-human aging by conserved remodeling of the DNA methylome». Cell Systems, 11. Resumen en ScienceDaily.", url: "https://www.sciencedaily.com/releases/2020/07/200702113649.htm" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Edad · esperanza de vida",
      titulo: "Los perros pequeños y de hocico largo son los que más viven",
      texto: [
        "Con datos de 584.734 perros del Reino Unido, un estudio de 2024 calculó la esperanza de vida por raza. Los pequeños de hocico largo, como el teckel miniatura, llegaban a unos 13,3 años.",
        "Los más cortos fueron los de tamaño medio y cara chata, como el bulldog inglés, con una mediana de unos 9 o 10 años."
      ],
      nota: "Son medianas de grupo: dentro de cada raza hay perros que viven mucho más o mucho menos. Y los datos son de perros británicos.",
      fuentes: [
        { texto: "McMillan, K. M. et al. (2024). «Longevity of companion dog breeds: those at risk from early death». Scientific Reports, 14. Resumen en Phys.org.", url: "https://phys.org/news/2024-02-small-nosed-dogs-longest.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Juego · la reverencia",
      titulo: "La «reverencia» de tu perro sirve para reanudar el juego",
      texto: [
        "Patas delanteras estiradas en el suelo y culo en alto: es la postura de juego. Se pensaba que servía sobre todo para avisar de que un mordisco es en broma.",
        "Un estudio de 2016 con perros adultos vio otra cosa: la hacían sobre todo tras una pausa, y justo después ambos salían corriendo o se perseguían. Sirve para decir «¿seguimos?»."
      ],
      nota: "La idea anterior (aclarar que el mordisco es de broma) puede valer para el juego entre cachorros. Probablemente la reverencia tenga más de una función.",
      fuentes: [
        { texto: "Byosiere, S.-E., Espinosa, J. y Smuts, B. (2016). «Investigating the function of play bows in adult pet dogs». Behavioural Processes, 125.", url: "https://about.illinoisstate.edu/vfdouga/files/2019/10/byosiere-epinosa-smuts-2016-invest-funct-of-play-bows-in-adult-pet-dogs.pdf" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Historia · origen",
      titulo: "Hace 11.000 años ya había al menos cinco linajes de perros",
      texto: [
        "Un estudio de 2020 secuenció el ADN de 27 perros antiguos. Al acabar la última glaciación, hace unos 11.000 años, ya había al menos cinco linajes distintos repartidos por el mundo.",
        "Es decir: el perro ya acompañaba a los humanos antes de que se extendiera la agricultura, cuando casi todos eran cazadores y recolectores."
      ],
      nota: "Dónde y cuándo exactamente se domesticó sigue sin saberse. Los datos encajan con un único origen, pero los autores no descartan otros escenarios.",
      fuentes: [
        { texto: "Bergström, A. et al. (2020). «Origins and genetic legacy of prehistoric dogs». Science, 370.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7116352" }
      ],
      revision: "revisado"
    }
  ]
};
