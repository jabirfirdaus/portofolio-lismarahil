const snowContainer = document.getElementById("snow-container");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (snowContainer && !prefersReducedMotion) {
  function createSnowflake() {
    const snowflake = document.createElement("span");
    const lifetime = Math.random() * 5000 + 6000;

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";
    snowflake.setAttribute("aria-hidden", "true");
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
    snowflake.style.animationDuration = lifetime / 1000 + "s";
    snowflake.style.opacity = Math.random() * 0.45 + 0.35;

    snowContainer.appendChild(snowflake);
    window.setTimeout(() => snowflake.remove(), lifetime);
  }

  window.setInterval(createSnowflake, 650);
}

function exploreStory() {
  document.getElementById("about")?.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}
