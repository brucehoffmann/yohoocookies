const nodes = document.querySelectorAll("[data-reveal]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduce || !("IntersectionObserver" in window)) {
  nodes.forEach((node) => node.classList.add("is-in"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 },
  );
  nodes.forEach((node) => observer.observe(node));
}

const videos = document.querySelectorAll("video");
if (videos.length && "IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
    },
    { threshold: 0.35 },
  );
  videos.forEach((video) => videoObserver.observe(video));
}

const dock = document.querySelector(".wa-dock");
if (dock) {
  const toggle = dock.querySelector(".float-wa");
  const pop = dock.querySelector(".wa-pop");
  const field = dock.querySelector("textarea");

  const setOpen = (open) => {
    pop.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) field.focus();
  };

  toggle.addEventListener("click", () => setOpen(pop.hidden));
  dock.addEventListener("click", (event) => event.stopPropagation());
  document.addEventListener("click", () => {
    if (!pop.hidden) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !pop.hidden) setOpen(false);
  });

  pop.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = field.value.trim() || field.placeholder;
    const url = `https://wa.me/5551997115989?text=${encodeURIComponent(text)}`;
    window.location.assign(url);
  });
}
