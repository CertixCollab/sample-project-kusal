const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  },
);

revealElements.forEach((element) => observer.observe(element));

const currentYear = document.getElementById("year");

if (currentYear) {
  currentYear.textContent = `© ${new Date().getFullYear()} BotCalm. All rights reserved.`;
}

const navLinks = document.querySelectorAll(".nav-link");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const highlightNav = () => {
  const offset = window.scrollY + 140;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);

    if (!link) {
      return;
    }

    if (offset >= top && offset < bottom) {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    }
  });
};

window.addEventListener("scroll", highlightNav, { passive: true });
highlightNav();
