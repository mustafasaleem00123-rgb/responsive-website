// Redirect to Home
function goHome() {
    window.location.href = "index.html";
}

// Validate Contact Form
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
        alert("Invalid email address!");
        return false;
    }

    if (message.length < 10) {
        alert("Message must contain at least 10 characters.");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

