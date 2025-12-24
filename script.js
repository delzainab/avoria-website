// Contact button
const contactBtn = document.querySelector(".btn");

contactBtn.addEventListener("click", () => {
    alert("Merci de nous contacter 💄");
});

// Animation products
const cards = document.querySelectorAll(".product-card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});
