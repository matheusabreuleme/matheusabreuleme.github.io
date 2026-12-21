/* ==========================================================
   Portfólio · Matheus Leme
   1) Idioma PT/EN   2) Animações de entrada

   Como funciona a tradução:
   - O texto em português fica no próprio index.html.
   - Elementos com data-i18n="chave" recebem o texto de EN[chave] em inglês.
   - Atributos (alt, aria-label, content) usam data-i18n-attr="atributo:chave".
   - Para traduzir algo novo: adicione data-i18n no HTML e a chave aqui embaixo.
   ========================================================== */

const EN = {
  "meta.title": "Matheus Leme · Machine Learning, Data Science & AI",
  "meta.desc": "Matheus Leme: Machine Learning, Data Science and AI Engineering. I build ML models and LLM agents, from raw data to production, with Python, SQL and Claude.",

  "brand.kicker": "Machine Learning · AI",
  "nav.label": "Main navigation",
  "nav.projects": "Projects",
  "nav.about": "About",

  "hero.alt": "Photo of Matheus Leme",
  "hero.chip": "ML · Data Science · AI",
  "hero.lead": "I build machine learning models and LLM systems that solve real problems: from data extraction and preparation to evaluation and deployment. A chemical engineer by training with a postgraduate degree in Data Science and Big Data, I work with <em>Python, SQL and Claude</em>.",
  "hero.stat1": "years working with data and models in industry",
  "hero.stat2n": "ML",
  "hero.stat2": "sales forecasting and customer classification",
  "hero.stat3n": "LLMs",
  "hero.stat3": "agents built with Claude, measured with evals",
  "hero.cta": "View projects",

  "dia.aria": "Diagram of the customer support agent: an email arrives, passes security filters, is classified by Haiku, drafted by Sonnet, and Python decides whether to reply or escalate to a human.",
  "dia.head": "support agent · architecture",
  "dia.n1e": "input",
  "dia.n1": "Customer email → Gmail API",
  "dia.n2e": "security",
  "dia.n2": "Spam and prompt-injection filters",
  "dia.m1": "Classifies",
  "dia.m2": "Drafts",
  "dia.n3e": "deterministic rules",
  "dia.n3": "Python decides",
  "dia.o1e": "simple case",
  "dia.o1": "Replies on its own",
  "dia.o2e": "sensitive case",
  "dia.o2": "Escalates to a human",
  "dia.caption": "The models propose, Python decides. The path of every email in the featured project below.",

  "stack.title": "What I build with",
  "stack.sub": "From raw data to an evaluated model in production.",
  "stack.ml": "Regression · Classification · Clustering",
  "stack.llm": "LLMs &amp; Agents",
  "stack.eval": "Evaluation &amp; Evals",
  "stack.evalsub": "LLM evals · Metrics · Testing",
  "stack.fc": "Sales forecasting · Time series",
  "stack.data": "Data &amp; SQL",

  "work.kicker": "02 — Projects",
  "work.title": "What I've built",
  "work.sub": "Machine learning and applied AI projects, focused on what makes a model work outside the notebook: clean data, rigorous evaluation and auditable decisions.",

  "p1.badge": "Featured · open source",
  "p1.cat": "AI Engineering · LLM agent",
  "p1.desc": "An LLM agent that reads a Gmail inbox, classifies each request, checks a knowledge base and drafts the reply. It <strong>replies on its own</strong> or <strong>hands the case to a human</strong> when it's sensitive, such as a refund, a complaint or a prompt-injection attempt.",
  "p1.cta": "View code and documentation ↗",
  "p1.alt": "Ticket dashboard of the Harbor &amp; Pine support agent",
  "p1.h1t": "Deterministic guardrails",
  "p1.h1": "“The models propose, Python decides.” The LLMs classify and draft, but replying or escalating is decided by testable rules.",
  "p1.h2t": "Cost-aware model routing",
  "p1.h2": "Claude Haiku does fast, cheap triage; Claude Sonnet only steps in when there's a real chance of an automatic reply.",
  "p1.h3t": "Evaluated with evals",
  "p1.h3": "18 reference cases, including prompt injection, an angry customer and an email in German, validate every prompt or code change.",
  "p1.h4t": "Production engineering",
  "p1.h4": "FastAPI service, typed outputs with Pydantic AI, Supabase database, React dashboard and Docker deployment.",

  "soon.cat": "In progress",
  "soon.title": "Next project coming soon",
  "soon.desc": "New machine learning and AI projects on the way. Follow along on GitHub.",

  "about.kicker": "03 — About me",
  "about.quote": "I started in chemical engineering, modeling processes and variables. Today I apply the same thinking with machine learning: finding the signal in the noise and turning it into a model people can use to make decisions.",
  "about.p1": "In industry, I build sales forecasting and customer classification models on top of ETL pipelines that pull data from SAP, web scraping and APIs. Before that, I used machine learning to generate insights on large engineering projects. In personal projects, I build LLM systems like the agent above, always with evals and clear rules.",
  "about.p2": "My focus today is <em>Machine Learning Engineering, Data Science and AI Engineering</em>: taking models from the notebook to production, with measured quality. I speak Portuguese (native) and English (full professional).",
  "about.cta": "Let's talk on LinkedIn ↗",

  "path.exp": "Experience",
  "path.e1d": "Feb 2025 – present",
  "path.e1": "Sales forecasting and customer classification models for domestic and international markets. ETL pipelines from SAP, web scraping and APIs.",
  "path.e2d": "Jul 2023 – Feb 2025",
  "path.e2": "Machine learning to generate insights on large engineering projects. ETL with Python, SQL and EQuIS, and visualization in Power BI.",
  "path.e3d": "Jun 2022 – Jun 2023",
  "path.e3o": "MSD Animal Health",
  "path.e3": "Statistical analysis of pharmaceutical production data: analytical method validation, process validation and technology transfer.",
  "path.edu": "Education",
  "path.d1": "Postgraduate degree in Data Science and Big Data",
  "path.d2": "Data training program",
  "path.d3": "B.Sc. in Chemical Engineering",
  "path.d3o": "Federal University of Itajubá (UNIFEI)",
  "path.d3x": "Including an exchange at the Faculty of Engineering of the University of Porto (2020).",
  "path.certs": "Certifications",
  "path.c2": "Scikit-Learn: Regression, Classification and Clustering",
  "path.c3": "SQL for Data Analysis",
  "path.c4": "Computer Vision with OpenCV",

  "foot.blurb": "Machine learning, data science and applied AI. If you're building an ML, data or AI team, let's talk.",
  "foot.pages": "On this page",
  "foot.else": "Elsewhere",
  "foot.made": "Hand-built with HTML, CSS &amp; JavaScript · GitHub Pages"
};

/* ---------- Idioma ---------- */
(function () {
  const textEls = Array.from(document.querySelectorAll("[data-i18n]"));
  const attrEls = Array.from(document.querySelectorAll("[data-i18n-attr]"));

  // Guarda o português original que está no HTML.
  textEls.forEach(el => { el.dataset.i18nPt = el.innerHTML; });
  attrEls.forEach(el => {
    el._i18nPt = {};
    parseAttrs(el).forEach(([attr]) => { el._i18nPt[attr] = el.getAttribute(attr); });
  });

  function parseAttrs(el) {
    return el.dataset.i18nAttr.split(";").map(s => s.trim().split(":")).filter(p => p.length === 2);
  }

  function apply(lang) {
    const en = lang === "en";
    textEls.forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = en && key in EN ? EN[key] : el.dataset.i18nPt;
    });
    attrEls.forEach(el => {
      parseAttrs(el).forEach(([attr, key]) => {
        const value = en && key in EN ? decode(EN[key]) : el._i18nPt[attr];
        el.setAttribute(attr, value);
      });
    });
    document.documentElement.lang = en ? "en" : "pt-BR";
    document.querySelectorAll(".lang-switch button").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
  }

  // Converte entidades como &amp; para uso em atributos.
  function decode(html) {
    const t = document.createElement("textarea");
    t.innerHTML = html;
    return t.value;
  }

  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "en" || fromUrl === "pt") return fromUrl;
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "pt") return saved;
    } catch (e) { /* armazenamento indisponível */ }
    return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
  }

  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      apply(lang);
      try { localStorage.setItem("lang", lang); } catch (e) { /* ignora */ }
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    });
  });

  const lang = initialLang();
  if (lang !== "pt") apply(lang);
})();

/* ---------- Animações de entrada ---------- */
(function () {
  const els = document.querySelectorAll("[data-reveal]");
  if (!document.documentElement.classList.contains("js-reveal") || !("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach(el => io.observe(el));
})();
