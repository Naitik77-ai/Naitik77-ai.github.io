import { NOXERA_PIPELINE, PROFILE, PROJECTS } from "../data/profile.js";
import { initHeroScene } from "./scene3d.js";

const ARTIFACT_TABS = {
  profile: {
    label: "> profile.summary",
    text: PROFILE.summary,
    metrics: [
      ["Institution", "MRIIRS"],
      ["Degree", "BCA (AIML)"],
      ["Public Repos", "8 on GitHub"]
    ]
  },
  focus: {
    label: "> projects.focus",
    text: "Hands-on builds spanning hybrid BM25/TF-IDF RAG, Holt + MAD/Z-Score forecasting, DAG multi-agent orchestration, static security analysis, and 3D scam radar UI.",
    metrics: [
      ["AI & ML", "RAG · Forecasting"],
      ["Security", "SAST · Scam Radar"],
      ["Web & 3D", "Three.js · WCAG"]
    ]
  },
  noxera: {
    label: "> noxera.workflow",
    text: "Every project follows Noxera's five-agent pipeline: Design -> Architect -> Develop -> Validate & Secure -> Deploy, enforced by automated local and CI gates.",
    metrics: [
      ["Agents", "5 Specialized"],
      ["Local QA", "9 Mandatory Gates"],
      ["Release", "Fail-Closed CI"]
    ]
  }
};

function createEl(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

function renderArtifactTab(tabKey) {
  const panel = document.getElementById("artifact-panel");
  const data = ARTIFACT_TABS[tabKey];
  if (!panel || !data) return;

  panel.replaceChildren();
  panel.appendChild(createEl("p", "mono-label", data.label));
  panel.appendChild(createEl("p", "artifact-text", data.text));

  const dl = createEl("dl", "artifact-metrics");
  for (const [k, v] of data.metrics) {
    const wrap = document.createElement("div");
    wrap.appendChild(createEl("dt", "", k));
    wrap.appendChild(createEl("dd", "", v));
    dl.appendChild(wrap);
  }
  panel.appendChild(dl);
}

function renderProjects(filter, openModal) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.replaceChildren();

  const visible =
    filter === "all" ? PROJECTS : PROJECTS.filter((item) => item.category === filter);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (const project of visible) {
    const card = createEl("article", "project-card reveal is-visible");

    const topBlock = document.createElement("div");
    const metaRow = createEl("div", "project-top");
    metaRow.appendChild(createEl("span", "project-badge", project.badge));
    metaRow.appendChild(createEl("span", "mono-muted", project.metrics));
    topBlock.appendChild(metaRow);
    topBlock.appendChild(createEl("h3", "project-title", project.title));
    topBlock.appendChild(createEl("p", "project-summary", project.summary));
    card.appendChild(topBlock);

    const tags = createEl("div", "tag-row");
    for (const tech of project.stack) {
      tags.appendChild(createEl("span", "tag", tech));
    }
    card.appendChild(tags);

    const footer = createEl("div", "project-footer");
    const detailsBtn = createEl("button", "card-action", "Inspect Build");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", () => openModal(project, detailsBtn));
    footer.appendChild(detailsBtn);

    const repoLink = createEl("a", "card-link", "GitHub ↗");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    footer.appendChild(repoLink);

    card.appendChild(footer);

    if (!reducedMotion) {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    }

    grid.appendChild(card);
  }
}

function renderSkillsAndPipeline() {
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.replaceChildren();
    for (const group of PROFILE.skills) {
      const box = createEl("div", "skill-box");
      box.appendChild(createEl("h3", "", group.group));
      const ul = document.createElement("ul");
      for (const item of group.items) {
        ul.appendChild(createEl("li", "", item));
      }
      box.appendChild(ul);
      skillsGrid.appendChild(box);
    }
  }

  const pipelineGrid = document.getElementById("pipeline-grid");
  if (pipelineGrid) {
    pipelineGrid.replaceChildren();
    for (const stage of NOXERA_PIPELINE) {
      const li = createEl("li", "pipeline-step reveal");
      li.appendChild(createEl("span", "pipeline-num", stage.step));
      li.appendChild(createEl("h3", "", stage.role));
      li.appendChild(createEl("p", "", stage.summary));
      pipelineGrid.appendChild(li);
    }
  }

  const headlineEl = document.getElementById("linkedin-headline-text");
  const aboutEl = document.getElementById("linkedin-about-text");
  if (headlineEl) headlineEl.textContent = PROFILE.linkedinBio.headline;
  if (aboutEl) aboutEl.textContent = PROFILE.linkedinBio.about;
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
    if (lastTrigger) lastTrigger.focus();
  };

  const openModal = (project, triggerEl) => {
    if (!backdrop) return;
    lastTrigger = triggerEl || null;
    badgeEl.textContent = `${project.badge} · ${project.year}`;
    titleEl.textContent = project.title;
    summaryEl.textContent = project.summary;

    highlightsEl.replaceChildren();
    for (const point of project.highlights) {
      highlightsEl.appendChild(createEl("li", "", point));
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
  backdrop?.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop && !backdrop.hidden) {
      closeModal();
    }
  });

  return openModal;
}

function setupCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const targetId = button.getAttribute("data-copy-target");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;

      const originalText = button.textContent;
      try {
        await navigator.clipboard.writeText(targetEl.textContent || "");
        button.textContent = "Copied!";
      } catch {
        button.textContent = "Select & Copy";
      }
      window.setTimeout(() => {
        button.textContent = originalText;
      }, 1800);
    });
  });
}

function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function main() {
  renderArtifactTab("profile");
  renderSkillsAndPipeline();

  const openModal = setupModal();
  renderProjects("all", openModal);

  document.querySelectorAll(".prompt-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".prompt-tab").forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderArtifactTab(tab.getAttribute("data-tab") || "profile");
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((el) => el.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.getAttribute("data-filter") || "all", openModal);
    });
  });

  document.getElementById("open-linkedin-btn")?.addEventListener("click", () => {
    document.getElementById("linkedin-kit")?.scrollIntoView({ behavior: "smooth" });
  });

  setupCopyButtons();
  setupScrollReveal();
  initHeroScene(document.getElementById("hero-canvas"), document.getElementById("webgl-status"));
}

main();
