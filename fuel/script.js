let userLatitude = "";
let userLongitude = "";

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            userLatitude = position.coords.latitude;
            userLongitude = position.coords.longitude;
            
            document.getElementById("output").innerHTML =
                "📍 Location detected successfully!";
        });
    } else {
        alert("Geolocation not supported");
    }
}

function submitRequest() {
    const service = document.getElementById("service").value;
    const quantity = document.getElementById("quantity").value;

    if (!userLatitude) {
        alert("Please detect location first!");
        return;
    }

    document.getElementById("output").innerHTML = `
        ✅ Request Submitted! <br>
        Service: ${service} <br>
        Quantity: ${quantity || "N/A"} <br>
        Location: ${userLatitude}, ${userLongitude} <br>
        🚚 Nearby provider notified!
    `;
}
