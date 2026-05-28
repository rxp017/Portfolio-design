/* === 1. SMOOTH SCROLL (Lenis) === */
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* === 2. BUILD GLASS GRID === */
document.addEventListener("DOMContentLoaded", () => {
  // Inject Bio
  const bioBox = document.getElementById("about-text");
  if (bioBox) bioBox.innerText = portfolioData.bio;

  // Inject Projects
  const grid = document.getElementById("project-grid");
  if (grid) {
    portfolioData.projects.forEach((proj, index) => {
      let card = document.createElement("div");
      card.className = "project-card"; // This triggers the CSS Glass effect
      card.innerHTML = `
                <div style="margin-bottom:20px; color:#666;">0${index + 1}</div>
                <h3>${proj.title}</h3>
                <p>${proj.desc}</p>
                <div class="tags">
                    ${proj.tags.map((tag) => `<span>${tag}</span>`).join("")}
                </div>
            `;
      grid.appendChild(card);
    });
  }

  // GSAP Animations
  gsap.registerPlugin(ScrollTrigger);

  // Hero Text Parallax
  gsap.to(".reveal-text", {
    y: -100,
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // Glass Cards Pop-in
  gsap.from(".project-card", {
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    scrollTrigger: {
      trigger: "#project-grid",
      start: "top 80%",
    },
  });
});
