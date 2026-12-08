
function scrollToGames() {
    document.getElementById("games").scrollIntoView({
        behavior: "smooth"
    });
}

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".game-card");
const filters = document.querySelectorAll(".filter");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "all";

function updateGames() {
    let search = searchInput.value.toLowerCase();
    let visibleCount = 0;

    cards.forEach(function(card) {
        let category = card.dataset.category;
        let name = card.querySelector("h3").textContent.toLowerCase();

        let categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;

        let searchMatch = name.includes(search);

        if (categoryMatch && searchMatch) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    emptyMessage.style.display =
        visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", updateGames);

filters.forEach(function(button) {
    button.addEventListener("click", function() {
        filters.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        updateGames();
    });
});
