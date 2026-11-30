"use strict"

// Establecer o tipo de resposta despois de chamar a open() e antes de send()
const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts?id=1');
xhr.responseType = 'json';
xhr.send();
xhr.addEventListener('load', function () {
  const obxecto = xhr.response;
  console.log(obxecto);
});
