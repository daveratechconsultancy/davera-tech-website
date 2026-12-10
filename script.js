// Replace this with DavEra's WhatsApp Business number, including country code.
// Example India format: 919876543210 (digits only; no +, spaces or dashes).
const DAVERA_WHATSAPP_NUMBER = "REPLACE_WITH_WHATSAPP_NUMBER";

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("leadForm").addEventListener("submit", event => {
  event.preventDefault();
  if (DAVERA_WHATSAPP_NUMBER === "REPLACE_WITH_WHATSAPP_NUMBER") {
    alert("Please configure DavEra's WhatsApp number in script.js before publishing.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello DavEra Tech Consultancy,",
    "",
    `Name: ${data.get("name")}`,
    `Business / profession: ${data.get("business") || "Not provided"}`,
    `Requirement: ${data.get("service")}`,
    `Details: ${data.get("message") || "Not provided"}`
  ].join("\n");
  window.open(`https://wa.me/${DAVERA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
