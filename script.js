(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Listings ---------- */
  const grid = $("#listingGrid");
  function renderListings(filter) {
    const items = LISTINGS.filter((l) => filter === "all" || l.type === filter);
    grid.innerHTML = items.map((l) => {
      const meta = [];
      if (l.beds != null) meta.push(`${l.beds} Beds`);
      if (l.baths != null) meta.push(`${l.baths} Baths`);
      meta.push(l.category);
      return `
        <article class="card reveal">
          <a href="${esc(l.link)}" target="_blank" rel="noopener">
            <div class="card-media">
              <span class="tag">${l.type === "rent" ? "For Rent" : "For Sale"}</span>
              <img src="${esc(l.image)}" alt="${esc(l.name)}" loading="lazy" referrerpolicy="no-referrer" />
              <span class="card-price">${esc(l.price)}</span>
            </div>
            <div class="card-body">
              <h3>${esc(l.name)}</h3>
              <p class="addr">${esc(l.address)} · ${esc(l.area)}</p>
              <div class="card-meta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
              <span class="card-link">View Listing</span>
            </div>
          </a>
        </article>`;
    }).join("");
    observeReveals();
  }
  $$(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderListings(btn.dataset.filter);
    })
  );

  /* ---------- Contact details from SITE settings ---------- */
  const waBase = `https://wa.me/${SITE.phone}`;
  const waText = encodeURIComponent("Hi Isaac, I found you through your website and would like to chat about a property.");
  $("#waLink").href = `${waBase}?text=${waText}`;
  $("#waLink").textContent = SITE.phoneDisplay;
  $("#waFloat").href = `${waBase}?text=${waText}`;
  $("#mailLink").href = `mailto:${SITE.email}`;
  $("#mailLink").textContent = SITE.email;
  $("#pgLink").href = SITE.propertyGuruProfile;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Contact form ---------- */
  const form = $("#contactForm");
  const status = $("#formStatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (SITE.formEndpoint) {
      status.textContent = "Sending…";
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error();
        form.reset();
        status.textContent = "Thank you! I’ll be in touch shortly.";
      } catch {
        status.textContent = "Sorry, something went wrong. Please WhatsApp me instead.";
      }
      return;
    }
    // Fallback: open WhatsApp with the enquiry pre-filled
    const msg = `Hi Isaac, I'm ${data.name} (${data.phone}${data.email ? ", " + data.email : ""}).\nInterested in: ${data.interest}\n${data.message || ""}`;
    window.open(`${waBase}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    status.textContent = "Opening WhatsApp with your enquiry…";
  });

  /* ---------- Read more ---------- */
  $$(".read-more").forEach((btn) =>
    btn.addEventListener("click", () => {
      const more = $(".more", btn.parentElement);
      more.hidden = !more.hidden;
      btn.textContent = more.hidden ? "Read full review" : "Show less";
    })
  );

  /* ---------- Header + mobile nav ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const toggle = $("#navToggle");
  const nav = $("#nav");
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    toggle.classList.toggle("open");
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.classList.remove("open");
  }));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  function observeReveals() { $$(".reveal:not(.in)").forEach((el) => io.observe(el)); }
  renderListings("all"); // also calls observeReveals()
})();
