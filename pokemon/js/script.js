// All'avvio della pagina prelevare la lista di pokemon e stamparli in pagina
// Al click su uno degi elementi della lista, fare la chiamata all'API di dettagli del singolo pokemon e stampare questi dettagli in pagina

const cardElem = document.querySelector(".card");

axios.get("https://pokeapi.co/api/v2/pokemon").then(function (resp) {
  const pokemonList = document.getElementById("pokemon-list");
  const pokemonArray = resp.data.results;
  pokemonArray.forEach((pokemon) => {
    const listItem = createItem(pokemon);
    pokemonList.append(listItem);
  });
});

function createItem(pokemon) {
  const item = document.createElement("li");
  item.innerHTML = pokemon.name;
  item.classList.add("list-group-item");
  item.addEventListener("click", function () {
    getPokemonDetails(pokemon.name);
  });
  return item;
}

function getPokemonDetails(name) {
  axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`).then(function (resp) {
    const dettagli = resp.data;
    printCard(dettagli);
  });
}

function printCard(dettagli) {
  cardElem.innerHTML = `
            <img class="card-image w-25" src="${dettagli.sprites.front_default}" alt="" />
            <div class="card-body">
              <h2>${dettagli.name}</h2>
              <p>Peso: ${dettagli.weight}</p>
            </div>
          `;
}
