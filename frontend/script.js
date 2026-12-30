

console.log("Welcome to CampusPulse!");

// Our opportunity data
const opportunities = [
    {
        id: 1,
        title: "Software Developer Intern",
        company: "Google",
        category: "Internship",
        deadline: "15 January 2027"
    },
    {
        id: 2,
        title: "Web Development Hackathon",
        company: "Tech Community",
        category: "Hackathon",
        deadline: "20 January 2027"
    },
    {
        id: 3,
        title: "Business Case Competition",
        company: "Campus Club",
        category: "Competition",
        deadline: "25 January 2027"
    },
    {
        id: 4,
        title: "Data Analyst Intern",
        company: "Microsoft",
        category: "Internship",
        deadline: "30 January 2027"
    }
];

// Store saved opportunity IDs
let savedOpportunities = [];

// Get HTML elements
const opportunityList =
    document.getElementById("opportunity-list");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const noResults =
    document.getElementById("noResults");

// Display opportunities
function displayOpportunities(data) {

    opportunityList.innerHTML = "";

    data.forEach((opportunity) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${opportunity.title}</h3>
            <p>${opportunity.company}</p>
            <p>Category: ${opportunity.category}</p>
            <p>Deadline: ${opportunity.deadline}</p>
            <button class="save-btn"
                data-id="${opportunity.id}">
                Save Opportunity
            </button>
        `;

        opportunityList.appendChild(card);
    });

    noResults.hidden = data.length !== 0;
    displaySaved();
}

// Search and category filtering
function filterOpportunities() {

    const searchText =
        searchInput.value.toLowerCase();

    const selectedCategory =
        categoryFilter.value;

    const filtered = opportunities.filter((opportunity) => {

        const matchesSearch =
            opportunity.title.toLowerCase()
            .includes(searchText) ||
            opportunity.company.toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            opportunity.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayOpportunities(filtered);
}

// Listen for user input
searchInput.addEventListener("input", filterOpportunities);

categoryFilter.addEventListener("change", filterOpportunities);

// Initial display
displayOpportunities(opportunities);


// Display saved opportunities
function displaySaved() {

    const savedList = document.getElementById("saved-list");
    const savedEmpty = document.getElementById("saved-empty");

    savedList.innerHTML = "";

    const saved = opportunities.filter((opportunity) =>
        savedOpportunities.includes(opportunity.id)
    );

    savedEmpty.hidden = saved.length !== 0;

    saved.forEach((opportunity) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${opportunity.title}</h3>
            <p>${opportunity.company}</p>
            <button data-remove="${opportunity.id}">
                Remove
            </button>
        `;

        savedList.appendChild(card);
    });
}

// Handle save and remove clicks
document.addEventListener("click", (event) => {

    const saveButton = event.target.closest(".save-btn");
    const removeButton = event.target.closest("[data-remove]");

    if (saveButton) {
        const id = Number(saveButton.dataset.id);

        if (savedOpportunities.includes(id)) {
            savedOpportunities =
                savedOpportunities.filter(item => item !== id);
        } else {
            savedOpportunities.push(id);
        }

        filterOpportunities();
    }

    if (removeButton) {
        const id = Number(removeButton.dataset.remove);

        savedOpportunities =
            savedOpportunities.filter(item => item !== id);

        filterOpportunities();
    }
});

