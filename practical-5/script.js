function showMessage() {
    const msgElement = document.getElementById("welcome-message");
    if (msgElement.textContent === "") {
        msgElement.textContent = "Thank you for visiting my portfolio! Have a great day.";
    } else {
        msgElement.textContent = "";
    }
}

function handleContact(event) {
    event.preventDefault();

    const name = document.getElementById("sender-name").value.trim();
    const status = document.getElementById("contact-status");

    if (name === "") {
        status.textContent = "Please enter your name.";
        return;
    }

    status.textContent = "Thanks, " + name + "! Your message has been displayed locally (no backend connected).";
    event.target.reset();
}