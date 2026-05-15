/* -------------------------------------------------
   News Portal - Basic JavaScript Only
   Allowed: variables, functions, if/else, loops,
   arrays/objects, localStorage, DOM
-------------------------------------------------- */

// ---------- Dummy news data (hardcoded) ----------
const NEWS = [
  {
    id: 1,
    category: "Technology",
    title: "New Battery Breakthrough Promises Faster Charging",
    description: "Researchers reveal a safer battery design that can charge quickly without overheating.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=60",
    content:
      "A team of researchers announced a new battery structure that improves charging speed while maintaining stability.\n\nThe prototype uses a redesigned internal layer to reduce heat buildup. Early tests show strong performance after repeated charge cycles.\n\nExperts say the next step is scaling the manufacturing process, followed by long-term safety testing. If successful, the technology could appear first in consumer electronics and later in electric vehicles."
  },
  {
    id: 2,
    category: "Sports",
    title: "Underdogs Win Dramatic Final in Overtime",
    description: "A last-minute comeback forces extra time, ending with a decisive goal in overtime.",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=60",
    content:
      "In one of the season’s most dramatic matchups, the underdogs rallied from a late deficit to force overtime.\n\nThe winning moment came from a quick counterattack and a clean finish that sealed the championship.\n\nFans praised the team’s resilience, while coaches emphasized discipline and teamwork. The victory is expected to reshape expectations for next season."
  },
  {
    id: 3,
    category: "Entertainment",
    title: "Award-Winning Director Announces New Film Trilogy",
    description: "The upcoming trilogy promises a mix of mystery, emotion, and stunning visuals.",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1200&q=60",
    content:
      "An award-winning director confirmed plans for a new trilogy, describing it as a story about choices, consequences, and second chances.\n\nProduction is scheduled to begin later this year, with casting details expected soon.\n\nIndustry insiders predict strong interest due to the director’s track record and a script that blends suspense with heartfelt character arcs."
  },
  {
    id: 4,
    category: "Technology",
    title: "Small Businesses Adopt Simple AI Tools to Save Time",
    description: "Owners are using basic automation to handle scheduling, support, and routine tasks.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=60",
    content:
      "Many small businesses are adopting lightweight AI tools to reduce manual work.\n\nCommon uses include appointment reminders, simple customer support responses, and summarizing notes.\n\nExperts recommend starting small, measuring impact, and choosing tools that keep data handling transparent and secure."
  },
  {
    id: 5,
    category: "Sports",
    title: "Coach Shares Training Routine Behind Team’s Strong Start",
    description: "A focus on recovery and consistency is helping the team stay sharp all season.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=60",
    content:
      "The coach credited the team’s strong start to consistent training sessions and improved recovery routines.\n\nThe updated program includes balanced workloads, mobility exercises, and focused strategy sessions.\n\nPlayers say the approach helps them stay fresh, reduces minor injuries, and improves game-day performance."
  },
  {
    id: 6,
    category: "Entertainment",
    title: "Streaming Platform Expands Library With Classic Favorites",
    description: "A new collection adds critically acclaimed titles and popular fan favorites.",
    image:
      "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=1200&q=60",
    content:
      "A major streaming platform announced a new content deal that expands its library with classic movies and standout series.\n\nThe collection includes award-winning titles and long-requested fan favorites.\n\nAnalysts say the move strengthens the platform’s lineup and gives viewers more variety across genres and decades."
  },
  {
    id: 7,
    category: "Technology",
    title: "New Privacy Settings Make Apps Easier to Control",
    description: "A simple dashboard helps users manage permissions and data sharing in one place.",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=60",
    content:
      "Several popular apps are introducing clearer privacy dashboards to help users understand what data is being collected.\n\nThe new screens group permissions in one place and offer quick toggles for common settings.\n\nSecurity experts recommend reviewing permissions regularly and keeping app updates installed to benefit from the latest protections."
  },
  {
    id: 8,
    category: "Sports",
    title: "Rookie Breaks Record in Stunning Debut Season",
    description: "The new star sets a league record and becomes an instant fan favorite.",
    image:
      "https://images.unsplash.com/photo-1526676031361-739c1f0433b1?auto=format&fit=crop&w=1200&q=60",
    content:
      "A rookie athlete has broken a long-standing league record during an impressive debut season.\n\nCoaches point to strong fundamentals, calm decision-making, and a consistent routine as key reasons for the rapid rise.\n\nAnalysts say the performance could influence how teams scout and develop young talent in the coming years."
  },
  {
    id: 9,
    category: "Entertainment",
    title: "Live Concert Tour Adds New Cities After High Demand",
    description: "Extra shows are announced as tickets sell out within minutes in multiple regions.",
    image:
      "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=1200&q=60",
    content:
      "A major live concert tour has added new cities after strong demand caused rapid sell-outs.\n\nOrganizers say the expanded schedule will help more fans attend while keeping the production quality consistent.\n\nAttendees are encouraged to use official ticket channels and watch for verified resale options."
  },
  {
    id: 10,
    category: "Technology",
    title: "New Laptops Focus on Battery Life and Quiet Cooling",
    description: "Manufacturers highlight efficient chips, silent fans, and lighter designs.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=60",
    content:
      "New laptop models are emphasizing longer battery life and quieter cooling systems.\n\nThe biggest improvements come from more efficient processors and redesigned airflow to reduce fan noise.\n\nExperts advise buyers to compare real-world battery tests and choose a display brightness level that matches daily usage."
  },
  {
    id: 11,
    category: "Sports",
    title: "Fitness Experts Share Warm-Up Tips to Prevent Injuries",
    description: "A short routine can improve flexibility and reduce common strains.",
    image:
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1200&q=60",
    content:
      "Fitness coaches recommend starting workouts with a short warm-up focused on mobility and controlled movement.\n\nSimple steps like brisk walking, dynamic stretches, and light practice reps can prepare muscles and joints.\n\nThey also suggest gradually increasing intensity instead of rushing into heavy effort at the beginning."
  }
];

// ---------- LocalStorage helpers ----------
function lsGet(key, fallback) {
  const raw = localStorage.getItem(key);
  if (raw === null || raw === undefined) return fallback;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function isLoggedIn() {
  return localStorage.getItem("loggedIn") === "true";
}

function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}

function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = "home.html";
  }
}

// ---------- UI helpers ----------
function setMessage(el, type, text) {
  if (!el) return;
  if (!text) {
    el.innerHTML = "";
    return;
  }
  const cls = type === "success" ? "success" : "error";
  el.innerHTML = '<div class="' + cls + '">' + text + "</div>";
}

function escapeHtml(text) {
  const s = String(text);
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatContentToParagraphs(content) {
  // Content uses \n\n between paragraphs
  const safe = escapeHtml(content);
  const parts = safe.split("\n\n");
  let html = "";
  for (let i = 0; i < parts.length; i++) {
    html += "<p>" + parts[i].replaceAll("\n", "<br>") + "</p>";
  }
  return html;
}

// ---------- Auth logic ----------
function handleLoginPage() {
  redirectIfLoggedIn();

  const form = document.getElementById("loginForm");
  const emailEl = document.getElementById("loginEmail");
  const passEl = document.getElementById("loginPassword");
  const msg = document.getElementById("loginMsg");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setMessage(msg, "", "");

    const email = (emailEl.value || "").trim();
    const password = (passEl.value || "").trim();

    if (!email || !password) {
      setMessage(msg, "error", "Please fill in Email and Password.");
      return;
    }

    const users = lsGet("users", []);
    let found = false;
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        found = true;
        break;
      }
    }

    if (!found) {
      setMessage(msg, "error", "Invalid email or password.");
      return;
    }

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUserEmail", email);
    window.location.href = "home.html";
  });
}

function handleSignupPage() {
  redirectIfLoggedIn();

  const form = document.getElementById("signupForm");
  const nameEl = document.getElementById("signupName");
  const emailEl = document.getElementById("signupEmail");
  const passEl = document.getElementById("signupPassword");
  const msg = document.getElementById("signupMsg");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setMessage(msg, "", "");

    const name = (nameEl.value || "").trim();
    const email = (emailEl.value || "").trim();
    const password = (passEl.value || "").trim();

    if (!name || !email || !password) {
      setMessage(msg, "error", "Please fill in Name, Email, and Password.");
      return;
    }

    const users = lsGet("users", []);

    // Check duplicate email
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        setMessage(msg, "error", "This email is already registered. Please login.");
        return;
      }
    }

    users.push({ name: name, email: email, password: password });
    lsSet("users", users);

    setMessage(msg, "success", "Signup successful. Redirecting to login...");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 700);
  });
}

function handleLogout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("currentUserEmail");
  window.location.href = "login.html";
}

// ---------- News rendering ----------
function buildNewsCard(article) {
  const html =
    '<div class="news-card" data-article-id="' +
    article.id +
    '">' +
    '<div class="news-thumb"><img alt="' +
    escapeHtml(article.title) +
    '" src="' +
    escapeHtml(article.image) +
    '"></div>' +
    '<div class="news-body">' +
    '<div class="news-kicker">' +
    '<span class="tag">' +
    escapeHtml(article.category) +
    "</span>" +
    '<span class="meta">• Article #' +
    article.id +
    "</span>" +
    "</div>" +
    '<h3 class="news-title">' +
    escapeHtml(article.title) +
    "</h3>" +
    '<p class="news-desc">' +
    escapeHtml(article.description) +
    "</p>" +
    "</div>" +
    "</div>";

  return html;
}

function attachCardClicks(container) {
  if (!container) return;
  if (container.getAttribute("data-clicks") === "on") return;
  container.setAttribute("data-clicks", "on");

  container.addEventListener("click", function (e) {
    const target = e.target;
    if (!target) return;

    // Find the card (works even when clicking inside)
    const card = target.closest ? target.closest(".news-card") : null;
    if (!card) return;

    const id = card.getAttribute("data-article-id");
    if (!id) return;

    localStorage.setItem("selectedArticleId", String(id));
    window.location.href = "article.html";
  });
}

function renderHomePage() {
  requireLogin();

  const list = document.getElementById("newsList");
  const featured = document.getElementById("featuredTitle");
  const featuredDesc = document.getElementById("featuredDesc");
  const searchEl = document.getElementById("homeSearch");

  if (featured && featuredDesc) {
    const first = NEWS[0];
    featured.textContent = first.title;
    featuredDesc.textContent = first.description;
  }

  if (!list) return;

  function draw(items) {
    let html = "";
    for (let i = 0; i < items.length; i++) {
      html += buildNewsCard(items[i]);
    }
    list.innerHTML = html;
    attachCardClicks(list);
    setupScrollFadeIn();
  }

  draw(NEWS);

  if (searchEl) {
    searchEl.addEventListener("input", function () {
      const q = (searchEl.value || "").trim().toLowerCase();
      if (!q) {
        draw(NEWS);
        return;
      }

      const filtered = [];
      for (let i = 0; i < NEWS.length; i++) {
        const title = NEWS[i].title.toLowerCase();
        const cat = NEWS[i].category.toLowerCase();
        if (title.indexOf(q) > -1 || cat.indexOf(q) > -1) {
          filtered.push(NEWS[i]);
        }
      }
      draw(filtered);
    });
  }
}

function renderCategoryPage() {
  requireLogin();

  const tiles = document.querySelectorAll(".category-tile");
  const list = document.getElementById("categoryNewsList");
  const heading = document.getElementById("categoryHeading");
  const searchEl = document.getElementById("categorySearch");

  if (!list) return;

  let current = localStorage.getItem("selectedCategory");
  if (!current) current = "Sports";

  function getQuery() {
    if (!searchEl) return "";
    return (searchEl.value || "").trim().toLowerCase();
  }

  function setSelected(cat) {
    current = cat;
    localStorage.setItem("selectedCategory", cat);
    if (heading) heading.textContent = cat + " News";

    let html = "";
    for (let i = 0; i < NEWS.length; i++) {
      if (NEWS[i].category === cat) {
        const q = getQuery();
        if (!q) {
          html += buildNewsCard(NEWS[i]);
        } else {
          const t = NEWS[i].title.toLowerCase();
          if (t.indexOf(q) > -1) {
            html += buildNewsCard(NEWS[i]);
          }
        }
      }
    }

    if (!html) {
      html = '<div class="card" style="padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.04)"><span class="meta">No articles found.</span></div>';
    }

    list.innerHTML = html;
    attachCardClicks(list);
    setupScrollFadeIn();
  }

  // Tile click events
  for (let i = 0; i < tiles.length; i++) {
    tiles[i].addEventListener("click", function () {
      const cat = this.getAttribute("data-category");
      if (cat) setSelected(cat);
    });

    // Basic keyboard support (Enter/Space)
    tiles[i].addEventListener("keydown", function (e) {
      const key = e.key;
      if (key === "Enter" || key === " ") {
        e.preventDefault();
        const cat = this.getAttribute("data-category");
        if (cat) setSelected(cat);
      }
    });
  }

  setSelected(current);

  if (searchEl) {
    searchEl.addEventListener("input", function () {
      setSelected(current);
    });
  }
}

function renderArticlePage() {
  requireLogin();

  const idRaw = localStorage.getItem("selectedArticleId");
  const titleEl = document.getElementById("articleTitle");
  const imgEl = document.getElementById("articleImage");
  const metaEl = document.getElementById("articleMeta");
  const contentEl = document.getElementById("articleContent");
  const msgEl = document.getElementById("articleMsg");

  if (!idRaw) {
    setMessage(msgEl, "error", "No article selected. Go back to Home.");
    return;
  }

  const id = Number(idRaw);
  let article = null;
  for (let i = 0; i < NEWS.length; i++) {
    if (NEWS[i].id === id) {
      article = NEWS[i];
      break;
    }
  }

  if (!article) {
    setMessage(msgEl, "error", "Article not found. Go back to Home.");
    return;
  }

  if (titleEl) titleEl.textContent = article.title;
  if (metaEl) metaEl.textContent = article.category + " • Article #" + article.id;
  if (imgEl) imgEl.src = article.image;
  if (imgEl) imgEl.alt = article.title;
  if (contentEl) contentEl.innerHTML = formatContentToParagraphs(article.content);
}

// ---------- Shared navbar logout ----------
function setupNavbar() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      handleLogout();
    });
  }
}

// ---------- Fade-in effect on scroll ----------
function setupScrollFadeIn() {
  if (window.__fadeInScrollSetup) {
    // Still apply classes for newly created cards
    if (window.applyRevealClasses) window.applyRevealClasses();
    if (window.revealOnScroll) window.revealOnScroll();
    return;
  }
  window.__fadeInScrollSetup = true;

  function applyRevealClasses() {
    const nodes = document.querySelectorAll(
      ".hero, .news-card, .category-tile, .article"
    );
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].classList.add("reveal");
    }
  }

  function revealOnScroll() {
    const nodes = document.querySelectorAll(
      ".hero.reveal, .news-card.reveal, .category-tile.reveal, .article.reveal"
    );
    const offset = 120; // reveal slightly before it fully enters view
    for (let i = 0; i < nodes.length; i++) {
      const rect = nodes[i].getBoundingClientRect();
      if (rect.top < window.innerHeight - offset) {
        nodes[i].classList.add("show");
      }
    }
  }

  // Make helpers available inside function on re-call
  window.applyRevealClasses = applyRevealClasses;
  window.revealOnScroll = revealOnScroll;

  applyRevealClasses();
  revealOnScroll();
  window.addEventListener("scroll", function () {
    revealOnScroll();
  });
}

// ---------- App init ----------
document.addEventListener("DOMContentLoaded", function () {
  const page = document.body.getAttribute("data-page") || "";

  setupNavbar();
  setupScrollFadeIn();

  if (page === "login") handleLoginPage();
  if (page === "signup") handleSignupPage();
  if (page === "home") renderHomePage();
  if (page === "category") renderCategoryPage();
  if (page === "article") renderArticlePage();
});

