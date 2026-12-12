document.addEventListener("DOMContentLoaded", () => {
  const parser = new DOMParser();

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

        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll(".navbar .nav-lists a").forEach((link) => {
          if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
          }
        });

        const btn = document.getElementById("modeBtn");
        if (btn && document.body.classList.contains("dark-mode")) {
          btn.textContent = "☀️";
        }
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

document.querySelectorAll(".navbar .nav-lists a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});
