// Waitlist form: pre-launch, no backend — confirm in-window, period style.
document.querySelector(".wait-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  btn.textContent = "¡Listo! Estás dentro";
  btn.disabled = true;
});
