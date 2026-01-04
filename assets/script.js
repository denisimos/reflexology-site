// Simple helper for current year in footer
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = new Date().getFullYear();
});
