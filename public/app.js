const list = document.querySelector("#list");
const select = document.querySelector("#mohafazat");

async function showAnimals() {
  const area = encodeURIComponent(select.value);
  const response = await fetch(`/animals?mohafazat=${area}`);
  let animals = await response.json();

  list.textContent = ""; // remove old cards

  if (animals.length === 0) {
    list.textContent = "No cases in this area.";
  }

  for (const animal of animals) {
    const card = document.createElement("div");
    card.className = "card";
    card.classList.add(animal.urgency);
    card.textContent = `${animal.name || animal.type} - ${animal.city}
Problem: ${animal.description}
Urgency: ${animal.urgency}
Seen by vet: ${animal.seenByVet ? "Yes" : "No"}
Money needed: $${animal.moneyNeeded}`;

    const details = document.createElement("div");
    details.className = "hidden";
    details.textContent = `Type: ${animal.type}
Mohafazat: ${animal.mohafazat}
Found on: ${animal.dateFound}
Last updated: ${animal.lastUpdated}
Case: ${animal.status}`;
    card.appendChild(details);

    card.addEventListener("click", () => {
      details.classList.toggle("hidden");
    });
    list.appendChild(card);
  }
}

select.addEventListener("change", showAnimals); // when the choice changes
showAnimals(); // once at the start