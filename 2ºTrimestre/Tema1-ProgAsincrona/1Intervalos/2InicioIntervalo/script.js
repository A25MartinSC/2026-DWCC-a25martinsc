"use strict"

document.getElementById('start').addEventListener('click', changeColor);
document.getElementById('stop').addEventListener('click', stopchangeColor);

let nIntervid;

function changeColor() {
  nIntervid = setInterval(flashText, 1000);
}

function flashText() {
  const oElem = document.getElementById('my_box');
  oElem.classList.toggle('green');



}


function stopchangeColor() {
  clearInterval(nIntervid);
  nIntervid = null;
}