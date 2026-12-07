/*
  Datos de la temática Optimismo (datos optimistas: progreso real del mundo).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = ámbito y año del dato.
  - Cada dato lleva su "nota" con el matiz: lo que falta o lo que no se puede afirmar.
  - "revision": "revisado" = cifras cotejadas con la fuente enlazada (diciembre de 2026).
*/
window.DOSIS = {
  tema: "optimismo",
  inicio: "2026-12-07",
  muestra: true,
  datos: [
    {
      cultura: "Pobreza · 1950-2025",
      titulo: "De seis de cada diez a una de cada diez",
      texto: [
        "En 1950, alrededor del 60 % de la humanidad vivía en pobreza extrema. En 2025, según el Banco Mundial, es en torno al 10 %.",
        "La cuenta usa el umbral internacional actual: vivir con menos de 3 dólares al día, ajustados por lo que cuesta la vida en cada país (precios de 2021). Y todo eso ocurrió mientras la población mundial pasaba de unos 2.500 a más de 8.000 millones de personas."
      ],
      nota: "Siguen siendo más de 800 millones de personas. Las cifras anteriores a los años 80 son reconstrucciones históricas con más margen de error que las encuestas actuales.",
      fuentes: [
        { texto: "C. Lakner y S. K. T. Baah, «A century of extreme poverty: five facts from 1950 to 2050», blog de datos del Banco Mundial, 26-10-2026.", url: "https://blogs.worldbank.org/en/opendata/five-facts-about-extreme-poverty-in-the-world-in-long-time-horiz" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud infantil · 2000-2023",
      titulo: "La mortalidad infantil se ha reducido a la mitad desde el año 2000",
      texto: [
        "La tasa de mortalidad de menores de cinco años ha caído un 52 % desde 2000, según el grupo de Naciones Unidas que la calcula (UNICEF, OMS, Banco Mundial y la División de Población).",
        "En 2022 murieron por primera vez menos de 5 millones de niños pequeños en un año, y en 2023 la cifra bajó a 4,8 millones. La mayoría de esas muertes se deben a causas que hoy sabemos prevenir o tratar, como la neumonía, la diarrea o la malaria."
      ],
      nota: "4,8 millones sigue siendo una cifra enorme, y Naciones Unidas avisa de que los recortes de la ayuda internacional ponen en riesgo el avance.",
      fuentes: [
        { texto: "UN IGME, «Levels and trends in child mortality. Report 2024» (marzo de 2025).", url: "https://data.unicef.org/resources/levels-and-trends-in-child-mortality-2024/" },
        { texto: "UNICEF, nota de prensa del 25-03-2025.", url: "https://www.unicef.org/press-releases/decades-progress-reducing-child-deaths-and-stillbirths-under-threat-warns-united" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud global · 1980",
      titulo: "La viruela ya no existe",
      texto: [
        "El 8 de mayo de 1980, la 33.ª Asamblea Mundial de la Salud declaró el mundo libre de viruela. Es la única enfermedad humana erradicada hasta hoy.",
        "Mataba a unas 3 de cada 10 personas que la contraían. La última persona que se infectó de forma natural con la variante grave fue Rahima Banu, una niña de tres años de Bangladés, en 1975. Sobrevivió."
      ],
      nota: "El último contagio natural de la variante leve fue el de Ali Maow Maalin, cocinero de un hospital en Merca (Somalia), en octubre de 1977. Desde entonces el virus solo se conserva en dos laboratorios autorizados.",
      fuentes: [
        { texto: "CDC (EE. UU.), «History of Smallpox».", url: "https://www.cdc.gov/smallpox/about/history.html" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud global · 1986-2025",
      titulo: "Del gusano de Guinea quedan 10 casos",
      texto: [
        "En 1986 se calcula que 3,5 millones de personas al año se infectaban con el gusano de Guinea, un parásito que se coge al beber agua contaminada, en 21 países de África y Asia.",
        "En 2025 se registraron solo 10 casos humanos en todo el mundo: 4 en Chad, 4 en Etiopía y 2 en Sudán del Sur. Es la cifra más baja de la historia. No hay vacuna ni medicamento: se ha conseguido filtrando el agua, educando y vigilando aldea a aldea."
      ],
      nota: "El parásito también infecta a animales, sobre todo perros en Chad, y eso complica dar el último paso. Si se logra, sería la segunda enfermedad humana erradicada tras la viruela.",
      fuentes: [
        { texto: "The Carter Center, «10 Guinea Worm Cases Reported Last Year, Lowest on Record» (2026).", url: "https://www.cartercenter.org/?p=25301" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Naturaleza · 2002-2025",
      titulo: "El lince ibérico ya pasa de 2.600",
      texto: [
        "A principios de este siglo quedaban menos de 100 linces ibéricos censados. Era el felino más amenazado del mundo.",
        "En el censo de 2025 se contaron 2.663: 2.269 en España y 394 en Portugal, con 952 cachorros nacidos ese año. En junio de 2024 la UICN lo pasó de «En peligro» a «Vulnerable» en su Lista Roja, tras décadas de cría en cautividad, reintroducciones y recuperación del conejo, su presa."
      ],
      nota: "Aún no ha llegado a un estado de conservación favorable: el objetivo marcado son unas 750 hembras reproductoras, y en 2025 había 542. Los atropellos siguen siendo una de sus principales causas de muerte.",
      fuentes: [
        { texto: "MITECO, «La población de lince ibérico alcanzó los 2.663 ejemplares en 2025» (junio de 2026).", url: "https://www.miteco.gob.es/es/prensa/ultimas-noticias/2026/junio/la-poblacion-de-lince-iberico-alcanzo-los-2-663-ejemplares-en-20.html" },
        { texto: "UICN, nota de prensa del 20-06-2024.", url: "https://www.iucn.org/es/comunicado-de-prensa/202406/el-lince-iberico-se-recupera-gracias-medidas-de-conservacion-lista-roja" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Medio ambiente · 1987-2066",
      titulo: "La capa de ozono se está curando",
      texto: [
        "En 1987 casi todos los países firmaron el Protocolo de Montreal para dejar de fabricar los gases que destruían la capa de ozono, como los CFC de los aerosoles y las neveras. Se ha eliminado casi el 99 % de esas sustancias.",
        "Según la evaluación científica de la OMM y el PNUMA publicada en enero de 2023, si se mantienen las políticas actuales la capa volverá a sus valores de 1980 hacia 2040 en casi todo el mundo, hacia 2045 sobre el Ártico y hacia 2066 sobre la Antártida."
      ],
      nota: "Son proyecciones, no hechos consumados: el agujero de la Antártida sigue abriéndose cada primavera austral y su tamaño varía mucho de un año a otro.",
      fuentes: [
        { texto: "OMM, «Ozone layer recovery is on track, helping avoid global warming by 0.5°C» (09-01-2023).", url: "https://wmo.int/news/media-centre/ozone-layer-recovery-track-helping-avoid-global-warming-05degc" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Naturaleza · 1830-2019",
      titulo: "Las ballenas jorobadas del Atlántico Sur han vuelto",
      texto: [
        "Antes de la caza industrial, en 1830, había unas 27.000 ballenas jorobadas en el Atlántico Sur occidental. A mediados de los años 50 quedaban unas 450.",
        "Tras la prohibición de cazarlas, un estudio de 2019 estimó que la población había recuperado el 93 % de su tamaño original."
      ],
      nota: "El 93 % es una estimación con un margen amplio (entre el 73 y el 100 %). Otras poblaciones de ballenas, como la ballena franca del Atlántico Norte, siguen en situación crítica.",
      fuentes: [
        { texto: "A. N. Zerbini et al., «Assessing the recovery of an Antarctic predator from historical exploitation», Royal Society Open Science 6 (10), 190368 (2019). doi:10.1098/rsos.190368", url: "https://repository.library.noaa.gov/view/noaa/24670" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud global · 1988-hoy",
      titulo: "La polio ha caído más de un 99 %",
      texto: [
        "En 1988 se calculaban unos 350.000 casos de polio salvaje al año en más de 125 países. Hoy el virus salvaje solo circula en partes de Afganistán y Pakistán.",
        "Cinco de las seis regiones de la OMS ya están certificadas libres de polio salvaje: América (1994), Pacífico Occidental (2000), Europa (2002), Sudeste Asiático (2014) y África (2020)."
      ],
      nota: "Siguen apareciendo brotes de polio derivada de la vacuna oral en zonas con poca vacunación. Por eso el objetivo es vacunar a todos los niños, no solo acabar con el virus salvaje.",
      fuentes: [
        { texto: "OMS, nota descriptiva «Poliomielitis».", url: "https://www.who.int/news-room/fact-sheets/detail/poliomyelitis" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud global · 2000-2024",
      titulo: "La vacuna del sarampión ha salvado unos 59 millones de vidas",
      texto: [
        "Entre 2000 y 2024 las muertes por sarampión cayeron un 88 % en el mundo, según la OMS. La organización calcula que la vacunación evitó cerca de 59 millones de muertes en ese tiempo.",
        "En 2024 murieron unas 95.000 personas, la mayoría niños menores de cinco años. Sigue siendo mucho, pero es una fracción de lo que era."
      ],
      nota: "Los contagios están subiendo: unos 11 millones en 2024. Basta con que baje la vacunación para que vuelvan los brotes.",
      fuentes: [
        { texto: "OMS, «Measles deaths down 88% since 2000, but cases surge» (28-11-2025).", url: "https://www.who.int/news/item/28-11-2025-measles-deaths-down-88--since-2000--but-cases-surge" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Educación · 1820-2022",
      titulo: "Casi 9 de cada 10 adultos saben leer",
      texto: [
        "Hacia 1820 solo 1 de cada 10 personas mayores de 15 años sabía leer. Hoy es el 87 %.",
        "En números: se ha pasado de menos de 100 millones de personas que sabían leer y escribir a más de 5.000 millones."
      ],
      nota: "Las cifras antiguas son estimaciones de historiadores económicos; las recientes, de UNESCO. Detrás de la media hay grandes diferencias entre países.",
      fuentes: [
        { texto: "E. Ortiz-Ospina, «Two centuries ago, only 1 in 10 adults could read. Today, it's almost 9 in 10», Our World in Data (29-07-2024).", url: "https://ourworldindata.org/data-insights/two-centuries-ago-only-1-in-10-adults-could-read-today-its-almost-9-in-10" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud de las madres · 2000-2023",
      titulo: "Un 40 % menos de muertes maternas",
      texto: [
        "Entre 2000 y 2023, las muertes de mujeres por complicaciones del embarazo o el parto bajaron un 40 % en el mundo, según el último informe conjunto de la OMS, UNICEF, UNFPA, el Banco Mundial y la ONU."
      ],
      nota: "En 2023 aún murieron unas 260.000 mujeres por estas causas, casi todas evitables.",
      fuentes: [
        { texto: "OMS, UNICEF, UNFPA, Banco Mundial y ONU-DAES, «Trends in maternal mortality 2000 to 2023» (abril de 2025).", url: "https://data.unicef.org/resources/trends-in-maternal-mortality-2000-to-2023/" },
        { texto: "UNICEF, nota de prensa del 07-04-2025.", url: "https://www.unicef.org/press-releases/aid-cuts-threaten-fragile-progress-ending-maternal-deaths-un-agencies-warn" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Energía · 1975-2024",
      titulo: "Un panel solar cuesta un 99,8 % menos que en 1975",
      texto: [
        "En 1975, un vatio de módulo fotovoltaico costaba unos 128 dólares (en dólares de 2024, descontada la inflación). En 2024, unos 26 céntimos.",
        "Ese abaratamiento es la razón de que hoy la solar sea, en muchos lugares, una de las formas más baratas de producir electricidad nueva."
      ],
      nota: "El porcentaje lo hemos calculado nosotros a partir de los datos publicados. El precio del módulo no es el de una instalación completa, que incluye inversor, estructura y mano de obra.",
      fuentes: [
        { texto: "Pew Research Center, a partir de datos de Our World in Data (Nemet, 2009; Farmer y Lafond, 2016; IRENA).", url: "https://www.pewresearch.org/?p=336130" },
        { texto: "Our World in Data, «Solar (photovoltaic) panel prices».", url: "https://ourworldindata.org/grapher/solar-pv-prices" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Salud global · 2024-2025",
      titulo: "Cinco países libres de malaria en dos años",
      texto: [
        "La OMS certificó como libres de malaria a Cabo Verde y Egipto en 2024, y a Georgia, Surinam y Timor Oriental en 2025. Para lograrlo, un país necesita al menos tres años seguidos sin un solo contagio local.",
        "Con Timor Oriental, en julio de 2025, ya son 47 países y 1 territorio certificados. España lo está desde 1964."
      ],
      nota: "La malaria sigue siendo una de las grandes causas de muerte en África, y la OMS alerta de que la resistencia a los fármacos va en aumento.",
      fuentes: [
        { texto: "OMS, «Timor-Leste certified malaria-free by WHO» (24-07-2025).", url: "https://www.who.int/news/item/24-07-2025-timor-leste-certified-malaria-free-by-who" },
        { texto: "OMS, lista de países y territorios certificados libres de malaria.", url: "https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Medio ambiente · 1922-2021",
      titulo: "Ningún coche del mundo usa ya gasolina con plomo",
      texto: [
        "El plomo se añadía a la gasolina desde 1922. En 2002 aún la usaban 117 países. En julio de 2021, Argelia gastó sus últimas existencias y su uso terminó en todo el mundo.",
        "El PNUMA calcula que eliminarla evita más de 1,2 millones de muertes prematuras al año. Los estudios la relacionaban con una pérdida de 5 a 10 puntos de cociente intelectual en los niños expuestos."
      ],
      nota: "Las cifras de muertes evitadas son estimaciones de modelos del PNUMA, no un recuento directo. Algunas avionetas siguen usando combustible con plomo.",
      fuentes: [
        { texto: "PNUMA, «Era of leaded petrol over, eliminating a major threat to human and planetary health» (30-08-2021).", url: "https://www.unep.org/en/news-and-stories/press-release/era-leaded-petrol-over-eliminating-major-threat-human-and-planetary" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Energía · 2023",
      titulo: "Casi el 92 % del mundo tiene electricidad",
      texto: [
        "En 2023, casi el 92 % de la población mundial tenía acceso a la electricidad, según el informe conjunto de la AIE, IRENA, la ONU, el Banco Mundial y la OMS.",
        "Desde 2015, unos 310 millones de personas más han conseguido luz en casa. En Asia Central y del Sur, la población sin acceso básico pasó de 414 millones en 2010 a 27 millones en 2023."
      ],
      nota: "Aún quedan más de 666 millones de personas sin electricidad, la gran mayoría en el África subsahariana.",
      fuentes: [
        { texto: "OMS, «Energy access has improved, yet international financial support still needed…» (25-06-2025), sobre el informe Tracking SDG 7 2025.", url: "https://www.who.int/news/item/25-06-2025-energy-access-has-improved--yet-international-financial-support-still-needed-to-boost-progress-and-address-disparities" }
      ],
      revision: "revisado"
    },
    {
      cultura: "Esperanza de vida · 1995-2024",
      titulo: "Vivimos 8 años más que en 1995",
      texto: [
        "En 2024, la esperanza de vida al nacer en el mundo llegó a 73,3 años: 8,4 años más que en 1995, según Naciones Unidas.",
        "Tras el bache de la COVID-19, desde 2022 ha vuelto a los niveles previos a la pandemia en casi todos los países. La ONU proyecta unos 77,4 años para 2054."
      ],
      nota: "Es una media mundial: entre países sigue habiendo diferencias muy grandes.",
      fuentes: [
        { texto: "ONU, «World Population Prospects 2024: Summary of Results», mensajes clave.", url: "https://population.un.org/WPP/Publications/Files/WPP2024_Key-Messages.pdf" }
      ],
      revision: "revisado"
    }
  ]
};
