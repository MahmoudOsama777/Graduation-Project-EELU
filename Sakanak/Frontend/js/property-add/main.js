document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("propertyForm");
  const roomsInput = document.getElementById("numberOfRooms");
  const capacitySelect = document.getElementById("roomCapacity");
  const capacityOutput = document.getElementById("capacityOutput");
  const photoInput = document.getElementById("photos");
  const photoPreview = document.getElementById("photoPreview");
  const photoError = document.getElementById("photoError");
  const estimateBtn = document.getElementById("estimateBtn");

  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  let selectedPhotos = [];

  function updateCapacity() {
    const rooms = Number(roomsInput.value) || 0;
    const capacity = Number(capacitySelect.value) || 0;
    const total = rooms * capacity;
    capacityOutput.textContent = `Student capacity: ${total} students (${rooms} rooms × ${capacity})`;
  }

  roomsInput.addEventListener("input", updateCapacity);
  capacitySelect.addEventListener("change", updateCapacity);
  updateCapacity();

  function renderPhotos() {
    photoPreview.innerHTML = "";

    selectedPhotos.forEach((file, index) => {
      const item = document.createElement("div");
      item.className = "preview-item";

      const image = document.createElement("img");
      image.src = URL.createObjectURL(file);
      image.alt = `Housing photo ${index + 1}`;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        selectedPhotos.splice(index, 1);
        renderPhotos();
      });

      item.append(image, removeBtn);
      photoPreview.append(item);
    });
  }

  photoInput.addEventListener("change", (e) => {
    photoError.textContent = "";
    const files = Array.from(e.target.files);

    for (const file of files) {
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        photoError.textContent = "Please choose JPG or PNG images only.";
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        photoError.textContent = `${file.name} is larger than 5 MB.`;
        continue;
      }
      selectedPhotos.push(file);
    }

    renderPhotos();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    photoError.textContent = "";

    if (!form.reportValidity()) return;

    if (selectedPhotos.length === 0) {
      photoError.textContent = "Please upload at least one housing photo.";
      return;
    }

    const rooms = Number(roomsInput.value);
    const capacity = Number(capacitySelect.value);
    const rent = Number(document.getElementById("monthlyRent").value);
    const internet = Number(document.getElementById("internetSpeed").value);

    // Business rules validations
    if (rooms < 1 || rooms > 5) {
      alert("Number of rooms must be between 1 and 5.");
      return;
    }

    if (rent < 1500 || rent > 10000) {
      alert("Monthly rent must be between 1,500 and 10,000 EGP.");
      return;
    }

    if (internet < 1 || internet > 1000) {
      alert("Internet speed must be between 1 and 1,000 Mbps.");
      return;
    }

    alert("Property listing ready to publish! ✅");
    form.reset();
    selectedPhotos = [];
    renderPhotos();
    updateCapacity();
  });

  estimateBtn.addEventListener("click", () => {
    alert("AI fair rent estimation will be connected to the backend (placeholder).");
  });

  form.addEventListener("reset", () => {
    selectedPhotos = [];
    photoPreview.innerHTML = "";
    photoError.textContent = "";
    setTimeout(updateCapacity, 0);
  });
});