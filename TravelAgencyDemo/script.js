const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".enquire-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector('[name="destination"]').value =
      button.dataset.package.includes("Goa") ? "Goa" :
      button.dataset.package.includes("Kerala") ? "Kerala" : "Manali";
    document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
    document.querySelector('[name="name"]').focus({ preventScroll: true });
  });
});

document.querySelector("#bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const destination = form.get("destination");
  const date = form.get("date") || "Not specified";
  const travellers = form.get("travellers");
  const message = form.get("message") || "No additional details";
  const subject = encodeURIComponent(`Travel enquiry - ${destination}`);
  const body = encodeURIComponent(
    `New travel enquiry\\n\\nName: ${name}\\nPhone: ${phone}\\nDestination: ${destination}\\nTravel date: ${date}\\nTravellers: ${travellers}\\nMessage: ${message}`
  );
  document.querySelector("#formStatus").textContent =
    "Your email app will open with the enquiry details. Replace the demo email address in script.js with the agency's real email before launch.";
  window.location.href = `mailto:hello@horizontravels.example?subject=${subject}&body=${body}`;
});
