interface Pokemon {
    name: string;
    height: number;
    weight: number;
    type: string;
}

const pikachu: Pokemon = {
    name: "Pikachu",
    height: 0.4,
    weight: 6,
    type: "Electric"
}

const charmander: Pokemon = {
    name: "Charmander",
    height: 0.6,
    weight: 8.5,
    type: "Fire"
}

const squirtle: Pokemon = {
    name: "Squirtle",
    height: 0.5,
    weight: 9,
    type: "Water"
}

const bulbasaur: Pokemon = {
    name: "Bulbasaur",
    height: 0.7,
    weight: 6.9,
    type: "Grass"
}

const pokemons: Pokemon[] = [pikachu, charmander, squirtle, bulbasaur];

if (!process.argv[2]) {
    console.log("Por favor, digite o nome de um Pokémon!");
} else {
    buscarPokemon(process.argv[2]);
}

async function buscarPokemon(id_or_name: number | string) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id_or_name}`);
        if (!response.ok) {
            throw new Error("Pokemon não encontrado");
        }
        const data = await response.json();
        for (let i = 0; i < pokemons.length; i++) {
            if (pokemons[i].name.toLowerCase() === data.name.toLowerCase()) {
                console.log(pokemons[i]);
                return;
            }
        }
        console.log("Pokemon não encontrado");
    } catch (error) {
        console.log(error);
    }
}