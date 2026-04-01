const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbybldUd3FdNUPUyotwNOYkLCujYc2StY-lw8-gxIYpmgAL3cicQWloVSavCvgnKK3ie/exec";

// 1. BUSINESS LOCATION
const TARGET_LAT = 14.461560446391754;
const TARGET_LNG = 120.99817115295173;
const MAX_DISTANCE_METERS = 50;

function recordTime() {
    const name = document.getElementById('employeeName').value;
    const shift = document.getElementById('shift').value;
    const status = document.getElementById('status');

    if (!name || !shift) {
        alert("Please select Name and Shift!");
        return;
    }

    status.innerText = "Checking location...";

    // 2. REQUEST GEOLOCATION
    if (!navigator.geolocation) {
        status.innerText = "Geolocation not supported by this browser.";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;

            // 3. CALCULATE DISTANCE
            const distance = getDistance(userLat, userLng, TARGET_LAT, TARGET_LNG);

            if (distance > MAX_DISTANCE_METERS) {
                status.innerHTML = `<b style="color: red;">Access Denied.</b><br>You are ${Math.round(distance)}m away. You must be at the store.`;
            } else {
                sendDataToSheet(name, shift, status);
            }
        },
        (error) => {
            status.innerText = "Error: Please enable Location Services.";
            console.error(error);
        }
    );
}

// Haversine Formula to calculate distance between two points in meters
function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // Earth's radius in meters
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function sendDataToSheet(name, shift, status) {
    status.innerText = "Location verified. Saving...";
    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ name: name, shift: shift })
    })
    .then(() => {
        status.innerHTML = `<b style="color: green;">Time In Recorded!</b>`;
        document.getElementById('employeeName').value = "";
        document.getElementById('shift').value = "";
    })
    .catch(err => {
        status.innerText = "Connection Error.";
    });
}