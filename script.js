var form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    var name = document.getElementById("studentName").value;
    var eventName = document.getElementById("eventName").value;

    document.getElementById("message").innerHTML =
        "Thank you " + name + "! Your registration for " + eventName + " is received.";

    form.reset();
});
