document.addEventListener("DOMContentLoaded", () => {

  // ─── DARK MODE SYNC ──────────────────────────────────────────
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

  // ─── SAMPLE DATA (same as index.js, later replaced by API) ───
  const articles = [
    {
      id: 1,
      title: "New Campus Library Opening Next Week",
      author: "Jane Doe",
      time: "2 hours ago",
      category: "Campus Life",
      image: "",
      body: `
        <p>The university has announced the grand opening of its brand new campus library, set to open its doors to students next Monday morning. The facility spans over 50,000 square feet and features state-of-the-art study spaces, collaborative rooms, and a vast digital resource center.</p>
        <p>University officials say the new library has been in planning for over three years, with input from students, faculty, and industry experts. The building is also fully sustainable, powered by solar panels and featuring rainwater recycling systems.</p>
        <p>Students will have access to over 200 individual study pods, 15 group collaboration rooms, a 24/7 digital lab, and a rooftop reading garden. The library will be open from 7am to midnight on weekdays and 9am to 10pm on weekends.</p>
        <p>"This is a landmark moment for our university community," said the University Provost at a press event on Tuesday. "We wanted to build a space that truly serves the modern student."</p>
        <p>The opening ceremony will take place at 10am on Monday and is open to all students and staff.</p>
      `
    },
    {
      id: 2,
      title: "Student Elections: Meet the Candidates",
      author: "John Smith",
      time: "5 hours ago",
      category: "Campus Life",
      image: "",
      body: `
        <p>This year's student union elections are just around the corner, and five candidates have officially registered to run for the position of Student President. Voting opens next Wednesday and runs through Friday.</p>
        <p>The candidates come from diverse backgrounds and are each campaigning on different platforms, ranging from mental health support and affordable housing to academic reform and sustainability initiatives.</p>
        <p>A public debate will be held in the main auditorium on Tuesday evening at 6pm, where all candidates will answer questions submitted by students. Attendance is free and open to all.</p>
        <p>Students can cast their vote online through the university portal. Results will be announced on Saturday morning.</p>
      `
    },
    {
      id: 3,
      title: "Top 10 Study Spots on Campus",
      author: "Sarah Lee",
      time: "1 day ago",
      category: "Campus Life",
      image: "",
      body: `
        <p>Finding the perfect study spot can make all the difference when it comes to productivity. Whether you prefer total silence or a gentle buzz of background noise, our campus has something for everyone.</p>
        <p>Coming in at number one is the newly renovated East Wing reading room, known for its natural light and quiet atmosphere. Second place goes to the garden courtyard behind the science building, perfect for outdoor studying on warm days.</p>
        <p>Other popular spots include the 24-hour computer lab in the technology building, the basement of the arts faculty, and the cosy window seats on the third floor of the main library.</p>
        <p>Students also recommend the campus coffee shop during off-peak hours, the rooftop terrace of the student union building, and the meditation garden near the sports centre.</p>
        <p>Wherever you choose to study, remember to stay hydrated, take regular breaks, and make the most of the quiet spaces available to you.</p>
      `
    },
    {
      id: 4,
      title: "AI Research Breakthrough at College Lab",
      author: "Mark Chen",
      time: "3 hours ago",
      category: "Tech & Science",
      image: "",
      body: `
        <p>Researchers at the university's artificial intelligence lab have announced a significant breakthrough in natural language processing that could change the way computers understand human speech.</p>
        <p>The team, led by Professor Angela Torres, developed a new algorithm that improves contextual understanding in AI models by over 40% compared to existing methods. The research has been submitted to a leading international journal and is currently under peer review.</p>
        <p>The breakthrough could have major implications for voice assistants, automated translation tools, and accessibility software for people with disabilities.</p>
        <p>Professor Torres said the team plans to make their findings open source, allowing developers worldwide to build on their work. A public seminar on the research will be held in the science faculty next Thursday at 3pm.</p>
      `
    },
    {
      id: 5,
      title: "College Football Team Wins Championship",
      author: "Tom Brown",
      time: "6 hours ago",
      category: "Sports",
      image: "",
      body: `
        <p>In a thrilling match that went into extra time, the college football team claimed the regional championship title last Saturday with a 3-2 victory over rival university. Thousands of students packed the stadium to witness the historic win.</p>
        <p>Captain David Osei scored the winning goal in the 112th minute, sending the crowd into celebration. The team, coached by veteran manager Paul Hartley, has now won the championship for the second time in three years.</p>
        <p>The players were greeted by cheering fans outside the locker room after the match and a victory parade has been planned for the coming Friday, passing through the main campus at noon.</p>
        <p>The university's sports director praised the team's resilience and dedication throughout the season, noting that several players had balanced heavy academic workloads alongside their training schedules.</p>
      `
    },
    {
      id: 6,
      title: "New Cybersecurity Course Launched",
      author: "Lisa Park",
      time: "2 days ago",
      category: "Tech & Science",
      image: "",
      body: `
        <p>The computer science department has launched a brand new undergraduate course in cybersecurity starting next semester. The course is open to all second and third year students regardless of their degree programme.</p>
        <p>The curriculum covers ethical hacking, network security, cryptography, and data privacy law. Students who complete the course will receive a recognised certification in addition to their academic credits.</p>
        <p>Industry partners including two major technology firms have agreed to offer internships to top-performing students. Applications for the course open on Monday and places are limited to 60 students.</p>
      `
    }
  ];

  // ─── GET ARTICLE ID FROM URL ─────────────────────────────────
  const params = new URLSearchParams(window.location.search);
  const articleId = parseInt(params.get("id"));
  const article = articles.find(a => a.id === articleId) || articles[0];

  // ─── RENDER ARTICLE ──────────────────────────────────────────
  document.title = `${article.title} - College News`;

  document.getElementById("articleTitle").textContent = article.title;
  document.getElementById("articleAuthor").textContent = `By ${article.author}`;
  document.getElementById("articleTime").textContent = article.time;
  document.getElementById("articleCategory").textContent = article.category;
  document.getElementById("articleBody").innerHTML = article.body;

  if (article.image) {
    document.getElementById("articleImage").style.backgroundImage = `url('${article.image}')`;
  }

  // ─── RENDER RECOMMENDED ARTICLES ────────────────────────────
  const recommendedList = document.getElementById("recommendedList");
  const recommended = articles.filter(a => a.id !== article.id);

  recommended.forEach(rec => {
    const card = document.createElement("div");
    card.classList.add("recommended-card");
    card.innerHTML = `
      <div class="rec-thumbnail" ${rec.image ? `style="background-image: url('${rec.image}')"` : ""}></div>
      <div class="rec-info">
        <p class="rec-title">${rec.title}</p>
        <p class="rec-author">By ${rec.author} • ${rec.time}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      window.location.href = `article.html?id=${rec.id}`;
    });
    recommendedList.appendChild(card);
  });

  // ─── COMMENTS ────────────────────────────────────────────────
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";
  const commentInputArea = document.getElementById("commentInputArea");
  const loginToComment = document.getElementById("loginToComment");
  const commentInput = document.getElementById("commentInput");
  const commentButtons = document.getElementById("commentButtons");
  const cancelBtn = document.getElementById("cancelBtn");
  const submitBtn = document.getElementById("submitBtn");
  const commentsList = document.getElementById("commentsList");

  // Show or hide comment input based on login status
  if (isLoggedIn) {
    commentInputArea.style.display = "flex";
    loginToComment.style.display = "none";
  } else {
    commentInputArea.style.display = "none";
    loginToComment.style.display = "block";
  }

  // Show buttons when input is focused
  commentInput.addEventListener("focus", () => {
    commentButtons.style.display = "flex";
  });

  // Cancel button
  cancelBtn.addEventListener("click", () => {
    commentInput.value = "";
    commentButtons.style.display = "none";
  });

  // Load existing comments from localStorage
  const storageKey = `comments_article_${article.id}`;
  let comments = JSON.parse(localStorage.getItem(storageKey)) || [
    {
      username: "Alex Johnson",
      text: "Great article! Really informative.",
      time: "1 hour ago"
    },
    {
      username: "Maria Garcia",
      text: "Thanks for sharing this. Looking forward to more updates.",
      time: "3 hours ago"
    }
  ];

  function renderComments() {
    commentsList.innerHTML = "";
    comments.forEach(comment => {
      const div = document.createElement("div");
      div.classList.add("comment");
      div.innerHTML = `
        <div class="comment-user-avatar">${comment.username.charAt(0)}</div>
        <div class="comment-content">
          <p class="comment-username">
            ${comment.username}
            <span>${comment.time}</span>
          </p>
          <p class="comment-text">${comment.text}</p>
        </div>
      `;
      commentsList.appendChild(div);
    });
  }

  renderComments();

  // Submit comment
  submitBtn.addEventListener("click", () => {
    const text = commentInput.value.trim();
    if (!text) return;

    const username = localStorage.getItem("username") || "You";
    const newComment = {
      username,
      text,
      time: "Just now"
    };

    comments.unshift(newComment);
    localStorage.setItem(storageKey, JSON.stringify(comments));
    renderComments();

    commentInput.value = "";
    commentButtons.style.display = "none";
  });

  // ─── SEARCH ──────────────────────────────────────────────────
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");

  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = `index.html?search=${encodeURIComponent(query)}`;
    }
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value.trim();
      if (query) {
        window.location.href = `index.html?search=${encodeURIComponent(query)}`;
      }
    }
  });

  // ─── SIGN IN BUTTON ──────────────────────────────────────────
  document.querySelector(".signin-btn").addEventListener("click", () => {
    window.location.href = "login.html";
  });

});