"use strict"

fetch(
  'https://randomuser.me/api/'
)
  .then((response) => response.json())
  .then((data) => {
    console.log(data.results[0])

    //Contenido textos
    const name = document.getElementById("name");
    name.textContent = "Hi, My name is " + data.results[0].name.first + " " + data.results[0].name.last;

    const email = document.getElementById("email");
    email.textContent = "My email address is " + data.results[0].email;

    const phone = document.getElementById("phone");
    phone.textContent = "My phone is " + data.results[0].phone;

    const city = document.getElementById("city");
    city.textContent = "I live in  " + data.results[0].location.city + ", " + data.results[0].location.country;

    //Contenido imagen
    const img = document.querySelector("img");

    img.src = data.results[0].picture.large

    const boton = document.querySelector("button");

    function recargar() {
      window.location.reload()
    }

    boton.addEventListener("click", recargar)

  });