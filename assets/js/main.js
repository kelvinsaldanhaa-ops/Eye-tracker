const dataUrl = "data/site-data.json";
const iconMap = { target: "◎", eye: "◉", heart: "♡" };

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];
const el = (tag, className = "", html = "") => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html) node.innerHTML = html;
  return node;
};

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));

function mockupSvg() {
  return `
    <svg viewBox="0 0 560 430" role="img" aria-label="Ilustração de webcam rastreando olhos e cursor">
      <rect x="54" y="48" width="452" height="292" rx="28" fill="var(--surface)" stroke="var(--line)" />
      <rect x="84" y="78" width="392" height="220" rx="18" fill="var(--card)" stroke="var(--line)" />
      <circle cx="280" cy="116" r="22" fill="var(--secondary)" />
      <circle cx="288" cy="108" r="6" fill="#fff" />
      <path d="M156 214s40-54 124-54 124 54 124 54-40 54-124 54-124-54-124-54Z" fill="var(--bg)" stroke="var(--line)" stroke-width="3" />
      <circle cx="280" cy="214" r="34" fill="#2563eb" />
      <circle cx="292" cy="200" r="9" fill="#fff" />
      <path d="M378 278l52 76 14-34 36-5-78-48-8 42-16-31Z" fill="#0f172a" />
      <path d="M146 128c36-30 82-45 134-45s98 15 134 45M142 300c42 26 88 39 138 39s96-13 138-39" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 14" />
      <rect x="218" y="340" width="124" height="28" rx="14" fill="var(--line)" />
      <rect x="184" y="368" width="192" height="26" rx="13" fill="#2563eb" opacity=".22" />
    </svg>`;
}

function sectionShell(id, eyebrow, title, text) {
  const root = qs(`#${id}`);
  root.innerHTML = `<div class="container"><div class="section-head"><div class="eyebrow">${escapeHtml(eyebrow)}</div><h2>${escapeHtml(title)}</h2>${text ? `<p>${escapeHtml(text)}</p>` : ""}</div><div data-section-body></div></div>`;
  return qs("[data-section-body]", root);
}

function cardGrid(items, columns = 3, renderer) {
  return `<div class="grid grid-${columns}">${items.map(renderer).join("")}</div>`;
}

function downloadButton(download, label = "BAIXAR AGORA") {
  if (!download?.download_url) return `<span class="btn btn-primary btn-disabled" aria-disabled="true">${label}</span>`;
  return `<a class="btn btn-primary" href="${escapeHtml(download.download_url)}" download>${label}</a>`;
}

function render(data) {
  document.title = `${data.project.name} | Download oficial`;
  qs("[data-project-name]").textContent = data.project.shortName;
  const mainDownload = data.downloads[0] || {};

  qs("#inicio").innerHTML = `
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="eyebrow">${escapeHtml(data.hero.eyebrow)}</div>
        <h1>${escapeHtml(data.hero.title)}</h1>
        <p>${escapeHtml(data.hero.subtitle)}</p>
        <p>${escapeHtml(data.project.description)}</p>
        <div class="hero-actions">
          ${downloadButton(mainDownload, data.hero.primaryCta)}
          <a class="btn btn-secondary" href="#demonstracao">${escapeHtml(data.hero.secondaryCta)}</a>
        </div>
      </div>
      <div class="mockup">${mockupSvg()}</div>
    </div>`;

  sectionShell("sobre", "Sobre o projeto", "Tecnologia assistiva com propósito", "Uma visão rápida do problema, objetivo e impacto social.");
  qs("#sobre [data-section-body]").innerHTML = cardGrid(data.about, 3, (item) => `
    <article class="card"><div class="icon-pill">${iconMap[item.icon] || "•"}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`);

  sectionShell("demonstracao", "Demonstração", "Veja o software em ação", "Espaço preparado para vídeo, GIFs ou capturas reais.");
  qs("#demonstracao [data-section-body]").innerHTML = data.project.demoUrl
    ? `<div class="media-placeholder"><iframe title="Demonstração do projeto" src="${escapeHtml(data.project.demoUrl)}" loading="lazy" allowfullscreen></iframe></div>`
    : `<div class="media-placeholder"><div><h3>Demonstração em breve</h3><p>Substitua este bloco por um iframe do YouTube ou por uma mídia real no arquivo de dados.</p></div></div>`;

  sectionShell("funcionamento", "Como funciona", "Da webcam ao controle do computador", "O fluxo foi organizado para explicar a solução sem complexidade.");
  qs("#funcionamento [data-section-body]").innerHTML = `<div class="workflow">${data.workflow.map((step) => `<article class="card flow-step"><div class="icon-pill">✓</div><h3>${escapeHtml(step)}</h3></article>`).join("")}</div>`;

  sectionShell("resultados", "Resultados", "Métricas preparadas para validação", "Atualize os números quando a equipe concluir novos testes.");
  qs("#resultados [data-section-body]").innerHTML = cardGrid(data.stats, 4, (stat) => `<article class="card"><div class="stat-value">${escapeHtml(stat.value)}</div><h3>${escapeHtml(stat.label)}</h3><p>${escapeHtml(stat.note)}</p></article>`);

  sectionShell("desenvolvimento", "Desenvolvimento", "Evolução do projeto", "Linha do tempo preparada para versões, correções e próximos passos.");
  qs("#desenvolvimento [data-section-body]").innerHTML = `<div class="timeline">${data.timeline.map((item) => `<article class="timeline-item"><span class="badge">${escapeHtml(item.date)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join("")}</div>`;

  sectionShell("tecnologias", "Tecnologias", "Base técnica do software", "Bibliotecas e ferramentas usadas no projeto.");
  qs("#tecnologias [data-section-body]").innerHTML = cardGrid(data.technologies, 3, (tech) => `<article class="card"><div class="icon-pill">{ }</div><h3>${escapeHtml(tech.name)}</h3><p>${escapeHtml(tech.description)}</p></article>`);

  sectionShell("downloads", "Download oficial", "Baixe a versão mais recente", "O download é o foco principal deste portal. Quando o instalador estiver pronto, basta informar o link no arquivo de dados.");
  qs("#downloads [data-section-body]").innerHTML = data.downloads.map((d) => `
    <article class="card download-card">
      <div>
        <h3>${escapeHtml(d.name)}</h3>
        <div class="download-meta">
          <span class="badge">Versão ${escapeHtml(d.version)}</span>
          <span class="badge">${escapeHtml(d.status)}</span>
          <span class="badge">${escapeHtml(d.date)}</span>
          <span class="badge">${escapeHtml(d.size)}</span>
          <span class="badge">${escapeHtml(d.compatibility)}</span>
        </div>
        <ul class="release-notes">${d.releaseNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
      </div>
      <div>${downloadButton(d)}</div>
    </article>`).join("");

  sectionShell("instalacao", "Instalação e uso", "Aprenda a configurar em poucos passos", "Abaixo ficam o tutorial em vídeo e o passo a passo escrito.");
  qs("#instalacao [data-section-body]").innerHTML = `
    ${data.project.tutorialVideoUrl
      ? `<div class="media-placeholder"><iframe title="Tutorial de instalação" src="${escapeHtml(data.project.tutorialVideoUrl)}" loading="lazy" allowfullscreen></iframe></div>`
      : `<div class="media-placeholder"><div><h3>Tutorial em vídeo em breve</h3><p>Informe um link em tutorialVideoUrl no arquivo de dados para substituir este placeholder.</p></div></div>`}
    <div class="grid steps" style="margin-top:18px">${data.installation.map((step) => `<article class="card step"><span class="step-number" aria-hidden="true"></span><div><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.description)}</p></div><div class="thumb" role="img" aria-label="Imagem ilustrativa do passo"></div></article>`).join("")}</div>`;

  sectionShell("faq", "FAQ", "Dúvidas frequentes", "Respostas rápidas para quem quer baixar, instalar e testar o projeto.");
  qs("#faq [data-section-body]").innerHTML = `<div class="grid">${data.faq.map((item) => `<details class="card faq-item"><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join("")}</div>`;

  sectionShell("equipe", "Equipe", "Quem está construindo o projeto", "Edite integrantes, funções e descrições no arquivo de dados.");
  qs("#equipe [data-section-body]").innerHTML = cardGrid(data.team, 3, (member) => `<article class="card"><div class="team-photo">${escapeHtml(member.name.slice(0, 1))}</div><h3>${escapeHtml(member.name)}</h3><span class="badge">${escapeHtml(member.role)}</span><p>${escapeHtml(member.description)}</p></article>`);

  sectionShell("agradecimentos", "Agradecimentos", "Apoios e referências", "Reconhecimento a pessoas, instituições e materiais usados como base.");
  qs("#agradecimentos [data-section-body]").innerHTML = `<div class="grid grid-3">${data.acknowledgements.map((item) => `<article class="card"><h3>${escapeHtml(item)}</h3></article>`).join("")}${data.references.map((ref) => `<article class="card"><h3>${escapeHtml(ref.title)}</h3><a class="btn btn-secondary" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener">Abrir referência</a></article>`).join("")}</div>`;

  sectionShell("contato", "Contato", "Fale com a equipe", "Formulário visual sem envio real enquanto não houver backend.");
  qs("#contato [data-section-body]").innerHTML = `<form class="card contact-form" aria-label="Formulário de contato ilustrativo"><div class="field"><label for="name">Nome</label><input id="name" autocomplete="name"></div><div class="field"><label for="email">E-mail</label><input id="email" type="email" autocomplete="email"></div><div class="field"><label for="message">Mensagem</label><textarea id="message"></textarea></div><p>Formulário ilustrativo. Backend ainda não implementado.</p><button class="btn btn-primary" type="button">Enviar mensagem</button></form>`;

  qs("[data-footer]").innerHTML = `<div class="container footer-grid"><div><strong>${escapeHtml(data.project.name)}</strong><br>Versão atual ${escapeHtml(data.project.version)} · © ${escapeHtml(data.project.year)}. Todos os direitos reservados.</div><div><a href="${escapeHtml(data.contact.github)}" target="_blank" rel="noopener">GitHub</a> · <a href="mailto:${escapeHtml(data.contact.email)}">${escapeHtml(data.contact.email)}</a></div></div>`;

  qs("#structured-data").textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "name": data.project.name, "url": data.project.siteUrl, "email": data.project.email },
      { "@type": "Project", "name": data.project.name, "description": data.project.description, "url": data.project.siteUrl },
      { "@type": "SoftwareApplication", "name": data.project.shortName, "applicationCategory": "AccessibilityApplication", "operatingSystem": "Windows", "softwareVersion": data.project.version, "description": data.project.description }
    ]
  });
}

function initTheme() {
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = stored || (prefersDark ? "dark" : "light");
  qs("[data-theme-toggle]").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
}

function initNav() {
  const toggle = qs("[data-nav-toggle]");
  const links = qs("[data-nav-links]");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  qsa(".nav-links a").forEach((link) => link.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

async function boot() {
  initTheme();
  initNav();
  try {
    const response = await fetch(dataUrl);
    if (!response.ok) throw new Error("Não foi possível carregar data/site-data.json");
    render(await response.json());
  } catch (error) {
    qs("main").innerHTML = `<section class="section"><div class="container"><h1>Erro ao carregar o site</h1><p>${escapeHtml(error.message)}</p></div></section>`;
  }
}

boot();
