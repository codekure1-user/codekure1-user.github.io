// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Contact Form Validation
const form = document.getElementById("contactForm");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  errorMsg.textContent = "";
  successMsg.textContent = "";

  if (!name || !email || !message) {
    errorMsg.textContent = "All fields are required.";
    return;
  }

  if (!email.includes("@")) {
    errorMsg.textContent = "Please enter a valid email address.";
    return;
  }

  successMsg.textContent = "Message sent successfully!";
  form.reset();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  errorMsg.textContent = "";
  successMsg.textContent = "";

  if (!name || !email || !message) {
    errorMsg.textContent = "All fields are required.";
    return;
  }

  if (!email.includes("@")) {
    errorMsg.textContent = "Please enter a valid email address.";
    return;
  }

  emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
    name: name,
    email: email,
    message: message
  })
  .then(() => {
    successMsg.textContent = "Message sent successfully!";
    form.reset();
  })
  .catch(() => {
    errorMsg.textContent = "Failed to send message. Try again later.";
  });
});
