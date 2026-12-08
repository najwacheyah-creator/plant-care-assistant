
const plantForm = document.getElementById("plantForm");
const plantList = document.getElementById("plantList");

// Retrieve existing plant records from browser storage
let plants = JSON.parse(localStorage.getItem("myPlants")) || [];

// Save plant records
function savePlants() {
  localStorage.setItem("myPlants", JSON.stringify(plants));
}

// Display plant collection
function displayPlants() {
  plantList.innerHTML = "";

  if (plants.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No plants recorded yet.";
    plantList.appendChild(message);
    return;
  }

  plants.forEach((plant, index) => {
    const card = document.createElement("div");
    card.className = "plant-card";

    const title = document.createElement("h3");
    title.textContent = plant.commonName || "Unnamed Plant";
    card.appendChild(title);

    const fields = [
      ["Scientific Name", plant.scientificName],
      ["Family", plant.family],
      ["Genus", plant.genus],
      ["Date Acquired", plant.dateAcquired],
      ["Location", plant.location],
      ["Growing Medium", plant.medium],
      ["Watering", plant.watering],
      ["Light Conditions", plant.light],
      ["Personal Notes", plant.notes]
    ];

    fields.forEach(([label, value]) => {
      if (value) {
        const paragraph = document.createElement("p");
        paragraph.textContent = `${label}: ${value}`;
        card.appendChild(paragraph);
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Plant";

    deleteButton.addEventListener("click", () => {
      plants.splice(index, 1);
      savePlants();
      displayPlants();
    });

    card.appendChild(deleteButton);
    plantList.appendChild(card);
  });
}

// Add a new plant
plantForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const newPlant = {
    commonName: document.getElementById("commonName").value.trim(),
    scientificName: document.getElementById("scientificName").value.trim(),
    family: document.getElementById("family").value.trim(),
    genus: document.getElementById("genus").value.trim(),
    dateAcquired: document.getElementById("dateAcquired").value,
    location: document.getElementById("location").value.trim(),
    medium: document.getElementById("medium").value.trim(),
    watering: document.getElementById("watering").value.trim(),
    light: document.getElementById("light").value.trim(),
    notes: document.getElementById("notes").value.trim()
  };

  plants.push(newPlant);

  savePlants();
  displayPlants();

  plantForm.reset();
});

// Display existing records when the website opens
displayPlants();
