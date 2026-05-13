const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = contactForm.querySelector(".form-feedback");
    const nome = contactForm.nome.value.trim();
    if (feedback) feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
    contactForm.reset();
  });
}