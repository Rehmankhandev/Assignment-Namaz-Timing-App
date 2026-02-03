function getNamaz() {
    let city = document.getElementById("cityInput").value;

    if (city === "") {
        document.getElementById("result").innerHTML = "City name";
        return;
    }

    let url = `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Pakistan&method=1`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            let timing = data.data.timings;
            if (data.error) {
                document.getElementById("result").innerHTML = "Not a City";
            } else {
                document.getElementById("result").innerHTML = `
                <b>City:</b> ${city} <br>
                <b>Fajr:</b> ${timing.Fajr} <br>
                <b>Dhuhr:</b> ${timing.Dhuhr} <br>
                <b>Asr:</b> ${timing.Asr} <br>
                <b>Maghrib:</b> ${timing.Maghrib} <br>
                <b>Isha:</b> ${timing.Isha}
            `;
            }
        })
        .catch(error => {
            document.getElementById("result").innerHTML = "Error";
            alert(error);
        });
}