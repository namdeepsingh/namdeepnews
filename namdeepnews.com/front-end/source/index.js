document.addEventListener("DOMContentLoaded", () => {

  // ─── DATA ───────────────────────────────────────────────────────────────────
  const articles = [
    {
      id: 1,
      title: "New Campus Library Opening Next Week",
      author: "Jane Doe",
      time: "2 hours ago",
      category: "campus life",
      image: ""
    },
    {
      id: 2,
      title: "Student Elections: Meet the Candidates",
      author: "John Smith",
      time: "5 hours ago",
      category: "campus life",
      image: ""
    },
    {
      id: 3,
      title: "Top 10 Study Spots on Campus",
      author: "Sarah Lee",
      time: "1 day ago",
      category: "campus life",
      image: ""
    },
    {
      id: 4,
      title: "AI Research Breakthrough at College Lab",
      author: "Mark Chen",
      time: "3 hours ago",
      category: "tech & science",
      image: ""
    },
    {
      id: 5,
      title: "College Football Team Wins Championship",
      author: "Tom Brown",
      time: "6 hours ago",
      category: "sports",
      image: ""
    },
    {
      id: 6,
      title: "New Cybersecurity Course Launched",
      author: "Lisa Park",
      time: "2 days ago",
      category: "tech & science",
      image: ""
    }
  ];

  // ─── ELEMENTS ────────────────────────────────────────────────────────────────
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");
  const articleGrid = document.querySelector(".article-grid");
  const sidebarItems = document.querySelectorAll(".sidebar li");
  const signinBtn = document.querySelector(".signin-btn");

  // ─── DARK MODE ───────────────────────────────────────────────────────────────
  const darkModeBtn = document.createElement("button");
  darkModeBtn.id = "darkModeBtn";
  darkModeBtn.textContent = "🌙";
  darkModeBtn.style.cssText = `
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    margin-right: 15px;
  `;
  document.querySelector(".menu-right").prepend(darkModeBtn);

  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeBtn.textContent = "☀️";
  }

  darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    darkModeBtn.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  });

  // ─── RENDER ARTICLES ─────────────────────────────────────────────────────────
  function renderArticles(list) {
    articleGrid.innerHTML = "";

    if (list.length === 0) {
      articleGrid.innerHTML = `<p style="color: #606060; font-size: 15px;">No articles found.</p>`;
      return;
    }

    list.forEach(article => {
      const card = document.createElement("div");
      card.classList.add("article-card");
      card.dataset.category = article.category;
      card.innerHTML = `
        <div class="thumbnail" style="${article.image ? `background-image: url('${article.image}'); background-size: cover; background-position: center;` : ""}"></div>
        <div class="article-info">
          <h3>${article.title}</h3>
          <p class="author">By ${article.author} • ${article.time}</p>
        </div>
      `;

      card.addEventListener("click", () => {
        window.location.href = `article.html?id=${article.id}`;
      });

      articleGrid.appendChild(card);
    });
  }

  renderArticles(articles);

  // ─── SEARCH ──────────────────────────────────────────────────────────────────
  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = articles.filter(a =>
      a.title.toLowerCase().includes(query) ||
      a.author.toLowerCase().includes(query)
    );
    renderArticles(filtered);
    sidebarItems.forEach(i => i.classList.remove("active"));
    sidebarItems[0].classList.add("active");
  }

  searchBtn.addEventListener("click", performSearch);

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") performSearch();
  });

  searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
      renderArticles(articles);
    }
  });

  // ─── SIDEBAR FILTERING ───────────────────────────────────────────────────────
  sidebarItems.forEach(item => {
    item.addEventListener("click", () => {
      sidebarItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      const label = item.textContent.trim().toLowerCase();

      if (label.includes("home")) {
        renderArticles(articles);
      } else if (label.includes("trending")) {
        renderArticles([...articles].slice(0, 4));
      } else if (label.includes("campus life")) {
        renderArticles(articles.filter(a => a.category === "campus life"));
      } else if (label.includes("tech")) {
        renderArticles(articles.filter(a => a.category === "tech & science"));
      } else if (label.includes("sports")) {
        renderArticles(articles.filter(a => a.category === "sports"));
      } else if (label.includes("categories")) {
        renderArticles(articles);
      }
    });
  });

  // ─── SIGN IN / PROFILE ───────────────────────────────────────────────────────
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";
  const username = localStorage.getItem("username");

  if (isLoggedIn && username) {
    signinBtn.outerHTML = `
      <div class="profile-menu">
        <div class="profile-avatar" id="profileAvatar">${username.charAt(0).toUpperCase()}</div>
        <div class="profile-dropdown" id="profileDropdown">
          <p class="profile-name">${username}</p>
          <hr>
          <button class="dropdown-item" id="logoutBtn">🚪 Log Out</button>
        </div>
      </div>
    `;

    document.getElementById("profileAvatar").addEventListener("click", () => {
      document.getElementById("profileDropdown").classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".profile-menu")) {
        const dropdown = document.getElementById("profileDropdown");
        if (dropdown) dropdown.classList.remove("show");
      }
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("loggedIn");
      localStorage.removeItem("username");
      window.location.reload();
    });

  } else {
    signinBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }

});