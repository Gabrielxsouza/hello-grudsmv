interface Pokemon {
    id: number; 
    name: string;
    height: number;
    weight: number;
    type: string;
}

const pokemons: Pokemon[] = [
    { id: 1, name: "Pikachu", height: 0.4, weight: 6, type: "Electric" },
    { id: 2, name: "Charmander", height: 0.6, weight: 8.5, type: "Fire" },
    { id: 3, name: "Squirtle", height: 0.5, weight: 9, type: "Water" },
    { id: 4, name: "Bulbasaur", height: 0.7, weight: 6.9, type: "Grass" }
];

async function buscarPokemon(id_or_name: string | number) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id_or_name.toString().toLowerCase()}`);
        
        if (!response.ok) {
            throw new Error("Pokémon não encontrado na PokeAPI.");
        }

        const data = await response.json();

        const pokemonLocal = pokemons.find(p => 
            p.id === data.id || p.name.toLowerCase() === data.name.toLowerCase()
        );

        if (pokemonLocal) {
            console.log("Pokémon encontrado na sua lista:");
            console.table(pokemonLocal); 
        } else {
            console.log(`O Pokémon ${data.name} (ID: ${data.id}) existe na API, mas não está na sua lista local.`);
        }

    } catch (error: any) {
        console.error("Erro:", error.message);
    }
}
const input = process.argv[2];

if (!input) {
    console.log("Por favor, digite o nome ou ID de um Pokémon!");
} else {
    buscarPokemon(input);
}