
document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value;
    let message = document.getElementById("message");

    message.textContent = "Registration successful! Welcome, " + name + "!";

    this.reset();
});


