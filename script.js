
// Plant Care Assistant

const plantInput = document.getElementById("plantInput");
const addButton = document.getElementById("addButton");
const plantList = document.getElementById("plantList");

// Load saved plants
let plants = JSON.parse(
  localStorage.getItem("myPlants") || "[]"
);

// Display plants
function displayPlants() {
  plantList.innerHTML = "";

  plants.forEach((plant, index) => {
    const card = document.createElement("div");
    card.className = "plant-card";

    const name = document.createElement("h3");
    name.textContent = "🌿 " + plant;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      plants.splice(index, 1);
      savePlants();
    });

    card.appendChild(name);
    card.appendChild(deleteButton);
    plantList.appendChild(card);
  });
}

// Save plants
function savePlants() {
  localStorage.setItem(
    "myPlants",
    JSON.stringify(plants)
  );

  displayPlants();
}

// Add a new plant
addButton.addEventListener("click", () => {
  const plantName = plantInput.value.trim();

  if (plantName === "") {
    alert("Please enter a plant name.");
    return;
  }

  plants.push(plantName);

  plantInput.value = "";
  savePlants();
});

// Initial display
displayPlants();
