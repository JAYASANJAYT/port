// Typing effect
const roles = ["Software Developer", "Machine Learning Enthusiast", "Python Developer", "Full-Stack Learner"];
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  else if (c > 0) c--;
  else { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, deleting ? 40 : 90);
}
type();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Skill bars fill when visible
const bars = document.querySelectorAll(".bar");
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelector("u").style.width = e.target.dataset.level + "%";
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => io.observe(b));

// Certification count stays in sync with the cards on the page
const certCount = document.querySelectorAll("#certifications .cert").length;
const countEl = document.querySelector("[data-count]");
if (countEl) countEl.textContent = certCount;
