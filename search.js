/*const trackingForm =
document.getElementById("trackingForm");

trackingForm.addEventListener("submit", function(event){

    event.preventDefault();

    let trackingNumber =
    document
    .getElementById("trackingNumber")
    .value
    .trim()
    .toUpperCase();

    const errorMessage =
    document.getElementById("errorMessage");

    document.getElementById("loadingSpinner").style.display = "block";

    setTimeout(() => {
        document.getElementById("loadingSpinner").style.display = "none";
    }, 1000); //you might want to remove this later or edit it

    if(!trackingNumber){

        errorMessage.textContent =
        "Please enter a tracking number.";

        return;
    }

    if(shipments[trackingNumber]){

        window.location.href =
        `tracking.html?tracking=${trackingNumber}`;

    } else {

        errorMessage.textContent =
        "Tracking number not found.";

    }

});
*/
const trackingForm =
document.getElementById("trackingForm");

const loadingSpinner =
document.getElementById("loadingSpinner");

const errorMessage =
document.getElementById("errorMessage");

trackingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    errorMessage.textContent = "";
    loadingSpinner.style.display = "block";

    let trackingNumber =
    document
    .getElementById("trackingNumber")
    .value
    .trim()
    .toUpperCase();

    if (!trackingNumber) {
        loadingSpinner.style.display = "none";
        errorMessage.textContent =
        "Please enter a tracking number.";
        return;
    }

    if (shipments[trackingNumber]) {
        window.location.href =
        `tracking.html?tracking=${trackingNumber}`;
        return;
    }

    loadingSpinner.style.display = "none";
    errorMessage.textContent =
    "Tracking number not found.";
});