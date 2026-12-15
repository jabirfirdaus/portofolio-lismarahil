// ===================================
// FROZEN PORTFOLIO - RAHIL
// ===================================

// SNOW ANIMATION

const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
  const snow = document.createElement("div");

  snow.classList.add("snowflake");

  snow.innerHTML = "❄";

  // Posisi salju secara acak
  snow.style.left = Math.random() * 100 + "vw";

  // Ukuran salju
  snow.style.fontSize = Math.random() * 15 + 10 + "px";

  // Kecepatan salju
  snow.style.animationDuration = Math.random() * 5 + 5 + "s";

  // Transparansi salju
  snow.style.opacity = Math.random();

  snowContainer.appendChild(snow);

  // Menghapus salju setelah animasi selesai
  setTimeout(() => {
    snow.remove();
  }, 10000);
}

// Membuat salju terus turun

setInterval(createSnowflake, 400);

// ===================================
// BUTTON EXPLORE MY STORY
// ===================================

function exploreStory() {
  document.getElementById("about").scrollIntoView({
    behavior: "smooth",
  });
}
