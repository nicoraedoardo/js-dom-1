// 1. Prendo gli elementi dalla pagina
const lampadina = document.getElementById("lampadina");
const bottone = document.getElementById("btn");

// 2. Creo una variabile
let accesa = false; // all'inizio la lampadina è spenta

bottone.addEventListener("click", function () {
  if (accesa === false) {
    // ACCENDO
    lampadina.src = "yellow_lamp.png";
    bottone.textContent = "Spegni";
    accesa = true;
  } else {
    // SPENGO
    lampadina.src = "white_lamp.png";
    bottone.textContent = "Accendi";
    accesa = false;
  }
});
