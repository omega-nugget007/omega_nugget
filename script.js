// ✍️ Effet de typing sur le slogan
const taglineText = "Gaming Youtube Creator";
let i = 0;

function typeWriter() {
  if (i < taglineText.length) {
    document.getElementById("tagline").textContent += taglineText.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
window.addEventListener("DOMContentLoaded", typeWriter);

// 🎬 Révélation des sections au scroll
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

// 🌌 Fond animé avec particules
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,
    size: Math.random() * 2 + 1
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.shadowColor = "#ff3c3c";
    ctx.shadowBlur = 10; // intensité de la lueur
    ctx.fillStyle = "#ff3c3c";
    ctx.fill();
    ctx.shadowBlur = 0; // reset pour éviter accumulation
  });
  requestAnimationFrame(animateParticles);
}

animateParticles();

// 🧭 Scroll fluide vers la section vidéos
document.querySelector(".scroll-down")?.addEventListener("click", e => {
  e.preventDefault();
  document.querySelector("#videos").scrollIntoView({ behavior: "smooth" });
});


