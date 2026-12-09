# Cómo agregar fotografías al catálogo de M Repostería

1. Guarda las fotografías de los pasteles dentro de esta carpeta.
2. Usa nombres sencillos, en minúsculas y sin espacios. Ejemplo: `pastel-014-flores-rosas.jpg`.
3. Abre el archivo `reposteria/catalogo-data.js`.
4. Copia una de las fichas de ejemplo, cambia sus datos y escribe `publicar: true`.
5. Guarda, haz commit y push. La página generará automáticamente la tarjeta y los filtros.

La ruta escrita en la ficha debe comenzar con `./catalogo/`. Ejemplo:

```js
imagen: "./catalogo/pastel-014-flores-rosas.jpg"
```

Las instrucciones completas y varios ejemplos están comentados dentro de `catalogo-data.js`.
