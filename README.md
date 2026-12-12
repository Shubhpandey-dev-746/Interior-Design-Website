# LIVE SPACE — Interior Architecture & Design Studio

A bespoke, editorial web platform crafted for **LIVE SPACE**, an interior architecture and turnkey design studio based in Indore, India. Built with clean semantic HTML5, modular CSS variables (Warm Alabaster Light Mode & Obsidian Dark Mode), and vanilla JavaScript.

---

## 🌐 Live Website
👉 **[Visit LIVE SPACE Live Demo](https://shubhpandey-dev-746.github.io/Interior-Design-Website/)**

---

## ✨ Key Features

- **Editorial Landing Experience (`index.html`):** Luxury architectural typography paired with warm alabaster and obsidian color palettes.
- **Curated 15-Project Portfolio (`projects.html`):**
  - Staggered 12-column responsive gallery showcasing Living Rooms, Modular Kitchens, and Bedrooms across Indore.
  - Real-time category filtering (`All`, `Living Room`, `Modular Kitchen`, `Bedroom`) with zero layout gaps.
  - Interactive full-screen lightbox image preview with `Esc` key support.
- **End-to-End Services & 45-Day Process (`services.html`):**
  - Detailed breakdown of 3D Space Planning, Modular Joinery, Smart Lighting, and Turnkey Execution.
  - 4-step studio workflow timeline from consultation to 10-year warranty handover.
- **Interactive Cost Estimator & Consultation (`estimator.html` & `consult.html`):** Instant interior budget estimation and private site consultation booking.
- **Dual Theme System (`css/theme.css`):** Seamless Light & Dark mode switching with `localStorage` persistence.
- **Modular Shared Components (`js/layout.js`):** Reusable glassmorphic navbar and studio footer injected dynamically across all pages.

---

## 📁 Project Structure

```text
Interior-Design-Website/
├── assets/                 # High-resolution interior photography (Living, Kitchen, Bedroom)
├── css/
│   ├── theme.css           # Light & Dark mode CSS custom properties
│   ├── style.css           # Global typography, buttons, and layout utilities
│   ├── navbar.css          # Floating glassmorphic navigation styles
│   ├── footer.css          # Multi-column studio footer styles
│   ├── projects.css        # Staggered gallery, filters & responsive breakpoints
│   └── services.css        # Services cards & 45-day process timeline styles
├── js/
│   ├── layout.js           # Dynamic navbar/footer loader & theme toggle logic
│   └── projects.js         # Category filtering & lightbox preview script
├── index.html              # Home page
├── projects.html           # 15-project curated showcase
├── services.html           # Studio capabilities & workflow
├── estimator.html          # Interior cost calculator
├── consult.html            # Consultation booking page
├── navbar.html             # Shared navigation component
├── footer.html             # Shared footer component
└── README.md               # Project documentation
```

---

## 🚀 How to Clone & Run Locally

Follow these steps to run this project on your local machine:

### 1. Clone the Repository
```bash
git clone https://github.com/Shubhpandey-dev-746/Interior-Design-Website.git
```

### 2. Navigate to the Project Directory
```bash
cd Interior-Design-Website
```

### 3. Run with a Local Server
Because `js/layout.js` uses `fetch()` to load `navbar.html` and `footer.html`, open the project using a local development server (such as **VS Code Live Server** or Python):

- **Using VS Code:** Right-click `index.html` and select **"Open with Live Server"**.
- **Using Python:**
  ```bash
  python -m http.server 5500
  ```
  Then open `http://localhost:5500` in your browser.

---

## 🛠️ Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** Modern CSS3 (CSS Grid, Flexbox, Custom Properties, Glassmorphism)
- **Interactivity:** Vanilla JavaScript (ES6+)
- **Deployment:** GitHub Pages

---

## 📄 License

This project is created for **LIVE SPACE Interior Architecture**. Feel free to explore and reference the structure for learning purposes.
