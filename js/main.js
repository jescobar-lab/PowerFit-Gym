const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");

const secciones = document.querySelectorAll("main section");
const linksMenu = document.querySelectorAll(".menu-link");

const formulario = document.querySelector(".contacto-formulario");
const mensaje = formulario.querySelector(".mensaje-formulario");

const elementosReveal = document.querySelectorAll(
  ".plan, .testimonio, .beneficios-texto, .beneficios-imagenes img"
);
const esMobile = window.innerWidth <= 768;

btnMenu.addEventListener("click", () => {
  menu.classList.toggle("menu-activo");
  btnMenu.setAttribute(
    "aria-expanded",
    menu.classList.contains("menu-activo")
  );
});

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !btnMenu.contains(e.target)) {
    cerrarMenu();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarMenu();
  }
});

linksMenu.forEach(link => {
  link.addEventListener("click", () => {
    cerrarMenu();
  });
});

function cerrarMenu() {
  menu.classList.remove("menu-activo");
  btnMenu.setAttribute("aria-expanded", "false");
}

window.addEventListener("scroll", () => {
  let seccionActual = "";

  secciones.forEach(seccion => {
    const offset = seccion.offsetTop - 120;
    const height = seccion.offsetHeight;
    const scroll = window.scrollY;

    if (scroll >= offset && scroll < offset + height) {
      seccionActual = seccion.getAttribute("id");
    }
  });

  linksMenu.forEach(link => {
    link.classList.remove("activo");
    if (link.getAttribute("href") === `#${seccionActual}`) {
      link.classList.add("activo");
    }
  });
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = formulario.querySelector('input[type="text"]').value.trim();
  const whatsapp = formulario.querySelector('input[type="tel"]').value.trim();

  mensaje.className = "mensaje-formulario";

  if (!nombre || !whatsapp) {
    mensaje.textContent = "Por favor completa los campos obligatorios.";
    mensaje.classList.add("error");
    return;
  }

  mensaje.textContent = "¡Gracias! Te contactaremos muy pronto.";
  mensaje.classList.add("exito");
  formulario.reset();
});

elementosReveal.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: esMobile ? 0.05 : 0.15
  }
);

elementosReveal.forEach(el => observer.observe(el));


