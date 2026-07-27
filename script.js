const sections = document.querySelectorAll(".hidden");
const animatedItems = document.querySelectorAll(
  ".technology-card, .project-card",
);
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

animatedItems.forEach((item, index) => {
  item.classList.add("reveal-item");
  item.style.setProperty("--reveal-delay", `${(index % 6) * 70}ms`);
});

if (reducedMotion || !("IntersectionObserver" in window)) {
  sections.forEach((section) => section.classList.add("show"));
  animatedItems.forEach((item) => item.classList.add("revealed"));
} else {
  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  const itemObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  sections.forEach((section) => sectionObserver.observe(section));
  animatedItems.forEach((item) => itemObserver.observe(item));
}
