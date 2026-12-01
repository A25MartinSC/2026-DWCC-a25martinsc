"use strict"

function escribirNumeros(desde, ata) {
  const intervalID = setInterval(() => {
    if (desde <= ata) {
      console.log(desde);
      desde = desde + 1;
    } else {


      clearInterval(intervalID);

    }
  }, 1000);
}

escribirNumeros(1, 5)





