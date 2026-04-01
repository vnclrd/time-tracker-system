const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzqHPMTP7IcJcDm6B0Nr7EPRkn23PWjAPXvu7myngG9QI1LvFA36XfenWo5Hq_rbTk8/exec";

function recordTime(type) {
    const code = document.getElementById('employeeCode').value;
    const shift = document.getElementById('shift').value;
    const status = document.getElementById('status');

    if (!code || !shift) {
        alert("Please select both Name and Shift!");
        return;
    }

    status.innerText = "Processing...";

    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ 
            username: code, 
            shift: shift, 
            type: type 
        })
    })
    .then(() => {
        status.innerHTML = `<b style="color: green;">Successfully recorded ${type}!</b>`;
        // Clear selection
        document.getElementById('employeeCode').value = "";
        document.getElementById('shift').value = "";
    })
    .catch(err => {
        status.innerText = "Error. Check your internet.";
        console.error(err);
    });
}