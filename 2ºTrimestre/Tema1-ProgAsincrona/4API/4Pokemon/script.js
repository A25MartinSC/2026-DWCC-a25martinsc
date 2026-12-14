"use strict"

const idPokemon = Math.floor(Math.random() * 1000) + 1;
let pokemonRequest = fetch('https://pokeapi.co/api/v2/pokemon/' + idPokemon);

pokemonRequest.then((response) => {
    return response.json()
}).then((pokemon) => {
    let h1 = document.getElementById('nombre');
    let img = document.getElementById('imagen');
    let lista = document.getElementById('habilidades');

    h1.textContent = pokemon.name;
    img.src = pokemon.sprites.other.home.front_default;

    let habilidades = pokemon.abilities;
    for (const { ability } of habilidades) {
        let nhabilidad = ability.name;
        let li = document.createElement('li');
        li.textContent = nhabilidad;
        lista.append(li);

        let url = ability.url;
        fetch(url).then((response) => {
            return response.json();
        }).then((habilidad) => {
            let traduccionEs = "";

            for (const { name, language } of habilidad.names) {
                if (language.name === "es") {
                    traduccionEs = name;
                }
            }

            li.innerHTML = `${nhabilidad} (${traduccionEs}) - <a href="${url}" target="_blank">API</a>`;
        });
    }
});