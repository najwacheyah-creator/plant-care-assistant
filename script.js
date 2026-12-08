
// ==================================
// PLANT CARE ASSISTANT
// Botanical Plant Profile System
// ==================================

// Get HTML elements
const plantForm = document.getElementById("plantForm");
const plantList = document.getElementById("plantList");

// Load saved plant profiles
let plants = JSON.parse(
  localStorage.getItem("myPlants") || "[]"
);

// Save plants to browser
function savePlants() {
  localStorage.setItem(
    "myPlants",
    JSON.stringify(plants)
  );
}

// Display plant profiles
function displayPlants() {

  plantList.innerHTML = "";

  if (plants.length === 0) {
    plantList.textContent = "No plants recorded yet.";
    return;
  }

  plants.forEach((plant, index) => {

    const card = document.createElement("div");
    card.className = "plant-card";

    const title = document.createElement("h3");
    title.textContent = "🌿 " + plant.commonName;

    const scientific = document.createElement("p");
    scientific.textContent =
      "Scientific name: " +
      (plant.scientificName || "Not recorded");

    const family = document.createElement("p");
    family.textContent =
      "Family: " + (plant.family || "Not recorded");

    const genus = document.createElement("p");
    genus.textContent =
      "Genus: " + (plant.genus || "Not recorded");

    const watering = document.createElement("p");
    watering.textContent =
      "Watering: " + (plant.watering || "Not recorded");

    const light = document.createElement("p");
    light.textContent =
      "Light: " + (plant.light || "Not recorded");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Profile";

    deleteButton.addEventListener("click", () => {

      const confirmation = confirm(
        "Are you sure you want to delete this plant?"
      );

      if (confirmation) {
        plants.splice(index, 1);
        savePlants();
        displayPlants();
      }

    });

    card.appendChild(title);
    card.appendChild(scientific);
    card.appendChild(family);
    card.appendChild(genus);
    card.appendChild(watering);
    card.appendChild(light);
    card.appendChild(deleteButton);

    plantList.appendChild(card);

  });

}

// Add new plant profile
plantForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const newPlant = {

    commonName: document.getElementById("commonName").value.trim(),

    scientificName: document.getElementById("scientificName").value.trim(),

    family: document.getElementById("family").value.trim(),

    genus: document.getElementById("genus").value.trim(),

    watering: document.getElementById("watering").value.trim(),

    light: document.getElementById("light").value.trim()

  };

  if (!newPlant.commonName) {
    alert("Please enter a plant name.");
    return;
  }

  plants.push(newPlant);

  savePlants();

  displayPlants();

  plantForm.reset();

  alert("Plant profile saved successfully!");

});

// Show existing plants when application opens
displayPlants();
