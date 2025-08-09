const pokemons = {
  pikachu: {
    name: "Pikachu",
    health: 100,
    attack: ["Thunder Shock"],
    image_url:
      "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/025.png",
  },
  charmander: {
    name: "Charmander",
    health: 100,
    attack: ["Flame Thrower"],
    image_url:
      "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/004.png",
  },
  bulbasaur: {
    name: "Bulbasaur",
    health: 100,
    attack: ["Vine Whip"],
    image_url:
      "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/001.png",
  },
};

function choosePokemon(name) {
  const userPokemon = pokemons[name];
  const compChoices = Object.keys(pokemons).filter((p) => p !== name);
  const compPokemon =
    pokemons[compChoices[Math.floor(Math.random() * compChoices.length)]];
  //   console.log(compPokemon);

  Cookies.set("userPokemon", JSON.stringify(userPokemon));
  Cookies.set("compPokemon", JSON.stringify(compPokemon));
  Cookies.set("userHealth", userPokemon.health);
  Cookies.set("compHealth", compPokemon.health);

  window.location.href = "battle.html";
}

if (window.location.pathname.includes("battle.html")) {
  let userPokemon = JSON.parse(Cookies.get("userPokemon"));
  let compPokemon = JSON.parse(Cookies.get("compPokemon"));
  let userHealth = parseInt(Cookies.get("userHealth"));
  let compHealth = parseInt(Cookies.get("compHealth"));

  document.getElementById("userPokemon").innerText = userPokemon.name;
  document.getElementById("userImage").src = userPokemon.image_url;
  document.getElementById("userHealth").innerText = userHealth;

  document.getElementById("compPokemon").innerText = compPokemon.name;
  document.getElementById("compImage").src = compPokemon.image_url;
  document.getElementById("compHealth").innerText = compHealth;
}

function attack() {
  let userHealth = parseInt(Cookies.get("userHealth"));
  let compHealth = parseInt(Cookies.get("compHealth"));

  if (userHealth <= 0 || compHealth <= 0) return;

  const userDamage = Math.floor(Math.random() * 20) + 1;
  console.log("User Damage: " + userDamage);

  compHealth = compHealth - userDamage;
  if (compHealth < 0) {
    alert("User Wins");
    compHealth = 0;
  }
  document.getElementById("compHealth").innerText = compHealth;
  Cookies.set("compHealth", compHealth);

  const compDamage = Math.floor(Math.random() * 20) + 1;
  console.log("Comp Damage: " + compDamage);
  userHealth = userHealth - compDamage;
  if (userHealth < 0) {
    alert("Comp Wins");
    userHealth = 0;
  }
  document.getElementById("userHealth").innerText = userHealth;
  Cookies.set("userHealth", userHealth);
}


