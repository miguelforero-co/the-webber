// Intentionally tiny: all motion is CSS (see ../direction.md). This file exists
// only to pause illustration floats when the tab is hidden (battery courtesy).
document.addEventListener("visibilitychange", () => {
  document.querySelectorAll(".float").forEach((el) => {
    el.style.animationPlayState = document.hidden ? "paused" : "running";
  });
});
