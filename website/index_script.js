const button_predict = document.getElementById('predict-form');
button_predict.addEventListener("submit", predict);

function predict(event){
    event.preventDefault();
    const rem_types = ['cosmetic', 'design', 'euro', 'no'];
    const selected_rem = Array.from(document.getElementById('rem').selectedOptions).map(option => option.value);

    // Полученные данные 
    const city_name = document.getElementById('city').value;
    const metro_dist = Number(document.getElementById('metro_dist').value);
    const center_dist = Number(document.getElementById('center_dist').value);
    const bus_stops = Number(document.getElementById('stops').value);
    const house_year = Number(document.getElementById('year').value);
    const rooms = Number(document.getElementById('rooms_amount').value);
    const floor = Number(document.getElementById('floor_flat').value);
    const total_floor = Number(document.getElementById('total_floors').value);
    const has_metro = document.getElementById('metro01').value;
    // const remont = document.getElementById('rem').value;
    const selected_rem_types = rem_types.map(type => selected_rem.includes(type)? 1: 0);

    const data = {
        city_name: city_name,
        metro_dist: metro_dist,
        center_dist: center_dist,
        bus_stops: bus_stops,
        house_year: house_year,
        rooms: rooms,
        floor: floor,
        total_floor: total_floor,
        has_metro: has_metro,
        remont_cosm: selected_rem_types[0],
        remont_des: selected_rem_types[1],
        remont_euro: selected_rem_types[2],
        remont_no: selected_rem_types[3]
    };

    var prediction = document.getElementById('result');
    
    console.log("Данные готовы к отправке:", data);

    fetch("http://127.0.0.1:8000", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    
    })
    .then(function(responce){
        responce.json()
        .then(function(number){
            prediction.textContent = number;
        })
    });

}

