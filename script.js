// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Contact Form Validation
const form = document.getElementById("contactForm");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;
        const formMessage = document.getElementById("formMessage");

        if(name === "" || email === "" || message === ""){
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
        } else {
            formMessage.textContent = "Message sent successfully!";
            formMessage.style.color = "green";
            form.reset();
        }
    });
}