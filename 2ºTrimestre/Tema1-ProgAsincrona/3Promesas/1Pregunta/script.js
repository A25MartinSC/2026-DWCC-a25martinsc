"use strict"

let promise = new Promise(function (resolve, reject) {
  resolve(1);
  setTimeout(() => resolve(2), 1000);
});
promise.then(console.log);

//El resultado es 1, porque una promesa solo se puede resolver 1 vez