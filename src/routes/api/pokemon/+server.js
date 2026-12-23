/** @type {import('./$types').RequestHandler} */
export async function GET({ fetch }) {
	const url = 'https://pokeapi.co/api/v2/pokemon?limit=150&offset=0';
	const res = await fetch(url);
	/** @type {{ results: { name: string }[] }} */
	const data = await res.json();
	const pokemons = data.results.map((pokemon, index) => ({
		name: pokemon.name,
		id: index + 1,
		image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
	}));

	return Response.json(pokemons);
}
