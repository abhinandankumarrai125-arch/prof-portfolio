// ---------------------------------------------------------
// Footer year
// ---------------------------------------------------------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------------------------------------------------------
// Terminal typing effect (respects reduced-motion preference)
// ---------------------------------------------------------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typedLine = document.getElementById('typedLine');
const fullText = "Building full-stack products that solve real problems.";

if (typedLine) {
  if (prefersReducedMotion) {
    typedLine.textContent = fullText;
  } else {
    let i = 0;
    const type = () => {
      if (i <= fullText.length) {
        typedLine.textContent = fullText.slice(0, i);
        i++;
        setTimeout(type, 35);
      }
    };
    // Start after the terminal has had a moment to render
    setTimeout(type, 500);
  }
}

// ---------------------------------------------------------
// Active tab highlighting based on scroll position
// ---------------------------------------------------------
const sections = document.querySelectorAll('main .pane[id]');
const tabs = document.querySelectorAll('.tab');

const setActiveTab = (id) => {
  tabs.forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.tab === id);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveTab(entry.target.id);
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

sections.forEach((section) => {
  if (section.id !== 'hero') observer.observe(section);
});

// ---------------------------------------------------------
// Mobile nav toggle
// ---------------------------------------------------------
const menuToggle = document.getElementById('menuToggle');
const tabbar = document.getElementById('tabbar');

if (menuToggle && tabbar) {
  menuToggle.addEventListener('click', () => {
    const isOpen = tabbar.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  tabbar.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      tabbar.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
