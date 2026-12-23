<script>
	import Nav from '../components/nav.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<div class="p-8 max-2-6xl mx-auto">
	<Nav />
	{@render children()}
</div>
