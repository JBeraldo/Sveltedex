/** @type {import('./$types').RequestHandler} */
export async function GET({ params, fetch }) {
	const url = `https://pokeapi.co/api/v2/pokemon/${params.id}`;
	const res = await fetch(url);
	const pokeman = await res.json();

	return Response.json(pokeman);
}
