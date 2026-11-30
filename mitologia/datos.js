/*
  Datos de la temática Mitología.
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - Añadir un dato = añadir un bloque { ... } al final de "datos".
  - "revision": "pendiente" muestra el aviso de dato de muestra; cámbialo a
    "revisado" cuando lo hayas cotejado con la edición citada.
*/
window.DOSIS = {
  tema: "mitología",
  // Los datos pueden ser de cualquier mitología del mundo; la estética de la taza es grecorromana.
  inicio: "2026-12-01",
  muestra: true,
  datos: [
      {
        cultura: "Mitología griega",
        titulo: "La caja de Pandora era una tinaja",
        texto: [
          "En Trabajos y días, Hesíodo cuenta que Pandora levantó la tapa de un píthos, una gran tinaja de barro como las que se usaban para guardar grano o aceite. Los males se esparcieron por el mundo y solo la Esperanza quedó dentro, junto al borde.",
          "La «caja» llegó mucho después. En el siglo XVI, Erasmo de Róterdam contó la historia con la palabra pyxis, una cajita, y esa versión fue la que se impuso en Europa."
        ],
        fuentes: [
          "Hesíodo, Trabajos y días, vv. 90–105.",
          "D. y E. Panofsky, Pandora's Box: The Changing Aspects of a Mythical Symbol (1956), sobre el paso de la tinaja a la caja con Erasmo."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología nórdica",
        titulo: "El martillo de Thor salió con el mango corto",
        texto: [
          "Snorri Sturluson cuenta que los enanos Brokk y Eitri forjaron Mjölnir en una apuesta contra Loki. Para hacerles perder, Loki se convirtió en mosca y picó a Brokk en el párpado mientras avivaba el fuelle.",
          "Brokk tuvo que soltar el fuelle un instante, y por eso el martillo quedó con el mango algo corto. Aun así, los dioses lo consideraron el mejor de los regalos."
        ],
        fuentes: [
          "Snorri Sturluson, Edda menor, Skáldskaparmál (s. XIII), episodio de los tesoros de los enanos."
        ],
        nota: "Snorri escribió en la Islandia cristiana, unos dos siglos después de la conversión. Es la fuente principal de este mito, pero no un testimonio directo de la religión nórdica antigua.",
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Pegaso trabajaba para Zeus",
        texto: [
          "Según Hesíodo, Pegaso nació del cuello de Medusa cuando Perseo le cortó la cabeza, junto a su hermano Crisaor. Después voló al Olimpo, donde vive en la casa de Zeus y le lleva el trueno y el rayo.",
          "Hesíodo explica su nombre por las fuentes (pēgaí) del Océano, cerca de donde nació."
        ],
        fuentes: [
          "Hesíodo, Teogonía, vv. 280–286."
        ],
        nota: "La etimología es la que propone Hesíodo. Los lingüistas modernos no la dan por segura y discuten otros orígenes para el nombre.",
        revision: "pendiente"
      },
      {
        cultura: "Mitología egipcia",
        titulo: "El corazón se pesaba contra una pluma",
        texto: [
          "En el Libro de los Muertos, el difunto llegaba al juicio de Osiris y su corazón se colocaba en una balanza frente a la pluma de Maat, la diosa del orden y la verdad. Anubis vigilaba la balanza y Thot anotaba el resultado.",
          "Si el corazón pesaba más por sus faltas, lo devoraba Ammit, un ser con cabeza de cocodrilo, cuerpo de león y patas traseras de hipopótamo."
        ],
        fuentes: [
          "Libro de los Muertos, fórmulas 30B y 125.",
          "Papiro de Ani (c. 1250 a. C.), Museo Británico, EA 10470."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Atlas sostiene el cielo, no la Tierra",
        texto: [
          "En la Teogonía, Zeus condena a Atlas a sostener el ancho cielo en los confines de la tierra, frente a las Hespérides. No carga con el mundo, sino con la bóveda celeste.",
          "La escultura antigua más famosa del titán, el Atlas Farnesio de Nápoles, lo muestra cargando un globo con las constelaciones grabadas."
        ],
        fuentes: [
          "Hesíodo, Teogonía, vv. 517–520.",
          "Atlas Farnesio, copia romana (s. II d. C.), Museo Arqueológico Nacional de Nápoles."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología mesopotámica",
        titulo: "Gilgamesh ya tenía su diluvio y su arca",
        texto: [
          "En la tablilla XI de la Epopeya de Gilgamesh, Utnapishtim cuenta que un dios le avisó del diluvio y le mandó construir un barco para salvar a su familia y a los animales. Al bajar las aguas soltó una paloma, una golondrina y un cuervo.",
          "El asiriólogo George Smith presentó su traducción en Londres en 1872 y causó sensación por su parecido con el relato del Génesis."
        ],
        fuentes: [
          "Epopeya de Gilgamesh, versión estándar babilónica, tablilla XI.",
          "G. Smith, conferencia ante la Society of Biblical Archaeology, Londres, 3 de diciembre de 1872."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Medusa era la única Gorgona mortal",
        texto: [
          "Hesíodo nombra a tres Gorgonas, hijas de Forcis y Ceto: Esteno, Euríale y Medusa. Las dos primeras eran inmortales y no envejecían. Medusa era mortal, y por eso Perseo pudo matarla."
        ],
        fuentes: [
          "Hesíodo, Teogonía, vv. 274–278."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología japonesa",
        titulo: "Una fiesta sacó al sol de su cueva",
        texto: [
          "Harta de los destrozos de su hermano Susanoo, la diosa del sol Amaterasu se encerró en la cueva Ama-no-Iwato y el mundo quedó a oscuras.",
          "Los dioses montaron una fiesta a la entrada. La diosa Ame-no-Uzume bailó sobre una tina volcada y las carcajadas despertaron la curiosidad de Amaterasu. Al asomarse vio su reflejo en un espejo, y los dioses aprovecharon para sacarla."
        ],
        fuentes: [
          "Kojiki (712), libro I."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Hermes tuvo un primer día muy productivo",
        texto: [
          "El Himno homérico a Hermes resume su primer día de vida en tres líneas: nació al amanecer, a mediodía ya tocaba la lira y por la tarde robó las vacas de Apolo.",
          "La lira la fabricó él mismo, vaciando el caparazón de una tortuga que encontró a la puerta de la cueva."
        ],
        fuentes: [
          "Himno homérico IV, A Hermes, vv. 17–19 (el resumen del día) y vv. 24–51 (la lira)."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología hindú",
        titulo: "Ganesha como escriba del Mahabharata",
        texto: [
          "Según una tradición muy extendida, el sabio Vyasa dictó el Mahabharata a Ganesha. El dios puso una condición: Vyasa no podía detenerse. Vyasa respondió con otra: Ganesha no podía escribir nada sin entenderlo, y así ganaba tiempo con versos difíciles.",
          "La edición crítica del poema, preparada en Pune durante el siglo XX, dejó este pasaje fuera del texto principal porque falta en muchos manuscritos."
        ],
        fuentes: [
          "Mahabharata, Adi Parva (pasaje en el apéndice de la edición crítica).",
          "The Mahābhārata, edición crítica, Bhandarkar Oriental Research Institute, Pune (1933–1966)."
        ],
        nota: "Es un añadido tardío al poema. La imagen de Ganesha escribiendo con su colmillo roto pertenece a tradiciones aún posteriores.",
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Los rayos de Zeus son obra de los Cíclopes",
        texto: [
          "En la Teogonía, los Cíclopes se llaman Brontes, Estéropes y Arges, nombres que remiten al trueno, al relámpago y al resplandor. Cuando Zeus los liberó de las cadenas de su padre, ellos le dieron el trueno y el rayo, y con esas armas reinó sobre dioses y hombres."
        ],
        fuentes: [
          "Hesíodo, Teogonía, vv. 139–141 y 501–506."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología mexica",
        titulo: "Huitzilopochtli nació armado",
        texto: [
          "En el cerro de Coatepec, la diosa Coatlicue quedó embarazada de una bola de plumas. Su hija Coyolxauhqui y sus cuatrocientos hermanos lo tomaron como una deshonra y fueron a matarla.",
          "En ese momento nació Huitzilopochtli, ya armado con la serpiente de fuego. Derrotó a sus hermanos y despeñó a Coyolxauhqui, cuyo cuerpo se rompió en pedazos al pie del cerro.",
          "En 1978, unos trabajadores de la compañía eléctrica encontraron en el centro de Ciudad de México un gran disco de piedra con Coyolxauhqui desmembrada. El hallazgo impulsó la excavación del Templo Mayor."
        ],
        fuentes: [
          "Bernardino de Sahagún, Códice Florentino, libro III, cap. 1.",
          "Museo del Templo Mayor (INAH), monolito de Coyolxauhqui."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "La Ilíada no habla del talón de Aquiles",
        texto: [
          "Aquiles no muere en la Ilíada. Héctor, al morir, le anuncia que caerá ante las puertas Esceas a manos de Paris y Apolo, pero el poema no menciona ningún punto débil.",
          "La escena de Tetis sumergiendo al niño en la laguna Estigia, sujeto por el talón, se lee por primera vez de forma explícita en la Aquileida de Estacio, del siglo I d. C. Otras fuentes cuentan otra cosa: en la Biblioteca de Apolodoro, Tetis lo pone en el fuego para quemar su parte mortal."
        ],
        fuentes: [
          "Homero, Ilíada, XXII, vv. 359–360.",
          "Estacio, Aquileida, libro I.",
          "Apolodoro, Biblioteca, III, 13, 6."
        ],
        nota: "Pudo haber versiones anteriores del talón que no se han conservado. Lo que se puede afirmar es que el texto más antiguo que la cuenta de forma explícita es el de Estacio.",
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Prometeo robó el fuego dentro de una caña",
        texto: [
          "Hesíodo cuenta que Prometeo escondió el fuego robado en el tallo hueco de una férula (nárthex), una planta de la familia del hinojo, y así lo llevó hasta los humanos.",
          "La explicación habitual es que la médula seca de la férula arde despacio, como una mecha, y permite transportar una brasa."
        ],
        fuentes: [
          "Hesíodo, Teogonía, vv. 565–567.",
          "Hesíodo, Trabajos y días, vv. 50–52."
        ],
        nota: "Lo de la brasa que arde despacio es una explicación moderna. Hesíodo no explica por qué eligió esa planta.",
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "El pánico lleva el nombre de Pan",
        texto: [
          "La palabra pánico viene del griego panikós, «relativo a Pan». Se creía que el dios de los pastores podía sembrar un terror súbito y sin motivo, capaz de deshacer un ejército.",
          "Heródoto recoge que el corredor Filípides contó que Pan se le apareció de camino a Esparta, antes de Maratón. Tras la batalla, los atenienses le dedicaron un santuario al pie de la Acrópolis."
        ],
        fuentes: [
          "Diccionario de la lengua española (RAE), «pánico».",
          "Heródoto, Historias, VI, 105."
        ],
        nota: "La aparición de Pan es lo que Filípides dijo haber visto, según Heródoto, no un hecho comprobable.",
        revision: "pendiente"
      },
      {
        cultura: "Mitología grecorromana",
        titulo: "Narciso y Eco no siempre fueron pareja",
        texto: [
          "La historia de Eco consumiéndose de amor por Narciso es de Ovidio, que unió los dos mitos en las Metamorfosis.",
          "Pausanias recoge otra versión en la que Narciso se enamora de su hermana gemela y, cuando ella muere, mira su reflejo para recordarla. A Pausanias le parecía absurdo que alguien no reconociera su propio reflejo."
        ],
        fuentes: [
          "Ovidio, Metamorfosis, III, vv. 339–510.",
          "Pausanias, Descripción de Grecia, IX, 31, 7–8."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología grecorromana",
        titulo: "Dédalo también avisó de no volar bajo",
        texto: [
          "En las Metamorfosis, Dédalo le da a Ícaro dos advertencias, no una. Si vuela demasiado bajo, la humedad del mar empapará las plumas. Si vuela demasiado alto, el sol derretirá la cera. Le pide que vaya por el medio.",
          "Ícaro, entusiasmado, subió hacia el cielo y cayó al mar que hoy lleva su nombre, el Icario."
        ],
        fuentes: [
          "Ovidio, Metamorfosis, VIII, vv. 183–235."
        ],
        revision: "pendiente"
      },
      {
        cultura: "Mitología griega",
        titulo: "Las Musas no siempre tuvieron oficio fijo",
        texto: [
          "Hesíodo da los nueve nombres canónicos de las Musas: Clío, Euterpe, Talía, Melpómene, Terpsícore, Érato, Polimnia, Urania y Calíope, a la que llama la más importante.",
          "Pero no reparte entre ellas las artes. La idea de que cada una preside una disciplina concreta, como Urania la astronomía o Clío la historia, se fijó más tarde y varía según el autor."
        ],
        fuentes: [
          "Hesíodo, Teogonía, vv. 75–79."
        ],
        nota: "El reparto de artes que hoy se repite se consolidó sobre todo en época romana. No hay una lista única antigua.",
        revision: "pendiente"
      }
    ]
};
