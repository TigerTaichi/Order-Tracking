/*
|--------------------------------------------------------------------------
| Global Express Logistics
|--------------------------------------------------------------------------
| Tracking Engine
|--------------------------------------------------------------------------
*/

(function() {
    const urlParams = new URLSearchParams(window.location.search);

    const trackingNumber =
        (urlParams.get("tracking") || "")
        .trim()
        .toUpperCase();

    if (!trackingNumber) {
        window.location.href = "index.html";
        return;
    }

    const shipment = shipments[trackingNumber];

    if (!shipment) {
        window.location.href = "404.html";
        return;
    }

    /*
    |--------------------------------------------------------------------------
    | MASTER TIMELINE
    |--------------------------------------------------------------------------
    */
/*
const urlParams = new URLSearchParams(window.location.search);

const trackingNumber =
(urlParams.get("tracking") || "")
.trim()
.toUpperCase();

if (!trackingNumber) {

    window.location.href = "index.html";

} 

const shipment = shipments[trackingNumber]; //you might want to remove later

Added recommendation 

const urlParams = new URLSearchParams(window.location.search);

const trackingNumber =
(urlParams.get("tracking") || "")
.trim()
.toUpperCase();

const shipment = shipments[trackingNumber];
*/

/*
|--------------------------------------------------------------------------
| NOT FOUND
|--------------------------------------------------------------------------
*/

if (!shipment) {

    window.location.href = "404.html";

}

/*
|--------------------------------------------------------------------------
| MASTER TIMELINE
|--------------------------------------------------------------------------
*/

const timelineSteps = [

    "Shipment Accepted",

    "Departed Export Facility",

    "Arrived Frankfurt Cargo Hub",

    "Departed Frankfurt Cargo Hub",

    "Arrived Warsaw Customs",

    "Processing at Polish Sorting Center",

    "In Transit to Szczecin",

    "Arrived Szczecin Delivery Depot",

    "Out for Delivery",

    "Delivered"

];

/*
|--------------------------------------------------------------------------
| STATUS BANNER
|--------------------------------------------------------------------------
*/

function getShipmentStatus(step) {

    if (step === 10) {

        return {
            label: "DELIVERED",
            icon: "✅",
            className: "status-delivered"
        };

    }

    if (step === 9) {

        return {
            label: "OUT FOR DELIVERY",
            icon: "🔵",
            className: "status-out"
        };

    }

    if (step >= 5) {

        return {
            label: "PROCESSING",
            icon: "🟡",
            className: "status-processing"
        };

    }

    return {
        label: "IN TRANSIT",
        icon: "🟢",
        className: "status-transit"
    };

}

const shipmentStatus =
getShipmentStatus(shipment.currentStep);

const statusBanner =
document.getElementById("statusBanner");

statusBanner.classList.add(
    shipmentStatus.className
);

statusBanner.innerHTML = `
    <span class="status-icon">
        ${shipmentStatus.icon}
    </span>

    <span class="status-text">
        ${shipmentStatus.label}
    </span>
`;

/*
|--------------------------------------------------------------------------
| SUMMARY CARD
|--------------------------------------------------------------------------
*/

document.getElementById("trackingNumber")
.textContent =
shipment.trackingNumber;

document.getElementById("estimatedDelivery")
.textContent =
shipment.estimatedDelivery;

document.getElementById("currentStatus")
.textContent =
timelineSteps[shipment.currentStep - 1];

/*
|--------------------------------------------------------------------------
| PACKAGE INFO
|--------------------------------------------------------------------------
*/

document.getElementById("weight")
.textContent =
shipment.weight;

document.getElementById("service")
.textContent =
shipment.service;

document.getElementById("origin")
.textContent =
shipment.origin;

document.getElementById("destination")
.textContent =
shipment.destination;

/*
|--------------------------------------------------------------------------
| PROGRESS BAR
|--------------------------------------------------------------------------
*/

const progressPercent =
Math.round(
(shipment.currentStep / timelineSteps.length)
* 100
);

document.getElementById("progressFill")
.style.width =
`${progressPercent}%`;

document.getElementById("progressText")
.textContent =
`${progressPercent}% Complete`;

/*
|--------------------------------------------------------------------------
| ROUTE MAP
|--------------------------------------------------------------------------
*/

const routeMap =
document.getElementById("routeMap");

routeMap.innerHTML = shipment.route
.map((stop, index) => {

    const isLast =
    index === shipment.route.length - 1;

    return `
        <div class="route-stop">
            ${stop}
        </div>

        ${
            !isLast
            ? `<div class="route-arrow">↓</div>`
            : ""
        }
    `;

})
.join("");

/*
|--------------------------------------------------------------------------
| TIMELINE
|--------------------------------------------------------------------------
*/

const timeline =
document.getElementById("timeline");

let timelineHTML = "";

shipment.events.forEach(
(event, index) => {

    const completed =
    index < shipment.currentStep;

    timelineHTML += `

        <div class="timeline-item">

            <div class="
                timeline-dot
                ${
                    completed
                    ? "completed"
                    : "pending"
                }
            ">
            </div>

            <div class="timeline-content">

                <h3>
                    ${event.title}
                </h3>

                <p>
                    ${event.location}
                </p>

                ${
                    completed
                    ? `
                        <div class="timeline-time">

                            ${event.date || ""}

                            <br>

                            ${event.time || ""}

                        </div>
                    `
                    : ""
                }

            </div>

        </div>

    `;

});

timeline.innerHTML =
timelineHTML;
})();