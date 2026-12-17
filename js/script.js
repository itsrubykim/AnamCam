// Check the arrival and departure dates.
const form = document.getElementById("contact-form");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const arrival = document.getElementById("arrival").value;
    const departure = document.getElementById("departure").value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(arrival + "T00:00:00") < today) {
        result.textContent = "Please choose an arrival date that is today or later.";
    } else if (departure <= arrival) {
        result.textContent = "Departure must be after arrival.";
    } else {
        result.textContent = "Thank you! Your form passed validation. No information was sent.";
    }
});

form.addEventListener("reset", function() {
    result.textContent = "";
});
