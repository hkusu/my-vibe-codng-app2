<script>
	import { createEventDispatcher } from 'svelte';
	import { employees, removeEmployee, updateEmployee } from '$lib/stores.js';

	const dispatch = createEventDispatcher();

	/** @type {string | null} */
	let editingId = null;
	/** @type {Partial<import('$lib/types.js').Employee>} */
	let editForm = {};

	/** @param {import('$lib/types.js').Employee} employee */
	function startEdit(employee) {
		editingId = employee.id;
		editForm = { ...employee };
	}

	function cancelEdit() {
		editingId = null;
		editForm = {};
	}

	function saveEdit() {
		if (editingId) {
			updateEmployee(editingId, editForm);
			editingId = null;
			editForm = {};
			dispatch('employee-updated');
		}
	}

	/** @param {string} id */
	function deleteEmployee(id) {
		if (confirm('この従業員を削除しますか？')) {
			removeEmployee(id);
			dispatch('employee-updated');
		}
	}

	/** @param {number} salary */
	function formatSalary(salary) {
		return new Intl.NumberFormat('ja-JP').format(salary) + '円';
	}

	const departments = ['IT', '営業', '人事', '経理', 'マーケティング'];
	const positions = ['一般職', '主任', '係長', '課長', '管理職'];
</script>

<div class="employee-list">
	{#if $employees.length === 0}
		<div class="empty-state">
			<p>👥 従業員データがありません</p>
			<p class="text-muted">「従業員を追加」から新規登録してください</p>
		</div>
	{:else}
		<div class="list-header">
			<span class="total-count">総数: {$employees.length}名</span>
		</div>

		<div class="employees-grid">
			{#each $employees as employee (employee.id)}
				<div class="employee-card">
					{#if editingId === employee.id}
						<!-- 編集モード -->
						<div class="edit-form">
							<div class="form-row">
								<label for="edit-name-{employee.id}">氏名:</label>
								<input id="edit-name-{employee.id}" type="text" bind:value={editForm.name} />
							</div>
							<div class="form-row">
								<label for="edit-age-{employee.id}">年齢:</label>
								<input id="edit-age-{employee.id}" type="number" bind:value={editForm.age} min="18" max="70" />
							</div>
							<div class="form-row">
								<label for="edit-years-{employee.id}">勤続年数:</label>
								<input id="edit-years-{employee.id}" type="number" bind:value={editForm.yearsAtCompany} min="0" max="50" />
							</div>
							<div class="form-row">
								<label for="edit-salary-{employee.id}">年収:</label>
								<input id="edit-salary-{employee.id}" type="number" bind:value={editForm.salary} min="2000000" max="20000000" step="100000" />
							</div>
							<div class="form-row">
								<label for="edit-dept-{employee.id}">部署:</label>
								<select id="edit-dept-{employee.id}" bind:value={editForm.department}>
									{#each departments as dept}
										<option value={dept}>{dept}</option>
									{/each}
								</select>
							</div>
							<div class="form-row">
								<label for="edit-pos-{employee.id}">役職:</label>
								<select id="edit-pos-{employee.id}" bind:value={editForm.position}>
									{#each positions as pos}
										<option value={pos}>{pos}</option>
									{/each}
								</select>
							</div>
							<div class="form-row">
								<label for="edit-workload-{employee.id}">労働時間:</label>
								<input id="edit-workload-{employee.id}" type="number" bind:value={editForm.workload} min="100" max="350" />
							</div>
							<div class="form-row">
								<label for="edit-satisfaction-{employee.id}">満足度:</label>
								<input id="edit-satisfaction-{employee.id}" type="range" bind:value={editForm.satisfaction} min="1" max="10" />
								<span>{editForm.satisfaction}</span>
							</div>
							<div class="form-row">
								<label for="edit-performance-{employee.id}">業績評価:</label>
								<input id="edit-performance-{employee.id}" type="range" bind:value={editForm.performance} min="1" max="10" />
								<span>{editForm.performance}</span>
							</div>
							
							<div class="edit-actions">
								<button class="btn-save" on:click={saveEdit}>💾 保存</button>
								<button class="btn-cancel" on:click={cancelEdit}>❌ キャンセル</button>
							</div>
						</div>
					{:else}
						<!-- 表示モード -->
						<div class="employee-header">
							<h4>{employee.name}</h4>
							<span class="employee-id">{employee.id}</span>
						</div>

						<div class="employee-details">
							<div class="detail-row">
								<span class="label">年齢:</span>
								<span class="value">{employee.age}歳</span>
							</div>
							<div class="detail-row">
								<span class="label">勤続:</span>
								<span class="value">{employee.yearsAtCompany}年</span>
							</div>
							<div class="detail-row">
								<span class="label">年収:</span>
								<span class="value">{formatSalary(employee.salary)}</span>
							</div>
							<div class="detail-row">
								<span class="label">部署:</span>
								<span class="value">{employee.department}</span>
							</div>
							<div class="detail-row">
								<span class="label">役職:</span>
								<span class="value">{employee.position}</span>
							</div>
							<div class="detail-row">
								<span class="label">労働時間:</span>
								<span class="value">{employee.workload}h/月</span>
							</div>
							<div class="detail-row">
								<span class="label">満足度:</span>
								<span class="value">{employee.satisfaction}/10</span>
							</div>
							<div class="detail-row">
								<span class="label">業績:</span>
								<span class="value">{employee.performance}/10</span>
							</div>
						</div>

						<div class="employee-actions">
							<button class="btn-edit" on:click={() => startEdit(employee)}>✏️ 編集</button>
							<button class="btn-delete" on:click={() => deleteEmployee(employee.id)}>🗑️ 削除</button>
						</div>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.employee-list {
		height: 100%;
	}

	.empty-state {
		text-align: center;
		padding: 2rem;
		color: #6b7280;
	}

	.text-muted {
		font-size: 0.875rem;
		margin-top: 0.5rem;
	}

	.list-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid #e5e7eb;
	}

	.total-count {
		font-weight: 600;
		color: #374151;
	}

	.employees-grid {
		max-height: 500px;
		overflow-y: auto;
		gap: 1rem;
		display: flex;
		flex-direction: column;
	}

	.employee-card {
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		padding: 1rem;
		background: white;
		transition: box-shadow 0.2s;
	}

	.employee-card:hover {
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	}

	.employee-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}

	.employee-header h4 {
		margin: 0;
		color: #1f2937;
	}

	.employee-id {
		font-size: 0.75rem;
		color: #6b7280;
		background: #f3f4f6;
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
	}

	.employee-details {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.detail-row {
		display: flex;
		justify-content: space-between;
		font-size: 0.875rem;
	}

	.label {
		color: #6b7280;
		font-weight: 500;
	}

	.value {
		color: #1f2937;
		font-weight: 600;
	}

	.employee-actions {
		display: flex;
		gap: 0.5rem;
		justify-content: flex-end;
	}

	.btn-edit, .btn-delete, .btn-save, .btn-cancel {
		padding: 0.375rem 0.75rem;
		border: none;
		border-radius: 6px;
		font-size: 0.75rem;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-edit {
		background: #3b82f6;
		color: white;
	}

	.btn-edit:hover {
		background: #2563eb;
	}

	.btn-delete {
		background: #ef4444;
		color: white;
	}

	.btn-delete:hover {
		background: #dc2626;
	}

	.btn-save {
		background: #10b981;
		color: white;
	}

	.btn-save:hover {
		background: #059669;
	}

	.btn-cancel {
		background: #6b7280;
		color: white;
	}

	.btn-cancel:hover {
		background: #4b5563;
	}

	.edit-form {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.form-row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.form-row label {
		min-width: 80px;
		font-size: 0.875rem;
		font-weight: 500;
		color: #374151;
	}

	.form-row input, .form-row select {
		flex: 1;
		padding: 0.375rem;
		border: 1px solid #d1d5db;
		border-radius: 4px;
		font-size: 0.875rem;
	}

	.form-row input[type="range"] {
		flex: 0.8;
	}

	.form-row span {
		min-width: 20px;
		text-align: center;
		font-weight: 600;
		color: #2563eb;
	}

	.edit-actions {
		display: flex;
		gap: 0.5rem;
		justify-content: flex-end;
		margin-top: 0.5rem;
	}

	@media (max-width: 768px) {
		.employee-details {
			grid-template-columns: 1fr;
		}
		
		.employee-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
		}
		
		.form-row {
			flex-direction: column;
			align-items: flex-start;
		}
		
		.form-row label {
			min-width: auto;
		}
	}
</style>