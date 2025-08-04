<script>
	import { createEventDispatcher } from 'svelte';
	import { addEmployee } from '$lib/stores.js';

	const dispatch = createEventDispatcher();

	let formData = {
		id: '',
		name: '',
		age: 25,
		yearsAtCompany: 1,
		salary: 4000000,
		department: 'IT',
		position: '一般職',
		workload: 160,
		satisfaction: 5,
		performance: 5,
		hasLeft: false
	};

	const departments = ['IT', '営業', '人事', '経理', 'マーケティング'];
	const positions = ['一般職', '主任', '係長', '課長', '管理職'];

	function generateId() {
		const timestamp = Date.now().toString(36);
		const random = Math.random().toString(36).substr(2, 5);
		return `EMP${timestamp}${random}`.toUpperCase();
	}

	function handleSubmit() {
		if (!formData.name.trim()) {
			alert('氏名を入力してください');
			return;
		}

		const newEmployee = {
			...formData,
			id: generateId(),
			age: Number(formData.age),
			yearsAtCompany: Number(formData.yearsAtCompany),
			salary: Number(formData.salary),
			workload: Number(formData.workload),
			satisfaction: Number(formData.satisfaction),
			performance: Number(formData.performance)
		};

		addEmployee(newEmployee);
		dispatch('employee-added');
		resetForm();
	}

	function resetForm() {
		formData = {
			id: '',
			name: '',
			age: 25,
			yearsAtCompany: 1,
			salary: 4000000,
			department: 'IT',
			position: '一般職',
			workload: 160,
			satisfaction: 5,
			performance: 5,
			hasLeft: false
		};
	}
</script>

<div class="form-container">
	<h3>👤 新規従業員登録</h3>
	
	<form on:submit|preventDefault={handleSubmit}>
		<div class="form-grid">
			<div class="form-group">
				<label for="name">氏名 *</label>
				<input 
					id="name"
					type="text" 
					bind:value={formData.name} 
					placeholder="山田太郎"
					required 
				/>
			</div>

			<div class="form-group">
				<label for="age">年齢</label>
				<input 
					id="age"
					type="number" 
					bind:value={formData.age} 
					min="18" 
					max="70"
				/>
			</div>

			<div class="form-group">
				<label for="years">勤続年数</label>
				<input 
					id="years"
					type="number" 
					bind:value={formData.yearsAtCompany} 
					min="0" 
					max="50"
				/>
			</div>

			<div class="form-group">
				<label for="salary">年収（円）</label>
				<input 
					id="salary"
					type="number" 
					bind:value={formData.salary} 
					min="2000000" 
					max="20000000"
					step="100000"
				/>
			</div>

			<div class="form-group">
				<label for="department">部署</label>
				<select id="department" bind:value={formData.department}>
					{#each departments as dept}
						<option value={dept}>{dept}</option>
					{/each}
				</select>
			</div>

			<div class="form-group">
				<label for="position">役職</label>
				<select id="position" bind:value={formData.position}>
					{#each positions as pos}
						<option value={pos}>{pos}</option>
					{/each}
				</select>
			</div>

			<div class="form-group">
				<label for="workload">月間労働時間</label>
				<input 
					id="workload"
					type="number" 
					bind:value={formData.workload} 
					min="100" 
					max="350"
				/>
			</div>

			<div class="form-group">
				<label for="satisfaction">満足度 (1-10)</label>
				<input 
					id="satisfaction"
					type="range" 
					bind:value={formData.satisfaction} 
					min="1" 
					max="10"
				/>
				<span class="range-value">{formData.satisfaction}</span>
			</div>

			<div class="form-group">
				<label for="performance">業績評価 (1-10)</label>
				<input 
					id="performance"
					type="range" 
					bind:value={formData.performance} 
					min="1" 
					max="10"
				/>
				<span class="range-value">{formData.performance}</span>
			</div>
		</div>

		<div class="form-actions">
			<button type="submit" class="btn-submit">✅ 登録</button>
			<button type="button" on:click={resetForm} class="btn-reset">🔄 リセット</button>
		</div>
	</form>
</div>

<style>
	.form-container {
		background: #f8fafc;
		border: 2px solid #e2e8f0;
		border-radius: 12px;
		padding: 1.5rem;
		margin-bottom: 2rem;
	}

	h3 {
		margin-top: 0;
		color: #1e293b;
		border-bottom: 2px solid #cbd5e1;
		padding-bottom: 0.5rem;
	}

	.form-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.form-group {
		display: flex;
		flex-direction: column;
	}

	label {
		font-weight: 600;
		color: #374151;
		margin-bottom: 0.25rem;
		font-size: 0.875rem;
	}

	input, select {
		padding: 0.5rem;
		border: 1px solid #d1d5db;
		border-radius: 6px;
		font-size: 0.875rem;
		transition: border-color 0.2s;
	}

	input:focus, select:focus {
		outline: none;
		border-color: #2563eb;
		box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
	}

	input[type="range"] {
		margin-bottom: 0.25rem;
	}

	.range-value {
		text-align: center;
		font-weight: 600;
		color: #2563eb;
		font-size: 0.875rem;
	}

	.form-actions {
		display: flex;
		gap: 1rem;
		justify-content: center;
	}

	.btn-submit, .btn-reset {
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 8px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-submit {
		background: #10b981;
		color: white;
	}

	.btn-submit:hover {
		background: #059669;
	}

	.btn-reset {
		background: #6b7280;
		color: white;
	}

	.btn-reset:hover {
		background: #4b5563;
	}

	@media (max-width: 768px) {
		.form-grid {
			grid-template-columns: 1fr;
		}
		
		.form-actions {
			flex-direction: column;
		}
	}
</style>