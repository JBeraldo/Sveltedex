<script>
	let { data } = $props();
	let pokeman = $derived(data.pokeman);
	let type = $derived(pokeman.types[0].type.name);
</script>

<svelte:head>
	<title>Pokedex - {pokeman.name}</title>
</svelte:head>

<div class="flex flex-col items-center">
	<h1 class="text-4xl text-center my-8 uppercase">{pokeman.name}</h1>
	<p>
		Type: <strong class="capitalize">{type}</strong> | Height: <strong>{pokeman.height}</strong> |
		Weight: <strong>{pokeman.weight}</strong>
	</p>
	<img class="card-image" src={pokeman.sprites['front_default']} alt={pokeman.name} />
</div>
