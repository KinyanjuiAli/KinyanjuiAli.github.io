(() => {
  "use strict";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const navLinks = [...document.querySelectorAll(".navigation a")];
  const setActive = id => navLinks.forEach(link => {
    const active = link.dataset.section === id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  function updateNavigation() {
    const marker = scrollY + innerHeight * .38;
    const projects = document.getElementById("projects");
    const contact = document.getElementById("contact");
    setActive(marker >= contact.offsetTop ? "contact" : marker >= projects.offsetTop ? "projects" : "home");
  }
  let pending = false;
  addEventListener("scroll", () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(() => { updateNavigation(); pending = false; });
    }
  }, { passive: true });
  addEventListener("resize", updateNavigation);
  updateNavigation();
  document.getElementById("year").textContent = new Date().getFullYear();

  // The glyph field is decorative. Draw only while visible and stop for reduced motion.
  const canvas = document.getElementById("glitch");
  const ctx = canvas.getContext("2d");
  const glyphs = "0123456789ABCDEFλΣ∑<>[]{}+-=/";
  const colors = ["#5e4491", "#a476ff", "#8463c3", "#423057"];
  let cells = [], width = 0, height = 0, timer = 0, visible = true;
  const random = list => list[Math.floor(Math.random() * list.length)];
  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.font = "14px monospace";
    ctx.textBaseline = "top";
    cells.forEach(cell => {
      ctx.fillStyle = cell.color;
      ctx.fillText(cell.char, cell.x, cell.y);
    });
  }
  function resize() {
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    width = rect.width; height = rect.height;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cells = [];
    for (let y = 0; y < height; y += 19)
      for (let x = 0; x < width; x += 9)
        cells.push({ x, y, char: random(glyphs), color: random(colors) });
    draw();
  }
  function tick() {
    if (!visible || document.hidden || reducedMotion.matches || !cells.length) return;
    for (let i = 0; i < Math.max(1, cells.length * .025); i++) {
      const cell = random(cells);
      cell.char = random(glyphs); cell.color = random(colors);
    }
    draw();
  }
  function motion() {
    clearInterval(timer);
    if (visible && !document.hidden && !reducedMotion.matches) timer = setInterval(tick, 130);
  }
  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; motion(); }).observe(canvas);
  }
  document.addEventListener("visibilitychange", motion);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", motion);
  motion();

  const grid = document.getElementById("project-grid");
  const user = "KinyanjuiAli";
  const featured = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const artContent = {
    python: '<path d="M72 133 L116 104 152 116 198 68 236 87 288 40" fill="none" stroke="#b89bff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 145H292" stroke="#604784"/><circle cx="198" cy="68" r="6" fill="#e4d8ff"/>',
    sql: '<g fill="#a476ff" stroke="#cfb9ff" stroke-width="2"><ellipse cx="180" cy="57" rx="55" ry="16"/><path d="M125 57v27c0 21 110 21 110 0V57c0 21-110 21-110 0Z"/><path d="M125 85v26c0 21 110 21 110 0V85c0 21-110 21-110 0Z"/></g>',
    terminal: '<rect x="70" y="35" width="220" height="112" rx="9" fill="#15111e" stroke="#7656b2" stroke-width="2"/><path d="M70 58h220" stroke="#7656b2"/><g fill="#a476ff"><circle cx="83" cy="46" r="3"/><circle cx="94" cy="46" r="3"/><circle cx="105" cy="46" r="3"/></g><path d="m91 82 12 9-12 9m20 3h28" fill="none" stroke="#cfb9ff" stroke-width="4" stroke-linecap="round"/>',
    code: '<g fill="none" stroke="#b89bff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="m140 56-31 34 31 34m80-68 31 34-31 34m-27-78-26 89"/></g>',
    default: '<g fill="none" stroke="#b89bff" stroke-width="3"><rect x="121" y="43" width="118" height="94" rx="12"/><path d="m147 78-13 12 13 12m66-24 13 12-13 12m-22-32-22 40"/></g>'
  };
  function artwork(kind) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 360 180");
    svg.setAttribute("aria-hidden", "true");
    // All markup below is fixed locally. Repository data is inserted with textContent.
    svg.innerHTML = '<defs><pattern id="grid-' + kind + '" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#a476ff" stroke-opacity=".12"/></pattern></defs><rect width="360" height="180" fill="#191522"/><rect width="360" height="180" fill="url(#grid-' + kind + ')"/>' + (artContent[kind] || artContent.default);
    return svg;
  }
  function card(project) {
    const article = document.createElement("article"); article.className = "project-card";
    const art = document.createElement("div"); art.className = "project-art";
    const kind = Object.hasOwn(artContent, project.art) ? project.art : "default";
    art.append(artwork(kind));
    const info = document.createElement("div"); info.className = "card-info";
    const text = document.createElement("div");
    const title = document.createElement("h3"); title.textContent = project.name;
    const category = document.createElement("p"); category.textContent = project.category;
    text.append(title, category);
    const link = document.createElement("a");
    link.href = "https://github.com/" + user + "/" + encodeURIComponent(project.repo);
    link.target = "_blank"; link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "View " + project.name + " on GitHub"); link.textContent = "↗";
    info.append(text, link); article.append(art, info); return article;
  }
  featured.forEach(project => grid.append(card(project)));

  // New public repositories appear automatically. The curated cards remain available
  // if GitHub is offline, rate-limited, or blocked by the browser.
  async function discover() {
    if (!("fetch" in window) || !("AbortController" in window)) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch("https://api.github.com/users/" + user + "/repos?sort=created&direction=desc&per_page=100", { signal: controller.signal });
      if (!response.ok) return;
      const repos = await response.json();
      if (!Array.isArray(repos)) return;
      const known = new Set(featured.map(p => p.repo.toLowerCase()));
      known.add((user + ".github.io").toLowerCase()); known.add(user.toLowerCase());
      repos.filter(repo => repo && typeof repo.name === "string" && !repo.fork && !repo.archived && !repo.private && !known.has(repo.name.toLowerCase()))
        .slice(0, 8).forEach(repo => {
          known.add(repo.name.toLowerCase());
          grid.append(card({ name: repo.name.replace(/[_-]/g, " "), repo: repo.name, category: (repo.language || "GitHub") + " · Repository", art: "default" }));
        });
    } catch (_) {
      // Keep the curated list when discovery is unavailable.
    } finally { clearTimeout(timeout); }
  }
  discover();
})();
