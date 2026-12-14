
const labs = [
  {
    type: "SQL Injection",
    icon: "🗄️",
    title: "Database Query Safety",
    description: "Understand why unsafe database query construction can create security risks.",
    objective: "A fictional login application builds database queries. Identify which design is safer.",
    scenario: "The application combines user input directly into a database query. A safer design uses parameterized queries.",
    question: "Which approach is the recommended defense?",
    options: [
      "Parameterized queries",
      "Hide the login button",
      "Use a longer URL",
      "Disable the database"
    ],
    answer: 0,
    explanation: "Parameterized queries separate data from SQL instructions. This prevents user input from being interpreted as SQL code.",
    fix: "Use prepared statements and parameterized queries. Apply least-privilege database accounts."
  },
  {
    type: "XSS",
    icon: "🌐",
    title: "Safe Output Rendering",
    description: "Learn how websites should safely display user-provided content.",
    objective: "A fictional comment system displays content submitted by visitors.",
    scenario: "The application inserts submitted comments as raw HTML. This can allow untrusted content to be interpreted by the browser.",
    question: "What is the best general defense?",
    options: [
      "Output encoding and safe rendering",
      "Make comments longer",
      "Change the website title",
      "Disable CSS"
    ],
    answer: 0,
    explanation: "Context-aware output encoding and safe DOM APIs help ensure untrusted content is displayed as text instead of executable markup.",
    fix: "Use safe text-rendering APIs, context-aware output encoding, and an appropriate Content Security Policy."
  },
  {
    type: "Authentication",
    icon: "🔐",
    title: "Secure Account Design",
    description: "Understand the foundations of secure login and account management.",
    objective: "Review a fictional application's account security policy.",
    scenario: "The application stores passwords without a dedicated password-hashing algorithm.",
    question: "How should passwords be stored?",
    options: [
      "With a modern password hashing algorithm",
      "In plain text",
      "In a public text file",
      "Inside the page URL"
    ],
    answer: 0,
    explanation: "Passwords should be stored using dedicated password hashing algorithms such as Argon2id, with appropriate parameters and salts.",
    fix: "Use a dedicated password hashing algorithm, secure session handling, rate limits, and multi-factor authentication where appropriate."
  },
  {
    type: "IDOR",
    icon: "🪪",
    title: "Access Control Review",
    description: "Learn why every request needs a server-side authorization check.",
    objective: "Review a fictional document-sharing application.",
    scenario: "The application checks whether a document exists but does not verify whether the current account owns it or has permission to access it.",
    question: "What should the server verify?",
    options: [
      "The user's authorization for that specific object",
      "Only the document number",
      "The browser window size",
      "The user's screen resolution"
    ],
    answer: 0,
    explanation: "Object identifiers are not proof of permission. The server must authorize every object access using the authenticated user's permissions.",
    fix: "Perform server-side object-level authorization checks on every request."
  },
  {
    type: "File Upload Security",
    icon: "📁",
    title: "Safe File Uploads",
    description: "Learn how applications should validate uploaded files.",
    objective: "Review a fictional profile-picture upload feature.",
    scenario: "The application trusts the filename extension supplied by the browser without validating the actual file.",
    question: "Which is a safer upload policy?",
    options: [
      "Validate content, type, size, and store files safely",
      "Trust every filename",
      "Allow every file type",
      "Save all uploads as executable files"
    ],
    answer: 0,
    explanation: "File extensions and browser-supplied content types can be misleading. Uploads need layered validation and safe storage.",
    fix: "Use allowlisted file types, inspect file content, enforce size limits, generate server-side filenames, and store uploads outside executable web paths."
  },
  {
    type: "CSRF",
    icon: "🛡️",
    title: "Request Protection",
    description: "Understand how applications protect sensitive actions from unwanted requests.",
    objective: "Review a fictional account-settings application.",
    scenario: "The application accepts a sensitive account change without verifying that the request came from an authorized application interaction.",
    question: "Which defense is commonly used?",
    options: [
      "CSRF tokens and appropriate cookie settings",
      "A larger logo",
      "A public profile",
      "More CSS animations"
    ],
    answer: 0,
    explanation: "Anti-CSRF tokens help validate sensitive requests. SameSite cookies provide an additional layer of protection.",
    fix: "Use unpredictable CSRF tokens, appropriate SameSite cookie settings, and origin checks where suitable."
  }
];

const $ = id => document.getElementById(id);

let selectedMode = "template";
let currentLab = null;
let completed = JSON.parse(localStorage.getItem("ca_completed") || "[]");
let xp = Number(localStorage.getItem("ca_xp") || 0);

function showPage(page) {
  document.querySelectorAll(".page").forEach(el => el.classList.add("hidden"));
  $(page).classList.remove("hidden");

  document.querySelectorAll(".nav").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  const titles = {
    dashboard: "Dashboard",
    generator: "Lab Generator",
    challenges: "Challenges",
    progress: "My Progress"
  };

  $("pageTitle").textContent = titles[page];
  if (page === "progress") updateStats();
}

document.querySelectorAll(".nav").forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.page));
});

document.querySelectorAll(".mode").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedMode = btn.dataset.mode;
    document.querySelectorAll(".mode").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");

    $("modeDescription").textContent =
      selectedMode === "template"
        ? "Generate a lab from the built-in training library."
        : "AI mode requires a secure server-side AI connection. Demo generation remains available through templates.";
  });
});

function renderCategories() {
  $("categoryGrid").innerHTML = labs.map(lab => `
    <div class="category">
      <div class="symbol">${lab.icon}</div>
      <h3>${lab.type}</h3>
      <p>${lab.description}</p>
    </div>
  `).join("");
}

function renderChallenges() {
  $("challengeList").innerHTML = labs.map((lab, index) => `
    <div class="challenge">
      <div class="symbol">${lab.icon}</div>
      <h3>${lab.type}</h3>
      <p>${lab.description}</p>
      <button class="secondary" onclick="generateByIndex(${index})">
        Open training lab →
      </button>
    </div>
  `).join("");
}

function generateByIndex(index) {
  $("labType").value = labs[index].type;
  showPage("generator");
  generateLab();
}

function generateLab() {
  const type = $("labType").value;
  const difficulty = $("difficulty").value;
  currentLab = labs.find(lab => lab.type === type);

  $("generatorMessage").textContent =
    selectedMode === "ai"
      ? "AI service is not connected yet. Showing the built-in safe demo template."
      : "Template generated successfully.";

  const isCompleted = completed.includes(type);

  $("generatedLab").innerHTML = `
    <div class="lab-result">
      <div class="tag">● SAFE SIMULATED LAB</div>
      <h3>${currentLab.icon} ${currentLab.title}</h3>
      <p>${currentLab.description}</p>
      <p><b>Difficulty:</b> ${difficulty}</p>

      <div class="objective">
        <b>Mission objective</b>
        <p>${currentLab.objective}</p>
      </div>

      <h3>Scenario</h3>
      <p>${currentLab.scenario}</p>

      <h3>Knowledge Check</h3>
      <p>${currentLab.question}</p>

      <div id="answerOptions">
        ${currentLab.options.map((option, i) => `
          <button class="mode" style="display:block;width:100%;margin:8px 0;text-align:left"
            onclick="checkAnswer(${i})">${i + 1}. ${option}</button>
        `).join("")}
      </div>

      <div id="feedback"></div>
      <p class="muted">This is a conceptual simulation, not a live vulnerable website.</p>
    </div>
  `;
}

function checkAnswer(choice) {
  if (!currentLab) return;

  const feedback = $("feedback");
  if (choice === currentLab.answer) {
    const alreadyDone = completed.includes(currentLab.type);

    feedback.innerHTML = `
      <div class="objective">
        <h3>✓ Correct answer!</h3>
        <p>${currentLab.explanation}</p>
        <b>Recommended protection:</b>
        <p>${currentLab.fix}</p>
        ${alreadyDone ? "<p>Already completed. Your XP was not added again.</p>" : "<p>+100 XP earned!</p>"}
      </div>
    `;

    if (!alreadyDone) {
      completed.push(currentLab.type);
      xp += 100;
      saveProgress();
    }
  } else {
    feedback.innerHTML = `
      <div class="objective">
        <b>Not quite. Try again.</b>
        <p>Review the scenario and think about the security control that protects the application.</p>
      </div>
    `;
  }
}

function saveProgress() {
  localStorage.setItem("ca_completed", JSON.stringify(completed));
  localStorage.setItem("ca_xp", String(xp));
  updateStats();
}

function updateStats() {
  const level = Math.floor(xp / 300) + 1;
  const progress = (xp % 300) / 300 * 100;

  $("completedCount").textContent = completed.length;
  $("xpCount").textContent = xp;
  $("levelCount").textContent = level;

  $("progressCompleted").textContent = completed.length;
  $("progressXP").textContent = xp;
  $("progressLevel").textContent = level;
  $("progressBar").style.width = progress + "%";
}

function resetProgress() {
  if (!confirm("Reset all local training progress?")) return;
  completed = [];
  xp = 0;
  saveProgress();
}

$("generateBtn").addEventListener("click", generateLab);

renderCategories();
renderChallenges();
updateStats();
