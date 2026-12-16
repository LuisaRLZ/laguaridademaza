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
];
