const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeButton.textContent = "🌞";
    }else{
        themeButton.textContent = "🌙";
    }
});
// Password Strength Checker

const passwordInput = document.getElementById("passwordInput");
const strengthMessage = document.getElementById("strengthMessage");

passwordInput.addEventListener("input", function () {

    const password = passwordInput.value;

    if (password.length < 6) {
        strengthMessage.textContent = "Strength: 🔴 Weak";
        strengthMessage.style.color = "red";
    }
    else if (password.length < 10) {
        strengthMessage.textContent = "Strength: 🟡 Medium";
        strengthMessage.style.color = "orange";
    }
    else {
        strengthMessage.textContent = "Strength: 🟢 Strong";
        strengthMessage.style.color = "lightgreen";
    }

});
// FAQ Accordion

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        }else{
            answer.style.display = "block";
        }

    });

});
// Contact Form

const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    successMessage.textContent = "✅ Thank you! Your message has been received.";

    contactForm.reset();

});