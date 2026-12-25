// ============================================
// SRAVYA CHALLA — DEVELOPER UNIVERSE
// Personalize the editable details in this file.
// ============================================

const CONFIG = {
  name: "Sravya Challa",
  email: "Shravschalla05@gmail.com",
  github: "https://github.com/ChallaSravya",
  linkedin: "https://www.linkedin.com/in/challa-sravya/",
  resume: "assets/Sravya_Challa_Resume.pdf"
};

const skillInfo = {
  overview: { title: "The learning mindset", description: "I build my skills through hands-on projects, practice and continuous learning. Choose a star to explore individual areas.", tags: ["Problem solving", "Curiosity", "Consistency"] },
  java: { title: "Java", description: "Learning core Java, object-oriented programming, problem solving and the foundations needed for backend development.", tags: ["Core Java", "OOP", "Problem solving"] },
  python: { title: "Python", description: "Using Python for application logic, data handling, automation experiments and AI-related project work.", tags: ["Python basics", "Flask", "Pandas"] },
  web: { title: "Web development", description: "Building responsive interfaces and learning how frontend experiences connect with backend services.", tags: ["HTML", "CSS", "JavaScript"] },
  sql: { title: "Databases", description: "Working with relational data, SQL queries and database-backed application concepts.", tags: ["SQL", "MySQL", "SQLite"] },
  ai: { title: "AI & machine learning", description: "Exploring applied AI through project prototypes, APIs, data preparation and introductory machine-learning workflows.", tags: ["AI applications", "Scikit-learn", "APIs"] },
  tools: { title: "Developer tools", description: "Practising the everyday workflow of software development: source control, debugging and project collaboration.", tags: ["Git", "GitHub", "VS Code"] }
};

const projects = {
  smartcare: { index: "PROJECT / 01", title: "SmartCare Connect", description: "A healthcare management platform built to connect patients with hospitals and simplify access to healthcare services. Resume-listed functionality includes patient registration, hospital management, specialty management, hospital discovery and REST APIs. Built with Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS and JavaScript.", tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "REST APIs"], github: "https://github.com/ChallaSravya/SmartCare", demo: "" },
  skillswap: { index: "PROJECT / 02", title: "SkillSwap", description: "A web-based student skill exchange platform that helps students connect with peers, share skills and learn collaboratively. Resume-listed functionality includes user registration, authentication, profiles, skill listings and skill matching. Built with Python, Flask, SQLite, HTML, CSS and JavaScript.", tags: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"], github: "https://github.com/ChallaSravya?tab=repositories", demo: "" }
};

// Safe helper for creating terminal output.
function addTerminalLine(text, className = "") {
  const output = document.getElementById("terminalOutput");
  const p = document.createElement("p");
  if (className) p.className = className;
  p.textContent = text;
  output.appendChild(p);
  output.scrollTop = output.scrollHeight;
}

function runCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();
  if (!command) return;
  addTerminalLine(`visitor@universe:~$ ${command}`);
  const responses = {
    help: "Commands: about · skills · projects · journey · contact · clear",
    about: "I'm Sravya Challa, a CSE-AIML student at SR University, expected to graduate in 2028. I enjoy learning by building practical software projects.",
    skills: "Exploring: Java, Python, HTML, CSS, JavaScript, SQL, AI/ML, Flask, Git and GitHub. Use the Skill Constellation above for details.",
    projects: "Project log: SmartCare Connect and SkillSwap. Scroll to the project section to explore both.",
    journey: "B.Tech CSE-AIML (2024–2028 expected) · project-based learning · seeking software engineering internship opportunities.",
    contact: `Email: ${CONFIG.email} | GitHub: ${CONFIG.github} | LinkedIn: ${CONFIG.linkedin}`,
    clear: "__CLEAR__"
  };
  const response = responses[command] || "Command not found. Type 'help' to see the available commands.";
  if (response === "__CLEAR__") {
    document.getElementById("terminalOutput").innerHTML = '<p class="terminal-muted">Terminal cleared. Type <b>help</b> to begin.</p>';
    return;
  }
  addTerminalLine(response, "terminal-muted");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Starfield canvas — lightweight decorative animation.
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let width = 0, height = 0;
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.min(150, Math.floor(width / 8)) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      radius: Math.random() * 1.15 + .2, alpha: Math.random() * .55 + .12,
      drift: (Math.random() - .5) * .12
    }));
  }
  function drawStars() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
      star.x += star.drift;
      if (star.x < 0) star.x = width;
      if (star.x > width) star.x = 0;
      ctx.beginPath(); ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(190,215,255,${star.alpha})`; ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  resizeCanvas(); drawStars();
  window.addEventListener("resize", resizeCanvas);

  // Rotating role text.
  const roles = ["Java & backend development", "AI-powered applications", "building useful software", "problem solving & DSA"];
  let roleIndex = 0;
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    const el = document.getElementById("roleText");
    el.style.opacity = "0";
    setTimeout(() => { el.textContent = roles[roleIndex]; el.style.opacity = "1"; }, 220);
  }, 2600);

  // Theme toggle.
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
  });

  // Mobile menu.
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.textContent = "☰";
  }));

  // Interactive skill constellation.
  document.querySelectorAll(".skill-star").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".skill-star").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const info = skillInfo[button.dataset.skill];
      document.getElementById("skillTitle").textContent = info.title;
      document.getElementById("skillDescription").textContent = info.description;
      const tags = document.getElementById("skillTags");
      tags.replaceChildren(...info.tags.map(tag => {
        const span = document.createElement("span"); span.textContent = tag; return span;
      }));
    });
  });

  // Project filters.
  document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  }));

  // Project detail modal.
  const modal = document.getElementById("projectModal");
  function openProject(key) {
    const project = projects[key];
    if (!project) return;
    document.getElementById("modalIndex").textContent = project.index;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDescription").textContent = project.description;
    document.getElementById("modalTags").replaceChildren(...project.tags.map(tag => {
      const span = document.createElement("span"); span.textContent = tag; return span;
    }));
    document.getElementById("modalGithub").href = project.github;
    const demoLink = document.getElementById("modalDemo");
    demoLink.hidden = !project.demo;
    if (project.demo) demoLink.href = project.demo;
    modal.hidden = false; document.getElementById("modalClose").focus();
  }
  document.querySelectorAll(".project-open").forEach(button => button.addEventListener("click", () => openProject(button.dataset.project)));
  function closeModal() { modal.hidden = true; }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalDone").addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  // Terminal.
  document.getElementById("terminalForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("commandInput");
    runCommand(input.value); input.value = "";
  });
  document.querySelectorAll("[data-command]").forEach(button => button.addEventListener("click", () => runCommand(button.dataset.command)));

  // Contact helpers.
  const emailLink = document.getElementById("emailLink");
  emailLink.href = `mailto:${CONFIG.email}`;
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => link.href = `mailto:${CONFIG.email}`);
  document.getElementById("copyEmail").addEventListener("click", async () => {
    const toast = document.getElementById("toast");
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      toast.textContent = "Email copied to clipboard!";
    } catch {
      toast.textContent = "Email: " + CONFIG.email;
    }
    toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2600);
  });
});
