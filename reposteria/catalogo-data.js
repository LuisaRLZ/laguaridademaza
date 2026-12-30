/*
  ======================================================================
  CATÁLOGO DE PASTELES — EL ÚNICO ARCHIVO QUE NECESITAS EDITAR SEGUIDO
  ======================================================================

  PASO 1 · SUBE LA FOTO
  ----------------------
  Coloca la imagen dentro de esta carpeta del repositorio:

      reposteria/catalogo/

  Ejemplo de nombre recomendado:

      pastel-001-margaritas.jpg

  Recomendaciones para los nombres de archivo:
  - Usa minúsculas.
  - No uses espacios; usa guiones.
  - Evita acentos, ñ y símbolos raros en el NOMBRE DEL ARCHIVO.
  - Puedes usar .jpg, .jpeg, .png o .webp.


  PASO 2 · COPIA UNA FICHA
  ------------------------
  Cada pastel es un bloque entre { llaves }.
  Copia uno de los ejemplos de abajo, pégalo antes de ]; y cambia sus datos.

  EJEMPLO DE UN DISEÑO PUBLICADO:

    {
      publicar: true,
      numero: "001",
      nombre: "Margaritas rosas",
      tipos: ["cumpleaños", "adulto", "mujer", "flores"],
      imagen: "./catalogo/pastel-001-margaritas.jpg",
      descripcion: "Pastel rosa con margaritas blancas y detalles delicados."
    },


  QUÉ SIGNIFICA CADA DATO
  -----------------------
  publicar:
    true  = aparece públicamente.
    false = queda guardado pero escondido. Útil mientras preparas una ficha.

  numero:
    El identificador del diseño. Escríbelo entre comillas para conservar ceros:
    "001", "002", "145". También puedes usar "M-001" si lo prefieres.

  nombre:
    El nombre fácil de recordar y buscar: "Margaritas rosas".

  tipos:
    Todas las palabras por las que alguien podría buscar ese pastel.
    Puedes agregar tantas como necesites, siempre entre comillas y separadas
    por comas. Ejemplo:
    ["cumpleaños", "adulto", "mujer", "flores", "rosa", "elegante"]

  imagen:
    La ruta exacta al archivo. Si la foto está en reposteria/catalogo/, comienza
    siempre con "./catalogo/".

  descripcion:
    Una frase breve sobre la apariencia. No prometas tamaños, sabores o piezas
    que puedan cambiar; esto describe el DISEÑO, no una cotización definitiva.


  REGLAS ANTI-APOCALIPSIS
  -----------------------
  - Deja una coma después de cada ficha, excepto que sea la última.
  - No borres window.CATALOGO_PASTELES = [ ni el ]; del final.
  - Todo texto debe ir entre comillas.
  - Si una imagen no aparece, revisa mayúsculas, extensión y ruta. GitHub sí
    distingue entre Pastel.JPG, pastel.jpg y pastel.JPG porque eligió la violencia.
*/

window.CATALOGO_PASTELES = [
  /*
    ================================================================
    EJEMPLOS ESCONDIDOS
    ================================================================
    Están aquí para que copies su estructura. Como publicar es false, NO se
    muestran en la página. Cuando tengas la foto correspondiente, cambia la
    ruta y pon publicar: true.
  */
  {
    publicar: true,
    numero: "001",
    nombre: "Pastel largo rectangular con flores",
    tipos: ["cumpleaños", "adulto", "mujer", "flores", "elegante", "largo"],
    imagen: "./catalogo/pastel-001-margaritas.png",
    descripcion: "Pastel largo rectangular con adorno elegante de flores."
  },
  {
    publicar: true,
    numero: "002",
    nombre: "Pastel de Baby Shower de conejito",
    tipos: ["cumpleaños", "infantil", "niña", "conejo", "baby shower"],
    imagen: "./catalogo/pastel-002-dinosaurios.png",
    descripcion: "Diseño de baby shower de conejo."
  },
    {
    publicar: true,
    numero: "003",
    nombre: "Cupcakes de Luna",
    tipos: ["cumpleaños", "cupcakes", "adulto", "mujer", "niña", "luna", "elegante"],
    imagen: "./catalogo/pastel-003-dorado.png",
    descripcion: "Hermosos cupcakes con formas de luna de pasta."
  },
    {
    publicar: true,
    numero: "004",
    nombre: "Pastel Floreado",
    tipos: ["cumpleaños", "adulto", "mujer", "niña", "flores", "elegante"],
    imagen: "./catalogo/pastel-004-flores.png",
    descripcion: "Pastel elegante con flores de betun."
  },
    {
    publicar: true,
    numero: "005",
    nombre: "Pastel en forma de Gato",
    tipos: ["cumpleaños", "adulto", "mujer", "niña", "niño", "gato"],
    imagen: "./catalogo/pastel-005-forma-gato.png",
    descripcion: "Impresionante pastel en forma de gato."
  },
    {
    publicar: true,
    numero: "006",
    nombre: "Pastel de XV años con flores de pisos",
    tipos: ["XV años", "pisos", "flores"],
    imagen: "./catalogo/pastel-006-mike.png",
    descripcion: "Pastel en forma de la carita de Mike Wazowski de Monsters Inc."
  },
     {
    publicar: true,
    numero: "007",
    nombre: "Pastel en forma de cara de Mike Wazowski",
    tipos: ["cumpleaños", "niña", "niño"],
    imagen: "./catalogo/pastel-007-xvflores.png",
    descripcion: "Pastel en forma de la carita de Mike Wazowski de Monsters Inc."
  },
     {
    publicar: true,
    numero: "008",
    nombre: "Pastel de XV años con flores de pisos",
    tipos: ["XV años", "pisos", "flores"],
    imagen: "./catalogo/pastel-008-xvflores.png",
    descripcion: "Pastel de XV años con flores de pisos"
  },
     {
    publicar: true,
    numero: "009",
    nombre: "Pastel en forma de cara de Mike Wazowski",
    tipos: ["cumpleaños", "niña", "niño"],
    imagen: "./catalogo/pastel-009-calaveras.png",
    descripcion: "Pastel de XV años con flores de pisos."
  },
     {
    publicar: true,
    numero: "010",
    nombre: "Pastel De Conejita Bailarina",
    tipos: ["cumpleaños", "niña", "baby shower"],
    imagen: "./catalogo/pastel-010-conejo.png",
    descripcion: "Pastel De Conejita Bailarina."
  },
     {
    publicar: true,
    numero: "011",
    nombre: "Pastel de XV años con flores de pisos",
    tipos: ["Boda", "pisos", "flores", "liston"],
    imagen: "./catalogo/pastel-011-bodas.png",
    descripcion: "Pastel de Bodas con flores y liston de pisos."
  },
     {
    publicar: true,
    numero: "012",
    nombre: "Pastel Redondo Alto con Flores Elegante",
    tipos: ["cumpleaños", "niña", "mujer","flores"],
    imagen: "./catalogo/pastel-012-flores.png",
    descripcion: "Pastel Redondo Alto con Flores Elegante."
  },
  {
    publicar: true,
    numero: "013",
    nombre: "Pastel de boda blanco de dos pisos con flores",
    tipos: ["boda", "aniversario", "adulto", "mujer", "flores", "rosas", "blanco", "elegante", "dos pisos", "redondo"],
    imagen: "./catalogo/pastel-013-rayado.png",
    descripcion: "Pastel blanco de dos pisos con textura ondulada y arreglos florales elegantes."
  },
  {
    publicar: true,
    numero: "014",
    nombre: "Pastel de Coraline en forma de corazón",
    tipos: ["cumpleaños", "niña", "mujer", "corazón", "Coraline", "película", "personaje", "botones", "azul", "morado"],
    imagen: "./catalogo/pastel-014-coraline.png",
    descripcion: "Pastel azul en forma de corazón inspirado en Coraline, decorado con botones negros."
  },
  {
    publicar: true,
    numero: "015",
    nombre: "Pastel torso con lencería roja",
    tipos: ["cumpleaños", "adulto", "despedida de soltera", "mujer", "sensual", "lencería", "rojo", "torso", "personalizado"],
    imagen: "./catalogo/pastel-015-torso.png",
    descripcion: "Pastel artístico en forma de torso con lencería roja brillante y detalles de listón."
  },
  {
    publicar: true,
    numero: "016",
    nombre: "Pastel verde menta con rosas blancas",
    tipos: ["cumpleaños", "adulto", "mujer", "flores", "rosas", "verde", "menta", "blanco", "elegante", "redondo"],
    imagen: "./catalogo/pastel-016-verde.png",
    descripcion: "Pastel redondo verde menta con centro blanco, rosas y detalles de perlas."
  },
  {
    publicar: true,
    numero: "017",
    nombre: "Pastel magenta con mariposas y perlas",
    tipos: ["cumpleaños", "XV años", "mujer", "niña", "mariposas", "perlas", "rosa", "magenta", "elegante", "alto"],
    imagen: "./catalogo/pastel-017-mariposas.png",
    descripcion: "Pastel alto color magenta con mariposas tornasol y perlas plateadas."
  },
  {
    publicar: true,
    numero: "018",
    nombre: "Pastel de Primera Comunión con cáliz",
    tipos: ["primera comunión", "comunión", "religioso", "niño", "cáliz", "cruz", "uvas", "blanco", "dorado", "rectangular"],
    imagen: "./catalogo/pastel-018-caliz.png",
    descripcion: "Pastel rectangular blanco y dorado para Primera Comunión, decorado con cáliz, cruz, rosas y uvas."
  },
  {
    publicar: true,
    numero: "019",
    nombre: "Pastel celestial de sol y luna",
    tipos: ["cumpleaños", "adulto", "mujer", "hombre", "sol", "luna", "estrellas", "celestial", "azul", "dorado", "yin yang", "redondo"],
    imagen: "./catalogo/pastel-019-luna.png",
    descripcion: "Pastel redondo azul y dorado con diseño celestial de sol, luna, nubes y estrellas."
  },
  {
    publicar: true,
    numero: "020",
    nombre: "Pastel de El cadáver de la novia",
    tipos: ["cumpleaños", "adulto", "mujer", "Halloween", "gótico", "oscuro", "corazón", "azul", "negro", "mariposas", "película", "cadáver de la novia", "Tim Burton"],
    imagen: "./catalogo/pastel-020-cadaver.png",
    descripcion: "Pastel azul en forma de corazón inspirado en El cadáver de la novia, con mariposas y bordes negros."
  },
  {
    publicar: true,
    numero: "021",
    nombre: "Pastel de Snoopy lila con flores",
    tipos: ["cumpleaños", "infantil", "niña", "mujer", "Snoopy", "Peanuts", "personaje", "flores", "lila", "morado", "redondo"],
    imagen: "./catalogo/pastel-021-snoopy.png",
    descripcion: "Pastel lila de Snoopy decorado con flores rosas, pasto verde y efecto de betún escurrido."
  },
  {
    publicar: true,
    numero: "022",
    nombre: "Pastel K-pop rosa y lila",
    tipos: ["cumpleaños", "adolescente", "niña", "mujer", "K-pop", "música", "idols", "rosa", "lila", "morado", "rectangular", "personalizado"],
    imagen: "./catalogo/pastel-022-kpop.png",
    descripcion: "Pastel rectangular rosa y lila con temática K-pop, personajes, estrellas y detalles musicales."
  },
  {
    publicar: true,
    numero: "023",
    nombre: "Pastel verde menta floral de tres pisos",
    tipos: ["boda", "XV años", "quinceañera", "cumpleaños", "adulto", "mujer", "aniversario", "flores", "rosas", "verde menta", "blanco", "dorado", "perlas", "elegante", "tres pisos", "redondo"],
    imagen: "./catalogo/pastel-023-menta.png",
    descripcion: "Pastel verde menta de tres pisos con rosas blancas, hojas doradas, perlas y delicados detalles plateados."
  },
  {
    publicar: true,
    numero: "024",
    nombre: "Pastel de león",
    tipos: ["cumpleaños", "infantil", "niño", "niña", "bebé", "león", "animales", "safari", "selva", "amarillo", "naranja", "redondo"],
    imagen: "./catalogo/pastel-024-leon.png",
    descripcion: "Pastel redondo en forma de león, con rostro amarillo y melena de betún naranja."
  },
  {
    publicar: true,
    numero: "025",
    nombre: "Pastel azul y blanco de dos pisos",
    tipos: ["cumpleaños", "adulto", "mujer", "hombre", "aniversario", "azul", "azul rey", "blanco", "flores", "rosas", "elegante", "dos pisos", "redondo"],
    imagen: "./catalogo/pastel-025-azul.png",
    descripcion: "Pastel de dos pisos en azul rey y blanco, decorado con rosas, hojas verdes y puntos de betún."
  },
  {
    publicar: true,
    numero: "026",
    nombre: "Pastel vintage blanco y dorado de 16 años",
    tipos: ["cumpleaños", "16 años", "adolescente", "mujer", "XV años", "quinceañera", "vintage", "blanco", "dorado", "flores", "rosas", "perlas", "elegante", "personalizado", "dos pisos", "redondo"],
    imagen: "./catalogo/pastel-026-vintage.png",
    descripcion: "Pastel vintage de dos pisos en blanco y dorado, con flores, perlas, inicial y número personalizados."
  },
  {
    publicar: true,
    numero: "027",
    nombre: "Pastel de dinosaurios de dos pisos",
    tipos: ["cumpleaños", "infantil", "niño", "niña", "dinosaurios", "jurásico", "prehistoria", "volcán", "huevos", "verde", "azul", "naranja", "personalizado", "dos pisos", "redondo"],
    imagen: "./catalogo/pastel-027-dinosaurios.png",
    descripcion: "Pastel infantil de dinosaurios en dos pisos, con colores vivos, huevos, volcán, nombre y edad personalizados."
  },
  {
    publicar: true,
    numero: "028",
    nombre: "Pastel blanco y dorado con rosas",
    tipos: ["boda", "aniversario", "cumpleaños", "adulto", "mujer", "blanco", "dorado", "flores", "rosas", "perlas", "elegante", "rectangular", "escalonado"],
    imagen: "./catalogo/pastel-028-bodas.png",
    descripcion: "Pastel elegante blanco y dorado con rosas de betún, perlas y una cascada de esferas doradas."
  },
  {
    publicar: true,
    numero: "029",
    nombre: "Pastel celestial azul de tres pisos",
    tipos: ["cumpleaños", "adulto", "mujer", "hombre", "XV años", "quinceañera", "celestial", "luna", "estrellas", "espacio", "noche", "azul marino", "plateado", "tres pisos", "redondo"],
    imagen: "./catalogo/pastel-029-luna.png",
    descripcion: "Pastel azul marino de tres pisos con lunas, estrellas, cadenas de perlas y detalles plateados."
  },
  {
    publicar: true,
    numero: "030",
    nombre: "Pastel azul de mariposas de tres pisos",
    tipos: ["XV años", "quinceañera", "cumpleaños", "adulto", "mujer", "boda", "mariposas", "azul", "turquesa", "dorado", "degradado", "perlas", "elegante", "tres pisos", "redondo"],
    imagen: "./catalogo/pastel-030-mariposas.png",
    descripcion: "Pastel azul degradado de tres pisos con textura ondulada, perlas y mariposas turquesa, doradas y plateadas."
  },
  {
    publicar: true,
    numero: "031",
    nombre: "Pastel de Moana de dos pisos",
    tipos: ["cumpleaños", "infantil", "niña", "Moana", "Disney", "princesa", "tropical", "océano", "playa", "flores", "naranja", "blanco", "personalizado", "dos pisos", "redondo"],
    imagen: "./catalogo/pastel-031-moana.png",
    descripcion: "Pastel infantil de Moana en dos pisos, con flores tropicales, detalles naranjas y felicitación personalizada."
  },
  {
    publicar: true,
    numero: "032",
    nombre: "Pastel de Minnie Mouse rosa",
    tipos: ["cumpleaños", "infantil", "niña", "Minnie", "Minnie Mouse", "Disney", "ratoncita", "personaje", "rosa", "negro", "moño", "personalizado", "forma especial"],
    imagen: "./catalogo/pastel-032-mimi.png",
    descripcion: "Pastel rosa con la cara y las orejas de Minnie Mouse, moño de lunares y felicitación personalizada."
  },

  {
    publicar: true,
    numero: "033",
    nombre: "Pastel rosa de bautizo con cruz",
    tipos: ["bautizo", "bautismo", "religioso", "bebé", "niña", "cruz", "rosa", "blanco", "rectangular", "Camila", "personalizado"],
    imagen: "./catalogo/pastel-033-bautizo.png",
    descripcion: "Pastel rectangular blanco y rosa para bautizo, decorado con cruz de perlas y el nombre personalizado."
  },
  {
    publicar: true,
    numero: "034",
    nombre: "Pastel vintage blanco y dorado con inicial",
    tipos: ["cumpleaños", "16 años", "adolescente", "mujer", "vintage", "blanco", "dorado", "inicial", "letra J", "perlas", "flores", "rosas", "dos pisos", "redondo", "personalizado"],
    imagen: "./catalogo/pastel-034-iniciales.png",
    descripcion: "Pastel vintage de dos pisos en blanco y dorado, con flores, perlas, inicial y edad personalizadas."
  },
  {
    publicar: true,
    numero: "035",
    nombre: "Pastel botánico con flores y hojas",
    tipos: ["boda", "aniversario", "adulto", "pareja", "flores", "plantas", "hojas", "botánico", "verde", "blanco", "rectangular", "Margarita", "Juan", "personalizado"],
    imagen: "./catalogo/pastel-035-plantas.png",
    descripcion: "Pastel rectangular blanco con abundantes hojas verdes, flores delicadas y mensaje personalizado para pareja."
  },
  {
    publicar: true,
    numero: "036",
    nombre: "Pastel de combi roja",
    tipos: ["cumpleaños", "adulto", "hombre", "mujer", "combi", "Volkswagen", "camioneta", "auto", "vehículo", "viaje", "rojo", "azul", "blanco", "Jaime", "personalizado", "redondo"],
    imagen: "./catalogo/pastel-036-combi.png",
    descripcion: "Pastel redondo con una combi vintage roja y azul, detalles florales y felicitación personalizada."
  },
  {
    publicar: true,
    numero: "037",
    nombre: "Pastel de Ferdinand",
    tipos: ["cumpleaños", "infantil", "niño", "niña", "Ferdinand", "película", "toro", "animales", "cabrita", "flores", "verde", "blanco", "Sebastián", "personalizado", "redondo"],
    imagen: "./catalogo/pastel-037-ferdinand.png",
    descripcion: "Pastel infantil de Ferdinand con el toro y la cabrita, pasto, flores de colores y nombre personalizado."
  },
  {
    publicar: true,
    numero: "038",
    nombre: "Pastel rectangular de Scarface",
    tipos: ["cumpleaños", "adulto", "hombre", "Scarface", "Tony Montana", "película", "cine", "mafia", "gánster", "rojo", "negro", "blanco", "rectangular"],
    imagen: "./catalogo/pastel-038-scarface.png",
    descripcion: "Pastel rectangular inspirado en Scarface, con imagen central, bordes rojos y detalles negros."
  },
  {
    publicar: true,
    numero: "039",
    nombre: "Pastel Happy Birthday de colores",
    tipos: ["cumpleaños", "infantil", "niño", "niña", "adulto", "mujer", "hombre", "Happy Birthday", "letras", "colores", "arcoíris", "blanco", "divertido", "redondo"],
    imagen: "./catalogo/pastel-039-birthday.png",
    descripcion: "Pastel blanco redondo con letras de Happy Birthday, flores pequeñas y decoraciones alegres de muchos colores."
  },
  {
    publicar: true,
    numero: "040",
    nombre: "Pastel corazón vintage con moños rojos",
    tipos: ["cumpleaños", "23 años", "adulto", "mujer", "corazón", "vintage", "marfil", "crema", "rojo", "moños", "lazos", "cerezas", "romántico", "elegante", "personalizado", "forma especial"],
    imagen: "./catalogo/pastel-040-corazon.png",
    descripcion: "Pastel vintage en forma de corazón color marfil, decorado con moños rojos, cerezas y edad personalizada."
  },
  {
    publicar: true,
    numero: "041",
    nombre: "Pastel minimalista de conejito",
    tipos: ["cumpleaños", "infantil", "niño", "niña", "conejo", "conejito", "blanco", "amarillo", "colores", "minimalista", "Diego", "personalizado", "redondo"],
    imagen: "./catalogo/pastel-041-conejo.png",
    descripcion: "Pastel blanco minimalista con un conejito, letras de colores y felicitación personalizada."
  },
  {
    publicar: true,
    numero: "042",
    nombre: "Pastel de Demon Slayer con flores",
    tipos: ["cumpleaños", "adolescente", "niña", "mujer", "Demon Slayer", "Kimetsu no Yaiba", "anime", "manga", "personajes", "rosa", "negro", "blanco", "flores", "Leia", "personalizado", "redondo"],
    imagen: "./catalogo/pastel-042-demonslayer.png",
    descripcion: "Pastel de Demon Slayer con personajes del anime, flores rosas, detalles negros y nombre personalizado."
  },
  {
    publicar: true,
    numero: "043",
    nombre: "Pino de Navidad con esferas rojas",
    tipos: ["Navidad", "navideño", "árbol de Navidad", "pino", "esferas", "verde", "rojo", "blanco", "redondo"],
    imagen: "./catalogo/pastel-043-pinonavidad.png",
    descripcion: "Pino verde con guirnaldas blancas y esferas rojas, rodeado de rosetones con puntos de colores."
  },
  {
    publicar: true,
    numero: "044",
    nombre: "Pastel de zanahoria clásico",
    tipos: ["zanahoria", "zanahorias", "clásico", "sencillo", "blanco", "naranja", "redondo"],
    imagen: "./catalogo/pastel-044-zanahoria.png",
    descripcion: "Cubierta blanca con textura de espátula y seis zanahorias pequeñas alrededor del borde."
  },
  {
    publicar: true,
    numero: "045",
    nombre: "Foto en turquesa con perlas doradas",
    tipos: ["cumpleaños", "infantil", "niño", "bebé", "foto", "fotografía", "personalizado", "azul", "turquesa", "blanco", "dorado", "Emiliano", "redondo"],
    imagen: "./catalogo/pastel-045-fotopersona.png",
    descripcion: "Foto enmarcada con betún blanco, ondas turquesa y perlas doradas sobre una base con dedicatoria."
  },
  {
    publicar: true,
    numero: "046",
    nombre: "Pastel cuadrado en turquesa y dorado",
    tipos: ["cumpleaños", "adulto", "hombre", "elegante", "blanco", "azul", "turquesa", "dorado", "personalizado", "Salvador", "cuadrado"],
    imagen: "./catalogo/pastel-046-hombre.png",
    descripcion: "Copetes de betún turquesa en una esquina, borde plisado blanco y felicitación en letras doradas."
  },
  {
    publicar: true,
    numero: "047",
    nombre: "Chocolate con copos de nieve",
    tipos: ["Navidad", "navideño", "invierno", "nieve", "copos de nieve", "chocolate", "drip cake", "blanco", "azul", "redondo"],
    imagen: "./catalogo/pastel-047-choconavidad.png",
    descripcion: "Baño de chocolate que cae por los lados, con copos de nieve blancos y chispas azules."
  },
  {
    publicar: true,
    numero: "048",
    nombre: "Chocolate navideño con frutos rojos",
    tipos: ["Navidad", "navideño", "invierno", "chocolate", "frutos rojos", "copos de nieve", "rosetones", "rojo", "verde", "redondo"],
    imagen: "./catalogo/pastel-048-choconavidad.png",
    descripcion: "Rosetones de chocolate con copos blancos, frutos rojos y hojas verdes."
  },
  {
    publicar: true,
    numero: "049",
    nombre: "Rodolfo el reno entre pinos",
    tipos: ["Navidad", "navideño", "posada", "infantil", "escolar", "Rodolfo", "reno", "pinos", "rojo", "verde", "blanco", "rectangular"],
    imagen: "./catalogo/pastel-049-reno.png",
    descripcion: "Reno de nariz roja entre dos pinos nevados, con un mensaje de Feliz Navidad al frente."
  },
  {
    publicar: true,
    numero: "050",
    nombre: "Pastel rectangular con foto y esferas plateadas",
    tipos: ["cumpleaños", "adolescente", "hombre", "foto", "fotografía", "personalizado", "azul", "blanco", "dorado", "plateado", "rectangular"],
    imagen: "./catalogo/pastel-050-foto.png",
    descripcion: "Foto grande con marco ondulado azul, esferas de espejo y felicitación en dorado."
  },
  {
    publicar: true,
    numero: "051",
    nombre: "Flores amarillas y enredaderas",
    tipos: ["cumpleaños", "mujer", "flores", "floral", "jardín", "plantas", "hojas", "enredaderas", "amarillo", "verde", "rojo", "blanco", "redondo"],
    imagen: "./catalogo/pastel-051-plantas.png",
    descripcion: "Flores amarillas sobre una cubierta blanca con guías de hojas verdes y flores rojas a los lados."
  },
  {
    publicar: true,
    numero: "052",
    nombre: "Revelación con rosas blancas",
    tipos: ["revelación de género", "revelación de sexo", "baby shower", "bebé", "niño", "niña", "flores", "rosas blancas", "blanco", "verde", "elegante", "redondo"],
    imagen: "./catalogo/pastel-052-blancorevelacion.png",
    descripcion: "Corona de rosas blancas y pequeños detalles verdes alrededor de un mensaje en letras negras."
  },
  {
    publicar: true,
    numero: "053",
    nombre: "Rosas y olanes estilo vintage",
    tipos: ["cumpleaños", "mujer", "niña", "vintage", "clásico", "flores", "rosas", "rosa", "blanco", "olanes", "personalizado", "Romina", "redondo"],
    imagen: "./catalogo/pastel-053-flores.png",
    descripcion: "Rosas de betún, hojas verdes y guirnaldas de olanes rosas con detalles dorados."
  },
  {
    publicar: true,
    numero: "054",
    nombre: "Clásico Nacional en la cancha",
    tipos: ["cumpleaños", "fútbol", "deportes", "Chivas", "Guadalajara", "América", "Clásico Nacional", "cancha", "equipos", "niño", "hombre", "Ángel", "verde", "rectangular"],
    imagen: "./catalogo/pastel-054-futbol.png",
    descripcion: "Cancha de fútbol con los escudos del América y las Chivas, costados con los colores de ambos equipos y felicitación al frente."
  },
  {
    publicar: true,
    numero: "055",
    nombre: "Flores rosas y letrero dorado",
    tipos: ["cumpleaños", "mujer", "flores", "floral", "rosa", "fucsia", "blanco", "dorado", "Mary", "topper", "redondo"],
    imagen: "./catalogo/pastel-055-flores.png",
    descripcion: "Flores de betún en dos tonos de rosa, hojas verdes y un letrero ovalado con el nombre de la festejada."
  },
  {
    publicar: true,
    numero: "056",
    nombre: "XV años con mariposas y rosas azules",
    tipos: ["XV años", "15 años", "quinceañera", "adolescente", "mujer", "tres pisos", "mariposas", "corona", "azul rey", "blanco", "plateado", "rosetones", "elegante", "redondo"],
    imagen: "./catalogo/pastel-056-xvazul.png",
    descripcion: "Tres pisos con rosetones azul rey en la base, mariposas tornasol y una corona plateada junto al número 15."
  },
  {
    publicar: true,
    numero: "057",
    nombre: "90 años con rosas blancas y doradas",
    tipos: ["cumpleaños", "90 años", "adulto", "mujer", "abuela", "flores", "rosas blancas", "dorado", "elegante", "rectangular"],
    imagen: "./catalogo/pastel-057-floresdoradas.png",
    descripcion: "Rosas blancas con bordes dorados y hojas brillantes enmarcan una dedicatoria de 90 años."
  },
  {
    publicar: true,
    numero: "058",
    nombre: "Rosas y flores para mamá",
    tipos: ["Día de las Madres", "10 de mayo", "mamá", "mami", "mujer", "cumpleaños", "flores", "rosas", "rosa", "dorado", "rectangular"],
    imagen: "./catalogo/pastel-058-flores.png",
    descripcion: "Cuatro rosas en las esquinas, flores pequeñas y hojas doradas alrededor del mensaje «Felicidades Mami»."
  },
  {
    publicar: true,
    numero: "059",
    nombre: "Ramo de rosas con moños",
    tipos: ["Día de las Madres", "10 de mayo", "mamá", "mujer", "ramo", "rosas", "flores", "moños", "listones", "rosa", "blanco", "redondo"],
    imagen: "./catalogo/pastel-059-ramo.png",
    descripcion: "Ramo de rosas de betún con tallos verdes, borde rosa y moños de listón para celebrar el Día de las Madres."
  },
  {
    publicar: true,
    numero: "060",
    nombre: "Lirios rosas y perlas",
    tipos: ["flores", "lirios", "azucenas", "perlas", "rosa pastel", "blanco", "elegante", "mujer", "cumpleaños", "redondo"],
    imagen: "./catalogo/pastel-060-flores.png",
    descripcion: "Pastel alto en rosa suave con dos lirios en extremos opuestos, bordes blancos y grupos de perlitas."
  },
  {
    publicar: true,
    numero: "061",
    nombre: "Goku y Shenlong con cupcakes",
    tipos: ["cumpleaños", "infantil", "niño", "adolescente", "anime", "Dragon Ball Z", "Goku", "Shenlong", "Shenron", "dragón", "esferas del dragón", "cupcakes", "azul", "verde", "redondo"],
    imagen: "./catalogo/pastel-061-goku.png",
    descripcion: "Goku sobre una nube amarilla y un dragón verde que rodea el pastel, acompañado de cupcakes con estrellas."
  },
  {
    publicar: true,
    numero: "062",
    nombre: "Cruz dorada en dos pisos",
    tipos: ["bautizo", "primera comunión", "religioso", "niña", "cruz", "dorado", "rosa", "azul pastel", "blanco", "dos pisos", "redondo"],
    imagen: "./catalogo/pastel-062-cruz.png",
    descripcion: "Dos pisos blancos con pinceladas rosas y celestes, cruz dorada y nombre personalizado en la base."
  },
  {
    publicar: true,
    numero: "063",
    nombre: "Primera comunión con uvas y espigas",
    tipos: ["primera comunión", "religioso", "uvas", "trigo", "espigas", "flores", "rosas", "rosa", "blanco", "verde", "rectangular"],
    imagen: "./catalogo/pastel-063-primeracomunion.png",
    descripcion: "Un arco de uvas verdes, espigas y flores rodea la frase «Nuestra Primera Comunión» sobre un fondo blanco con vetas rosas."
  },
  {
    publicar: true,
    numero: "064",
    nombre: "Corazón de rosas rojas",
    tipos: ["amor", "aniversario", "San Valentín", "14 de febrero", "pareja", "romántico", "corazón", "rosas rojas", "flores", "rojo", "blanco", "te amo"],
    imagen: "./catalogo/pastel-064-rosascorazon.png",
    descripcion: "Pastel en forma de corazón con un borde de rosas rojas, hojas verdes y dedicatoria en letras doradas."
  },
  {
    publicar: true,
    numero: "065",
    nombre: "Bautizo con mariposas doradas",
    tipos: ["bautizo", "bebé", "niña", "mariposas", "flores", "rosetones", "azul", "blanco", "dorado", "rectangular"],
    imagen: "./catalogo/pastel-065-mariposas.png",
    descripcion: "Una franja diagonal de rosetones blancos, azules y dorados con mariposas sobre el pastel de bautizo."
  },
  {
    publicar: true,
    numero: "066",
    nombre: "Gatito con fresas",
    tipos: ["cumpleaños", "infantil", "niña", "adolescente", "gato", "gatito", "gatita", "kawaii", "animales", "fresas", "blanco", "rosa", "redondo"],
    imagen: "./catalogo/pastel-066-gato.png",
    descripcion: "Carita de gato con ojos cerrados, bigotes y orejitas rosas, con rebanadas de fresa en los costados."
  },
  {
    publicar: true,
    numero: "067",
    nombre: "Dos pisos blancos con textura de pétalos",
    tipos: ["boda", "aniversario", "primera comunión", "dos pisos", "blanco", "sencillo", "minimalista", "elegante", "texturizado", "pétalos", "redondo"],
    imagen: "./catalogo/pastel-067-texturizado.png",
    descripcion: "Dos pisos de betún blanco con hileras de pétalos en relieve y bordes de pequeñas flores."
  },
  {
    publicar: true,
    numero: "068",
    nombre: "Gallina de granja",
    tipos: ["cumpleaños", "infantil", "granja", "animales", "gallina", "gallo", "pollo", "aves", "blanco", "rojo", "redondo"],
    imagen: "./catalogo/pastel-068-gallina.png",
    descripcion: "Gallina con cresta roja, pico amarillo y cola de colores sobre un cuerpo redondeado con plumas de betún blanco."
  },
  {
    publicar: true,
    numero: "069",
    nombre: "Ositos para revelación de género",
    tipos: ["revelación de género", "revelación de sexo", "baby shower", "bebé", "niño o niña", "boy or girl", "ositos", "globos", "nubes", "rosa", "azul", "redondo"],
    imagen: "./catalogo/pastel-069-revelacionositos.png",
    descripcion: "Dos ositos con globos sobre nubes blancas y franjas azul y rosa con la pregunta «Boy or Girl» en dorado."
  },
  {
    publicar: true,
    numero: "070",
    nombre: "Flork fabulosa con coleta",
    tipos: ["cumpleaños", "mujer", "adolescente", "Flork", "meme", "divertido", "gracioso", "humor", "fabulosa", "rosa", "flores", "redondo"],
    imagen: "./catalogo/pastel-070-flork.png",
    descripcion: "Flork con coleta y mejillas rosas entre margaritas, con la frase «Un año más y me siento fabulosa»."
  },
  {
    publicar: true,
    numero: "071",
    nombre: "Lirio lavanda con perlitas",
    tipos: ["cumpleaños", "mujer", "flores", "lirio", "azucena", "lavanda", "lila", "morado", "violeta", "blanco", "perlas", "elegante", "redondo"],
    imagen: "./catalogo/pastel-071-lirio.png",
    descripcion: "Un lirio grande en tonos lavanda sobre fondo blanco, con flores pequeñas, perlas y un borde de betún lila."
  },
  {
    publicar: true,
    numero: "072",
    nombre: "Carita feliz con fresas y velas",
    tipos: ["cumpleaños", "infantil", "niña", "carita feliz", "sonrisa", "kawaii", "fresas", "velas", "rosa", "blanco", "drip cake", "redondo"],
    imagen: "./catalogo/pastel-072-carita.png",
    descripcion: "Pastel rosa con una carita sonriente, cubierta blanca ondulada y fresas alrededor de las velas de colores."
  },
  {
    publicar: true,
    numero: "073",
    nombre: "Primer cumpleaños de Monsters Inc.",
    tipos: ["cumpleaños", "primer cumpleaños", "1 año", "niña", "bebé", "infantil", "Monsters Inc", "Monstruos S.A.", "Disney", "Pixar", "Boo", "Mike Wazowski", "Sulley", "Sullivan", "dos pisos", "lila", "verde", "Eliana", "redondo"],
    imagen: "./catalogo/pastel-073-monstersinc.png",
    descripcion: "Boo junto al número uno en el piso superior, con Mike y Sulley a los lados de la puerta y el nombre en letras de colores."
  },
  {
    publicar: true,
    numero: "074",
    nombre: "70 años con rosas y perlas doradas",
    tipos: ["cumpleaños", "70 años", "adulto", "mujer", "abuela", "flores", "rosas", "perlas", "rosa", "blanco", "dorado", "elegante", "rectangular"],
    imagen: "./catalogo/pastel-074-floresyperlitas.png",
    descripcion: "Rosas en una esquina y perlitas rosas y doradas sobre una cubierta blanca, con velas del número 70."
  },
  {
    publicar: true,
    numero: "075",
    nombre: "Torito de fleco y cuernos blancos",
    tipos: ["cumpleaños", "infantil", "animales", "granja", "toro", "torito", "vaquita", "vaca", "ganadería", "vaquero", "cuernos", "café", "marrón", "rosa", "redondo"],
    imagen: "./catalogo/pastel-075-toro.png",
    descripcion: "Torito de betún con fleco oscuro, cuernos blancos, orejas redondas y la lengua de fuera."
  },

];
