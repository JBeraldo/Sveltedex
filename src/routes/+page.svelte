<script>
	import PokemanCard from '../components/pokemanCard.svelte';

	let { data } = $props();
	let searchTerm = $state('');
	let filteredPokemons = $derived(
		data.pokemons.filter((pokeman) =>
			pokeman.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
		)
	);
</script>

<svelte:head>
	<title>Sveltedex</title>
</svelte:head>
<h1 class="text-4xl text-center my-8 uppercase">Sveltedex</h1>

<input
	bind:value={searchTerm}
	class="w-full rounded-md text-lg p-4 border-2 border-gray-200"
	type="text"
	placeholder="Digite o nome do pokemon..."
/>

<div class="py-4 grid gap-4 md:grid-cols-2 grid-cols-1">
	{#each filteredPokemons as pokeman (pokeman.id)}
		<PokemanCard {pokeman} />
	{/each}
</div>
