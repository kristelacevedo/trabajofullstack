window.myMenuFunction = function () {
  const i = document.getElementById("navMenu");
  if (!i) return;
  if (i.className === "nav-menu") {
    i.className += " responsive";
  } else {
    i.className = "nav-menu";
  }
};

// ============ Inicialización ============
window.addEventListener("DOMContentLoaded", function () {
  console.log("Página principal lista 🚀");

  // ====== Navegación activa ======
  const links = document.querySelectorAll(".nav-menu .link");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // ====== Animación de tarjetas de Comunidad ======
  const cards = document.querySelectorAll(".blog-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );
  cards.forEach(card => observer.observe(card));

  // ====== Botón "Volver arriba" ======
  const backTop = document.getElementById("backTop");
  if (backTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backTop.style.display = "block";
      } else {
        backTop.style.display = "none";
      }
    });
    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});