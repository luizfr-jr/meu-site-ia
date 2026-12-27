const CATEGORIES = [
    { id: "todas", label: "Todas" },
    { id: "pesquisa", label: "Pesquisa Acadêmica" },
    { id: "assistentes", label: "Assistentes & Agentes" },
    { id: "estudo", label: "Estudo & Anotações" },
    { id: "escrita", label: "Escrita & Idiomas" },
    { id: "dados", label: "Dados & Exatas" },
    { id: "visual", label: "Slides & Visual" }
];

const CATEGORY_LABELS = Object.fromEntries(
    CATEGORIES.map((category) => [category.id, category.label])
);

const TOOLS = [
    // --- Pesquisa Acadêmica ---
    {
        name: "SciSpace",
        category: "pesquisa",
        image: "./Img/scispace.jpg",
        url: "https://scispace.com/",
        description: "Leia PDFs científicos com copiloto de IA para explicar fórmulas, tabelas, metodologias e trechos complexos.",
        tags: ["artigos", "pdf", "leitura", "revisão", "ciência"]
    },
    {
        name: "Elicit",
        category: "pesquisa",
        image: "./Img/elicit.jpg",
        url: "https://elicit.com/",
        description: "Automatiza revisões sistemáticas de literatura, triagem de estudos e extração de dados em tabelas comparativas.",
        tags: ["revisão sistemática", "artigos", "extração", "evidências"]
    },
    {
        name: "Consensus",
        category: "pesquisa",
        image: "./Img/consensus.png",
        url: "https://consensus.app/",
        description: "Buscador científico baseado em evidências que mostra o grau de consenso entre estudos revisados por pares.",
        tags: ["artigos", "evidências", "consenso", "busca acadêmica"]
    },
    {
        name: "Semantic Scholar",
        category: "pesquisa",
        image: "./Img/semanticscholar.png",
        url: "https://www.semanticscholar.org/",
        description: "Buscador acadêmico de ciência aberta com resumos automáticos (TLDR), análise de citações e recomendação de artigos.",
        tags: ["artigos", "citações", "aberto", "literatura"]
    },
    {
        name: "Ai2 Asta",
        subtitle: "Antigos PaperFinder e ScholarQA",
        category: "pesquisa",
        image: "./Img/asta.png",
        url: "https://asta.allen.ai/",
        description: "Assistente científico do Allen Institute que encontra artigos por conceito e sintetiza relatórios com citações verificáveis.",
        tags: ["paperfinder", "scholarqa", "allen ai", "artigos", "relatórios", "síntese"],
        isNew: true
    },
    {
        name: "Scite.ai",
        category: "pesquisa",
        image: "./Img/scite.png",
        url: "https://scite.ai/",
        description: "Usa Smart Citations para mostrar o contexto de cada citação e se outros estudos confirmam ou contestam um artigo.",
        tags: ["citações", "verificação", "evidências", "revisão"],
        isNew: true
    },
    {
        name: "Undermind",
        category: "pesquisa",
        image: "./Img/undermind.png",
        url: "https://www.undermind.ai/",
        description: "Co-pesquisador de IA que conduz buscas iterativas e profundas na literatura científica muito além de palavras-chave.",
        tags: ["revisão de literatura", "busca profunda", "artigos"],
        isNew: true
    },
    {
        name: "Connected Papers",
        category: "pesquisa",
        image: "./Img/connectedpapers.png",
        url: "https://www.connectedpapers.com/",
        description: "Gera grafos visuais de artigos semelhantes, trabalhos predecessores e derivados a partir de um artigo-semente.",
        tags: ["grafo", "mapa de literatura", "bibliografia", "citações"],
        isNew: true
    },
    {
        name: "Anara",
        subtitle: "Antigo Unriddle",
        category: "pesquisa",
        image: "./Img/anara.png",
        url: "https://anara.com/",
        description: "Ambiente de pesquisa para ler PDFs, fazer perguntas ancoradas nas fontes e redigir textos com citações diretas.",
        tags: ["unriddle", "pdf", "citações", "leitura", "escrita"],
        isNew: true
    },
    {
        name: "ResearchRabbit",
        category: "pesquisa",
        image: "./Img/researchrabbit.png",
        url: "https://researchrabbitapp.com/home",
        description: "Explore redes de artigos, coautores e conexões científicas por meio de mapas visuais interativos.",
        tags: ["mapa", "autores", "citações", "literatura"]
    },
    {
        name: "Litmaps",
        category: "pesquisa",
        image: "./Img/litemaps.png",
        url: "https://www.litmaps.com/",
        description: "Descubra artigos conectados por mapas temporais de literatura e receba alertas de novas publicações da sua área.",
        tags: ["mapa de literatura", "alertas", "citações"]
    },
    {
        name: "Bohrium",
        category: "pesquisa",
        image: "./Img/bohrium.png",
        url: "https://www.bohrium.com/home",
        description: "Plataforma científica com IA que reúne busca de literatura, leitura assistida e recursos para pesquisa computacional.",
        tags: ["ciência", "pesquisa", "computação científica"]
    },
    {
        name: "STORM",
        category: "pesquisa",
        image: "./Img/storm.png",
        url: "https://storm.genie.stanford.edu/",
        description: "Ferramenta da Universidade de Stanford que pesquisa múltiplas fontes e gera artigos estruturados com referências.",
        tags: ["stanford", "síntese", "enciclopédia", "pesquisa"]
    },

    // --- Assistentes & Agentes ---
    {
        name: "ChatGPT",
        category: "assistentes",
        image: "./Img/chatgpt.jpg",
        url: "https://chatgpt.com/",
        description: "Assistente multimodal da OpenAI para tirar dúvidas, estudar conceitos passo a passo, programar e revisar textos.",
        tags: ["openai", "chatbot", "estudo", "redação", "código"]
    },
    {
        name: "Gemini",
        category: "assistentes",
        image: "./Img/gemini.png",
        url: "https://gemini.google.com/",
        description: "IA generativa do Google integrada ao Workspace, ótima para estudos, pesquisa profunda e análise multimodal.",
        tags: ["google", "workspace", "pesquisa profunda", "multimodal"]
    },
    {
        name: "Claude",
        category: "assistentes",
        image: "./Img/claude.png",
        url: "https://claude.ai/",
        description: "IA da Anthropic reconhecida pela clareza de escrita, análise crítica de documentos extensos e programação.",
        tags: ["anthropic", "escrita", "documentos", "código"]
    },
    {
        name: "Perplexity",
        category: "assistentes",
        image: "./Img/perplexity.png",
        url: "https://www.perplexity.ai/",
        description: "Motor de respostas com busca em tempo real na web, apresentando sínteses contextualizadas com fontes clicáveis.",
        tags: ["busca", "fontes", "pesquisa web", "referências"]
    },
    {
        name: "DeepSeek",
        category: "assistentes",
        image: "./Img/deepseek.png",
        url: "https://chat.deepseek.com/",
        description: "Modelo aberto de alto desempenho em raciocínio lógico, matemática e programação com acesso gratuito generoso.",
        tags: ["raciocínio", "matemática", "código", "open source"]
    },
    {
        name: "Microsoft Copilot",
        category: "assistentes",
        image: "./Img/copilot.jpg",
        url: "https://copilot.microsoft.com/",
        description: "Assistente da Microsoft com busca atualizada na web e integração ao ecossistema Office para produtividade.",
        tags: ["microsoft", "office", "produtividade", "chatbot"]
    },
    {
        name: "Qwen",
        category: "assistentes",
        image: "./Img/qwen.jpg",
        url: "https://chat.qwen.ai/",
        description: "Família de modelos da Alibaba forte em raciocínio, análise de arquivos, código e tarefas multilíngues.",
        tags: ["alibaba", "código", "raciocínio", "multilíngue"]
    },
    {
        name: "Manus",
        category: "assistentes",
        image: "./Img/manus.png",
        url: "https://manus.ai/",
        description: "Agente autônomo de IA capaz de planejar e executar pesquisas completas, relatórios, planilhas, sites e código.",
        tags: ["agente", "automação", "relatórios", "código"]
    },
    {
        name: "GenSpark",
        category: "assistentes",
        image: "./Img/genspark.png",
        url: "https://www.genspark.ai/",
        description: "Super agente de pesquisa e produtividade que gera páginas de síntese, apresentações, documentos e planilhas.",
        tags: ["agente", "slides", "pesquisa", "produtividade"]
    },
    {
        name: "Google AI Studio",
        category: "assistentes",
        image: "./Img/aistudio.png",
        url: "https://aistudio.google.com/",
        description: "Plataforma gratuita para testar modelos Gemini recentes com janela de contexto gigante e prototipar apps por prompt.",
        tags: ["google", "gemini", "contexto longo", "prototipagem", "código"],
        isNew: true
    },
    {
        name: "Kimi",
        category: "assistentes",
        image: "./Img/kimi.png",
        url: "https://www.kimi.com/",
        description: "Assistente com janela de contexto muito ampla, forte em raciocínio, leitura de PDFs longos e criação de slides.",
        tags: ["contexto longo", "raciocínio", "slides", "pdf"],
        isNew: true
    },
    {
        name: "Grok",
        category: "assistentes",
        image: "./Img/grok.png",
        url: "https://grok.com/",
        description: "IA multimodal da xAI com informações em tempo real e modo de voz natural, útil inclusive para praticar idiomas.",
        tags: ["xai", "voz", "idiomas", "tempo real"],
        isNew: true
    },

    // --- Estudo Ativo & Anotações ---
    {
        name: "Gemini Notebook",
        subtitle: "Antigo NotebookLM",
        category: "estudo",
        image: "./Img/gemininotebook.png",
        url: "https://notebook.google/",
        description: "Caderno inteligente do Google ancorado nos seus PDFs, aulas e vídeos, com mapas mentais e resumos em áudio.",
        tags: ["notebooklm", "google", "podcast", "resumo", "pdf", "anotações"]
    },
    {
        name: "Avidnote",
        category: "estudo",
        image: "./Img/images.png",
        url: "https://avidnote.com/",
        description: "Editor de anotações acadêmicas com apoio de IA para organizar fichamentos, leituras e rascunhos de pesquisa.",
        tags: ["anotações", "fichamento", "acadêmico"]
    },
    {
        name: "RemNote",
        category: "estudo",
        image: "./Img/remnote.png",
        url: "https://www.remnote.com/",
        description: "Combina anotações estruturadas com geração de flashcards por IA e algoritmo de repetição espaçada para provas.",
        tags: ["flashcards", "repetição espaçada", "memorização", "provas"],
        isNew: true
    },
    {
        name: "Knowt",
        category: "estudo",
        image: "./Img/knowt.png",
        url: "https://knowt.com/",
        description: "Transforma PDFs, slides e anotações de aula em flashcards, resumos estruturados e quizzes interativos automaticamente.",
        tags: ["flashcards", "quizzes", "revisão", "provas", "pdf"],
        isNew: true
    },
    {
        name: "TurboScribe",
        category: "estudo",
        image: "./Img/turboscribe.png",
        url: "https://turboscribe.ai/",
        description: "Transcreve aulas gravadas, seminários e entrevistas de pesquisa em texto com alta precisão em português.",
        tags: ["transcrição", "áudio", "aulas", "entrevistas", "português"],
        isNew: true
    },

    // --- Escrita & Idiomas ---
    {
        name: "DeepL",
        category: "escrita",
        image: "./Img/deepl.jpg",
        url: "https://www.deepl.com/pt-BR/translator",
        description: "Tradutor e assistente de escrita com fluência natural em dezenas de idiomas, excelente para artigos e resumos.",
        tags: ["tradução", "idiomas", "inglês", "escrita"]
    },
    {
        name: "Paperpal",
        category: "escrita",
        image: "./Img/paperpal.png",
        url: "https://paperpal.com/",
        description: "Revisor especializado em escrita científica para aprimorar gramática, paráfrase e clareza de manuscritos acadêmicos.",
        tags: ["escrita científica", "revisão", "inglês", "periódicos", "paráfrase"],
        isNew: true
    },
    {
        name: "Jenni AI",
        category: "escrita",
        image: "./Img/jenni.png",
        url: "https://jenni.ai/",
        description: "Editor de escrita acadêmica assistido por IA com autocompletar contextual e inserção integrada de citações.",
        tags: ["escrita acadêmica", "citações", "tcc", "artigos"],
        isNew: true
    },
    {
        name: "LanguageTool",
        category: "escrita",
        image: "./Img/languagetool.png",
        url: "https://languagetool.org/pt-BR",
        description: "Corretor gramatical e de estilo com IA e excelente suporte ao português do Brasil para revisar trabalhos e TCCs.",
        tags: ["português", "gramática", "ortografia", "revisão", "tcc"],
        isNew: true
    },

    // --- Dados & Exatas ---
    {
        name: "Julius AI",
        category: "dados",
        image: "./Img/julius.png",
        url: "https://julius.ai/",
        description: "Analisa planilhas e datasets, executa testes estatísticos e gera gráficos prontos usando linguagem natural.",
        tags: ["estatística", "dados", "planilhas", "gráficos", "python", "tcc"],
        isNew: true
    },
    {
        name: "Wolfram Alpha",
        category: "dados",
        image: "./Img/wolframalpha.png",
        url: "https://www.wolframalpha.com/",
        description: "Motor computacional de referência para cálculo, álgebra, física, química e estatística com resolução passo a passo.",
        tags: ["matemática", "cálculo", "física", "química", "equações"],
        isNew: true
    },

    // --- Apresentações & Visual ---
    {
        name: "Gamma",
        category: "visual",
        image: "./Img/gama.png",
        url: "https://gamma.app/",
        description: "Cria apresentações modernas, documentos e páginas interativas em segundos a partir de um roteiro ou tópico.",
        tags: ["slides", "apresentações", "seminários", "design"]
    },
    {
        name: "Presentations.AI",
        category: "visual",
        image: "./Img/presentation.png",
        url: "https://www.presentations.ai/",
        description: "Gera apresentações estruturadas e com acabamento profissional automaticamente para seminários e defesas.",
        tags: ["slides", "apresentações", "defesa", "seminários"]
    },
    {
        name: "Canva (Estúdio Mágico)",
        category: "visual",
        image: "./Img/canva.png",
        url: "https://www.canva.com/",
        description: "Plataforma de design com recursos de IA para criar slides, pôsteres científicos, infográficos e materiais didáticos.",
        tags: ["design", "pôster", "infográfico", "slides", "apresentações"],
        isNew: true
    },
    {
        name: "Napkin",
        category: "visual",
        image: "./Img/napkin.jpg",
        url: "https://app.napkin.ai/",
        description: "Transforma textos e explicações conceituais em diagramas, fluxogramas e gráficos visuais editáveis automaticamente.",
        tags: ["diagramas", "fluxogramas", "esquemas", "visual"]
    },
    {
        name: "Heurística",
        category: "visual",
        image: "./Img/heuristica.png",
        url: "https://www.heuristi.ca/",
        description: "Facilita a aprendizagem visual e a investigação de temas complexos por meio de mapas conceituais gerados por IA.",
        tags: ["mapas conceituais", "mapas mentais", "estudo visual"]
    },
    {
        name: "GitMind",
        category: "visual",
        image: "./Img/gitmind.png",
        url: "https://gitmind.com/app/recents",
        description: "Crie mapas mentais, fluxogramas e organogramas com apoio de inteligência artificial e colaboração em tempo real.",
        tags: ["mapas mentais", "fluxogramas", "organogramas"]
    },
    {
        name: "Leonardo AI",
        category: "visual",
        image: "./Img/leonardo.png",
        url: "https://leonardo.ai/",
        description: "Gere ilustrações, imagens conceituais e recursos visuais criativos a partir de descrições textuais.",
        tags: ["imagens", "ilustrações", "criativo", "arte"]
    }
];

const state = {
    category: "todas",
    query: "",
    onlyNew: false
};

const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const categoryFiltersEl = document.getElementById("category-filters");
const cardsContainerEl = document.getElementById("cards-container");
const resultsCountEl = document.getElementById("results-count");
const emptyStateEl = document.getElementById("empty-state");
const toggleNewBtn = document.getElementById("toggle-new-only");
const resetFiltersBtn = document.getElementById("reset-filters");

function normalizeText(value) {
    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function getCategoryCount(categoryId) {
    if (categoryId === "todas") return TOOLS.length;
    return TOOLS.filter((tool) => tool.category === categoryId).length;
}

function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params);
    }
}

function renderCategoryFilters() {
    categoryFiltersEl.innerHTML = "";

    CATEGORIES.forEach((cat) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `filter-pill${state.category === cat.id ? " is-active" : ""}`;
        button.dataset.category = cat.id;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-selected", String(state.category === cat.id));

        const labelSpan = document.createElement("span");
        labelSpan.textContent = cat.label;

        const countSpan = document.createElement("span");
        countSpan.className = "filter-count";
        countSpan.textContent = getCategoryCount(cat.id);

        button.append(labelSpan, countSpan);
        button.addEventListener("click", () => {
            if (state.category !== cat.id) {
                state.category = cat.id;
                trackEvent("filter_category", {
                    category_id: cat.id,
                    category_label: cat.label
                });
                updateUI();
            }
        });

        categoryFiltersEl.appendChild(button);
    });
}

function getFilteredTools() {
    const normalizedQuery = normalizeText(state.query.trim());

    return TOOLS.filter((tool) => {
        if (state.category !== "todas" && tool.category !== state.category) {
            return false;
        }
        if (state.onlyNew && !tool.isNew) {
            return false;
        }
        if (!normalizedQuery) {
            return true;
        }

        const searchable = normalizeText(
            [
                tool.name,
                tool.subtitle || "",
                tool.description,
                CATEGORY_LABELS[tool.category] || "",
                ...(tool.tags || [])
            ].join(" ")
        );

        return searchable.includes(normalizedQuery);
    });
}

function createCardElement(tool) {
    const article = document.createElement("article");
    article.className = "card";

    const header = document.createElement("div");
    header.className = "card-header";

    const logoBox = document.createElement("div");
    logoBox.className = "card-logo-box";

    const img = document.createElement("img");
    img.src = tool.image;
    img.alt = `Logo ${tool.name}`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
        const initials = tool.name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase();
        logoBox.innerHTML = `<span class="card-logo-fallback" aria-hidden="true">${initials}</span>`;
    });
    logoBox.appendChild(img);

    const titleGroup = document.createElement("div");
    titleGroup.className = "card-title-group";

    const titleRow = document.createElement("div");
    titleRow.className = "card-title-row";

    const title = document.createElement("h2");
    title.textContent = tool.name;
    titleRow.appendChild(title);

    if (tool.isNew) {
        const badge = document.createElement("span");
        badge.className = "badge-new";
        badge.textContent = "Novo";
        titleRow.appendChild(badge);
    }

    titleGroup.appendChild(titleRow);

    if (tool.subtitle) {
        const subtitle = document.createElement("span");
        subtitle.className = "card-subtitle";
        subtitle.textContent = tool.subtitle;
        titleGroup.appendChild(subtitle);
    }

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "card-category";
    categoryBadge.textContent = CATEGORY_LABELS[tool.category] || tool.category;
    titleGroup.appendChild(categoryBadge);

    header.append(logoBox, titleGroup);

    const desc = document.createElement("p");
    desc.className = "card-description";
    desc.textContent = tool.description;

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const link = document.createElement("a");
    link.href = tool.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "botao";
    link.innerHTML = `<span>Acessar</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>`;
    link.addEventListener("click", () => {
        trackEvent("select_tool", {
            tool_name: tool.name,
            tool_category: CATEGORY_LABELS[tool.category] || tool.category,
            tool_url: tool.url,
            is_new: Boolean(tool.isNew)
        });
    });

    footer.appendChild(link);
    article.append(header, desc, footer);

    return article;
}

function updateUI() {
    // Atualiza estado ativo dos filtros de categoria
    categoryFiltersEl.querySelectorAll(".filter-pill").forEach((pill) => {
        const isActive = pill.dataset.category === state.category;
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-selected", String(isActive));
    });

    // Atualiza botão de novidades
    toggleNewBtn.classList.toggle("is-active", state.onlyNew);
    toggleNewBtn.setAttribute("aria-pressed", String(state.onlyNew));

    // Atualiza botão de limpar busca
    clearSearchBtn.hidden = state.query.length === 0;

    // Filtra e renderiza cards
    const filtered = getFilteredTools();
    cardsContainerEl.innerHTML = "";

    const fragment = document.createDocumentFragment();
    filtered.forEach((tool) => fragment.appendChild(createCardElement(tool)));
    cardsContainerEl.appendChild(fragment);

    // Atualiza contador e estado vazio
    const total = TOOLS.length;
    const shown = filtered.length;
    resultsCountEl.textContent =
        shown === total
            ? `Mostrando todas as ${total} ferramentas`
            : `Exibindo ${shown} de ${total} ferramentas`;

    emptyStateEl.hidden = shown > 0;
    cardsContainerEl.hidden = shown === 0;
}

let searchDebounceTimer = null;

searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    updateUI();

    clearTimeout(searchDebounceTimer);
    const term = state.query.trim();
    if (term.length >= 2) {
        searchDebounceTimer = setTimeout(() => {
            trackEvent("search", { search_term: term });
        }, 800);
    }
});

clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    searchInput.focus();
    updateUI();
});

toggleNewBtn.addEventListener("click", () => {
    state.onlyNew = !state.onlyNew;
    trackEvent("toggle_new_tools", { enabled: state.onlyNew });
    updateUI();
});

resetFiltersBtn.addEventListener("click", () => {
    state.category = "todas";
    state.query = "";
    state.onlyNew = false;
    searchInput.value = "";
    updateUI();
});

renderCategoryFilters();
updateUI();

// --- LGPD: Consentimento de cookies (Google Consent Mode v2) ---
const CONSENT_STORAGE_KEY = "ia_estudos_cookie_consent";
const cookieBannerEl = document.getElementById("cookie-banner");
const cookieAcceptBtn = document.getElementById("cookie-accept");
const cookieRejectBtn = document.getElementById("cookie-reject");
const openCookiePrefsBtn = document.getElementById("open-cookie-prefs");

function getStoredConsent() {
    try {
        return localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch {
        return null;
    }
}

function applyCookieConsent(status) {
    try {
        localStorage.setItem(CONSENT_STORAGE_KEY, status);
    } catch {
        // Ignora caso localStorage esteja indisponível
    }

    if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
            analytics_storage: status === "granted" ? "granted" : "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });
    }

    if (cookieBannerEl) {
        cookieBannerEl.hidden = true;
    }
}

if (cookieBannerEl && !getStoredConsent()) {
    cookieBannerEl.hidden = false;
}

if (cookieAcceptBtn) {
    cookieAcceptBtn.addEventListener("click", () => applyCookieConsent("granted"));
}

if (cookieRejectBtn) {
    cookieRejectBtn.addEventListener("click", () => applyCookieConsent("denied"));
}

if (openCookiePrefsBtn && cookieBannerEl) {
    openCookiePrefsBtn.addEventListener("click", () => {
        cookieBannerEl.hidden = false;
    });
}

// --- PWA: Service Worker e instalação do app ---
const installAppBtn = document.getElementById("install-app-btn");
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installAppBtn) {
        installAppBtn.hidden = false;
    }
});

if (installAppBtn) {
    installAppBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try {
            const choice = await deferredInstallPrompt.userChoice;
            trackEvent("pwa_install", { outcome: choice?.outcome || "unknown" });
        } finally {
            deferredInstallPrompt = null;
            installAppBtn.hidden = true;
        }
    });
}

window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installAppBtn) {
        installAppBtn.hidden = true;
    }
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {
            // Ignora silenciosamente em ambientes sem suporte (ex.: file://)
        });
    });
}
