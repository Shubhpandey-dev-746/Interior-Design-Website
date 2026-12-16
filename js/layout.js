document.addEventListener("DOMContentLoaded", () => {
  const parser = new DOMParser();

  if (localStorage.getItem("theme") === "dark" || localStorage.getItem("livespace-theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

  // Load Navbar
  const navBox = document.getElementById("navbar-placeholder");
  if (navBox) {
    fetch("components/navbar.html")
      .then((res) => {
        if (!res.ok) throw new Error("Navbar file nahi mili: " + res.status);
        return res.text();
      })
      .then((html) => {
        const doc = parser.parseFromString(html, "text/html");
        const navElement = doc.querySelector("nav");
        if (navElement) {
          navBox.outerHTML = navElement.outerHTML;
        }

        // 1. Active link highlight
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll(".navbar .nav-lists a").forEach((link) => {
          if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
          }
        });

        // 2. Theme icon sync
        const btn = document.getElementById("modeBtn");
        if (btn) {
          const isDark = document.body.classList.contains("dark-mode");
          btn.textContent = isDark ? "☀️" : "🌙";
        }

        // 3. Instant 0ms Login <-> Logout Sync (Zero Jitter!)
        const user = JSON.parse(localStorage.getItem("livespace_user"));
        const authBtns = document.querySelectorAll("#login-btn, .auth-nav-btn");
        authBtns.forEach((authBtn) => {
          if (user) {
            authBtn.textContent = "Logout";
            authBtn.href = "#";
            authBtn.onclick = (e) => {
              e.preventDefault();
              localStorage.removeItem("livespace_user");
              window.location.replace("index.html");
            };
          } else {
            authBtn.textContent = "Login";
            authBtn.href = "login.html";
          }
        });
      })
      .catch((err) => console.error("Navbar Error:", err));
  }

  // Load Footer
  const footerBox = document.getElementById("footer-placeholder");
  if (footerBox) {
    fetch("components/footer.html")
      .then((res) => {
        if (!res.ok) throw new Error("Footer file nahi mili: " + res.status);
        return res.text();
      })
      .then((html) => {
        const doc = parser.parseFromString(html, "text/html");
        const footerElement = doc.querySelector("footer");
        if (footerElement) {
          footerBox.outerHTML = footerElement.outerHTML;
        }
      })
      .catch((err) => console.error("Footer Error:", err));
  }
});

document.addEventListener("click", (e) => {
  const burger = e.target.closest("#hamburgerBtn");
  const navLists = document.getElementById("navLists");
  if (!navLists) return;

  if (burger) {
    const isOpen = navLists.classList.toggle("is-open");
    burger.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
    return;
  }

  if (e.target.closest("#navLists a") || !e.target.closest(".navbar")) {
    navLists.classList.remove("is-open");
    document.getElementById("hamburgerBtn")?.classList.remove("is-open");
  }
});
