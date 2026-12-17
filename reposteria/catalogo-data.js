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

];
