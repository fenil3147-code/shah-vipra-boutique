// Add the boutique's WhatsApp number with country code, without + or spaces.
// Example format: 919876543210
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add Shah Vipra Boutique's WhatsApp number in script.js first.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = `Hello Shah Vipra Boutique!%0AName: ${encodeURIComponent(data.get("name"))}%0AMobile: ${encodeURIComponent(data.get("phone"))}%0AInterested in: ${encodeURIComponent(data.get("interest"))}%0AMessage: ${encodeURIComponent(data.get("message") || "Please share details.")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener");
});
