// Scroll to recipes when "Explore" is clicked
document.getElementById("explore-btn").addEventListener("click", () => {
    document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
});

// Recipe Search Filter
const searchInput = document.getElementById("searchInput");
const recipeCards = document.querySelectorAll(".recipe-card");

searchInput.addEventListener("keyup", () => {
    const term = searchInput.value.toLowerCase();
    recipeCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = title.includes(term) ? "block" : "none";
    });
});

// Newsletter subscription
const form = document.getElementById("newsletterForm");
const message = document.getElementById("message");

form.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("emailInput").value;
    if (email) {
        message.textContent = "Thank you for subscribing!";
        message.style.color = "green";
        form.reset();
    } else {
        message.textContent = "Please enter a valid email.";
        message.style.color = "red";
    }
});

