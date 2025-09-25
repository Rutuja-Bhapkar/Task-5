function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Simple form validation
document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Message sent successfully!");
});