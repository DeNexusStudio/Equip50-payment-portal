
const EQUIP50_CONFIG = {
  logo: "assets/images/Logo.png",
  flutterwavePublicKey: "FLWPUBK-aad4caa901610c1cc392096880efa028-X",

  // Replace these placeholders with your real Google Form links.
  sponsorshipFormUrl: "https://forms.gle/CkPYY1UgKxJtRw4n9",
  partnershipFormUrl: "https://forms.gle/CkPYY1UgKxJtRw4n9",

  // Replace with your official bank transfer details.
  bankName: "UBA",
  accountName: "DeNexusDewPoint Ltd",
  accountNumber: "1027918598",
  transferInstructions: "Use your full name as the transfer narration/reference."
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
  document.querySelectorAll("[data-logo]").forEach(img => {
    img.src = EQUIP50_CONFIG.logo;
  });
});
