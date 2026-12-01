/*
  Datos de la temática Metabolismo («Metabolizando» · Tu dosis diaria de bioquímica).
  - "inicio": día en que se muestra la dosis 1. Cada día avanza una y,
    al acabar la lista, vuelve a empezar.
  - "cultura" = la parte del cuerpo o de la química de la que va el dato.
  - "revision": "revisado" = cotejado con la fuente citada; "pendiente" muestra el aviso.
*/
window.DOSIS = {
  tema: "bioquímica",
  inicio: "2026-12-01",
  muestra: true,
  datos: [
    {
      cultura: "Energía · ATP",
      titulo: "Cada día fabricas y gastas tu propio peso en ATP",
      texto: [
        "El ATP es la moneda de energía de la célula: contraer un músculo, mandar un impulso nervioso o fabricar una proteína se paga rompiendo ATP en ADP y fosfato. Se calcula que una persona fabrica y gasta al día una cantidad de ATP del orden de su propio peso corporal.",
        "Pero no lo almacena: en cada instante solo hay una reserva pequeñísima, así que cada molécula se recarga en las mitocondrias cientos de veces al día. Es más una cinta transportadora que un depósito."
      ],
      fuentes: [
        "S. Törnroth-Horsefield y R. Neutze, «Opening and closing the metabolite gate», PNAS 105, 19565-19566 (2008).",
        "M. J. Buono y F. W. Kolkhorst, «Estimating ATP resynthesis during a marathon run: a method to introduce metabolism», Advances in Physiology Education 25, 70-71 (2001).",
        "BioNumbers (Harvard), entrada 105606: «Daily turnover of ATP»."
      ],
      nota: "La cantidad de ATP presente en un momento dado cambia según la fuente (de decenas a unos cientos de gramos). Lo sólido es la desproporción: reserva mínima, recambio enorme.",
      revision: "pendiente"
    },
    {
      cultura: "Grasa · respiración",
      titulo: "La grasa que pierdes sale, sobre todo, por la boca",
      texto: [
        "En 2014, Ruben Meerman y Andrew Brown siguieron la pista de cada átomo de la grasa que se quema. Cuando el cuerpo oxida 10 kg de grasa, 8,4 kg salen en forma de dióxido de carbono al respirar y 1,6 kg en forma de agua.",
        "Es decir, el 84 % de la masa de la grasa se exhala. El agua se va por la orina, el sudor, el aliento o las lágrimas. Los pulmones son, literalmente, el principal órgano por el que se adelgaza."
      ],
      fuentes: [
        "R. Meerman y A. J. Brown, «When somebody loses weight, where does the fat go?», BMJ 349, g7257 (2014)."
      ],
      nota: "Respirar más deprisa no quema más grasa: ese CO₂ solo aparece cuando el cuerpo oxida la grasa para obtener energía. El cálculo ignora casos especiales, como la grasa que se elimina en forma de cuerpos cetónicos.",
      revision: "revisado"
    },
    {
      cultura: "Músculo · lactato",
      titulo: "El lactato no es un desecho: es combustible",
      texto: [
        "Durante el ejercicio intenso, los músculos producen lactato. Durante décadas se vio como basura tóxica, pero el fisiólogo George Brooks mostró que otras fibras musculares, el corazón y el cerebro lo oxidan como combustible, y que el hígado lo usa para fabricar glucosa. Lo llamó «lanzadera del lactato».",
        "Tampoco causa las agujetas: el lactato vuelve a valores de reposo poco después del ejercicio, mientras que las agujetas aparecen uno o dos días más tarde. Correr cuesta abajo, que produce poco lactato, da más agujetas que correr en llano."
      ],
      fuentes: [
        "G. A. Brooks, «The science and translation of lactate shuttle theory», Cell Metabolism 27, 757-785 (2018).",
        "J. A. Schwane et al., «Delayed-onset muscular soreness and plasma CPK and LDH activities after downhill running», Medicine & Science in Sports & Exercise 15, 51-56 (1983)."
      ],
      nota: "Las agujetas se atribuyen hoy a microlesiones del músculo y a la inflamación que las sigue, sobre todo tras contracciones excéntricas (frenar, bajar).",
      revision: "pendiente"
    },
    {
      cultura: "Sangre · glóbulos rojos",
      titulo: "Tus glóbulos rojos llevan oxígeno, pero no lo usan",
      texto: [
        "Al madurar, los glóbulos rojos se deshacen del núcleo y de las mitocondrias. Sin mitocondrias no pueden quemar nada con oxígeno, así que viven solo de la glucólisis: rompen glucosa sin oxígeno y la dejan en lactato.",
        "Así no se gastan la carga que transportan. Y son muchísimos: unos 25 billones, más del 80 % de todas las células humanas de tu cuerpo."
      ],
      fuentes: [
        "R. van Wijk y W. W. van Solinge, «The energy-less red blood cell is lost: erythrocyte enzyme abnormalities of glycolysis», Blood 106, 4034-4042 (2005).",
        "R. Sender, S. Fuchs y R. Milo, «Revised estimates for the number of human and bacteria cells in the body», PLoS Biology 14, e1002533 (2016)."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "Hígado · ayuno",
      titulo: "Tu hígado fabrica glucosa con lo que no es azúcar",
      texto: [
        "Cuando llevas horas sin comer, el hígado (y en menor medida el riñón) fabrica glucosa a partir de lactato, del glicerol de las grasas y de aminoácidos. Se llama gluconeogénesis y mantiene la glucosa que necesitan sí o sí el cerebro y los glóbulos rojos.",
        "Si el ayuno se alarga, el cerebro cambia de dieta: pasa a sacar la mayor parte de su energía de los cuerpos cetónicos que el hígado fabrica con la grasa. Así ahorra proteína muscular, y eso es lo que permite aguantar semanas sin comer."
      ],
      fuentes: [
        "G. F. Cahill Jr., «Fuel metabolism in starvation», Annual Review of Nutrition 26, 1-22 (2006).",
        "O. E. Owen et al., «Brain metabolism during fasting», Journal of Clinical Investigation 46, 1589-1595 (1967)."
      ],
      nota: "No la fabrica «de la nada»: necesita materia prima. Y lo que permite aguantar semanas es sobre todo la grasa almacenada; la gluconeogénesis cubre la parte que solo puede ir con glucosa.",
      revision: "pendiente"
    },
    {
      cultura: "Cafeína · adenosina",
      titulo: "La cafeína no te da energía: tapa el aviso de cansancio",
      texto: [
        "Mientras estás despierto se acumula adenosina, que al unirse a sus receptores en el cerebro empuja hacia el sueño. La cafeína se le parece lo bastante como para ocupar esos receptores sin activarlos: el aviso sigue ahí, pero no llega.",
        "Después la elimina el hígado, casi toda con una sola enzima, la CYP1A2. Su vida media ronda las 4 o 5 horas, pero varía mucho: fumar la acelera, y el embarazo y las enfermedades del hígado la alargan."
      ],
      fuentes: [
        "C. F. Thorn et al., «PharmGKB summary: caffeine pathway», Pharmacogenetics and Genomics 22, 389-395 (2012).",
        "J. V. Rétey et al., «A genetic variation in the adenosine A2A receptor gene (ADORA2A) contributes to individual sensitivity to caffeine effects on sleep», Clinical Pharmacology & Therapeutics 81, 692-698 (2007)."
      ],
      nota: "¿Por qué a unos el café de la tarde les quita el sueño y a otros no? Influyen los genes, pero no tanto los de la CYP1A2 como se suele decir: su variante más estudiada acelera sobre todo a fumadores y grandes cafeteros. La sensibilidad del sueño a la cafeína se ha asociado más con el receptor de adenosina ADORA2A (en estudios pequeños).",
      revision: "revisado"
    },
    {
      cultura: "Alcohol · hígado",
      titulo: "Con alcohol en sangre, el cuerpo frena la quema de grasa",
      texto: [
        "El cuerpo no puede almacenar alcohol, así que lo procesa con prioridad. El hígado lo convierte en acetaldehído, que es tóxico, y luego en acetato, que sale a la sangre y otros tejidos queman en lugar de grasa.",
        "En un experimento, ocho hombres sanos tomaron 24 g de alcohol (menos de dos copas de vino). En las horas siguientes, la grasa que quemaba todo su cuerpo cayó un 73 %, y alrededor del 77 % del alcohol eliminado pasó a acetato."
      ],
      fuentes: [
        "S. Q. Siler, R. A. Neese y M. K. Hellerstein, «De novo lipogenesis, lipid kinetics, and whole-body lipid balances in humans after acute alcohol consumption», American Journal of Clinical Nutrition 70, 928-936 (1999)."
      ],
      nota: "No deja de quemar grasa del todo, sino que la frena mucho mientras hay alcohol que procesar. Y apenas lo convierte en grasa directamente (menos del 5 %): el efecto es que la grasa que ibas a quemar se queda donde estaba.",
      revision: "revisado"
    },
    {
      cultura: "Cafeína · el plano de la taza",
      titulo: "La mayor parte de tu café acaba convertida en paraxantina",
      texto: [
        "La cafeína es una xantina con tres grupos metilo. La enzima CYP1A2 del hígado le quita uno, y según cuál quite sale una molécula distinta: paraxantina, teobromina (la del chocolate) o teofilina (un fármaco contra el asma).",
        "La vía principal, entre el 70 y el 80 %, es la paraxantina. Teobromina y teofilina rondan cada una el 7 u 8 %, y el resto se oxida a ácido trimetilúrico. Es justo el plano que lleva la taza en el centro."
      ],
      fuentes: [
        "C. F. Thorn et al., «PharmGKB summary: caffeine pathway», Pharmacogenetics and Genomics 22, 389-395 (2012).",
        "M. Kot y W. A. Daniel, «The relative contribution of human cytochrome P450 isoforms to the four caffeine oxidation pathways», Biochemical Pharmacology 76, 543-551 (2008)."
      ],
      nota: "Circulan otras cifras, como 84 %, 12 % y 4 %. Los porcentajes cambian según el estudio y el método (en el cuerpo o con muestras de hígado), así que en la taza no los ponemos.",
      revision: "revisado"
    },
    {
      cultura: "Cerebro · energía",
      titulo: "Tu cerebro pesa un 2 % y gasta un 20 %",
      texto: [
        "En reposo, el cerebro de un adulto consume alrededor del 20 % del oxígeno y de la energía del cuerpo, aunque solo es un 2 % de su masa.",
        "Lo curioso es que casi todo ese gasto se va en mantenerlo encendido. Concentrarse en una tarea difícil apenas lo sube unos pocos puntos: pensar mucho no adelgaza."
      ],
      fuentes: [
        "M. E. Raichle y D. A. Gusnard, «Appraising the brain's energy budget», PNAS 99, 10237-10239 (2002)."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "Célula · mitocondrias",
      titulo: "Tus centrales de energía fueron bacterias",
      texto: [
        "Las mitocondrias, donde se fabrica casi todo tu ATP, descienden de una bacteria que hace más de mil quinientos millones de años acabó viviendo dentro de otra célula. Lo defendió Lynn Margulis en 1967, cuando casi nadie lo creía.",
        "Aún conservan su propio ADN, separado del del núcleo: en humanos, un círculo de 16.569 pares de bases con 37 genes, que se hereda casi siempre solo de la madre."
      ],
      fuentes: [
        "L. Sagan (Margulis), «On the origin of mitosing cells», Journal of Theoretical Biology 14, 225-274 (1967).",
        "S. Anderson et al., «Sequence and organization of the human mitochondrial genome», Nature 290, 457-465 (1981)."
      ],
      nota: null,
      revision: "pendiente"
    },
    {
      cultura: "Grasa parda · calor",
      titulo: "Tienes una grasa que quema energía para dar calor",
      texto: [
        "La grasa parda está llena de mitocondrias con una proteína, la UCP1, que las «desacopla»: en vez de fabricar ATP, la energía de los alimentos se libera directamente como calor.",
        "Se creía cosa de bebés y de mamíferos pequeños que hibernan, hasta que en 2009 varios estudios con PET-TAC la encontraron activa en adultos, sobre todo en el cuello y junto a las clavículas, y más en invierno o con frío."
      ],
      fuentes: [
        "A. M. Cypess et al., «Identification and importance of brown adipose tissue in adult humans», New England Journal of Medicine 360, 1509-1517 (2009).",
        "B. Cannon y J. Nedergaard, «Brown adipose tissue: function and physiological significance», Physiological Reviews 84, 277-359 (2004)."
      ],
      nota: "Su aporte al gasto diario de un adulto es modesto y aún se discute: no es un atajo para adelgazar.",
      revision: "pendiente"
    },
    {
      cultura: "Digestión · azufre",
      titulo: "El olor a espárragos en la orina: no todos lo notan",
      texto: [
        "Al digerir espárragos, el cuerpo transforma el ácido asparagúsico en compuestos de azufre volátiles que se notan en la orina al poco rato.",
        "En un estudio con casi 7.000 personas de Estados Unidos, el 58 % de los hombres y el 61 % de las mujeres dijeron no percibir ese olor, y se asociaron con ello cientos de variantes genéticas cercanas a genes de receptores del olfato."
      ],
      fuentes: [
        "S. C. Markt et al., «Sniffing out significant “Pee Values”: genome wide association study of asparagus anosmia», BMJ 355, i6071 (2016).",
        "M. L. Pelchat et al., «Excretion and perception of a characteristic odor in urine after asparagus ingestion», Chemical Senses 36, 9-17 (2011)."
      ],
      nota: "Hay dos cosas distintas: no producir el olor y no olerlo. Según Pelchat y colaboradores, ocurren las dos.",
      revision: "pendiente"
    }
  ]
};
