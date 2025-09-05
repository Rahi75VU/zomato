// Small animations & interactions

// Animate placeholder typing effect
const input = document.querySelector("main input");
const placeholderText = "Search for restaurant, cuisine or a dish";
let i = 0;

function typeEffect() {
    if (i < placeholderText.length) {
        input.setAttribute("placeholder", placeholderText.substring(0, i+1));
        i++;
        setTimeout(typeEffect, 100);
    }
}
setTimeout(typeEffect, 1000); // start after 1s

// Header logo bounce animation on click
const logo = document.querySelector(".logo img");
logo.addEventListener("click", () => {
    logo.style.transform = "scale(1.3)";
    setTimeout(() => {
        logo.style.transform = "scale(1)";
    }, 300);
});

// Input glow effect on focus
input.addEventListener("focus", () => {
    input.style.boxShadow = "0px 0px 20px rgba(220, 20, 60, 0.7)";
});
input.addEventListener("blur", () => {
    input.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.3)";
});
