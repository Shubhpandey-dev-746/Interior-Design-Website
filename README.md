# LIVE SPACE — Interior Architecture & 3D Design Studio

A bespoke, editorial web platform crafted for **LIVE SPACE**, an interior architecture and turnkey design studio based in Indore, India. Built with clean semantic HTML5, modular CSS variables (Warm Alabaster Light Mode & Obsidian Dark Mode), Three.js WebGL 3D visualization, and vanilla JavaScript.

---

## 🌐 Live Website
👉 **[Visit LIVE SPACE Live Demo](https://shubhpandey-dev-746.github.io/Interior-Design-Website/)**

---

## ✨ Key Features

- **Editorial Landing Experience (`index.html`):** Luxury architectural typography paired with warm alabaster and obsidian color palettes, animated trust metrics, and curated bento showcase.
- **Interactive 3D Space Configurator (`visualizer.html`):**
  - Real-time **Three.js WebGL** 3D studio with soft shadows and procedural PBR wood, herringbone, marble, and fluted textures.
  - Switch between **Full 2/3 BHK Cutaway Home**, **Living Lounge**, **Master Suite**, and **Modular Kitchen** across multiple room scales.
  - Customize unlimited wall, floor, furniture, and trim colors, toggle modular furniture components, and switch between Morning, Evening, and Night Cove lighting moods.
- **Curated 15-Project Portfolio (`projects.html`):**
  - Staggered 12-column responsive gallery showcasing Living Rooms, Modular Kitchens, and Bedrooms across Indore.
  - Real-time category filtering (`All`, `Living Room`, `Modular Kitchen`, `Bedroom`) with zero layout gaps and full-screen lightbox preview.
- **End-to-End Services & 45-Day Process (`services.html`):**
  - Detailed breakdown of 3D Space Planning, Modular Joinery, Smart Lighting, and Turnkey Execution with a 4-step workflow timeline.
- **Interactive Cost Estimator & Consultation (`estimator.html` & `consult.html`):** Instant interior budget estimation and private site consultation booking.
- **Client Studio Portal (`login.html`):** Dual-mode Sign In & Create Account experience for clients to manage saved 3D floor plans and project estimates.
- **Dual Theme System & Motion (`css/theme.css` & `css/animations.css`):** Seamless Light & Dark mode switching with `localStorage` persistence, scroll-triggered reveals, button sheen sweeps, and mobile hamburger navigation.
- **Modular Shared Components (`components/` & `js/layout.js`):** Reusable glassmorphic navbar and studio footer injected dynamically across all pages.

---

## 📁 Project Structure

```text
Interior-Design-Website/
├── assets/                     # High-resolution interior photography (Living, Kitchen, Bedroom)
├── components/
│   ├── navbar.html             # Shared responsive navigation & mobile drawer component
│   └── footer.html             # Shared multi-column studio footer component
├── css/
│   ├── theme.css               # Light & Dark mode CSS custom properties
│   ├── style.css               # Global typography, buttons & landing page layout
│   ├── navbar.css              # Floating glassmorphic navbar & mobile hamburger styles
│   ├── footer.css              # Multi-column studio footer styles
│   ├── animations.css          # Scroll reveals, counter roll-up & button sheen motion
│   ├── projects.css            # Staggered gallery, filters & responsive breakpoints
│   ├── services.css            # Services cards & 45-day process timeline styles
│   ├── visualizer.css          # 3D Studio viewport & configurator sidebar styles
│   ├── estimator.css           # Interior cost calculator styles
│   ├── consult.css             # Private consultation form & contact strip styles
│   ├── login.css               # Client Portal (Sign In & Create Account) styles
|   └── reviews.css             # Client reviews section to (submit reviews) share styles
├── js/
│   ├── 3d/
│   │   ├── state.js            # Central 3D room, color, pattern & module state
│   │   ├── textures.js         # Procedural PBR wood, herringbone, marble & tile textures
│   │   ├── renderer.js         # Three.js WebGL scene, camera & 3-point studio lighting
│   │   ├── architecture.js     # Cutaway walls, baseboards, windows & LED cove strips
│   │   ├── furniture.js        # Modular 3D sofa, bed, island kitchen, plants & apartment
│   │   └── controller.js       # 360° orbit controls, camera presets & live UI bindings
│   ├── three.min.js            # Local Three.js WebGL library (zero external CDN dependency)
│   ├── theme.js                # Global Light/Dark theme toggle handler
│   ├── layout.js               # Dynamic navbar/footer loader & mobile menu controller
│   ├── animations.js           # Scroll progress bar, number counters & reveal observer
│   ├── projects.js             # Category filtering & lightbox preview script
│   ├── estimator.js            # Dynamic budget estimation logic
│   ├── consult.js              # Consultation form submission & confirmation handler
│   ├── login.js                # Client Portal auth switcher & validation script
|   └── reviews.js              # It is maintain and save to reviews
├── index.html                  # Home page
├── projects.html               # 15-project curated showcase
├── services.html               # Studio capabilities & workflow
├── visualizer.html             # Real-time 3D architectural space configurator
├── estimator.html              # Interior cost calculator
├── consult.html                # Private consultation booking page
├── login.html                  # Client Studio Portal (Login & Signup)
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

---

## 🚀 How to Clone & Run Locally

Follow these steps to run this project on your local machine:

### 1. Clone the Repository
```bash
git clone https://github.com
```

### 2. Navigate to the Project Directory
```bash
cd Interior-Design-Website
```

### 3. Run with a Local Server
Because `js/layout.js` uses `fetch()` to load `components/navbar.html` and `components/footer.html`, open the project using a local development server (such as **VS Code Live Server** or Python):

- **Using VS Code:** Right-click `index.html` and select **"Open with Live Server"**.
- **Using Python:**
  ```bash
  python -m http.server 5500
  ```
  Then open `http://localhost:5500` in your browser.

---

## 🛠️ Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** Modern CSS3 (CSS Grid, Flexbox, Custom Properties, Glassmorphism, Keyframe Motion)
- **3D Engine:** Three.js (WebGL, PBR Standard Materials, Soft Shadows)
- **Interactivity:** Vanilla JavaScript (ES6+ Modular Architecture)
- **Deployment:** GitHub Pages

---

## 📄 License

This project is created for **LIVE SPACE Interior Architecture**. Feel free to explore and reference the structure for learning purposes.
