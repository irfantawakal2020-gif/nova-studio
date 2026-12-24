// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(isOpen) {
    navLinks.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "✕" : "☰";
}

menuToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("active"));
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

// Automatic Copyright Year
document.getElementById("year").textContent = new Date().getFullYear();

// Make project buttons and arrows clickable (they go to the contact form)
document.querySelectorAll(".preview-button, .project-arrow").forEach(function (item) {
    item.style.cursor = "pointer";
    item.setAttribute("role", "link");
    item.setAttribute("tabindex", "0");

    function goToContact() {
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    }

    item.addEventListener("click", goToContact);
    item.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            goToContact();
        }
    });
});
