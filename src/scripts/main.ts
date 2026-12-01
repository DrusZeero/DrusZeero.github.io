// Small progressive enhancements. Every page works without them.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu]");
const nav = document.getElementById("site-nav");
menuBtn?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open") ?? false;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

// Reveal on scroll
const reveals = document.querySelectorAll<HTMLElement>(".reveal");
if (reduced || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  reveals.forEach((el) => io.observe(el));
}

// Hero particles
const particles = document.querySelector<HTMLElement>("[data-particles]");
if (particles && !reduced) {
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("span");
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
    s.style.setProperty("--dy", `${(Math.random() - 0.5) * 120}px`);
    s.style.animationDuration = `${14 + Math.random() * 16}s`;
    s.style.animationDirection = Math.random() > 0.5 ? "alternate" : "alternate-reverse";
    const size = 2 + Math.random() * 3;
    s.style.width = s.style.height = `${size}px`;
    particles.appendChild(s);
  }
}

// Horizontal card rows
document.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => {
  const track = row.querySelector<HTMLElement>(".row-track");
  const prev = row.querySelector<HTMLButtonElement>(".row-arrow.prev");
  const next = row.querySelector<HTMLButtonElement>(".row-arrow.next");
  if (!track || !prev || !next) return;
  const update = () => {
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  const step = () => Math.max(track.clientWidth * 0.8, 280);
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduced ? "auto" : "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduced ? "auto" : "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
});

// Filter chips (projects page): one group by area, one by status, combined.
document.querySelectorAll<HTMLElement>("[data-filters]").forEach((root) => {
  const target = document.querySelector<HTMLElement>(root.dataset.filters!);
  const empty = document.querySelector<HTMLElement>(root.dataset.empty ?? "");
  const buttons = root.querySelectorAll<HTMLButtonElement>("button[data-filter]");
  const state: Record<string, string> = { cat: "all", status: "all" };
  const apply = () => {
    let shown = 0;
    target?.querySelectorAll<HTMLElement>("[data-cat]").forEach((card) => {
      const ok =
        (state.cat === "all" || card.dataset.cat === state.cat) &&
        (state.status === "all" || card.dataset.status === state.status);
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
    const tag = state.cat !== "all" ? state.cat : state.status !== "all" ? state.status : "";
    history.replaceState(null, "", tag ? `#${tag}` : location.pathname);
  };
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      const key = b.dataset.key ?? "cat";
      state[key] = b.dataset.filter!;
      buttons.forEach((x) => {
        if ((x.dataset.key ?? "cat") === key) x.setAttribute("aria-pressed", String(x === b));
      });
      apply();
    }),
  );
  const fromHash = location.hash.slice(1);
  if (fromHash) root.querySelector<HTMLButtonElement>(`button[data-filter="${fromHash}"]`)?.click();
});

// Contact form → prefilled email
const form = document.querySelector<HTMLFormElement>("[data-inquiry]");
if (form) {
  const types = form.querySelectorAll<HTMLButtonElement>("button[data-type]");
  let chosen = "";
  types.forEach((t) =>
    t.addEventListener("click", () => {
      chosen = t.dataset.type!;
      types.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
    }),
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const to = form.dataset.email;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const msg = String(data.get("message") ?? "").trim();
    const subject = `${chosen || "Hello"} · from ${name || "your website"}`;
    const body = `${msg}\n\n${name}${email ? ` <${email}>` : ""}${chosen ? `\nTopic: ${chosen}` : ""}`;
    if (to) window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
