// Smooth scroll effect (لو هتزود sections بعدين)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Simple interaction effect
const btn = document.querySelector(".main");

if (btn) {
  btn.addEventListener("click", () => {
    console.log("User clicked Get Started 🚀");
  });
}