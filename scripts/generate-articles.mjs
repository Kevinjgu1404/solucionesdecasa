import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const articles = [
  {
    category: "limpieza",
    slug: "quitar-moho-silicona-bano",
    title: "Cómo quitar el moho de la silicona del baño de forma definitiva",
    keyword: "quitar moho de la silicona del baño",
    meta: "Aprende a quitar el moho de la silicona del baño, evitar que vuelva y saber cuándo conviene sustituir la junta por completo.",
    answer: "Para quitar el moho superficial, aplica un producto antimoho apto para juntas, deja actuar según su etiqueta, frota con un cepillo suave y aclara. Si los puntos negros están dentro de la silicona, la solución duradera es retirar la junta, desinfectar, secar y volver a sellar.",
    needs: ["guantes domésticos", "ventilación", "limpiador antimoho apto para silicona o lejía diluida según etiqueta", "cepillo de dientes viejo", "paños blancos", "cúter y silicona sanitaria si hay que renovar"],
    steps: [
      "Ventila y seca la zona|Abre la ventana o activa el extractor. Retira agua y jabón con un paño para que el producto toque la junta y no quede diluido en una superficie mojada.",
      "Haz una prueba discreta|Comprueba en unos centímetros que el producto no decolora azulejos, juntas o accesorios. Nunca mezcles lejía con vinagre, amoniaco, alcohol ni otros limpiadores.",
      "Aplica el tratamiento|Sigue la dosis y el tiempo de contacto de la etiqueta. Para mantener húmeda una junta vertical, puedes apoyar papel de cocina impregnado sin dejar que se seque.",
      "Frota sin dañar|Pasa un cepillo suave sobre la silicona. Una herramienta metálica puede cortar la junta y crear huecos donde se acumularán agua y suciedad.",
      "Aclara y seca por completo|Retira todos los restos con agua limpia y seca. Mantén la ducha ventilada antes de volver a utilizarla.",
      "Renueva si el moho está dentro|Corta la silicona deteriorada sin rayar el soporte, elimina todo residuo, limpia y deja secar al menos el tiempo recomendado antes de aplicar silicona sanitaria nueva.",
    ],
    tips: ["Pasa una rasqueta tras la ducha para reducir el agua retenida.", "Deja la mampara o cortina abierta hasta que se seque.", "Limpia la junta en cuanto aparezcan los primeros puntos, no cuando formen una capa.", "Revisa fugas y el funcionamiento del extractor si la condensación es constante."],
    errors: ["Cubrir una junta negra con otra capa de silicona.", "Mezclar productos para intentar acelerar el resultado.", "Usar la ducha antes de que la silicona nueva haya curado.", "Confundir una mancha interna con suciedad superficial y frotar hasta romper la junta."],
    caution: "Si la humedad procede de una filtración, vuelve después de cada limpieza o afecta a paredes amplias, hay que localizar la causa. Un profesional puede revisar impermeabilización, ventilación y posibles daños ocultos.",
  },
  {
    category: "limpieza",
    slug: "quitar-manchas-grasa-ropa-secas",
    title: "Cómo quitar manchas de grasa de la ropa, incluso si ya se han secado",
    keyword: "quitar manchas de grasa de la ropa",
    meta: "Método paso a paso para quitar manchas de grasa recientes o secas de la ropa sin fijarlas ni estropear el tejido.",
    answer: "Absorbe el exceso sin extenderlo, aplica lavavajillas líquido sobre la mancha, deja actuar unos minutos y lava a la temperatura permitida por la etiqueta. En manchas secas, repite el pretratamiento antes de usar secadora o plancha.",
    needs: ["papel absorbente o paño blanco", "lavavajillas líquido sin colorantes intensos", "bicarbonato o maicena para grasa reciente", "cepillo blando", "detergente habitual"],
    steps: [
      "Lee la etiqueta|La temperatura máxima, el lavado en seco y la composición del tejido determinan qué puedes hacer. Seda, lana o prendas delicadas necesitan un tratamiento específico.",
      "Retira el exceso|Levanta restos sólidos con el canto de una cuchara y presiona con papel, sin frotar hacia fuera. En una mancha reciente, espolvorea maicena o bicarbonato y retira tras absorber.",
      "Pretrata por el reverso|Coloca un paño debajo y trabaja desde la cara interior para empujar la grasa hacia fuera. Añade una gota de lavavajillas y masajea con suavidad.",
      "Deja actuar sin secar|Espera entre cinco y quince minutos, salvo que el fabricante indique otra cosa. El producto no debe secarse sobre la prenda.",
      "Aclara y lava|Aclara desde el reverso con agua compatible con el tejido y lava con detergente siguiendo la etiqueta.",
      "Comprueba antes de aplicar calor|Deja secar al aire y observa con buena luz. Si queda sombra, repite; la secadora y la plancha pueden fijar el residuo.",
    ],
    tips: ["Trabaja la mancha desde el borde hacia el centro.", "Usa paños blancos para ver lo que se transfiere y evitar tintes.", "En tejidos delicados, prueba primero en una costura interior.", "Guarda la prenda sin calor entre intentos."],
    errors: ["Frotar una mancha fresca y hacerla más grande.", "Aplicar quitamanchas sin comprobar la etiqueta.", "Meter la prenda en la secadora antes de revisarla.", "Usar agua muy caliente en un tejido que puede encoger o desteñir."],
    caution: "Lleva a tintorería las prendas que indican limpieza en seco, las piezas de piel y las manchas extensas en tejidos muy delicados. Explica qué producto has aplicado para evitar reacciones inesperadas.",
  },
  {
    category: "limpieza",
    slug: "quitar-oxido-cuchillos-herramientas-cocina",
    title: "Cómo quitar el óxido de cuchillos y herramientas de cocina",
    keyword: "quitar óxido de cuchillos",
    meta: "Quita el óxido de cuchillos y utensilios con métodos suaves, protege el filo y aprende cuándo una pieza ya no es segura.",
    answer: "Para óxido superficial, cubre la zona con una pasta de bicarbonato y agua, espera unos minutos y frota con una esponja no metálica siguiendo el pulido. Lava, seca de inmediato y aplica una película mínima de aceite alimentario si corresponde.",
    needs: ["bicarbonato", "agua", "esponja no abrasiva", "cepillo pequeño", "paño seco", "aceite mineral de grado alimentario opcional"],
    steps: [
      "Identifica el material|El acero al carbono se oxida con facilidad; el inoxidable también puede presentar puntos. No trates igual una hoja pulida, una pieza cromada o un utensilio con recubrimiento.",
      "Protege manos y filo|Trabaja sobre una tabla estable, con el filo orientado en sentido contrario. No sujetes una hoja mojada por el borde.",
      "Prepara una pasta suave|Mezcla bicarbonato con poca agua hasta obtener una pasta. Extiéndela sobre los puntos oxidados y espera de diez a veinte minutos.",
      "Frota siguiendo la hoja|Usa una esponja suave o cepillo y mueve desde el lomo hacia el filo, nunca a lo largo del borde cortante. Repite sin ejercer presión excesiva.",
      "Lava y neutraliza residuos|Aclara con agua y una pequeña cantidad de lavavajillas. Evita dejar el metal en remojo.",
      "Seca y protege|Seca inmediatamente, incluida la unión con el mango. En acero al carbono, una capa casi invisible de aceite mineral alimentario ayuda a frenar la humedad.",
    ],
    tips: ["Lava los cuchillos a mano y sécalos nada más terminar.", "Guárdalos sin contacto con agua ni otros metales húmedos.", "No uses lana de acero en acabados pulidos sin aceptar posibles arañazos.", "Afila la hoja después solo si conoces el ángulo correcto."],
    errors: ["Dejar un cuchillo horas en vinagre y atacar el acabado.", "Meter cuchillos de calidad en el lavavajillas.", "Frotar hacia los dedos o sobre una superficie inestable.", "Seguir usando una hoja con corrosión profunda cerca del filo."],
    caution: "Desecha o consulta a un profesional si existen picaduras profundas, grietas, desprendimientos, un mango suelto o corrosión en una zona que toca alimentos y no puede limpiarse por completo.",
  },
  {
    category: "limpieza",
    slug: "eliminar-olor-humedad-ropa-armarios",
    title: "Cómo eliminar el olor a humedad de la ropa y los armarios",
    keyword: "eliminar olor a humedad de la ropa",
    meta: "Elimina el olor a humedad de ropa y armarios atacando la causa, lavando bien y mejorando ventilación y almacenamiento.",
    answer: "Saca la ropa, localiza y corrige la fuente de humedad, lava las prendas según su etiqueta y seca por completo antes de guardarlas. Limpia el armario y mantenlo ventilado; un ambientador solo oculta el olor y no resuelve el problema.",
    needs: ["detergente", "paños", "jabón neutro", "ventilación o deshumidificador", "cestas para separar prendas", "higrómetro opcional"],
    steps: [
      "Vacía y clasifica|Separa prendas limpias, prendas con olor y piezas con manchas visibles. No vuelvas a guardar nada húmedo.",
      "Busca el origen|Revisa pared trasera, zócalo, tuberías cercanas y condensación. Mide la humedad si el problema se repite.",
      "Lava según la etiqueta|Usa la dosis correcta de detergente y el programa indicado. Sobrecargar la lavadora reduce el aclarado y deja olores.",
      "Seca hasta el interior|Comprueba costuras, puños y tejidos gruesos. El exterior puede parecer seco mientras conserva humedad dentro.",
      "Limpia el armario|Aspira polvo, pasa un paño con jabón neutro bien escurrido y seca con puertas abiertas.",
      "Deja respirar el espacio|Mantén una separación entre ropa y pared, evita llenar hasta el límite y abre las puertas con frecuencia.",
    ],
    tips: ["No guardes ropa usada junto a la recién lavada.", "Limpia el cajetín y la goma de la lavadora si el olor sale del tambor.", "Usa deshumidificación cuando la humedad ambiental sea alta.", "Coloca prendas solo cuando armario y pared estén secos."],
    errors: ["Rociar perfume sobre una prenda húmeda.", "Mezclar vinagre y lejía.", "Guardar textiles en bolsas de plástico sin ventilación.", "Pintar una pared húmeda sin corregir filtración o condensación."],
    caution: "Las manchas extensas, una pared húmeda al tacto o el olor que reaparece en pocos días pueden indicar filtración o moho oculto. Conviene una inspección profesional, sobre todo si afecta a materiales porosos.",
  },
  {
    category: "limpieza",
    slug: "limpiar-horno-sin-productos-agresivos",
    title: "Cómo limpiar el horno sin productos químicos agresivos",
    keyword: "limpiar el horno sin productos químicos",
    meta: "Limpia el horno con bicarbonato, jabón y tiempo, sin aerosoles agresivos y sin dañar resistencias ni recubrimientos.",
    answer: "Con el horno frío y desconectado, retira bandejas, ablanda la suciedad con agua jabonosa y aplica una pasta de bicarbonato en las paredes, evitando resistencias y ventiladores. Deja actuar, retira con paños húmedos y seca.",
    needs: ["bicarbonato", "lavavajillas o jabón neutro", "agua templada", "esponja no abrasiva", "espátula de plástico", "paños"],
    steps: [
      "Consulta el manual|Algunos hornos tienen esmaltes catalíticos, pirólisis o recubrimientos que no admiten bicarbonato ni abrasivos. Sigue primero las indicaciones del fabricante.",
      "Apaga y deja enfriar|Desconecta el aparato si es accesible y no trabajes sobre superficies calientes. Retira parrillas y bandejas.",
      "Ablanda las piezas|Déjalas en agua templada con jabón, si su material lo permite. Esto reduce el esfuerzo y evita rayarlas.",
      "Aplica la pasta|Mezcla bicarbonato y agua hasta formar una crema. Extiende una capa fina sobre grasa y restos, sin cubrir resistencias, sondas, ventiladores ni juntas.",
      "Espera y retira|Deja actuar varias horas, humedece si se seca demasiado y levanta residuos con espátula plástica.",
      "Aclara varias veces|Pasa paños limpios hasta que no aparezca polvo blanco. Seca y deja la puerta abierta antes de encender.",
    ],
    tips: ["Limpia salpicaduras cuando el horno esté frío pero sean recientes.", "Usa una bandeja adecuada para recoger desbordamientos.", "No cubras la base con papel de aluminio salvo autorización del fabricante.", "Haz una pasada final con agua limpia para evitar olores al calentar."],
    errors: ["Mojar resistencias, ventiladores o conexiones.", "Rascar el cristal con cuchillos.", "Mezclar bicarbonato con productos comerciales desconocidos.", "Usar el ciclo de pirólisis sin retirar accesorios no compatibles."],
    caution: "Si hay humo persistente, olor eléctrico, un cristal agrietado o grasa dentro de zonas no accesibles, no desmontes el aparato. Solicita servicio técnico.",
  },
  {
    category: "limpieza",
    slug: "quitar-maquillaje-almohada-manchas-tela",
    title: "Cómo quitar el maquillaje de la almohada y otras manchas difíciles de tela",
    keyword: "quitar maquillaje de la almohada",
    meta: "Quita base, pintalabios y máscara de almohadas y telas con un pretratamiento adaptado al tejido y sin fijar la mancha.",
    answer: "Retira el exceso, coloca un paño blanco bajo la mancha y aplica una mínima cantidad de detergente líquido o lavavajillas. Trabaja desde el borde, aclara y lava según la etiqueta; no uses calor hasta comprobar que ha desaparecido.",
    needs: ["paños blancos", "detergente líquido", "lavavajillas suave para fórmulas grasas", "agua fría o templada", "cepillo muy suave"],
    steps: [
      "Identifica tejido y maquillaje|Una base grasa, una máscara resistente al agua y un polvo mineral requieren enfoques distintos. Lee también la etiqueta de la funda o almohada.",
      "Levanta el exceso|Retira sólidos con una cuchara. Para polvos, sacude o aspira suavemente antes de mojar para no formar una pasta.",
      "Prueba en zona oculta|Aplica el producto en una costura y comprueba color y textura.",
      "Transfiere, no extiendas|Coloca un paño debajo y presiona con otro desde fuera hacia dentro. Cambia de zona del paño según absorba color.",
      "Pretrata la parte grasa|Añade una gota de detergente o lavavajillas, masajea con los dedos y deja actuar unos minutos sin secar.",
      "Lava y revisa|Sigue la temperatura de la etiqueta, seca al aire y repite si queda pigmento.",
    ],
    tips: ["Trata la mancha cuanto antes.", "Quita el relleno si la funda es extraíble.", "Usa protector lavable de almohada.", "Para tapicería no desenfundable, trabaja con muy poca humedad."],
    errors: ["Frotar polvo de maquillaje después de mojarlo.", "Usar alcohol o disolvente sin verificar fibras y tintes.", "Empapar una almohada de espuma.", "Secar a máquina una sombra que aún se aprecia."],
    caution: "Las piezas de seda, terciopelo, lana, tapicería delicada o con etiqueta de limpieza profesional deben llevarse a un especialista. Informa del tipo de maquillaje y de cualquier producto ya usado.",
  },
  {
    category: "arreglos",
    slug: "hinchar-rueda-pinchada-bicicleta",
    title: "Cómo hinchar una rueda pinchada de bicicleta sin ir al taller",
    keyword: "hinchar una rueda pinchada de bicicleta",
    meta: "Aprende a inflar una rueda de bicicleta, localizar el pinchazo y hacer una reparación temporal segura antes de volver a rodar.",
    answer: "Si la cámara aún retiene aire, conecta una bomba compatible con la válvula e infla hasta la presión indicada en el lateral de la cubierta. Si pierde de inmediato, debes parchear o sustituir la cámara; inflar por sí solo no repara un pinchazo.",
    needs: ["bomba con manómetro", "adaptador para válvula si hace falta", "desmontables de plástico", "parches y pegamento o cámara de repuesto", "palangana con agua opcional"],
    steps: [
      "Identifica la válvula|Presta, Schrader y Dunlop usan cabezales o posiciones diferentes. En Presta, desenrosca la pequeña tuerca superior antes de conectar.",
      "Busca la presión recomendada|Lee el intervalo impreso en el flanco de la cubierta y no lo confundas con la presión máxima de la llanta.",
      "Infla y observa|Sujeta el cabezal recto para no dañar la válvula. Si mantiene presión, gira la rueda y comprueba que el neumático asienta de forma uniforme.",
      "Localiza la fuga si baja|Escucha, acerca la cámara al agua por secciones o busca burbujas. Marca el punto y revisa la cubierta por dentro con cuidado.",
      "Parchea o cambia la cámara|Lija ligeramente si el kit lo indica, aplica el adhesivo, respeta el tiempo de secado y presiona el parche. Una cámara muy dañada se sustituye.",
      "Monta sin pellizcar|Introduce un poco de aire, coloca la cámara y cierra la cubierta sin atraparla. Infla progresivamente y verifica el talón.",
    ],
    tips: ["Lleva una cámara del tamaño y válvula correctos.", "Retira el cristal o espina que causó el pinchazo.", "Comprueba presión antes de cada salida larga.", "Un inflador de CO₂ es temporal: ajusta después con bomba y manómetro."],
    errors: ["Superar la presión del flanco.", "Usar destornilladores metálicos como desmontables.", "Montar sin buscar el objeto punzante.", "Circular con la cubierta rajada o el talón fuera de la llanta."],
    caution: "No continúes si la cubierta presenta un corte grande, se ve la carcasa, la llanta está deformada o la rueda no gira centrada. En frenos, ejes o ruedas eléctricas, acude a un taller si no dominas el montaje.",
  },
  {
    category: "arreglos",
    slug: "lavadora-ruido-centrifugar",
    title: "Por qué mi lavadora hace ruido al centrifugar y cómo solucionarlo",
    keyword: "lavadora hace ruido al centrifugar",
    meta: "Descubre por qué la lavadora hace ruido al centrifugar, qué comprobaciones seguras puedes hacer y cuándo llamar al técnico.",
    answer: "Detén la lavadora si golpea con fuerza, reparte la carga y comprueba que está nivelada y sin objetos sueltos. Un zumbido, roce metálico, holgura del tambor o ruido que persiste en vacío suele requerir revisión técnica.",
    needs: ["nivel de burbuja", "linterna", "paño", "manual del aparato", "llave para ajustar patas si la recomienda el fabricante"],
    steps: [
      "Describe el sonido|Golpes rítmicos, vibración, zumbido y raspado apuntan a causas distintas. Anota en qué momento aparece.",
      "Detén y desconecta|Espera a que el tambor pare y desenchufa antes de revisar juntas, filtro o parte posterior.",
      "Reparte la carga|Una sola toalla pesada o una alfombrilla pueden desequilibrar el tambor. Recoloca, reduce o añade piezas compatibles.",
      "Comprueba el apoyo|Mide de lado a lado y de delante atrás. Ajusta patas según el manual y confirma que las cuatro apoyan en un suelo firme.",
      "Busca objetos accesibles|Revisa bolsillos, goma de la puerta y filtro siguiendo el manual. Monedas y aros pueden producir chasquidos o bloqueo.",
      "Haz una prueba controlada|Tras montar el filtro, ejecuta un centrifugado corto con poca carga. Detén si reaparece un golpe fuerte.",
    ],
    tips: ["No superes la carga indicada.", "Lava piezas pequeñas en bolsa de malla.", "Retira tornillos de transporte en una instalación nueva.", "Deja espacio para que mangueras no golpeen la carcasa."],
    errors: ["Seguir usando una máquina que se desplaza.", "Calzarla con cartón o materiales blandos.", "Abrir paneles eléctricos sin formación.", "Confundir una bomba obstruida con un problema de carga."],
    caution: "Solicita servicio técnico ante olor a quemado, fugas, chispas, tambor con holgura, roce metálico o ruido en vacío. No desmontes contrapesos, motor, rodamientos ni sistema eléctrico.",
  },
  {
    category: "arreglos",
    slug: "desatascar-fregadero-sin-fontanero",
    title: "Cómo desatascar un fregadero sin llamar al fontanero",
    keyword: "desatascar un fregadero",
    meta: "Desatasca un fregadero con ventosa y limpieza del sifón, sin mezclas peligrosas y sabiendo cuándo parar.",
    answer: "Retira el agua estancada, tapa el rebosadero y usa una ventosa con movimientos firmes. Si no funciona, limpia el sifón con un cubo debajo. Evita mezclas químicas y llama a un profesional si el atasco afecta a varios desagües.",
    needs: ["guantes", "cubo", "ventosa", "trapos", "cepillo largo", "llave ajustable solo si el sifón lo requiere"],
    steps: [
      "Descarta el triturador|Si hay triturador, corta la corriente y sigue su manual. Nunca introduzcas la mano.",
      "Retira el agua|Saca la mayor parte con un recipiente para trabajar con control y ver si el nivel vuelve a subir.",
      "Sella y usa la ventosa|Tapa el rebosadero, cubre el desagüe con agua suficiente y bombea varias veces manteniendo el sello.",
      "Limpia el sifón|Coloca un cubo, desenrosca a mano las tuercas si el diseño lo permite y guarda juntas y orientación. Retira residuos.",
      "Monta y prueba fugas|Recoloca juntas, aprieta sin forzar y deja correr agua poco a poco mientras observas conexiones.",
      "Usa una guía manual con cuidado|Solo si la tubería es compatible, introduce una guía sin empujar con violencia ni dañar codos.",
    ],
    tips: ["Recoge aceite y grasa en un recipiente, nunca por el fregadero.", "Usa un colador para restos.", "Aclara con agua caliente del grifo, no hirviendo si hay PVC o juntas sensibles.", "Limpia el sifón de forma preventiva si acumula residuos."],
    errors: ["Mezclar desatascadores, lejía, ácidos o vinagre.", "Verter agua hirviendo sin conocer la tubería.", "Apretar conexiones plásticas con demasiada fuerza.", "Trabajar sobre un desagüe que contiene producto químico sin protección."],
    caution: "Llama a un profesional si retroceden varios desagües, hay malos olores persistentes, el atasco reaparece, existe fuga oculta o ya se ha usado un químico corrosivo. Informa siempre de qué producto contiene la tubería.",
  },
  {
    category: "arreglos",
    slug: "cristal-ventana-roto-solucion-temporal",
    title: "Qué hacer si se me ha roto un cristal de la ventana (solución temporal)",
    keyword: "cristal de ventana roto solución temporal",
    meta: "Asegura temporalmente un cristal de ventana roto, evita cortes y protege el hueco hasta que llegue un cristalero.",
    answer: "Aleja a personas y animales, ponte calzado cerrado y guantes resistentes, recoge fragmentos sin tocar bordes y llama a un cristalero. Si es seguro, cubre temporalmente el hueco con un panel rígido fijado al marco, nunca pegado sobre vidrio inestable.",
    needs: ["guantes anticorte", "calzado cerrado", "gafas", "cartón rígido o tablero fino", "cinta resistente", "caja rígida para fragmentos", "aspirador"],
    steps: [
      "Aísla la zona|Cierra la habitación, separa niños y mascotas y no permitas el paso bajo el vidrio.",
      "Evalúa sin tocar|Si quedan placas grandes suspendidas, no intentes retirarlas. Una ráfaga o vibración puede hacerlas caer.",
      "Protege tu cuerpo|Usa guantes anticorte, gafas, manga larga y calzado con suela. Los guantes domésticos finos no protegen de bordes afilados.",
      "Recoge fragmentos seguros|Levanta piezas pequeñas con pinzas o cartón, deposítalas en un recipiente rígido y aspira varias veces alrededor.",
      "Cubre el hueco|Desde el lado seguro, fija cartón grueso o tablero al marco sano. Evita clavar donde pueda haber vidrio o instalaciones.",
      "Señaliza y espera|Mantén la estancia cerrada y no apoyes objetos en el cierre temporal hasta la reparación.",
    ],
    tips: ["Haz fotos desde una distancia segura para seguro o propietario.", "Comprueba suelo, alféizar, cortinas y zapatos.", "Etiqueta el recipiente de fragmentos.", "Si alquilas, avisa al propietario o administración cuanto antes."],
    errors: ["Pegar cinta cruzada sobre un vidrio ya suelto y presionarlo.", "Retirar piezas grandes desde una escalera.", "Usar bolsas finas para desechar cristales.", "Dejar el hueco cubierto solo con plástico en una zona expuesta al viento."],
    caution: "Es una emergencia profesional si el vidrio está en altura, es laminado o doble, forma parte de una puerta, afecta a un escaparate o quedan placas suspendidas. Llama también a emergencias si existe riesgo inmediato para la vía pública.",
  },
  {
    category: "arreglos",
    slug: "arreglar-cremallera-atasca-se-sale",
    title: "Cómo arreglar una cremallera que se atasca o se sale",
    keyword: "arreglar una cremallera",
    meta: "Soluciona una cremallera atascada, desalineada o que se abre, sin forzar dientes ni dañar la prenda.",
    answer: "Retira tela o hilos atrapados con pinzas, mueve el cursor poco a poco y lubrica los dientes con grafito o cera seca. Si cierra y vuelve a abrirse, el cursor puede estar abierto y conviene sustituirlo o ajustarlo con mucho cuidado.",
    needs: ["pinzas", "aguja", "lápiz de grafito blando o cera seca", "alicates de punta fina", "hilo fuerte", "cursor compatible si hay sustitución"],
    steps: [
      "No tires con fuerza|Sujeta la prenda y descarga tensión del cursor. Forzar puede doblar dientes o rasgar la cinta.",
      "Libera el tejido|Con pinzas y buena luz, saca fibras en la dirección contraria a la entrada. Corta solo hilos sueltos que no formen parte de la costura.",
      "Limpia los dientes|Retira arena, jabón seco o pelusas con un cepillo. Un diente oculto puede bloquear el recorrido.",
      "Lubrica en seco|Frota una pequeña cantidad de grafito o cera sobre los dientes, evitando manchar tela visible. Mueve el cursor en recorridos cortos.",
      "Comprueba alineación|Si los dientes encajan pero se separan detrás, el cursor puede estar desgastado. Aprieta sus laterales una fracción, de manera uniforme.",
      "Repara el tope|Si el cursor se salió por arriba, vuelve a introducir ambos lados a la misma altura y cose un nuevo tope o instala uno compatible.",
    ],
    tips: ["Cierra cremalleras antes de lavar.", "No llenes bolsos por encima de su capacidad.", "Prueba el lubricante en una zona oculta.", "Sustituye el cursor por el mismo tamaño y tipo."],
    errors: ["Usar aceite líquido que manche y atraiga polvo.", "Aplastar el cursor de una sola vez.", "Cortar dientes para volver a introducirlo.", "Seguir tirando cuando hay tela atrapada."],
    caution: "En botas, maletas rígidas, prendas técnicas o cremalleras impermeables, un taller de reparación conserva mejor el sellado y la resistencia. Una cinta rasgada suele requerir sustituir la cremallera completa.",
  },
  {
    category: "arreglos",
    slug: "nevera-ruido-no-enfria",
    title: "Por qué mi nevera hace ruido o no enfría bien: causas y soluciones caseras",
    keyword: "nevera hace ruido o no enfría bien",
    meta: "Comprueba causas comunes si la nevera hace ruido o enfría poco y reconoce las señales que requieren servicio técnico.",
    answer: "Comprueba que la puerta cierra, deja espacio para ventilación, ajusta la temperatura y evita bloquear salidas de aire. Si hay alimentos templados, chasquidos continuos, olor eléctrico o el compresor no descansa, protege la comida y llama al servicio técnico.",
    needs: ["termómetro de nevera", "linterna", "aspirador con accesorio suave", "paño", "manual del fabricante"],
    steps: [
      "Protege los alimentos|Si la temperatura supera de forma prolongada el rango seguro, traslada perecederos a otra nevera o una nevera portátil con frío.",
      "Identifica el sonido|Burbujas, clics ocasionales y ventilación pueden ser normales. Golpes, roce continuo y clics repetidos con falta de frío no lo son.",
      "Revisa puerta y junta|Comprueba que ningún envase impide cerrar y limpia la goma. Una hoja de papel debe ofrecer resistencia al tirar en varios puntos.",
      "Ordena la circulación|No pegues alimentos a las salidas internas ni llenes hasta impedir el aire. Deja espacio exterior según el manual.",
      "Mide, no adivines|Coloca un termómetro en una zona central y espera varias horas sin abrir continuamente. Ajusta un nivel cada vez.",
      "Limpia solo lo accesible|Desenchufa y aspira polvo de rejillas o condensador si el fabricante indica que son accesibles. No retires paneles eléctricos.",
    ],
    tips: ["Deja enfriar comida caliente antes de guardarla sin mantenerla horas fuera.", "Abre la puerta el menor tiempo posible.", "Nivela el aparato para reducir vibraciones.", "Descongela solo con el método del manual."],
    errors: ["Picar hielo con cuchillos.", "Pegar la nevera a la pared.", "Cambiar el termostato varias veces al día.", "Ignorar agua cerca de conexiones eléctricas."],
    caution: "Desenchufa y pide ayuda ante olor a quemado, chispas, cable caliente, fuga de refrigerante, compresor extremadamente caliente o pérdida de frío persistente. La manipulación del circuito frigorífico requiere personal autorizado.",
  },
  {
    category: "organizacion",
    slug: "organizar-armario-pequeno",
    title: "Cómo organizar un armario pequeño para aprovechar todo el espacio",
    keyword: "organizar un armario pequeño",
    meta: "Organiza un armario pequeño por frecuencia, zonas y medidas para ganar espacio sin comprar organizadores de más.",
    answer: "Vacía el armario, mide el espacio, agrupa por tipo y devuelve solo lo que usas. Reserva la zona más accesible para lo diario, aprovecha altura con una balda y usa cajas etiquetadas para lo menos frecuente.",
    needs: ["cinta métrica", "cajas que ya tengas", "etiquetas", "perchas finas resistentes", "bolsa para donar o reparar", "papel para anotar medidas"],
    steps: [
      "Vacía y limpia|Ver todo junto permite detectar duplicados y prendas olvidadas. Limpia y deja secar antes de devolver nada.",
      "Decide con criterios|Separa uso frecuente, otra temporada, reparación, donación y reciclaje. No crees una pila indefinida de quizá.",
      "Mide cada hueco|Anota ancho, fondo y alto de baldas y barra. Incluye el recorrido de puertas y cajones.",
      "Dibuja zonas|Coloca a la altura de ojos y manos lo semanal, arriba lo estacional y abajo calzado o elementos pesados.",
      "Aprovecha la vertical|Añade una balda estable o cajas apilables que no se deformen. Los separadores ayudan a que las pilas no caigan.",
      "Mantén una salida|Deja algo de aire entre prendas y una cesta para piezas fuera de sitio. Revisa cinco minutos por semana.",
    ],
    tips: ["Usa perchas iguales para reducir ruido visual.", "Dobla en vertical dentro de cajones.", "Etiqueta de frente, no en la tapa.", "Guarda conjuntos de cama dentro de una de sus fundas."],
    errors: ["Comprar cajas antes de medir.", "Apilar tanto que sacar una prenda desordena todo.", "Guardar ropa húmeda o sucia.", "Ocupar la zona útil con cosas de una vez al año."],
    caution: "No sobrecargues baldas ni barras. Fija muebles altos a la pared cuando exista riesgo de vuelco y comprueba el tipo de muro antes de instalar soportes.",
  },
  {
    category: "organizacion",
    slug: "organizar-cocina-poco-espacio",
    title: "Trucos para organizar la cocina cuando tienes poco espacio",
    keyword: "organizar una cocina pequeña",
    meta: "Organiza una cocina pequeña por zonas, frecuencia y seguridad para ganar encimera y encontrar todo con facilidad.",
    answer: "Agrupa por tarea, deja en la encimera solo lo diario y mueve lo poco usado a zonas altas. Usa el interior de puertas con accesorios adecuados y guarda los objetos pesados abajo para trabajar con seguridad.",
    needs: ["cinta métrica", "cajas o bandejas", "etiquetas", "ganchos aptos para la superficie", "un recipiente para utensilios diarios"],
    steps: [
      "Define zonas de trabajo|Separa preparación, cocción, lavado y despensa. Guarda cada objeto cerca del lugar donde se utiliza.",
      "Despeja la encimera|Conserva solo aparatos de uso casi diario. Una superficie libre hace que una cocina pequeña resulte mucho más funcional.",
      "Ordena por frecuencia|Lo diario va entre cintura y ojos; lo ocasional, arriba o al fondo; lo pesado, en muebles bajos.",
      "Agrupa en bandejas|Aceites, desayuno o repostería pueden vivir en bandejas que salen completas y evitan perder botes al fondo.",
      "Usa puertas y laterales|Instala soportes sin interferir con baldas, bisagras o cierre. No cuelgues peso del que el material no pueda responder.",
      "Crea una rutina corta|Devuelve objetos a su zona, limpia encimera y revisa alimentos abiertos al final del día.",
    ],
    tips: ["Guarda recipientes con tapas en un separador vertical.", "Apila sartenes con protección entre ellas.", "Usa frascos transparentes solo si puedes etiquetar contenido y fecha.", "Aprovecha un estante elevador dentro de muebles altos."],
    errors: ["Tapar ventilaciones de electrodomésticos.", "Guardar productos de limpieza junto a alimentos.", "Colgar cuchillos sin un soporte seguro.", "Llenar cada centímetro hasta impedir el acceso."],
    caution: "Mantén químicos, cuchillos y pequeños objetos lejos de menores. Respeta ventilación y distancias de aparatos, y no instales accesorios sobre cableado o tuberías sin localizarlos.",
  },
  {
    category: "organizacion",
    slug: "organizar-cables-cargadores-casa",
    title: "Cómo organizar los cables y cargadores de casa de forma sencilla",
    keyword: "organizar cables y cargadores",
    meta: "Identifica, agrupa y guarda cables y cargadores sin enredos, evitando sobrecargas y accesorios incompatibles.",
    answer: "Desconecta, identifica cada cable y elimina solo los que sepas que no necesitas. Enrolla sin apretar, sujeta con velcro, etiqueta ambos extremos y guarda cargadores por dispositivo en una caja ventilada.",
    needs: ["bridas de velcro", "etiquetas", "cajas abiertas o ventiladas", "clips para escritorio", "rotulador", "bolsa para residuos electrónicos"],
    steps: [
      "Reúne por habitaciones|Hazlo por zonas para no desconectar equipos críticos ni mezclar adaptadores parecidos.",
      "Identifica antes de descartar|Anota dispositivo, tipo de conector, potencia y propietario. Un cargador visualmente igual puede entregar una tensión distinta.",
      "Separa por estado|Retira del uso cables pelados, clavijas dobladas, cargadores hinchados o que se calientan de forma anormal.",
      "Enrolla con curvas amplias|Sigue la forma natural del cable y usa velcro. No dobles junto al conector ni hagas nudos.",
      "Etiqueta extremos|La etiqueta cerca de cada extremo permite reconocer el cable tanto en la regleta como detrás del aparato.",
      "Crea puntos de carga|Agrupa solo adaptadores compatibles, permite ventilación y evita que textiles cubran fuentes de alimentación.",
    ],
    tips: ["Guarda cables de viaje en una pequeña bolsa.", "Fotografía la etiqueta técnica antes de almacenarlos.", "Usa clips en el borde del escritorio.", "Lleva residuos electrónicos a un punto limpio o comercio autorizado."],
    errors: ["Guardar cables dañados por si acaso.", "Encerrar cargadores activos en una caja cerrada.", "Conectar regletas en cadena.", "Forzar un conector que parece encajar."],
    caution: "Sustituye equipos con olor, chispas, decoloración o calor excesivo. La potencia y protocolos de carga importan: usa especificaciones compatibles y evita adaptadores sin marcado o procedencia fiable.",
  },
  {
    category: "organizacion",
    slug: "ordenar-garaje-trastero-sin-gastar",
    title: "Ideas para ordenar el garaje o trastero sin gastar dinero",
    keyword: "ordenar el trastero sin gastar dinero",
    meta: "Ordena el garaje o trastero reutilizando cajas, creando zonas y manteniendo pasillos y objetos peligrosos seguros.",
    answer: "Vacía por zonas, clasifica en conservar, donar, reciclar y desechar, y reutiliza cajas resistentes ya disponibles. Coloca lo pesado abajo, deja un pasillo libre y etiqueta cada contenedor por contenido y fecha.",
    needs: ["cajas resistentes reutilizadas", "rotulador y papel", "cinta métrica", "guantes", "paños", "bolsas de reciclaje"],
    steps: [
      "Trabaja por sectores|No vacíes todo si no puedes terminar en el día. Define una zona de clasificación que no bloquee una salida.",
      "Decide un destino|Conservar, donar, vender, reciclar o desechar son categorías más útiles que quizá. Pon fecha límite a las salidas.",
      "Agrupa por actividad|Herramientas, camping, pintura, recuerdos y temporada deben tener zonas claras.",
      "Reutiliza con criterio|Elige cajas limpias, secas y firmes. Refuerza el fondo sin ocultar daños y no apiles cartón en zonas húmedas.",
      "Distribuye por peso|Objetos pesados y líquidos estables abajo; piezas ligeras arriba; lo frecuente cerca de la entrada.",
      "Haz un mapa simple|Etiqueta frente y lateral y anota en una hoja dónde está cada grupo. Revisa dos veces al año.",
    ],
    tips: ["Usa tarros solo para piezas no peligrosas y bien etiquetadas.", "Cuelga herramientas únicamente en soportes seguros.", "Guarda decoraciones por temporada.", "Mantén diez minutos de espacio libre para futuras entradas."],
    errors: ["Bloquear cuadros eléctricos, llaves de paso o salidas.", "Guardar pinturas o combustibles sin atender su etiqueta.", "Apilar cajas deformadas.", "Conservar objetos con humedad o plagas junto a textiles."],
    caution: "Productos químicos, bombonas, combustibles, baterías y pinturas necesitan condiciones específicas y pueden estar prohibidos en determinados espacios comunitarios. Consulta etiquetas y normativa local y usa puntos limpios.",
  },
  {
    category: "organizacion",
    slug: "organizar-nevera-alimentos-duren-mas",
    title: "Cómo organizar la nevera para que los alimentos duren más",
    keyword: "organizar la nevera",
    meta: "Organiza la nevera por temperatura, separa crudos y listos para comer y reduce desperdicio con fechas visibles.",
    answer: "Mantén la nevera alrededor de 4 °C, coloca alimentos listos para comer arriba y carne o pescado crudos en recipientes cerrados abajo. No la sobrecargues, etiqueta sobras y usa primero lo que caduca antes.",
    needs: ["termómetro de nevera", "recipientes cerrados", "etiquetas", "paño", "bandeja para crudos", "cesta de consumir primero"],
    steps: [
      "Mide la temperatura|El mando no siempre indica grados. Coloca un termómetro central y ajusta según el manual.",
      "Limpia y retira lo dudoso|Desecha productos deteriorados siguiendo normas locales y limpia derrames antes de reorganizar.",
      "Separa por riesgo|Sitúa comida cocinada y lista para comer sobre crudos. Mantén carne y pescado en una bandeja cerrada abajo para contener goteos.",
      "Usa cajones correctamente|Guarda frutas y verduras según el diseño del aparato y separa las que producen mucho etileno cuando convenga.",
      "Etiqueta sobras|Anota contenido y fecha. Usa primero lo más antiguo sin depender solo del olor o aspecto.",
      "Deja circular el aire|No tapes salidas ni pegues recipientes a la pared fría. Evita llenar la puerta con productos sensibles si es la zona más templada.",
    ],
    tips: ["Crea una cesta de consumir primero.", "Enfría las sobras pronto en recipientes poco profundos.", "No laves ciertas verduras hasta usarlas si la humedad acelera su deterioro.", "Revisa la nevera antes de comprar."],
    errors: ["Guardar huevos en una puerta inestable si el fabricante ofrece balda interior.", "Meter ollas enormes aún calientes.", "Confiar solo en la fecha cuando hay signos de deterioro.", "Lavar carne cruda y salpicar superficies."],
    caution: "Ante un corte prolongado de luz o alimentos que han estado a temperatura insegura, consulta las recomendaciones de seguridad alimentaria de autoridades. Cuando dudes de un perecedero, es más prudente desecharlo.",
  },
  {
    category: "cocina-practica",
    slug: "que-hacer-pan-duro-recetas",
    title: "Qué hacer con pan duro: 5 recetas para aprovecharlo",
    keyword: "qué hacer con pan duro",
    meta: "Aprovecha el pan duro con cinco recetas fáciles: picatostes, pan rallado, torrijas, migas y pudin, sin desperdiciar.",
    answer: "Si el pan está seco pero no tiene moho ni olor extraño, puedes convertirlo en pan rallado, picatostes, torrijas, migas o pudin. Si aparece cualquier punto de moho, desecha la pieza completa: no basta con cortar la zona visible.",
    needs: ["pan seco sin moho", "cuchillo de sierra", "horno o sartén", "recipientes herméticos", "ingredientes de cada receta"],
    steps: [
      "Pan rallado casero|Corta el pan, sécalo a baja temperatura hasta que no quede humedad, deja enfriar y tritura. Conserva cerrado y revisa antes de usar.",
      "Picatostes crujientes|Haz dados uniformes, mezcla con poco aceite y especias y hornea removiendo hasta que estén secos y dorados.",
      "Torrijas|Empapa rebanadas en leche aromatizada, pasa por huevo y cocina siguiendo tu método. Refrigera las sobrantes y consúmelas pronto.",
      "Migas|Humedece ligeramente trozos pequeños, deja reposar y cocina con aceite y los acompañamientos elegidos hasta obtener una textura suelta.",
      "Pudin de pan|Mezcla el pan con leche, huevo, azúcar y aroma, vierte en molde y hornea hasta que el centro esté cuajado.",
      "Enfría y conserva|No cierres preparaciones calientes. Etiqueta, refrigera las que llevan huevo o leche y congela porciones si corresponde.",
    ],
    tips: ["Corta el pan antes de que esté completamente duro.", "Congela rebanadas si no vas a usarlas.", "Combina restos de distintos panes sin rellenos.", "Ajusta sal y azúcar porque el pan ya contiene ambos."],
    errors: ["Usar pan con moho después de cortar un trozo.", "Guardar pan rallado todavía templado.", "Quemar picatostes por usar temperatura alta.", "Dejar elaboraciones con huevo a temperatura ambiente durante horas."],
    caution: "El moho puede extenderse por el interior aunque solo se vea un punto. Desecha el pan completo si presenta manchas, olor anómalo o textura húmeda extraña.",
  },
  {
    category: "cocina-practica",
    slug: "sustitutos-caseros-ingredientes",
    title: "Sustitutos caseros para ingredientes que no tienes en casa",
    keyword: "sustitutos de ingredientes",
    meta: "Equivalencias prácticas para sustituir huevos, leche, harina, mantequilla y otros ingredientes sin arruinar la receta.",
    answer: "Sustituye según la función del ingrediente, no solo por parecido: humedad, grasa, estructura, dulzor o levado. En recetas flexibles hay varias opciones; en repostería técnica, cambiar proporciones puede alterar mucho el resultado.",
    needs: ["báscula o medidores", "la receta original", "ingredientes alternativos", "papel para anotar cambios"],
    steps: [
      "Leche|En salsas y masas suele funcionar una bebida vegetal sin azúcar o agua con una pequeña cantidad de grasa. El sabor y la proteína cambian.",
      "Mantequilla|En cocina puede usarse aceite en menor cantidad; en galletas y hojaldres la grasa sólida aporta estructura y no se sustituye igual.",
      "Huevo|Para ligar, puré de plátano, compota o lino hidratado pueden servir según receta. No reemplazan bien el volumen de claras montadas.",
      "Harina|Una harina distinta absorbe otra cantidad de líquido y puede no contener gluten. Cambia poco a poco y no asumas equivalencia exacta.",
      "Impulsor químico|Bicarbonato necesita un ácido para reaccionar. No es idéntico a la levadura química y modificarlo afecta sabor y volumen.",
      "Caldo o vino|Agua con especias puede resolver un guiso; ajusta acidez y sal. Cocina el alcohol cuando la receta lo requiera, sin asumir que desaparece por completo.",
    ],
    tips: ["Haz un solo cambio cada vez.", "Empieza con menos líquido y ajusta.", "Anota la cantidad que funcionó.", "Considera alergias y contaminación cruzada, no solo sabor."],
    errors: ["Cambiar bicarbonato por levadura química en la misma cantidad.", "Usar bebida vegetal azucarada en una salsa salada.", "Sustituir harina de trigo por una sin gluten sin adaptar estructura.", "Considerar un sustituto seguro para una alergia sin leer etiquetas."],
    caution: "En conservas, fermentaciones, fórmulas infantiles o dietas médicas no improvises sustituciones. La acidez, concentración y composición pueden ser esenciales para la seguridad.",
  },
  {
    category: "cocina-practica",
    slug: "conservar-verduras-frescas-mas-tiempo",
    title: "Cómo conservar las verduras frescas más tiempo en la nevera",
    keyword: "conservar verduras frescas más tiempo",
    meta: "Conserva verduras frescas más tiempo controlando humedad, temperatura, etileno y ventilación según cada tipo.",
    answer: "Guarda las verduras secas, retira piezas dañadas y ajusta la humedad: hojas en un recipiente con papel absorbente; raíces en bolsa perforada; tomates y patatas fuera del frío cuando corresponda. No laves todo antes de guardarlo.",
    needs: ["recipientes", "bolsas perforadas", "papel o paño absorbente", "etiquetas", "cajón de verduras limpio"],
    steps: [
      "Revisa al llegar|Retira hojas golpeadas y separa piezas muy maduras. Una pieza deteriorada acelera el resto.",
      "Evita humedad libre|Seca condensación. Las hojas agradecen humedad controlada, pero no quedar empapadas.",
      "Agrupa por tipo|Hojas, raíces, setas y hierbas tienen necesidades distintas. No metas todo en la misma bolsa cerrada.",
      "Controla el etileno|Aleja verduras sensibles de frutas que liberan etileno, como manzanas maduras, cuando notes maduración acelerada.",
      "Usa el cajón|Ajusta la ventilación si el cajón la incorpora y no lo llenes hasta comprimir las piezas.",
      "Rota y aprovecha|Pon delante lo más antiguo y dedica las piezas blandas pero sanas a cremas, salteados o caldos.",
    ],
    tips: ["Envuelve hierbas delicadas según su nivel de humedad.", "Guarda setas en papel, no herméticamente.", "Conserva patatas en lugar oscuro, fresco y ventilado.", "Etiqueta verduras cortadas con la fecha."],
    errors: ["Lavar hojas y guardarlas mojadas.", "Cerrar verduras húmedas sin ventilación.", "Guardar patatas junto a cebollas durante mucho tiempo.", "Consumir una pieza viscosa o con moho por aprovechar."],
    caution: "Desecha verduras con moho extendido, olor anómalo, textura viscosa o signos de fermentación no intencionada. Limpia el recipiente para no contaminar la siguiente compra.",
  },
  {
    category: "cocina-practica",
    slug: "trucos-arroz-no-se-pegue",
    title: "Trucos para que el arroz no se pegue nunca",
    keyword: "cómo hacer que el arroz no se pegue",
    meta: "Consigue arroz suelto controlando variedad, lavado, proporción, temperatura y reposo, sin remover durante la cocción.",
    answer: "Usa la proporción de agua adecuada para la variedad, lava el arroz si la receta lo pide, cocina a fuego suave con tapa y no remuevas. Al terminar, deja reposar cinco o diez minutos y separa los granos con un tenedor.",
    needs: ["arroz adecuado", "cazo de fondo grueso con tapa", "agua medida", "colador", "tenedor"],
    steps: [
      "Elige la variedad|Un arroz largo queda más suelto que uno rico en almidón. Paella, risotto y sushi buscan texturas diferentes.",
      "Mide arroz y agua|Sigue el envase y adapta a tu olla y fuego. Una medida visual imprecisa produce resultados variables.",
      "Lava cuando convenga|Enjuaga bajo agua fría hasta que salga más clara para retirar almidón superficial, excepto cuando la receta necesita ese almidón.",
      "Controla la ebullición|Lleva a hervor, baja a fuego suave y tapa. Una cocción violenta rompe granos y evapora agua demasiado rápido.",
      "No remuevas|Mover libera almidón y favorece que se vuelva pegajoso. Comprueba solo al final.",
      "Reposa y airea|Apaga, deja tapado unos minutos y separa con tenedor. Extiende si necesitas enfriarlo pronto.",
    ],
    tips: ["Usa un recipiente acorde a la cantidad.", "Anota la proporción que funciona en tu cocina.", "Una cucharadita de aceite puede ayudar, pero no corrige exceso de agua.", "Enfría rápidamente el arroz que guardarás."],
    errors: ["Añadir agua varias veces sin medir.", "Cocinar siempre al fuego máximo.", "Destapar continuamente.", "Dejar arroz cocido muchas horas a temperatura ambiente."],
    caution: "El arroz cocido debe enfriarse pronto, refrigerarse y recalentarse adecuadamente. No confíes solo en el olor si ha permanecido demasiado tiempo a temperatura ambiente.",
  },
  {
    category: "cocina-practica",
    slug: "saber-huevo-fresco-mal-estado",
    title: "Cómo saber si un huevo está fresco o en mal estado",
    keyword: "cómo saber si un huevo está fresco",
    meta: "Comprueba fecha, cáscara, conservación y aspecto de un huevo; entiende qué indica la prueba del agua y cuándo desecharlo.",
    answer: "Comprueba la fecha, que la cáscara esté intacta y que haya estado bien refrigerado. La prueba del agua orienta sobre antigüedad, no confirma seguridad. Casca cada huevo en un recipiente aparte y deséchalo si tiene olor o aspecto anómalos.",
    needs: ["recipiente transparente", "agua fría", "cuenco pequeño", "buena iluminación", "envase original con fecha"],
    steps: [
      "Mira envase y fecha|La fecha y las instrucciones de conservación son el primer dato. Guarda los huevos como indiquen las autoridades y el envase.",
      "Revisa la cáscara|Desecha huevos rotos, con fugas o suciedad incrustada difícil de manejar. No los laves para almacenarlos.",
      "Haz la prueba del agua|Un huevo que se hunde suele ser más fresco; uno vertical o flotante tiene una cámara de aire mayor. Esto estima edad, no bacterias.",
      "Casca por separado|Abre cada huevo en un cuenco antes de añadirlo a la receta. Así no estropeas los demás ingredientes.",
      "Observa y huele|Una clara más líquida puede indicar edad. Olor desagradable, colores extraños o contenido anómalo significan descarte.",
      "Cocina y conserva|Evita contaminación cruzada, cocina según el uso y refrigera pronto los platos preparados.",
    ],
    tips: ["Guárdalos en su envase para conservar fecha y evitar olores.", "No uses la puerta si su temperatura fluctúa y la recomendación local indica balda interior.", "Lávate manos y limpia superficies.", "Para personas vulnerables, usa preparaciones bien cocinadas o huevo pasteurizado cuando proceda."],
    errors: ["Considerar seguro todo huevo que se hunde.", "Probarlo crudo para decidir.", "Lavar huevos y guardarlos mojados.", "Romperlos en el borde del recipiente final."],
    caution: "Ante duda por conservación, rotura, olor o aspecto, desecha el huevo. Sigue las recomendaciones de seguridad alimentaria españolas, especialmente para embarazo, infancia, mayores o personas inmunodeprimidas.",
  },
];

const categoryImage = {
  limpieza: "/images/limpieza.svg",
  arreglos: "/images/arreglos.svg",
  organizacion: "/images/organizacion.svg",
  "cocina-practica": "/images/cocina.svg",
};

const categoryLabel = {
  limpieza: "limpieza doméstica",
  arreglos: "pequeños arreglos",
  organizacion: "organización del hogar",
  "cocina-practica": "cocina práctica",
};

function yaml(value) {
  return JSON.stringify(value);
}

function makeArticle(article, index) {
  const date = new Date(Date.UTC(2026, 6, 27 - index));
  const dateText = date.toISOString().slice(0, 10);
  const readTime = 9;
  const needsList = article.needs.map((item) => `- **${item[0].toUpperCase()}${item.slice(1)}.** Tenlo preparado antes de empezar para no abandonar el proceso a medias.`).join("\n");
  const steps = article.steps.map((step, stepIndex) => {
    const [title, detail] = step.split("|");
    return `### ${stepIndex + 1}. ${title}\n\n${detail} Trabaja sin prisa y comprueba el resultado antes de pasar al punto siguiente; así podrás corregir sin acumular cambios difíciles de deshacer.`;
  }).join("\n\n");
  const tips = article.tips.map((tip) => `- ${tip} Es un gesto pequeño, pero reduce la probabilidad de repetir el problema.`).join("\n");
  const errors = article.errors.map((error) => `- **${error}** Puede empeorar el resultado, dañar el material o esconder la causa real.`).join("\n");

  return `---
title: ${yaml(article.title)}
description: ${yaml(article.meta)}
date: ${dateText}
category: ${yaml(article.category)}
keywords:
  - ${yaml(article.keyword)}
  - ${yaml(categoryLabel[article.category])}
  - ${yaml("trucos para casa")}
image: ${yaml(categoryImage[article.category])}
imageAlt: ${yaml(`Ilustración de SolucionesDeCasa para la guía: ${article.title}`)}
readTime: ${readTime}
schemaType: HowTo
---

${article.answer} Antes de empezar, revisa las indicaciones del fabricante y prueba cualquier método en una zona poco visible cuando intervengan tejidos, acabados o materiales delicados.

Esta guía separa la solución inmediata de la prevención. El objetivo no es aplicar más fuerza o más producto, sino entender qué está ocurriendo y actuar en el orden adecuado. Prepara el espacio, trabaja con buena luz y detente si observas un riesgo que no puedas controlar.

## Qué necesitas

${needsList}

No es imprescindible comprar todo de nuevo. Reutiliza recipientes y paños que estén limpios y sean apropiados, pero no uses utensilios de cocina para manipular productos de limpieza o residuos. Mantén el área ventilada y deja fuera del alcance de niños y animales cualquier herramienta o sustancia.

## Pasos para resolverlo

${steps}

Cuando termines, observa el resultado en condiciones normales de uso. Una solución doméstica funciona mejor cuando también se corrige el origen: exceso de humedad, mala distribución, mantenimiento insuficiente, una pieza desgastada o una proporción incorrecta.

## Consejos extra para que dure

${tips}

La prevención no tiene que convertirse en una tarea grande. Una revisión breve y periódica suele ser más eficaz que esperar a que el problema sea visible o interrumpa el uso diario. Guarda esta guía y adapta la frecuencia al clima, al material y al uso real de tu casa.

## Errores comunes que conviene evitar

${errors}

Otro error frecuente es encadenar remedios diferentes sin retirar el anterior. Si un método no ha funcionado, aclara o limpia la zona, deja que vuelva a un estado estable y revisa qué pudo fallar. Mezclar sustancias o insistir con herramientas abrasivas puede crear un problema mayor que el original.

## Cuándo parar y pedir ayuda

${article.caution}

Detenerse no significa que el truco haya fallado. Significa reconocer el límite entre mantenimiento doméstico y una intervención que necesita herramientas, repuestos, formación o medidas de protección específicas. Si hay riesgo eléctrico, estructural, de corte, incendio, fuga o contaminación de alimentos, prioriza siempre la seguridad.

## Ficha SEO de este artículo

- **Keyword objetivo:** ${article.keyword}
- **Meta description:** ${article.meta}
`;
}

for (const [index, article] of articles.entries()) {
  const directory = join(process.cwd(), "src", "content", "articles", article.category);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, `${article.slug}.md`), makeArticle(article, index), "utf8");
}

console.log(`Generados ${articles.length} artículos en Markdown.`);
