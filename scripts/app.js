import { NOXERA_PIPELINE, PROFILE, PROJECTS } from "../data/profile.js";
import { initHeroScene } from "./scene3d.js";

const SVG_NS = "http://www.w3.org/2000/svg";

function createEl(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

function createCategoryIcon(category) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(SVG_NS, "path");
  if (category === "security") {
    path.setAttribute("d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z");
  } else if (category === "agentic") {
    path.setAttribute("d", "M12 2v6m0 8v6M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M2 12h6m8 0h6");
  } else if (category === "ai-ml") {
    path.setAttribute("d", "M3 17l6-6 4 4 8-8");
  } else {
    path.setAttribute("d", "M4 6h16M4 12h16M4 18h10");
  }
  svg.appendChild(path);
  return svg;
}

function renderFacts() {
  const strip = document.getElementById("facts-strip");
  if (!strip) return;
  strip.replaceChildren();
  for (const fact of PROFILE.quickFacts) {
    const wrap = document.createElement("div");
    wrap.appendChild(createEl("dt", "", fact.label));
    wrap.appendChild(createEl("dd", "", fact.value));
    strip.appendChild(wrap);
  }
}

function initDraggableWall(openModal) {
  const viewport = document.getElementById("wall-viewport");
  const stage = document.getElementById("wall-stage");
  const coordsEl = document.getElementById("wall-coords");
  if (!viewport || !stage) return;

  stage.replaceChildren();
  let movedDistance = 0;

  for (const project of PROJECTS) {
    const card = createEl("article", "wall-card");
    card.style.left = `${project.pos.x}px`;
    card.style.top = `${project.pos.y}px`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${project.title}`);

    const top = createEl("div", "wall-card-top");
    const iconBox = createEl("div", "wall-icon");
    iconBox.appendChild(createCategoryIcon(project.category));
    top.appendChild(iconBox);
    top.appendChild(createEl("span", "badge", project.badge));

    const title = createEl("h3", "", project.title);
    const summary = createEl("p", "", project.summary);

    const tags = createEl("div", "tag-row");
    for (const tech of project.stack.slice(0, 3)) {
      tags.appendChild(createEl("span", "tag", tech));
    }

    card.append(top, title, summary, tags);
    card.addEventListener("click", () => {
      if (movedDistance < 8) openModal(project, card);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(project, card);
      }
    });
    stage.appendChild(card);
  }

  let offsetX = -40;
  let offsetY = -10;
  let velX = 0;
  let velY = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;

  const clampPosition = () => {
    const minX = Math.min(0, viewport.clientWidth - stage.offsetWidth - 40);
    const minY = Math.min(0, viewport.clientHeight - stage.offsetHeight - 40);
    offsetX = Math.max(minX, Math.min(40, offsetX));
    offsetY = Math.max(minY, Math.min(40, offsetY));
  };

  const applyTransform = () => {
    clampPosition();
    stage.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    if (coordsEl) {
      coordsEl.textContent = `x: ${Math.round(-offsetX)} · y: ${Math.round(-offsetY)}`;
    }
  };
  applyTransform();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rafId = 0;
  const coast = () => {
    if (dragging || reducedMotion) return;
    if (Math.abs(velX) < 0.25 && Math.abs(velY) < 0.25) return;
    offsetX += velX;
    offsetY += velY;
    velX *= 0.92;
    velY *= 0.92;
    applyTransform();
    rafId = window.requestAnimationFrame(coast);
  };

  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true;
    movedDistance = 0;
    startX = e.clientX - offsetX;
    startY = e.clientY - offsetY;
    lastX = e.clientX;
    lastY = e.clientY;
    velX = 0;
    velY = 0;
    window.cancelAnimationFrame(rafId);
    viewport.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    movedDistance += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
    velX = e.clientX - lastX;
    velY = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    offsetX = e.clientX - startX;
    offsetY = e.clientY - startY;
    applyTransform();
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("is-dragging");
    coast();
  });

  const panBy = (dx, dy) => {
    offsetX += dx;
    offsetY += dy;
    applyTransform();
  };

  document.getElementById("pan-left")?.addEventListener("click", () => panBy(220, 0));
  document.getElementById("pan-right")?.addEventListener("click", () => panBy(-220, 0));
  document.getElementById("pan-up")?.addEventListener("click", () => panBy(0, 180));
  document.getElementById("pan-down")?.addEventListener("click", () => panBy(0, -180));
  document.getElementById("reset-wall")?.addEventListener("click", () => {
    offsetX = -40;
    offsetY = -10;
    velX = 0;
    velY = 0;
    applyTransform();
  });

  viewport.addEventListener("keydown", (e) => {
    if (e.target !== viewport) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); panBy(140, 0); }
    if (e.key === "ArrowRight") { e.preventDefault(); panBy(-140, 0); }
    if (e.key === "ArrowUp") { e.preventDefault(); panBy(0, 120); }
    if (e.key === "ArrowDown") { e.preventDefault(); panBy(0, -120); }
  });
}

function renderWorkGrid(filter, openModal) {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.replaceChildren();

  const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  for (const project of items) {
    const card = createEl("article", "work-card");

    const top = document.createElement("div");
    const meta = createEl("div", "wall-card-top");
    meta.appendChild(createEl("span", "badge", project.badge));
    meta.appendChild(createEl("span", "mono-hint", project.metrics));
    top.append(meta, createEl("h3", "", project.title), createEl("p", "", project.summary));

    const tags = createEl("div", "tag-row");
    for (const tech of project.stack) {
      tags.appendChild(createEl("span", "tag", tech));
    }

    const footer = createEl("div", "work-footer");
    const inspectBtn = createEl("button", "inspect-btn", "Inspect Build");
    inspectBtn.type = "button";
    inspectBtn.addEventListener("click", () => openModal(project, inspectBtn));

    const repoLink = createEl("a", "ext-link", "GitHub ↗");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";

    footer.append(inspectBtn, repoLink);
    card.append(top, tags, footer);
    grid.appendChild(card);
  }
}

function renderAboutAndPipeline() {
  const pipeline = document.getElementById("pipeline-list");
  if (pipeline) {
    pipeline.replaceChildren();
    for (const stage of NOXERA_PIPELINE) {
      const li = createEl("li", "pipeline-item");
      li.appendChild(createEl("span", "pipeline-num", stage.step));
      const body = document.createElement("div");
      body.appendChild(createEl("strong", "", stage.role));
      body.appendChild(createEl("span", "", stage.summary));
      li.appendChild(body);
      pipeline.appendChild(li);
    }
  }

  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.replaceChildren();
    for (const group of PROFILE.skills) {
      const card = createEl("div", "skill-card");
      card.appendChild(createEl("h3", "", group.group));
      const ul = document.createElement("ul");
      for (const item of group.items) {
        ul.appendChild(createEl("li", "", item));
      }
      card.appendChild(ul);
      skillsGrid.appendChild(card);
    }
  }

  const hl = document.getElementById("linkedin-headline-text");
  const ab = document.getElementById("linkedin-about-text");
  if (hl) hl.textContent = PROFILE.linkedinBio.headline;
  if (ab) ab.textContent = PROFILE.linkedinBio.about;
}

function setupModal() {
  const backdrop = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const badgeEl = document.getElementById("modal-badge");
  const titleEl = document.getElementById("modal-title");
  const summaryEl = document.getElementById("modal-summary");
  const highlightsEl = document.getElementById("modal-highlights");
  const stackEl = document.getElementById("modal-stack");
  const repoEl = document.getElementById("modal-repo-link");
  let lastTrigger = null;

  const closeModal = () => {
    if (!backdrop) return;
    backdrop.hidden = true;
    lastTrigger?.focus();
  };

  const openModal = (project, triggerEl) => {
    if (!backdrop) return;
    lastTrigger = triggerEl || null;
    badgeEl.textContent = `${project.badge} · ${project.year}`;
    titleEl.textContent = project.title;
    summaryEl.textContent = project.summary;

    highlightsEl.replaceChildren();
    for (const pt of project.highlights) {
      highlightsEl.appendChild(createEl("li", "", pt));
    }

    stackEl.replaceChildren();
    for (const tech of project.stack) {
      stackEl.appendChild(createEl("span", "tag", tech));
    }

    repoEl.href = project.repoUrl;
    backdrop.hidden = false;
    closeBtn.focus();
  };

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && !backdrop.hidden) closeModal();
  });

  return openModal;
}

function setupThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-label");
  if (!btn || !label) return;

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    btn.setAttribute("aria-pressed", String(next === "dark"));
    label.textContent = next === "dark" ? "Light" : "Dark";
  });
}

function setupCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-copy-target");
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(target.textContent || "");
        btn.textContent = "Copied!";
      } catch {
        btn.textContent = "Copied";
      }
      window.setTimeout(() => { btn.textContent = orig; }, 1600);
    });
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const scope = document.getElementById("projectScope").value;
    const msg = document.getElementById("senderMsg").value.trim();

    if (!name || !email || !msg) {
      status.textContent = "Please fill in your name, email, and a short message.";
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${scope} — ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\nScope: ${scope}\n\n${msg}`);
    status.textContent = `Opening email draft to ${PROFILE.email}...`;
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  });
}

function main() {
  renderFacts();
  renderAboutAndPipeline();
  const openModal = setupModal();
  initDraggableWall(openModal);
  renderWorkGrid("all", openModal);

  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderWorkGrid(btn.getAttribute("data-filter") || "all", openModal);
    });
  });

  setupThemeToggle();
  setupCopyButtons();
  setupContactForm();
  initHeroScene(document.getElementById("hero-canvas"));
}

main();
