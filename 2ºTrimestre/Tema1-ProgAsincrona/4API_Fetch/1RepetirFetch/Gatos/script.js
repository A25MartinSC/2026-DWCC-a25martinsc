"use strict"

fetch(
  'https://mdn.github.io/learning-area/javascript/oojs/tasks/json/sample.json'
)
  .then((response) => response.json())
  .then((data) => {


    const body = document.querySelector('body')
    //Mostar nome gatas


    const soloNombres = data.map((gatas) => gatas.name);

    let p = 'Os nomes das gatas son ';

    for (let i = 0; i < soloNombres.length; i++) {
      if (i == soloNombres.length - 1) {
        p = p + ' e ' + soloNombres[i] + '.';
      } else {
        if (i == 0) {
          p = p + soloNombres[i] + ',';
        } else {
          if (i == soloNombres.length - 2) {
            p = p + ' ' + soloNombres[i];
          } else {
            p = p + ' ' + soloNombres[i] + ',';
          }
        }
      }
    }
    body.append(p)
    console.log(p);

    //Mostar datos gatiños

    let totalKittens = 0;
    let m = 0;
    let f = 0;

    for (const gata of data) {
      for (const gatito of gata.kittens) {
        totalKittens++;

        if (gatito.gender == 'm') {
          m++;
        } else {
          f++
        }
      }
    }

    let p2 = 'Hai ' + totalKittens + ' gatiños: ' + f + ' femias e ' + m + ' machos.'

    body.append(p2)

  });

