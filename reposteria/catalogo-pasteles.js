/*
  MOTOR DEL CATÁLOGO
  Este archivo crea las tarjetas, filtros, búsqueda y ventana de vista grande.
  Normalmente NO necesitas editarlo. Tus diseños viven en catalogo-data.js.
*/

(function () {
  "use strict";

  const TODOS = "todos";
  const catalogoOriginal = Array.isArray(window.CATALOGO_PASTELES)
    ? window.CATALOGO_PASTELES
    : [];

  // Solamente publicamos fichas marcadas con publicar: true.
  const catalogo = catalogoOriginal
    .filter((pastel) => pastel && pastel.publicar === true)
    .map((pastel) => ({
      numero: String(pastel.numero || "Sin número").trim(),
      nombre: String(pastel.nombre || "Diseño sin nombre").trim(),
      tipos: Array.isArray(pastel.tipos)
        ? pastel.tipos.map((tipo) => String(tipo).trim()).filter(Boolean)
        : [],
      imagen: String(pastel.imagen || "").trim(),
      descripcion: String(pastel.descripcion || "Diseño disponible como referencia.").trim()
    }));

  const searchInput = document.querySelector("#cake-search");
  const clearSearchButton = document.querySelector(".clear-search");
  const typeFilter = document.querySelector("#type-filter");
  const categoryChips = document.querySelector("#category-chips");
  const cakeGrid = document.querySelector("#cake-grid");
  const resultsCount = document.querySelector("#results-count");
  const emptyState = document.querySelector("#empty-state");
  const emptyTitle = document.querySelector("#empty-title");
  const emptyMessage = document.querySelector("#empty-message");
  const resetButton = document.querySelector("#reset-filters");
  const dialog = document.querySelector("#cake-dialog");

  let activeCategory = TODOS;

  // Quita acentos y convierte todo a minúsculas para que "niña" también
  // aparezca al buscar "nina", y "MARGARITAS" funcione igual que "margaritas".
  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function compareDesignNumbers(a, b) {
    return a.numero.localeCompare(a.numero, "es", {
      numeric: true,
      sensitivity: "base"
    });
  }

  function uniqueCategories() {
    const categories = new Map();

    catalogo.forEach((pastel) => {
      pastel.tipos.forEach((tipo) => {
        const key = normalizeText(tipo);
        if (key && !categories.has(key)) {
          categories.set(key, tipo);
        }
      });
    });

    return [...categories.entries()].sort((a, b) =>
      a[1].localeCompare(b[1], "es", { sensitivity: "base" })
    );
  }

  function createOption(value, label) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
  }

  function createChip(value, label, isActive) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-chip";
    button.dataset.category = value;
    button.textContent = label;
    button.setAttribute("aria-pressed", String(isActive));

    button.addEventListener("click", () => {
      activeCategory = value;
      typeFilter.value = value;
      updateActiveChips();
      renderCatalog();
    });

    return button;
  }

  function buildFilters() {
    const categories = uniqueCategories();

    categories.forEach(([value, label]) => {
      typeFilter.append(createOption(value, label));
    });

    categoryChips.append(createChip(TODOS, "Todos", true));
    categories.slice(0, 10).forEach(([value, label]) => {
      categoryChips.append(createChip(value, label, false));
    });

    // Si todavía no hay diseños publicados, escondemos filtros sin contenido.
    categoryChips.hidden = catalogo.length === 0;
    typeFilter.disabled = catalogo.length === 0;
    searchInput.disabled = catalogo.length === 0;
  }

  function updateActiveChips() {
    categoryChips.querySelectorAll(".category-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.category === activeCategory));
    });
  }

  function filteredCatalog() {
    const query = normalizeText(searchInput.value);

    return catalogo
      .filter((pastel) => {
        const searchHaystack = normalizeText([
          pastel.numero,
          pastel.nombre,
          pastel.descripcion,
          ...pastel.tipos
        ].join(" "));

        const matchesSearch = !query || searchHaystack.includes(query);
        const matchesCategory = activeCategory === TODOS || pastel.tipos.some(
          (tipo) => normalizeText(tipo) === activeCategory
        );

        return matchesSearch && matchesCategory;
      })
      .sort(compareDesignNumbers);
  }

  function createImage(pastel, className) {
    const wrapper = document.createElement("div");
    wrapper.className = className;

    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.innerHTML = `<span>✿</span><strong>${pastel.numero}</strong>`;

    if (!pastel.imagen) {
      wrapper.append(fallback);
      return wrapper;
    }

    const image = document.createElement("img");
    image.src = pastel.imagen;
    image.alt = `${pastel.nombre}, diseño ${pastel.numero}`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => image.replaceWith(fallback));
    wrapper.append(image);

    return wrapper;
  }

  function whatsappUrl(pastel) {
    const message = `Hola, quisiera información sobre el diseño ${pastel.numero}: ${pastel.nombre}.`;
    return `https://wa.me/523313981078?text=${encodeURIComponent(message)}`;
  }

  function createCard(pastel) {
    const article = document.createElement("article");
    article.className = "cake-card";

    const previewButton = document.createElement("button");
    previewButton.type = "button";
    previewButton.className = "cake-card__preview";
    previewButton.setAttribute("aria-label", `Ver diseño ${pastel.numero}: ${pastel.nombre}`);
    previewButton.append(createImage(pastel, "cake-card__image"));
    previewButton.addEventListener("click", () => openDialog(pastel));

    const copy = document.createElement("div");
    copy.className = "cake-card__copy";

    const number = document.createElement("span");
    number.className = "cake-card__number";
    number.textContent = `Diseño ${pastel.numero}`;

    const title = document.createElement("h3");
    title.textContent = pastel.nombre;

    const description = document.createElement("p");
    description.textContent = pastel.descripcion;

    const tags = document.createElement("div");
    tags.className = "cake-card__tags";
    pastel.tipos.slice(0, 4).forEach((tipo) => {
      const tag = document.createElement("span");
      tag.textContent = tipo;
      tags.append(tag);
    });

    const footer = document.createElement("div");
    footer.className = "cake-card__footer";

    const viewButton = document.createElement("button");
    viewButton.type = "button";
    viewButton.textContent = "Ver grande";
    viewButton.addEventListener("click", () => openDialog(pastel));

    const whatsapp = document.createElement("a");
    whatsapp.href = whatsappUrl(pastel);
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener";
    whatsapp.textContent = "Preguntar →";

    footer.append(viewButton, whatsapp);
    copy.append(number, title, description, tags, footer);
    article.append(previewButton, copy);

    return article;
  }

  function renderCatalog() {
    const results = filteredCatalog();
    const hasFilters = Boolean(searchInput.value.trim()) || activeCategory !== TODOS;

    cakeGrid.replaceChildren(...results.map(createCard));
    cakeGrid.hidden = results.length === 0;
    emptyState.hidden = results.length !== 0;
    clearSearchButton.hidden = !searchInput.value;

    if (catalogo.length === 0) {
      resultsCount.textContent = "Catálogo en preparación";
      emptyTitle.textContent = "Todavía estamos subiendo diseños";
      emptyMessage.textContent = "Nuestro catálogo se está llenando de azúcar y fotografías. Mientras tanto, puedes escribirnos y contarnos qué pastel estás buscando.";
      resetButton.hidden = true;
      return;
    }

    resultsCount.textContent = results.length === 1
      ? "1 diseño encontrado"
      : `${results.length} diseños encontrados`;

    if (results.length === 0) {
      emptyTitle.textContent = "Ese pastel se escondió muy bien";
      emptyMessage.textContent = "No encontramos diseños con esas palabras o filtros. Prueba una búsqueda más general o muéstralos todos.";
      resetButton.hidden = !hasFilters;
    }
  }

  function resetFilters() {
    searchInput.value = "";
    activeCategory = TODOS;
    typeFilter.value = TODOS;
    updateActiveChips();
    renderCatalog();
    searchInput.focus();
  }

  function openDialog(pastel) {
    const dialogImage = document.querySelector("#dialog-image");
    const dialogNumber = document.querySelector("#dialog-number");
    const dialogTitle = document.querySelector("#dialog-title");
    const dialogDescription = document.querySelector("#dialog-description");
    const dialogTags = document.querySelector("#dialog-tags");
    const dialogWhatsapp = document.querySelector("#dialog-whatsapp");

    dialogImage.replaceChildren(createImage(pastel, "cake-dialog__image-inner"));
    dialogNumber.textContent = `Diseño ${pastel.numero}`;
    dialogTitle.textContent = pastel.nombre;
    dialogDescription.textContent = pastel.descripcion;
    dialogTags.replaceChildren();

    pastel.tipos.forEach((tipo) => {
      const tag = document.createElement("span");
      tag.textContent = tipo;
      dialogTags.append(tag);
    });

    dialogWhatsapp.href = whatsappUrl(pastel);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  searchInput.addEventListener("input", renderCatalog);

  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    renderCatalog();
    searchInput.focus();
  });

  typeFilter.addEventListener("change", () => {
    activeCategory = typeFilter.value;
    updateActiveChips();
    renderCatalog();
  });

  resetButton.addEventListener("click", resetFilters);

  document.querySelector(".cake-dialog__close").addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  const menuButton = document.querySelector(".menu-button");
  const navigation = document.querySelector(".main-nav");

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("main-nav--open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("main-nav--open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelector("#current-year").textContent = new Date().getFullYear();

  buildFilters();
  renderCatalog();
}());
