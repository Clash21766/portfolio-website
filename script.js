const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

const form = document.getElementById("contactForm");
const response = document.getElementById("response");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    response.textContent =
        "Thank you! Your message has been received.";

    response.style.color = "green";

    form.reset();
});