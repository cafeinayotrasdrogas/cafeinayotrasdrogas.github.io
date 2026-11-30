/*
  Datos de la temática Ciencia que cambió el mundo.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = disciplina y año.
  - "revision": "pendiente" muestra el aviso de dato de muestra.
*/
window.DOSIS = {
  tema: "ciencia",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "Medicina · 1928",
      titulo: "La penicilina apareció en una placa olvidada",
      texto: [
        "En septiembre de 1928, al volver de vacaciones, Alexander Fleming vio que en una placa de cultivo de estafilococos había crecido un moho, y que alrededor de él las bacterias habían desaparecido. El moho era del género Penicillium.",
        "Fleming lo publicó en 1929, pero no consiguió purificar la sustancia. Fueron Howard Florey, Ernst Chain y su equipo de Oxford quienes, a partir de 1939, la convirtieron en un medicamento. Los tres compartieron el Nobel de Medicina de 1945."
      ],
      fuentes: [
        "A. Fleming, «On the antibacterial action of cultures of a penicillium…», British Journal of Experimental Pathology 10 (1929).",
        "Fundación Nobel, Premio Nobel de Fisiología o Medicina 1945."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Física · 1895",
      titulo: "La primera radiografía fue la mano de Anna Bertha Röntgen",
      texto: [
        "Wilhelm Conrad Röntgen descubrió en noviembre de 1895, en Wurzburgo, unos rayos invisibles capaces de atravesar el papel y la carne. Como no sabía qué eran, los llamó «rayos X».",
        "Pocas semanas después fotografió la mano de su esposa, Anna Bertha, en la que se ven los huesos y el anillo. Röntgen recibió en 1901 el primer Nobel de Física de la historia."
      ],
      fuentes: [
        "W. C. Röntgen, «Über eine neue Art von Strahlen», Sitzungsberichte der Würzburger Physik.-Medic. Gesellschaft (diciembre de 1895).",
        "Fundación Nobel, Premio Nobel de Física 1901."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Física y química · 1903 y 1911",
      titulo: "Marie Curie ganó dos Nobel en dos ciencias distintas",
      texto: [
        "Marie Curie recibió el Nobel de Física en 1903, compartido con Pierre Curie y Henri Becquerel, por sus trabajos sobre la radiactividad. En 1911 recibió en solitario el de Química, por el descubrimiento del polonio y el radio.",
        "Fue la primera persona con dos premios Nobel, y sigue siendo la única que los ha ganado en dos ciencias diferentes."
      ],
      fuentes: [
        "Fundación Nobel, Premio Nobel de Física 1903 y Premio Nobel de Química 1911."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Biología · 1953",
      titulo: "La doble hélice se apoyó en la «Foto 51»",
      texto: [
        "En abril de 1953, James Watson y Francis Crick publicaron en Nature el modelo de doble hélice del ADN. Una pieza clave fue una imagen de difracción de rayos X tomada en 1952 por Rosalind Franklin y su estudiante Raymond Gosling, conocida como «Foto 51».",
        "Franklin murió en 1958. Cuando se concedió el Nobel de 1962 a Watson, Crick y Maurice Wilkins, ella ya no podía recibirlo, porque el premio no se otorga a título póstumo."
      ],
      fuentes: [
        "J. D. Watson y F. H. C. Crick, «Molecular Structure of Nucleic Acids», Nature 171 (1953).",
        "R. E. Franklin y R. G. Gosling, «Molecular Configuration in Sodium Thymonucleate», Nature 171 (1953)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Medicina · 1796",
      titulo: "«Vacuna» viene de vaca",
      texto: [
        "En 1796, Edward Jenner tomó material de una lesión de viruela bovina de la mano de una ordeñadora, Sarah Nelmes, y se lo inoculó a James Phipps, un niño de ocho años. Después lo expuso a la viruela humana y el niño no enfermó.",
        "La viruela de las vacas se llamaba variolae vaccinae, del latín vacca. De ahí sale la palabra «vacuna»."
      ],
      fuentes: [
        "E. Jenner, An Inquiry into the Causes and Effects of the Variolae Vaccinae (1798).",
        "Diccionario de la lengua española (RAE), «vacuna», etimología."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Geología · 1915",
      titulo: "Los continentes se mueven, y casi nadie lo creyó",
      texto: [
        "Alfred Wegener propuso en 1912, y desarrolló en su libro de 1915, que los continentes habían estado unidos y se habían separado. Se basaba en el encaje de las costas, en fósiles iguales a ambos lados del Atlántico y en rocas parecidas.",
        "Le faltaba un mecanismo convincente y la mayoría de los geólogos lo rechazó. Hasta los años sesenta, con el estudio del fondo oceánico, no se aceptó la tectónica de placas. Wegener había muerto en 1930 durante una expedición en Groenlandia."
      ],
      fuentes: [
        "A. Wegener, Die Entstehung der Kontinente und Ozeane (1915).",
        "F. J. Vine y D. H. Matthews, «Magnetic Anomalies over Oceanic Ridges», Nature 199 (1963)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Medicina · 1847",
      titulo: "Lavarse las manos salvó a muchas madres",
      texto: [
        "En el Hospital General de Viena, Ignaz Semmelweis observó que en la sala atendida por médicos y estudiantes morían muchas más madres de fiebre puerperal que en la atendida por comadronas. Los médicos venían a menudo de hacer autopsias.",
        "En 1847 impuso lavarse las manos con una solución de cloro y la mortalidad de esa sala bajó de forma drástica. Sus colegas no lo aceptaron, y la teoría de los gérmenes que lo explicaba llegó años después."
      ],
      fuentes: [
        "I. Semmelweis, Die Ätiologie, der Begriff und die Prophylaxis des Kindbettfiebers (1861)."
      ],
      nota: "Las cifras exactas de mortalidad antes y después varían según el año y la fuente, por eso no las damos aquí.",
      revision: "pendiente"
    },
    {
      cultura: "Microbiología · 1676",
      titulo: "El primero en ver bacterias era comerciante de telas",
      texto: [
        "Antonie van Leeuwenhoek, un comerciante de Delft sin formación universitaria, fabricaba sus propios microscopios de una sola lente. En 1676 describió en una carta a la Royal Society de Londres unos «animálculos» diminutos que se movían en una gota de agua.",
        "Muchos de ellos eran protistas y bacterias. Fue la primera descripción de microorganismos de la que tenemos constancia."
      ],
      fuentes: [
        "A. van Leeuwenhoek, carta del 9 de octubre de 1676, Philosophical Transactions of the Royal Society 12 (1677)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Cosmología · 1927 y 1929",
      titulo: "El universo se expande: Hubble y Lemaître",
      texto: [
        "En 1929, Edwin Hubble mostró que las galaxias se alejan más deprisa cuanto más lejos están. Dos años antes, el sacerdote y físico belga Georges Lemaître había llegado a la misma relación, pero lo publicó en francés en una revista poco leída.",
        "En 2018, la Unión Astronómica Internacional recomendó llamarla «ley de Hubble-Lemaître»."
      ],
      fuentes: [
        "E. Hubble, Proceedings of the National Academy of Sciences 15 (1929).",
        "G. Lemaître, Annales de la Société Scientifique de Bruxelles 47 (1927).",
        "Unión Astronómica Internacional, resolución B4 (2018)."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Química · 1869",
      titulo: "Mendeléyev dejó huecos en la tabla, y acertó",
      texto: [
        "Al ordenar los elementos en 1869, Dmitri Mendeléyev dejó casillas vacías y predijo las propiedades de elementos que aún nadie había encontrado, como el «eka-aluminio» y el «eka-silicio».",
        "Se descubrieron poco después: el galio en 1875, el escandio en 1879 y el germanio en 1886, con propiedades muy cercanas a las predichas."
      ],
      fuentes: [
        "D. Mendeléyev, «Sobre la relación de las propiedades con los pesos atómicos de los elementos» (1869).",
        "Real Sociedad de Química (RSC), tabla periódica, fichas del galio, escandio y germanio."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Física · 2015",
      titulo: "Oímos chocar dos agujeros negros",
      texto: [
        "El 14 de septiembre de 2015, los detectores LIGO de Estados Unidos registraron por primera vez ondas gravitacionales: pequeñas deformaciones del espacio-tiempo producidas por la fusión de dos agujeros negros a más de mil millones de años luz.",
        "Einstein las había predicho en 1916. Rainer Weiss, Barry Barish y Kip Thorne recibieron el Nobel de Física de 2017."
      ],
      fuentes: [
        "B. P. Abbott et al. (LIGO y Virgo), Physical Review Letters 116, 061102 (2016).",
        "Fundación Nobel, Premio Nobel de Física 2017."
      ],
      revision: "pendiente"
    },
    {
      cultura: "Medicina · 1922",
      titulo: "La insulina devolvió la vida a un chico de 14 años",
      texto: [
        "En 1921, en la Universidad de Toronto, Frederick Banting y Charles Best aislaron insulina de páncreas de perro, con el apoyo de John Macleod y la ayuda del bioquímico James Collip para purificarla.",
        "En enero de 1922 se trató al primer paciente, Leonard Thompson, de 14 años, que tenía diabetes y estaba muy grave. Banting y Macleod recibieron el Nobel de Medicina de 1923, y lo repartieron con Best y Collip."
      ],
      fuentes: [
        "F. G. Banting et al., Canadian Medical Association Journal 12 (1922).",
        "Fundación Nobel, Premio Nobel de Fisiología o Medicina 1923."
      ],
      revision: "pendiente"
    }
  ]
};
