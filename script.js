const projects = [
  {
    slug: "class-under-control",
    title: "Class Under Control",
    subtitle: "TFG | Simulador 3D de gestión del aula en Unity",
    summary:
      "Simulador de gestión del aula en primera persona desarrollado en Unity. El jugador reparte su atención entre la asistencia, los incidentes de los alumnos y varias actividades bajo presión de tiempo; la nota media refleja cómo evoluciona la clase.",
    role: "Diseñador y programador",
    stack: ["Unity", "C#", "Behavior Trees", "Voice Recognition", "HDRP"],
    challenge:
      "Unir la IA de los alumnos, los puzles de la pizarra, la asistencia por reconocimiento de voz y un aula reactiva en un ciclo jugable donde cada distracción afecta a la nota media de la clase.",
    tags: ["3d"],
    cover: "assets/images/projects/class-under-control-cover-v2.svg",
    repo: "https://github.com/Jaivaan/Class-Under-Control-Demo",
    demos: [
      { label: "Demo principal", url: "https://youtu.be/gi_BQMt8HDM" }
    ],
    docs: [
      { label: "Memoria del TFG", url: "docs/class-under-control/class-under-control-tfg.pdf" }
    ]
  },
  {
    slug: "forsoftware",
    title: "Forsoftware",
    subtitle: "Juego 3D en Unity | Equipo de 3",
    summary:
      "Juego 3D en Unity creado en equipo de tres personas. El jugador recorre una mazmorra medieval, lucha contra enemigos y busca la salida.",
    role: "Game Director, Game Programmer",
    stack: ["Unity", "C#", "3D", "Gameplay Programming"],
    challenge:
      "Coordinar combate y progresion en dungeon en un desarrollo colaborativo de equipo pequeno.",
    tags: ["3d"],
    cover: "assets/images/projects/forsoftware-cover.webp",
    repo: "https://github.com/DeustoDevi2024/proyecto-forsoftware/tree/main",
    demos: [
      { label: "Demo principal", url: "https://youtu.be/rp2izW0j-eI" }
    ],
    docs: []
  },
  {
    slug: "psychodeustic",
    title: "PsychoDeustic",
    subtitle: "Juego VR de cartas y engano",
    summary:
      "Juego de realidad virtual en Unity basado en el juego de cartas del mentiroso, enfocado en tension psicologica e interaccion directa.",
    role: "Game Director, Game Programmer",
    stack: ["Unity", "C#", "VR", "XR Interaction"],
    challenge:
      "Trasladar mecanicas de farol y lectura del rival a una experiencia inmersiva en VR.",
    tags: ["vr"],
    cover: "assets/images/projects/psycho-deustic-cover.webp",
    repo: "https://github.com/Jaivaan/Bugisoft",
    demos: [
      { label: "Demo principal", url: "https://youtu.be/zlWJ6X7iP1Q" }
    ],
    docs: [
      { label: "Documento de diseno", url: "docs/psycho-deustic/psycho-deustic.pdf" }
    ]
  },
  {
    slug: "aimlab-agent",
    title: "Aimlab-Agent",
    subtitle: "Agente ML entrenado en Unity",
    summary:
      "Agente entrenado en Unity con machine learning para apuntar y disparar automaticamente a enemigos.",
    role: "Programmer",
    stack: ["Unity", "C#", "Machine Learning", "AI Agents"],
    challenge:
      "Entrenamiento incremental del agente para mejorar precision y tiempo de respuesta.",
    tags: ["ml", "3d"],
    cover: "assets/images/projects/aimlab-agent-cover.webp",
    repo: "https://github.com/Jaivaan/Aimlab-Agent",
    demos: [
      { label: "Inicio", url: "https://youtu.be/vyn6xwV8Jjw" },
      { label: "Medio", url: "https://youtu.be/InsJehn1jKs" },
      { label: "Final", url: "https://youtu.be/5Dpy6WD6Ld0" }
    ],
    docs: []
  },
  {
    slug: "deep-extraction-inc",
    title: "Deep Extraction Inc",
    subtitle: "Juego 3D Co-op | Equipo de 25",
    summary:
      "Videojuego 3D en Unity desarrollado durante Erasmus en Holanda con un equipo internacional de 25 estudiantes.",
    role: "Programmer",
    stack: ["Unity", "C#", "Co-op", "3D", "Team Production"],
    challenge:
      "Coordinar produccion y diseno en un equipo grande, con foco en cooperacion y navegacion submarina.",
    tags: ["3d", "coop"],
    cover: "assets/images/projects/deep-extraction-inc-cover.webp",
    repo: "https://github.com/AIM-GAME-GPRO-sep25/deep-extraction-inc",
    steam: "https://store.steampowered.com/app/4246870/Deep_Extraction_Inc/",
    demos: [
      { label: "Steam", url: "https://store.steampowered.com/app/4246870/Deep_Extraction_Inc/" }
    ],
    docs: [
      { label: "HCD", url: "docs/deep-extraction-inc/hcd-deep-extraction-inc.pdf" },
      {
        label: "Level Design",
        url: "docs/deep-extraction-inc/level-design-deep-extraction-inc.docx"
      },
      { label: "Story Document", url: "docs/deep-extraction-inc/story-deep-extraction-inc.pdf" }
    ]
  }
];

const state = {
  filter: "all",
  search: ""
};

const THEME_STORAGE_KEY = "portfolio-theme";
const grid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter");
const heroStats = document.getElementById("heroStats");
const dialog = document.getElementById("projectDialog");
const dialogContent = document.getElementById("dialogContent");
const closeDialogButton = document.getElementById("closeDialog");
const themeToggleButton = document.getElementById("themeToggle");
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getStoredTheme() {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }
  return null;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (!themeToggleButton) {
    return;
  }

  const isDark = theme === "dark";
  themeToggleButton.textContent = isDark ? "Modo claro" : "Modo oscuro";
  themeToggleButton.setAttribute("aria-pressed", String(isDark));
  themeToggleButton.setAttribute(
    "aria-label",
    isDark ? "Activar modo claro" : "Activar modo oscuro"
  );
}

function setupThemeToggle() {
  if (!themeToggleButton) {
    return;
  }

  const storedTheme = getStoredTheme();
  const initialTheme = storedTheme || (systemThemeQuery.matches ? "dark" : "light");
  applyTheme(initialTheme);

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });

  const onSystemThemeChange = (event) => {
    if (getStoredTheme() !== null) {
      return;
    }
    applyTheme(event.matches ? "dark" : "light");
  };

  if (typeof systemThemeQuery.addEventListener === "function") {
    systemThemeQuery.addEventListener("change", onSystemThemeChange);
  } else if (typeof systemThemeQuery.addListener === "function") {
    systemThemeQuery.addListener(onSystemThemeChange);
  }
}

function renderStats() {
  const totalProjects = projects.length;
  const totalDemos = projects.reduce((acc, item) => acc + item.demos.length, 0);
  const totalDocs = projects.reduce((acc, item) => acc + item.docs.length, 0);

  heroStats.innerHTML = `
    <article>
      <strong>${totalProjects}</strong>
      <span>proyectos</span>
    </article>
    <article>
      <strong>${totalDemos}</strong>
      <span>demos</span>
    </article>
    <article>
      <strong>${totalDocs}</strong>
      <span>documentos</span>
    </article>
  `;
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getFilteredProjects() {
  const filterValue = state.filter;
  const searchValue = normalize(state.search);

  return projects.filter((project) => {
    const matchesFilter = filterValue === "all" || project.tags.includes(filterValue);
    const haystack = normalize(
      [
        project.title,
        project.subtitle,
        project.summary,
        project.role,
        project.stack.join(" ")
      ].join(" ")
    );
    const matchesSearch = searchValue.length === 0 || haystack.includes(searchValue);
    return matchesFilter && matchesSearch;
  });
}

function externalLink(url, label, isPrimary = false) {
  const cssClass = isPrimary ? "link-pill primary" : "link-pill";
  return `<a class="${cssClass}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function renderProjects() {
  const filtered = getFilteredProjects();

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = filtered
    .map((project) => {
      const primaryDemo = project.demos[0];
      const hasDocs = project.docs.length > 0;
      const docsCount = hasDocs ? `${project.docs.length} doc` : "Sin docs";
      const stackChips = project.stack.map((item) => `<span class="chip">${item}</span>`).join("");

      const links = [
        externalLink(primaryDemo.url, "Demo", true),
        externalLink(project.repo, "Repo")
      ];

      if (project.steam) {
        links.push(externalLink(project.steam, "Steam"));
      }

      if (hasDocs) {
        links.push(`<button class="detail-button" type="button" data-open="${project.slug}">Docs (${project.docs.length})</button>`);
      }

      links.push(`<button class="detail-button" type="button" data-open="${project.slug}">Ver detalle</button>`);

      return `
        <article class="project-card reveal">
          <img class="project-cover" src="${project.cover}" alt="Portada de ${project.title}" loading="lazy">
          <div class="project-body">
            <div class="project-head">
              <h3 class="project-title">${project.title}</h3>
              <span class="project-role">${project.role}</span>
            </div>
            <p class="project-summary">${project.summary}</p>
            <p class="project-row"><strong>Contexto:</strong> ${project.subtitle}</p>
            <p class="project-row"><strong>Reto:</strong> ${project.challenge}</p>
            <p class="project-row"><strong>Documentacion:</strong> ${docsCount}</p>
            <div class="chip-row">${stackChips}</div>
            <div class="link-row">${links.join("")}</div>
          </div>
        </article>
      `;
    })
    .join("");

  bindDetailButtons();
  runRevealObserver();
}

function getProjectBySlug(slug) {
  return projects.find((item) => item.slug === slug);
}

function makeLinkList(items) {
  if (!items.length) {
    return "<p>No disponible.</p>";
  }

  return `
    <div class="dialog-links">
      ${items
        .map(
          (item) =>
            `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
        )
        .join("")}
    </div>
  `;
}

function openProjectDialog(slug) {
  const project = getProjectBySlug(slug);
  if (!project) {
    return;
  }

  const details = `
    <h3 class="dialog-title">${project.title}</h3>
    <p class="dialog-subtitle">${project.subtitle}</p>
    <img class="dialog-cover" src="${project.cover}" alt="Portada de ${project.title}">

    <section class="dialog-section">
      <h4>Resumen</h4>
      <p>${project.summary}</p>
    </section>

    <section class="dialog-section">
      <h4>Mi rol</h4>
      <p>${project.role}</p>
    </section>

    <section class="dialog-section">
      <h4>Stack</h4>
      <div class="dialog-links">
        ${project.stack.map((item) => `<span class="chip">${item}</span>`).join("")}
      </div>
    </section>

    <section class="dialog-section">
      <h4>Reto resuelto</h4>
      <p>${project.challenge}</p>
    </section>

    <section class="dialog-section">
      <h4>Demos</h4>
      ${makeLinkList(project.demos)}
    </section>

    <section class="dialog-section">
      <h4>Repositorio</h4>
      ${makeLinkList([{ label: "Abrir GitHub", url: project.repo }])}
    </section>

    <section class="dialog-section">
      <h4>Documentacion</h4>
      ${makeLinkList(project.docs)}
    </section>
  `;

  dialogContent.innerHTML = details;
  dialog.showModal();
}

function bindDetailButtons() {
  const detailButtons = document.querySelectorAll("[data-open]");
  detailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openProjectDialog(button.dataset.open);
    });
  });
}

function setFilter(value) {
  state.filter = value;
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === value);
  });
  renderProjects();
}

function setupFilterEvents() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });
}

function setupSearchEvents() {
  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderProjects();
  });
}

function setupDialogEvents() {
  closeDialogButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const clickInDialog =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!clickInDialog) {
      dialog.close();
    }
  });
}

function runRevealObserver() {
  const revealNodes = document.querySelectorAll(".reveal:not(.revealed)");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

function init() {
  setupThemeToggle();
  renderStats();
  renderProjects();
  setupFilterEvents();
  setupSearchEvents();
  setupDialogEvents();
  runRevealObserver();
}

init();

