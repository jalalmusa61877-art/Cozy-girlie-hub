const WHATSAPP = "2348125024097";
const rooms = [
  {
    name: "Masters Bedroom Bed Space",
    category: "masters",
    image: "bedroom-01.jpg.jpg",
    price: "₦50,000",
    period: "Per person / week",
    occupancy: "Shared accommodation",
    description: "A comfortable masters bedroom bed space with a welcoming shared living arrangement."
  },
  {
    name: "Big Masters Bedroom",
    category: "masters",
    image: "bedroom-02.jpg.jpg",
    price: "₦50,000",
    period: "Per person / week",
    occupancy: "Shared accommodation",
    description: "A spacious masters bedroom option designed for comfortable shared living."
  },
  {
    name: "Masters Room Single Occupant Bed",
    category: "masters",
    image: "bedroom-03.jpg.jpg",
    price: "₦50,000",
    period: "Per person / week",
    occupancy: "Shared room of 5",
    description: "A single occupant bed space in a shared masters room."
  },
  {
    name: "Bunk Bed Room 1",
    category: "bunk",
    image: "bedroom-04.jpg.jpg",
    price: "Upper: ₦120,000 | Lower: ₦140,000",
    period: "Per month",
    occupancy: "Shared room of 6",
    description: "Choose between the upper and lower bunk bed spaces in this shared room."
  },
  {
    name: "Bunk Bed House 2",
    category: "bunk",
    image: "bedroom-05.jpg.jpg",
    price: "Upper: ₦120,000 | Lower: ₦140,000",
    period: "Per month",
    occupancy: "Shared accommodation",
    description: "A practical bunk bed accommodation option. Weekly payments are not available."
  },
  {
    name: "VIP Private Room",
    category: "private",
    images: [
      "VIProom-01.jpg.jpg",
      "VIProom-02.jpg.jpg"
    ],
    price: "₦500,000",
    period: "Per month",
    occupancy: "Private room for 1",
    description: "A private VIP room offering personal space and privacy."
  },
  {
    name: "Premium Room",
    category: "premium",
    image: "PremiumRoom-01.jpg .jpg",
    price: "Blue bed: ₦38,000/week or ₦150,000/month. Brown bed: ₦30,000/week or ₦120,000/month.",
    period: "Weekly or monthly",
    occupancy: "4 occupants, 2 per bed",
    description: "A premium shared room with two bed options. Choose the blue or brown bed arrangement."
  },
  {
    name: "Mini Private Room",
    category: "private",
    image: "Mini-private-room-01.jpg.jpg",
    price: "₦250,000",
    period: "Per month",
    occupancy: "Private space for 1 occupant",
    description: "Personal space for just one occupant for a month."
  },
  {
    name: "Single Occupant Signature Bed",
    category: "signature",
    image: "Single-signature-room-01.jpg.jpg",
    price: "₦180,000",
    period: "Per month",
    occupancy: "Shared room of 4",
    description: "A single occupant signature bed in a spacious shared room."
  },
  {
    name: "Budget Space",
    category: "bunk",
    image: "Budget-space-0.1jpg .jpg",
    price: "₦100,000",
    period: "Per month",
    occupancy: "8 occupants",
    description: "A budget-friendly shared accommodation option.",
    booked: true
  },
  {
    name: "Advance Signature Room",
    category: "signature",
    image: "Advance-signature-room-01.jpg.jpg",
    price: "₦200,000",
    period: "Per person / month",
    occupancy: "Room of 4",
    description: "A signature room with two occupants using this bed and two other smaller beds in the room."
  }
];
const roomsGrid = document.getElementById("roomsGrid");
const filters = document.getElementById("roomFilters");
const modal = document.getElementById("roomModal");
const modalContent = document.getElementById("modalContent");
function imagePath(filename) {
  return "Images/" + filename;
}
function getRoomImages(room) {
  return room.images || [room.image];
}
/* ROOM CARDS */
function renderRooms(filter = "all") {
  const filtered = filter === "all"
    ? rooms
    : rooms.filter(room => room.category === filter);
  roomsGrid.innerHTML = filtered.map(room => {
    const pictures = getRoomImages(room);
    return `
      <article class="room-card">
        <div class="room-image-wrap ${pictures.length > 1 ? "room-image-pair" : ""}">
          ${pictures.map((photo, index) => `
            <img
              class="room-image"
              src="${imagePath(photo)}"
              alt="${room.name} photo ${index + 1}"
              loading="lazy"
            >
          `).join("")}
          <span class="room-status ${room.booked ? "full" : ""}">
            ${room.booked ? "Fully booked" : "Accommodation"}
          </span>
        </div>
        <div class="room-info">
          <span class="room-category">${room.category}</span>
          <h3>${room.name}</h3>
          <div class="room-price">
            ${room.price}
            <small>${room.period}</small>
          </div>
          <div class="room-bottom">
            <span class="room-occupancy">${room.occupancy}</span>
            <button class="view-room" data-room="${rooms.indexOf(room)}">
              View Details ↗
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}
/* ROOM POPUP */
function openRoom(index) {
  const room = rooms[index];
  const pictures = getRoomImages(room);
  modalContent.innerHTML = `
    <div class="room-photo-viewer">
      <img
        class="modal-image room-main-photo"
        src="${imagePath(pictures[0])}"
        alt="${room.name}"
      >
      ${
        pictures.length > 1
        ? `
          <div class="vip-photo-thumbnails">
            ${pictures.map((photo, photoIndex) => `
              <button
                type="button"
                class="vip-photo-thumb ${photoIndex === 0 ? "selected" : ""}"
                data-photo-index="${photoIndex}"
                aria-label="View photo ${photoIndex + 1}"
              >
                <img
                  src="${imagePath(photo)}"
                  alt="${room.name} photo ${photoIndex + 1}"
                >
              </button>
            `).join("")}
          </div>
        `
        : ""
      }
    </div>
    <div class="modal-body">
      <span class="room-category">${room.category}</span>
      <h2>${room.name}</h2>
      <p class="modal-description">${room.description}</p>
      <div class="modal-price">
        ${room.price}
        <br>
        <small>${room.period}</small>
      </div>
      <p class="modal-description">
        <strong>Accommodation:</strong> ${room.occupancy}
      </p>
      ${
        room.booked
        ? `
          <p class="room-status full">Currently fully booked</p>
        `
        : `
          <form class="booking-form" id="roomBookingForm">
            <h3>Book Your Stay</h3>
            <p>Complete your details to send a booking request to our team.</p>
            <div class="booking-fields">
              <div class="booking-field">
                <label for="guestName">Full Name</label>
                <input id="guestName" type="text" placeholder="Enter your full name" required>
              </div>
              <div class="booking-field">
                <label for="guestPhone">Phone Number</label>
                <input id="guestPhone" type="tel" placeholder="Enter your phone number" required>
              </div>
              <div class="booking-field">
                <label for="checkIn">Check-in Date</label>
                <input id="checkIn" type="date" required>
              </div>
              <div class="booking-field">
                <label for="checkOut">Check-out Date</label>
                <input id="checkOut" type="date" required>
              </div>
              <div class="booking-field full">
                <label for="guestCount">Number of Occupants</label>
                <select id="guestCount" required>
                  <option value="">Select occupants</option>
                  ${[1,2,3,4,5,6].map(n =>
                    `<option value="${n}">${n} occupant(s)</option>`
                  ).join("")}
                </select>
              </div>
            </div>
            <div class="booking-summary" id="bookingSummary">
              Select your dates to see your stay duration.
            </div>
            <button type="submit" class="btn btn-gold booking-submit">
              Send Booking Request ↗
            </button>
            <p class="booking-note">
              Your request will be sent to our WhatsApp team.
              Your booking is only confirmed after the team responds.
            </p>
          </form>
        `
      }
    </div>
  `;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  /* CHANGE VIP PHOTO */
  const mainPhoto = modalContent.querySelector(".room-main-photo");
  mainPhoto.addEventListener("click", () => {
    lightboxImage.src = mainPhoto.src;
    lightboxImage.alt = mainPhoto.alt;
    lightbox.classList.add("open");
  });
  modalContent.querySelectorAll(".vip-photo-thumb").forEach(button => {
    button.addEventListener("click", () => {
      const photoIndex = Number(button.dataset.photoIndex);
      mainPhoto.src = imagePath(pictures[photoIndex]);
      mainPhoto.alt = `${room.name} photo ${photoIndex + 1}`;
      modalContent.querySelectorAll(".vip-photo-thumb").forEach(item => {
        item.classList.remove("selected");
      });
      button.classList.add("selected");
    });
  });
  if (room.booked) return;
  /* BOOKING FORM */
  const form = document.getElementById("roomBookingForm");
  const checkIn = document.getElementById("checkIn");
  const checkOut = document.getElementById("checkOut");
  const summary = document.getElementById("bookingSummary");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");
  checkIn.min = todayString;
  checkOut.min = todayString;
  function updateSummary() {
    if (!checkIn.value || !checkOut.value) {
      summary.textContent =
        "Select your check-in and check-out dates to see your stay duration.";
      return;
    }
    const start = new Date(checkIn.value + "T00:00:00");
    const end = new Date(checkOut.value + "T00:00:00");
    const nights = Math.round((end - start) / 86400000);
    summary.textContent = nights > 0
      ? `Your requested stay is ${nights} night(s).`
      : "Check-out must be after check-in.";
  }
  checkIn.addEventListener("change", () => {
    checkOut.min = checkIn.value || todayString;
    if (checkOut.value && checkOut.value <= checkIn.value) {
      checkOut.value = "";
    }
    updateSummary();
  });
  checkOut.addEventListener("change", updateSummary);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const guests = document.getElementById("guestCount").value;
    const start = checkIn.value;
    const end = checkOut.value;
    if (!name || !phone || !guests || !start || !end) {
      alert("Please complete all booking details.");
      return;
    }
    if (end <= start) {
      alert("Check-out must be after check-in.");
      return;
    }
    const nights = Math.round(
      (new Date(end + "T00:00:00") -
       new Date(start + "T00:00:00")) / 86400000
    );
    const message = `
HELLO THE COZY GIRLIES HUB!
I would like to make a booking request.
ROOM: ${room.name}
PRICE: ${room.price}
PAYMENT PERIOD: ${room.period}
GUEST NAME: ${name}
PHONE NUMBER: ${phone}
NUMBER OF OCCUPANTS: ${guests}
CHECK-IN DATE: ${start}
CHECK-OUT DATE: ${end}
DURATION: ${nights} night(s)
Please confirm availability and provide the next booking steps.
Thank you.
`;
    window.open(
      "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message),
      "_blank"
    );
  });
}
function closeRoom() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
/* ROOM CARD CLICK */
roomsGrid.addEventListener("click", event => {
  const button = event.target.closest(".view-room");
  if (button) {
    openRoom(Number(button.dataset.room));
  }
});
/* ROOM FILTERS */
filters.addEventListener("click", event => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach(item => {
    item.classList.remove("active");
  });
  button.classList.add("active");
  renderRooms(button.dataset.filter);
});
/* MODAL CONTROLS */
document.getElementById("modalClose")
  .addEventListener("click", closeRoom);
document.getElementById("modalBackdrop")
  .addEventListener("click", closeRoom);
/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});
/* AVAILABILITY CHECKER */
const availabilityStart =
  document.getElementById("availabilityCheckIn");
const availabilityEnd =
  document.getElementById("availabilityCheckOut");
const availabilityResult =
  document.getElementById("availabilityResult");
const availabilityButton =
  document.getElementById("checkAvailabilityBtn");
const today = new Date();
today.setHours(0, 0, 0, 0);
const todayValue = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");
availabilityStart.min = todayValue;
availabilityEnd.min = todayValue;
availabilityStart.addEventListener("change", () => {
  availabilityEnd.min = availabilityStart.value || todayValue;
  if (availabilityEnd.value && availabilityEnd.value <= availabilityStart.value) {
    availabilityEnd.value = "";
  }
  updateAvailability();
});
availabilityEnd.addEventListener("change", updateAvailability);
function updateAvailability() {
  if (!availabilityStart.value || !availabilityEnd.value) {
    availabilityResult.textContent =
      "Select your check-in and check-out dates to continue.";
    return;
  }
  if (availabilityEnd.value <= availabilityStart.value) {
    availabilityResult.textContent =
      "Please select a check-out date after your check-in date.";
    return;
  }
  const nights = Math.round(
    (new Date(availabilityEnd.value + "T00:00:00") -
     new Date(availabilityStart.value + "T00:00:00")) / 86400000
  );
  availabilityResult.textContent =
    `Your selected stay is ${nights} night(s). Send your dates to our team to confirm available rooms.`;
}
availabilityButton.addEventListener("click", () => {
  const start = availabilityStart.value;
  const end = availabilityEnd.value;
  if (!start || !end) {
    alert("Please select your check-in and check-out dates.");
    return;
  }
  if (end <= start) {
    alert("Check-out must be after check-in.");
    return;
  }
  const message = `
HELLO THE COZY GIRLIES HUB!
I would like to check accommodation availability.
CHECK-IN: ${start}
CHECK-OUT: ${end}
Please let me know which rooms are available for these dates.
Thank you.
`;
  window.open(
    "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message),
    "_blank"
  );
});
/* AUTOMATIC ROOM GALLERY */
const galleryGrid = document.getElementById("galleryGrid");
function renderGallery() {
  galleryGrid.innerHTML = rooms.map((room, index) => {
    const pictures = getRoomImages(room);
    return `
      <div class="gallery-item" data-gallery="${index}">
        <div class="gallery-photo-row">
          ${pictures.map((photo, photoIndex) => `
            <img
              src="${imagePath(photo)}"
              alt="${room.name} photo ${photoIndex + 1}"
              loading="lazy"
            >
          `).join("")}
        </div>
        <div class="gallery-caption">${room.name}</div>
      </div>
    `;
  }).join("");
}
/* FULL-SIZE GALLERY VIEWER */
const lightbox = document.createElement("div");
lightbox.className = "gallery-lightbox";
lightbox.innerHTML = `
  <button class="gallery-lightbox-close" aria-label="Close gallery">×</button>
  <img src="" alt="Accommodation photograph">
`;
document.body.appendChild(lightbox);
const lightboxImage = lightbox.querySelector("img");
function closeGallery() {
  lightbox.classList.remove("open");
}
/* OPEN THE EXACT PHOTO TAPPED */
galleryGrid.addEventListener("click", event => {
  const clickedImage = event.target.closest(".gallery-photo-row img");
  if (!clickedImage) return;
  lightboxImage.src = clickedImage.src;
  lightboxImage.alt = clickedImage.alt;
  lightbox.classList.add("open");
});
lightbox.addEventListener("click", event => {
  if (
    event.target === lightbox ||
    event.target.classList.contains("gallery-lightbox-close")
  ) {
    closeGallery();
  }
});
/* ESCAPE KEY */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeRoom();
    closeGallery();
  }
});
/* SCROLL REVEAL ANIMATIONS */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach(element => {
    element.classList.add("visible");
  });
}
/* START WEBSITE */
renderRooms();
renderGallery();