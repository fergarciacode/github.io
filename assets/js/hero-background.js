const backgrounds = [
    "5_dunes-and-ripples_pia24036-1041.webp",
    "8407784802_12a4f83273_b.jpg",
    "bernd-dittrich-oJ47mQoqc04-unsplash.jpg",
    "cementeriofractal.jpg",
    "ESP_042895_2495_RED.browse.jpg",
    "My_fractal_life_0.jpg",
    "Tail-1550px.jpg",
    "the-fractal-forest.jpg"
];
const backgroundRotationMs = 20 * 60 * 1000;
let previousBackgroundIndex = -1;
const backgroundAssetBase = new URL("../images/backgrounds/", document.currentScript.src);

function showRandomBackground() {
    let nextBackgroundIndex;

    do {
        nextBackgroundIndex = Math.floor(Math.random() * backgrounds.length);
    } while (backgrounds.length > 1 && nextBackgroundIndex === previousBackgroundIndex);

    const backgroundImage = `url("${new URL(backgrounds[nextBackgroundIndex], backgroundAssetBase).href}")`;
    document.documentElement.style.setProperty("--hero-background-image", backgroundImage);
    document.documentElement.style.setProperty("--body-background-image", backgroundImage);
    previousBackgroundIndex = nextBackgroundIndex;
}

showRandomBackground();
window.setInterval(showRandomBackground, backgroundRotationMs);
