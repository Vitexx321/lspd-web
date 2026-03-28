// =========================
// 🔁 PRESMEROVANIA
// =========================

// na nábory (index.html)
function goToRecruitment() {
  window.location.href = "nabory.html";
}

// na login (index.html)
function goToLogin() {
  window.location.href = "login.html";
}


// =========================
// 📋 NÁBORY - ZOBRAZENIE FORMU
// =========================

function showForm() {
  const info = document.getElementById("infoBox");
  const form = document.getElementById("formBox");

  if (info && form) {
    info.style.display = "none";
    form.style.display = "block";
  }
}


// =========================
// 📩 ODOSLANIE PRIHLÁŠKY
// =========================

function submitForm() {
  const name = document.getElementById("name")?.value;
  const age = document.getElementById("age")?.value;
  const email = document.getElementById("email")?.value;
  const reason = document.getElementById("reason")?.value;

  // kontrola
  if (!name || !age || !email || !reason) {
    alert("Vyplň všetky polia!");
    return;
  }

  const app = { name, age, email, reason };

  let apps = JSON.parse(localStorage.getItem("applications")) || [];
  apps.push(app);

  localStorage.setItem("applications", JSON.stringify(apps));

  alert("Prihláška bola odoslaná!");
  location.reload();
}


// =========================
// 🔐 LOGIN SYSTEM
// =========================

function login() {
  const user = document.getElementById("username")?.value;
  const pass = document.getElementById("password")?.value;

  if (user === "admin" && pass === "1234") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "admin.html";
  } else {
    alert("Zlé prihlasovacie údaje!");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}


// =========================
// 🧑‍💼 ADMIN PANEL
// =========================

function checkLogin() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

function loadApplications() {
  const container = document.getElementById("applications");
  if (!container) return;

  const apps = JSON.parse(localStorage.getItem("applications")) || [];
  container.innerHTML = "";

  apps.forEach((app, index) => {
    const div = document.createElement("div");
    div.classList.add("box");

    div.innerHTML = `
      <p><b>Meno:</b> ${app.name}</p>
      <p><b>Vek:</b> ${app.age}</p>
      <p><b>Email:</b> ${app.email}</p>
      <p><b>Dôvod:</b> ${app.reason}</p>

      <button class="btn" onclick="approve(${index})">SCHVÁLIŤ</button>
      <button class="btn" onclick="reject(${index})">ZAMIETNUŤ</button>
    `;

    container.appendChild(div);
  });
}

function approve(index) {
  alert("Schválené ✅");
  removeApplication(index);
}

function reject(index) {
  alert("Zamietnuté ❌");
  removeApplication(index);
}

function removeApplication(index) {
  let apps = JSON.parse(localStorage.getItem("applications")) || [];
  apps.splice(index, 1);
  localStorage.setItem("applications", JSON.stringify(apps));
  loadApplications();
}


// =========================
// 🚀 AUTO SPUSTENIE
// =========================

document.addEventListener("DOMContentLoaded", () => {

  // ak sme na admin stránke
  if (document.getElementById("applications")) {
    checkLogin();
    loadApplications();
  }

  // Hlavné akordeóny
  document.querySelectorAll(".accordion").forEach(acc => {
    acc.addEventListener("click", function() {
      this.classList.toggle("active");
      const panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // VNORENÉ AKORDEÓNY - scrollovateľné a zatvárateľné
  document.querySelectorAll(".nested-accordion").forEach(acc => {
    acc.addEventListener("click", function() {
      this.classList.toggle("active");
      const panel = this.nextElementSibling;

      if (panel.style.display === "block") {
        panel.style.display = "none";
      } else {
        panel.style.display = "block";
        panel.style.overflowY = "auto";   // scroll povolený
        panel.style.maxHeight = "400px";  // fixná výška pre scroll
      }
    });
  });

});