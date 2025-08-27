const sunElement = document.getElementById("sun");
const moonElement = document.getElementById("moon");
const sunContainer = document.getElementById("sun-container");
const moonContainer = document.getElementById("moon-container");
const slider = document.getElementById("day-dial");
const backgroundElement = document.getElementById("sun-dial");

let sunPosition = Number(sunElement.style.rotate);
let moonPosition = Number(moonElement.style.rotate);

// start rotation position for containers: -40deg
// end position: 230deg

slider.addEventListener("input", () => {
  const sliderValue = parseInt(slider.value);
  if (sliderValue < 50) {
    if (moonContainer.classList.contains("motion")) {
      if (moonPosition > 0) moonContainer.style.transform = "rotate(300deg)";
      setTimeout(() => {
        moonContainer.classList.toggle("motion");
        moonPosition = 0;
        moonContainer.style.transform = "rotate(0)";
      }, 600);
    }
    if (!sunContainer.classList.contains("motion")) {
      sunContainer.classList.toggle("motion");
    }

    const rawRotation = -60 + (sliderValue / 45) * 300;
    sunPosition = rawRotation;
    sunContainer.style.transform = `rotate(${sunPosition}deg)`;
  } else {
    if (sunContainer.classList.contains("motion")) {
      if (sunPosition > 0) sunContainer.style.transform = "rotate(300deg)";
      setTimeout(() => {
        sunContainer.classList.toggle("motion");
        sunPosition = 0;
        sunContainer.style.transform = "rotate(0)";
      }, 600);
    }
    if (!moonContainer.classList.contains("motion"))
      moonContainer.classList.toggle("motion");

    const rawRotation = -60 + ((sliderValue - 45) / 45) * 300;
    moonPosition = rawRotation;
    moonContainer.style.transform = `rotate(${moonPosition}deg)`;
  }
});
