"use strict"

const promise = new Promise((resolve, reject) => {
  // tarefa asíncrona
  setTimeout(() => {
    console.log('Tarefa asíncrona rematada');
    reject(new Error('Produciuse un erro'));
  }, 2000);
});
promise.then(
  (result) => console.log(`Promesa consumida: ${result}`),
  (error) => console.log(error)
);
console.log('O código non se bloquea');