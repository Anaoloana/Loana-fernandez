window.addEventListener("DOMContentLoaded", () => {
  const animatedBlocks = document.querySelectorAll(".quote-box, .module-copy");

  animatedBlocks.forEach((block) => {
    block.classList.add("reveal-left");
  });

  if (!("IntersectionObserver" in window)) {
    animatedBlocks.forEach((block) => block.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: "0px 0px -8% 0px"
  });

  animatedBlocks.forEach((block) => observer.observe(block));
});
