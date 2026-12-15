"use strict"
const body = document.querySelector('body');
const div = document.createElement('div');
body.append(div);

function pulsar() {
  div.innerHTML = '';

  const numero = document.getElementById('numero');
  const id = numero.value;

  let apiReq = fetch('https://jsonplaceholder.typicode.com/posts?userId=' + id);

  apiReq.then((response) => {
    return response.json()
  }).then((posts) => {

    for (const post of posts) {


      const h2 = document.createElement('h2');
      h2.textContent = 'Titulo: ' + post.title;
      div.append(h2);

      const h3 = document.createElement('h3');
      h3.textContent = 'User Id: ' + post.userId + ', Id: ' + post.id;
      div.append(h3);

      const p = document.createElement('p');
      p.textContent = post.body;
      div.append(p);
    }
  });
  numero.value = '';
};

const boton = document.getElementById('boton');

boton.addEventListener('click', pulsar)

