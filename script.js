const form = document.getElementById("weatherForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const city = document.getElementById("city").value;

const apiKey = "aeeb1c324ee3f5714cee8839a2cb2c66";

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`)

.then(response => response.json())

.then(data => {

if(data.cod !== 200){
alert("City not found");
return;
}

document.getElementById("weatherCard").style.display = "block";

document.getElementById("cityName").innerText =
data.name + ", India";

document.getElementById("temperature").innerText =
data.main.temp + " °C";

document.getElementById("description").innerText =
data.weather[0].description;

})

.catch(error => {
console.log(error);
});

});