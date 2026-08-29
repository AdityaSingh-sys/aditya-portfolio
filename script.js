// -----------------------------
// 1. Mobile navigation
// -----------------------------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// -----------------------------
// 2. Dark / light mode
// -----------------------------
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "☾" : "☀";
});

// -----------------------------
// 3. Typing animation
// -----------------------------
const typedText = document.getElementById("typedText");
const words = ["Web Developer", "Frontend Developer", "JavaScript Developer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = words[wordIndex];

  typedText.textContent = deleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  let delay = deleting ? 45 : 85;

  if (!deleting && charIndex === current.length + 1) {
    deleting = true;
    delay = 1300;
  } else if (deleting && charIndex < 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    charIndex = 0;
    delay = 350;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();

// -----------------------------
// 4. Scroll reveal animation
// -----------------------------
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(item => revealObserver.observe(item));

// -----------------------------
// 5. Animated statistics
// -----------------------------
const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;

const counterObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;

    counters.forEach(counter => {
      const target = Number(counter.dataset.count);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));

      const update = () => {
        current += step;
        if (current >= target) {
          counter.textContent = target + (target > 1 ? "+" : "");
          return;
        }
        counter.textContent = current;
        requestAnimationFrame(update);
      };

      update();
    });
  }
}, { threshold: 0.5 });

counterObserver.observe(document.querySelector(".stats"));

// -----------------------------
// 6. Project filtering
// -----------------------------
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(btn => btn.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;

    projects.forEach(project => {
      const show = category === "all" || project.dataset.category === category;
      project.classList.toggle("hidden", !show);
    });
  });
});

// -----------------------------
// 7. Active navigation while scrolling
// -----------------------------
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle("active", item.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => sectionObserver.observe(section));

// -----------------------------
// 8. Contact form interaction
// -----------------------------
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  formMessage.textContent = `Thanks${name ? ", " + name : ""}! Your message is ready to be connected to a backend/email service.`;
  contactForm.reset();
});

// -----------------------------
// 9. Footer year
// -----------------------------
document.getElementById("year").textContent = new Date().getFullYear();
