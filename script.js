const doctors = [
  { name: "Dr. Aisha Khan", specialty: "Cardiologist", status: "Available", experience: "8 Years", fee: "₹700" },
  { name: "Dr. Rohan Mehta", specialty: "Dermatologist", status: "Busy", experience: "6 Years", fee: "₹500" },
  { name: "Dr. Sneha Reddy", specialty: "Neurologist", status: "Online", experience: "10 Years", fee: "₹900" },
  { name: "Dr. Arjun Patel", specialty: "Pediatrician", status: "Available", experience: "7 Years", fee: "₹600" },
  { name: "Dr. Neha Sharma", specialty: "Orthopedic", status: "Online", experience: "9 Years", fee: "₹800" },
  { name: "Dr. Imran Ali", specialty: "Cardiologist", status: "Available", experience: "11 Years", fee: "₹950" }
];

const doctorGrid = document.getElementById("doctorGrid");
const doctorSelect = document.getElementById("doctorSelect");
const specialtyFilter = document.getElementById("specialtyFilter");
const searchDoctor = document.getElementById("searchDoctor");
const appointmentForm = document.getElementById("appointmentForm");
const bookingTableBody = document.getElementById("bookingTableBody");
const teleForm = document.getElementById("teleForm");
const sessionStatus = document.getElementById("sessionStatus");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toast = document.getElementById("toast");

let bookings = JSON.parse(localStorage.getItem("appointments")) || [
  { patient: "Rahul S", doctor: "Dr. Aisha Khan", date: "2026-03-25", slot: "10:30 AM", status: "Confirmed" },
  { patient: "Fatima K", doctor: "Dr. Sneha Reddy", date: "2026-03-25", slot: "02:00 PM", status: "Online" }
];

function getStatusClass(status) {
  return status.toLowerCase();
}

function renderDoctors(filteredDoctors = doctors) {
  doctorGrid.innerHTML = "";
  filteredDoctors.forEach((doctor) => {
    const initials = doctor.name.split(" ").map(word => word[0]).slice(0, 2).join("");
    const card = document.createElement("div");
    card.className = "doctor-card";
    card.innerHTML = `
      <div class="doctor-top">
        <div class="avatar">${initials}</div>
        <span class="status-badge ${getStatusClass(doctor.status)}">${doctor.status}</span>
      </div>
      <h3>${doctor.name}</h3>
      <p>${doctor.specialty}</p>
      <div class="doc-meta">
        <span>${doctor.experience}</span>
        <strong>${doctor.fee}</strong>
      </div>
    `;
    doctorGrid.appendChild(card);
  });
}

function populateDoctorSelect() {
  doctorSelect.innerHTML = '<option value="">Choose Doctor</option>';
  doctors.forEach((doctor) => {
    const option = document.createElement("option");
    option.value = doctor.name;
    option.textContent = `${doctor.name} - ${doctor.specialty}`;
    doctorSelect.appendChild(option);
  });
}

function renderBookings() {
  bookingTableBody.innerHTML = "";
  bookings.forEach((booking) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${booking.patient}</td>
      <td>${booking.doctor}</td>
      <td>${booking.date}</td>
      <td>${booking.slot}</td>
      <td>${booking.status}</td>
    `;
    bookingTableBody.appendChild(row);
  });
  document.getElementById("liveBookings").textContent = bookings.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

function filterDoctors() {
  const searchValue = searchDoctor.value.toLowerCase();
  const specialtyValue = specialtyFilter.value;

  const filtered = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchValue) ||
      doctor.specialty.toLowerCase().includes(searchValue);

    const matchesSpecialty =
      specialtyValue === "all" || doctor.specialty === specialtyValue;

    return matchesSearch && matchesSpecialty;
  });

  renderDoctors(filtered);
}

appointmentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const patient = document.getElementById("patientName").value.trim();
  const email = document.getElementById("patientEmail").value.trim();
  const doctor = doctorSelect.value;
  const date = document.getElementById("appointmentDate").value;
  const slot = document.getElementById("timeSlot").value;
  const symptoms = document.getElementById("symptoms").value.trim();

  if (!patient || !email || !doctor || !date || !slot) {
    showToast("Please fill all required fields.");
    return;
  }

  const booking = {
    patient,
    doctor,
    date,
    slot,
    symptoms,
    status: "Confirmed"
  };

  bookings.unshift(booking);
  localStorage.setItem("appointments", JSON.stringify(bookings));
  renderBookings();
  appointmentForm.reset();
  showToast("Appointment booked successfully!");
});

teleForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const teleName = document.getElementById("teleName").value.trim();
  const meetingId = document.getElementById("meetingId").value.trim();

  if (!teleName || !meetingId) {
    showToast("Enter patient name and meeting ID.");
    return;
  }

  sessionStatus.innerHTML = `
    <div>
      <div class="video-icon">✅</div>
      <h3>${teleName} joined successfully</h3>
      <p>Connected to virtual room <strong>${meetingId}</strong>. Doctor will join shortly.</p>
    </div>
  `;
  showToast("Teleconsultation session joined!");
  teleForm.reset();
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

searchDoctor.addEventListener("input", filterDoctors);
specialtyFilter.addEventListener("change", filterDoctors);

document.getElementById("onlineDoctors").textContent =
  doctors.filter((doc) => doc.status === "Online" || doc.status === "Available").length;

renderDoctors();
populateDoctorSelect();
renderBookings();