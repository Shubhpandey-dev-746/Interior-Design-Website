document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("modeBtn");

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (btn) btn.textContent = "☀️";
  }
});

function changeTheme() {
  document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("modeBtn");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    if (btn) btn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    if (btn) btn.textContent = "🌙";
  }
}
