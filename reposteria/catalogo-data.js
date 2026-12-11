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
];
