<script>
	import { onMount } from 'svelte';
	import { employees, predictions, initializeEmployees } from '$lib/stores.js';
	import { predictMultiple } from '$lib/prediction.js';
	import EmployeeForm from '$lib/components/EmployeeForm.svelte';
	import PredictionResults from '$lib/components/PredictionResults.svelte';
	import EmployeeList from '$lib/components/EmployeeList.svelte';

	let showForm = false;

	onMount(() => {
		initializeEmployees();
		runPredictions();
	});

	function runPredictions() {
		const results = predictMultiple($employees);
		predictions.set(results);
	}

	function toggleForm() {
		showForm = !showForm;
	}
</script>

<svelte:head>
	<title>離職予測システム</title>
</svelte:head>

<main class="container">
	<header>
		<h1>🔮 離職予測システム</h1>
		<p>機械学習を用いて従業員の離職リスクを予測します</p>
	</header>

	<nav class="actions">
		<button on:click={toggleForm} class="btn-primary">
			{showForm ? '✕ フォームを閉じる' : '➕ 従業員を追加'}
		</button>
		<button on:click={runPredictions} class="btn-secondary">
			🔄 予測を実行
		</button>
	</nav>

	{#if showForm}
		<EmployeeForm on:employee-added={runPredictions} />
	{/if}

	<div class="dashboard">
		<div class="panel">
			<h2>📊 予測結果</h2>
			<PredictionResults />
		</div>

		<div class="panel">
			<h2>👥 従業員一覧</h2>
			<EmployeeList on:employee-updated={runPredictions} />
		</div>
	</div>
</main>

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}

	header {
		text-align: center;
		margin-bottom: 2rem;
	}

	h1 {
		color: #2563eb;
		margin-bottom: 0.5rem;
	}

	.actions {
		display: flex;
		gap: 1rem;
		justify-content: center;
		margin-bottom: 2rem;
	}

	.btn-primary, .btn-secondary {
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 8px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-primary {
		background: #2563eb;
		color: white;
	}

	.btn-primary:hover {
		background: #1d4ed8;
	}

	.btn-secondary {
		background: #f3f4f6;
		color: #374151;
		border: 1px solid #d1d5db;
	}

	.btn-secondary:hover {
		background: #e5e7eb;
	}

	.dashboard {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2rem;
	}

	.panel {
		background: white;
		border: 1px solid #e5e7eb;
		border-radius: 12px;
		padding: 1.5rem;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.panel h2 {
		margin-top: 0;
		color: #374151;
		border-bottom: 2px solid #f3f4f6;
		padding-bottom: 0.5rem;
	}

	@media (max-width: 768px) {
		.dashboard {
			grid-template-columns: 1fr;
		}
		
		.actions {
			flex-direction: column;
			align-items: center;
		}
	}
</style>
