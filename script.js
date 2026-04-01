const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbybldUd3FdNUPUyotwNOYkLCujYc2StY-lw8-gxIYpmgAL3cicQWloVSavCvgnKK3ie/exec";

function recordTime() {
    const name = document.getElementById('employeeName').value;
    const shift = document.getElementById('shift').value;
    const status = document.getElementById('status');

    if (!name || !shift) {
        alert("Please select both Name and Shift!");
        return;
    }

    status.innerText = "Saving to Google Sheets...";

    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ 
            name: name, 
            shift: shift 
        })
    })
    .then(() => {
        status.innerHTML = `<b style="color: green;">Time In Recorded for ${name}!</b>`;
        document.getElementById('employeeName').value = "";
        document.getElementById('shift').value = "";
    })
    .catch(err => {
        status.innerText = "Connection Error.";
        console.error(err);
    });
}