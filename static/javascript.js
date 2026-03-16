//  Snowfall Effect JavaScript
const snowContainer = document.querySelector(".snow-container");

const SNOW_COUNT = 80;

for (let i = 0; i < SNOW_COUNT; i++) {
    const snow = document.createElement("div");
    snow.classList.add("snowflake");
    snow.innerHTML = "₹";

    const size = Math.random() * 13 + 8;
    const fallDuration = Math.random() * 8 + 6;
    const swayDuration = Math.random() * 4 + 3;

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = size + "px";
    snow.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
    snow.style.opacity = Math.random() * 0.5 + 0.5;

    snowContainer.appendChild(snow);
}
