const roommates = [
  {
    name: "Karim Ahmed",
    details: "Computer Science • Cairo University • Giza governorate",
    initials: "KA"
  },
  {
    name: "Mostafa Ali",
    details: "Engineering • Cairo University • Alexandria governorate",
    initials: "MA"
  }
];

function renderRoommates(list) {
  const grid = document.getElementById("roommatesGrid");
  if (!grid) return;

  grid.innerHTML = list
    .map(
      (r) => `
        <div class="roommate-card">
          <div>
            <p class="roommate-name">${r.name}</p>
            <p class="roommate-meta">${r.details}</p>
          </div>
          <div class="roommate-initials">${r.initials}</div>
        </div>
      `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderRoommates(roommates);
});