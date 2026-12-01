
const form = document.getElementById("taxiForm");
const result = document.getElementById("result");
const API = "/api";

const showAlert = (type, msg) => {
    result.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
};

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const pickUp = document.getElementById("pickupForm").value.trim();
    const destination = document.getElementById("distForm").value.trim();
    const distance = Number( document.getElementById("distance").value);
    const service = document.getElementById("service").value;
    const discountType = document.getElementById("discount").value;
    result.innerHTML = "";
    if (pickUp === "") {

        result.innerHTML = `
            <div class="alert alert-danger">
                Please enter your pickup location.
            </div>
        `;
        return;
    }
    if (destination === "") {

        result.innerHTML = `
            <div class="alert alert-danger">
                Please enter your destination.
            </div>
        `;
        return;
    }
    if (pickUp.toLowerCase() === destination.toLowerCase()) {

        result.innerHTML = `
            <div class="alert alert-warning">
                Please choose a different destination.
            </div>
        `;
        return;
    }
    if (!Number.isFinite(distance) || distance <= 0) {

        result.innerHTML = `
            <div class="alert alert-danger">
                Please enter a valid distance.
            </div>
        `;
        return;
    }
    if (service !== "regular" && service !== "peak") {

        result.innerHTML = `
            <div class="alert alert-warning">
                Please select a service.
            </div>
        `;

        return;
    }

    const validDiscounts = [
        "none",
        "student",
        "lowIncome",
        "disability"
    ];

    if (!validDiscounts.includes(discountType)) {

        result.innerHTML = `
            <div class="alert alert-warning">
                Please select a discount option.
            </div>
        `;

        return;
    }
    try {
        const res = await fetch(`${API}/fare`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ distance, service, discountType }),
        });
        const f = await res.json();
        if (!res.ok) throw new Error(f.error);

        result.innerHTML = `
        <div class="card border-success">
            <div class="card-header bg-success text-white">
                <h4 class="mb-0"><i class="bi bi-check-circle-fill"></i> Ride Fare Calculated</h4>
            </div>
            <div class="card-body">
                <p><strong>From:</strong> ${pickUp}</p>
                <p><strong>To:</strong> ${destination}</p>
                <p><strong>Distance:</strong> ${f.distance} KM</p>
                <p><strong>Price per KM:</strong> ${f.farePerKm} Birr</p>
                <p><strong>Base Fare:</strong> ${f.baseFare.toFixed(2)} Birr</p>
                <p><strong>Basic Fare:</strong> ${f.basicFare.toFixed(2)} Birr</p>
                <p><strong>Service:</strong> ${f.service === "peak" ? "Peak Hour" : "Regular Schedule"}</p>
                <p><strong>Peak Hour Charge:</strong> ${f.peakCharge.toFixed(2)} Birr</p>
                <p><strong>Discount:</strong> ${f.discountReason}</p>
                <p><strong>Discount Amount:</strong> ${f.discountAmount.toFixed(2)} Birr</p>
                <hr>
                <h4 class="text-success">Total Fare: ${f.total.toFixed(2)} Birr</h4>
            </div>
        </div>`;
        result.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
        showAlert("danger", err.message || "Could not reach the server.");
    }
});
form.addEventListener("reset", function () {
    result.innerHTML = "";
});