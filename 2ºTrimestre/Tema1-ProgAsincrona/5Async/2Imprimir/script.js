"use strict"

async function wait() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return 10;
}
function imprimirResultado() {
  let promesa = wait()
  promesa.then(console.log());

}
imprimirResultado();