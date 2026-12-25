(() => {
  const KEY = "livespace_notes_v2";
  const PREVIEW_COUNT = 3;

  const SEED = [
    { quote: "Clean joinery and zero timeline drift from 3D approval to handover.", author: "Ananya S.", place: "Vijay Nagar", rating: 5 },
    { quote: "Warm lighting balance that actually holds up in evening photos.", author: "Rohit V.", place: "Palasia", rating: 5 },
    { quote: "Practical wardrobe depth without making the bedroom feel cramped.", author: "Neha J.", place: "Scheme 78", rating: 5 },
    { quote: "Quartz island countertop and fluted panels still look brand new.", author: "Siddharth M.", place: "AB Road", rating: 5 },
    { quote: "Site updates were clear and the carpentry finish felt bespoke.", author: "Priya D.", place: "Saket Nagar", rating: 4 },
    { quote: "Living room acoustics and concealed cabling solved every clutter issue.", author: "Karan T.", place: "Nipania", rating: 5 },
    { quote: "Good material options overall; one hardware hinge needed minor tuning.", author: "Meera K.", place: "Rau", rating: 4 },
    { quote: "Guest suite layout worked nicely for our parents' extended stay.", author: "Devansh P.", place: "Sudama Nagar", rating: 4 },
    { quote: "Balanced budget guidance without pushing unnecessary decor.", author: "Kavita R.", place: "Bhawarkua", rating: 3 },
    { quote: "Handover happened on schedule with neat site cleanup.", author: "Arjun G.", place: " Mahalakshmi Nagar", rating: 5 }
  ];

  const grid = document.getElementById("reviews-grid");
  const summary = document.getElementById("reviews-summary");
  const toggleBtn = document.getElementById("toggle-review-form");
  const moreWrap = document.querySelector(".reviews-more-wrap");
  const moreBtn = document.getElementById("toggle-more-reviews");
  const form = document.getElementById("review-form");
  const status = document.getElementById("review-status");
  if (!grid || !form) return;

  let showAll = false;

  const clampRating = (val) => {
    const n = Number(val);
    if (!Number.isFinite(n)) return 5;
    return Math.min(5, Math.max(1, Math.round(n)));
  };

  const read = () => {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "null");
      return Array.isArray(data) && data.length ? data : SEED;
    } catch {
      return SEED;
    }
  };

  const buildStars = (rating) => {
    const score = clampRating(rating);
    const el = document.createElement("div");
    el.className = "review-stars";
    el.setAttribute("aria-label", `${score} out of 5 stars`);

    for (let i = 1; i <= 5; i += 1) {
      const star = document.createElement("span");
      star.textContent = "★";
      if (i > score) star.className = "star-dim";
      el.appendChild(star);
    }
    return el;
  };

  const paint = () => {
    const all = read();
    const visible = showAll ? all : all.slice(0, PREVIEW_COUNT);

    grid.replaceChildren(...visible.map((item) => {
      const score = clampRating(item.rating);
      const note = document.createElement("article");
      note.className = "review-note";

      const top = document.createElement("div");
      top.appendChild(buildStars(score));

      const quote = document.createElement("blockquote");
      quote.className = "review-quote";
      quote.textContent = `“${item.quote}”`;

      const foot = document.createElement("div");
      foot.className = "review-footer";
      const who = document.createElement("span");
      who.textContent = item.place ? `${item.author} · ${item.place}` : item.author;
      const num = document.createElement("span");
      num.textContent = `${score} / 5`;

      foot.append(who, num);
      note.append(top, quote, foot);
      return note;
    }));

    const avg = all.reduce((acc, x) => acc + clampRating(x.rating), 0) / all.length;
    if (summary) summary.textContent = `${avg.toFixed(1)} ★ (${all.length})`;

    if (moreWrap && moreBtn) {
      const hasOverflow = all.length > PREVIEW_COUNT;
      moreWrap.hidden = !hasOverflow;
      moreBtn.textContent = showAll ? "Show less" : `More reviews (${all.length - PREVIEW_COUNT} more)`;
      moreBtn.setAttribute("aria-expanded", String(showAll));
    }
  };

  moreBtn?.addEventListener("click", () => {
    showAll = !showAll;
    paint();
  });

  toggleBtn?.addEventListener("click", () => {
    const open = form.hidden;
    form.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", String(open));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("reviewer-name").value.trim();
    const place = document.getElementById("reviewer-area").value.trim();
    const rating = clampRating(document.getElementById("reviewer-rating").value);
    const quote = document.getElementById("reviewer-comment").value.trim();
    if (!author || !quote) return;

    const next = [{ quote, author, place, rating }, ...read()];
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    paint();
    form.reset();
    form.hidden = true;
    toggleBtn?.setAttribute("aria-expanded", "false");
    if (status) status.textContent = "Added locally.";
  });

  paint();
})();