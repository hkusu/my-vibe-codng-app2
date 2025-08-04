<script>
	import { predictions } from '$lib/stores.js';

	/** @param {string} riskLevel */
	function getRiskColor(riskLevel) {
		switch (riskLevel) {
			case '高': return '#dc2626';
			case '中': return '#f59e0b';
			case '低': return '#10b981';
			default: return '#6b7280';
		}
	}

	/** @param {string} riskLevel */
	function getRiskIcon(riskLevel) {
		switch (riskLevel) {
			case '高': return '🚨';
			case '中': return '⚠️';
			case '低': return '✅';
			default: return '❓';
		}
	}

	$: sortedPredictions = $predictions.sort((a, b) => b.leaveRisk - a.leaveRisk);
	$: highRiskCount = $predictions.filter(p => p.riskLevel === '高').length;
	$: mediumRiskCount = $predictions.filter(p => p.riskLevel === '中').length;
	$: lowRiskCount = $predictions.filter(p => p.riskLevel === '低').length;
</script>

<div class="predictions-container">
	{#if $predictions.length === 0}
		<div class="empty-state">
			<p>📊 予測結果がありません</p>
			<p class="text-muted">「予測を実行」ボタンをクリックしてください</p>
		</div>
	{:else}
		<div class="summary">
			<div class="summary-item high">
				<span class="count">{highRiskCount}</span>
				<span class="label">高リスク</span>
			</div>
			<div class="summary-item medium">
				<span class="count">{mediumRiskCount}</span>
				<span class="label">中リスク</span>
			</div>
			<div class="summary-item low">
				<span class="count">{lowRiskCount}</span>
				<span class="label">低リスク</span>
			</div>
		</div>

		<div class="results-list">
			{#each sortedPredictions as prediction (prediction.employeeId)}
				<div class="prediction-card">
					<div class="prediction-header">
						<span class="employee-id">{prediction.employeeId}</span>
						<div class="risk-badge" style="background-color: {getRiskColor(prediction.riskLevel)}">
							{getRiskIcon(prediction.riskLevel)} {prediction.riskLevel}リスク
						</div>
					</div>
					
					<div class="risk-score">
						<div class="score-label">離職確率</div>
						<div class="score-value">{Math.round(prediction.leaveRisk * 100)}%</div>
						<div class="score-bar">
							<div 
								class="score-fill" 
								style="width: {prediction.leaveRisk * 100}%; background-color: {getRiskColor(prediction.riskLevel)}"
							></div>
						</div>
					</div>

					{#if prediction.factors.length > 0}
						<div class="risk-factors">
							<div class="factors-label">⚠️ リスク要因:</div>
							<ul class="factors-list">
								{#each prediction.factors as factor}
									<li>{factor}</li>
								{/each}
							</ul>
						</div>
					{/if}

					<div class="prediction-date">
						予測日時: {new Date(prediction.predictedDate).toLocaleString('ja-JP')}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.predictions-container {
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

	.summary {
		display: flex;
		gap: 1rem;
		margin-bottom: 1.5rem;
		justify-content: space-around;
	}

	.summary-item {
		text-align: center;
		padding: 0.75rem;
		border-radius: 8px;
		min-width: 80px;
	}

	.summary-item.high {
		background: #fef2f2;
		border: 1px solid #fecaca;
	}

	.summary-item.medium {
		background: #fffbeb;
		border: 1px solid #fed7aa;
	}

	.summary-item.low {
		background: #f0fdf4;
		border: 1px solid #bbf7d0;
	}

	.count {
		display: block;
		font-size: 1.5rem;
		font-weight: bold;
	}

	.label {
		font-size: 0.75rem;
		color: #6b7280;
	}

	.results-list {
		max-height: 500px;
		overflow-y: auto;
		gap: 1rem;
		display: flex;
		flex-direction: column;
	}

	.prediction-card {
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		padding: 1rem;
		background: white;
		transition: box-shadow 0.2s;
	}

	.prediction-card:hover {
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	}

	.prediction-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}

	.employee-id {
		font-weight: 600;
		color: #374151;
	}

	.risk-badge {
		color: white;
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
		font-size: 0.75rem;
		font-weight: 600;
	}

	.risk-score {
		margin-bottom: 1rem;
	}

	.score-label {
		font-size: 0.75rem;
		color: #6b7280;
		margin-bottom: 0.25rem;
	}

	.score-value {
		font-size: 1.25rem;
		font-weight: bold;
		color: #1f2937;
	}

	.score-bar {
		width: 100%;
		height: 8px;
		background: #f3f4f6;
		border-radius: 4px;
		overflow: hidden;
		margin-top: 0.5rem;
	}

	.score-fill {
		height: 100%;
		transition: width 0.3s ease;
	}

	.risk-factors {
		margin-bottom: 0.75rem;
	}

	.factors-label {
		font-size: 0.875rem;
		font-weight: 600;
		color: #dc2626;
		margin-bottom: 0.25rem;
	}

	.factors-list {
		margin: 0;
		padding-left: 1rem;
		font-size: 0.875rem;
	}

	.factors-list li {
		color: #6b7280;
		margin-bottom: 0.125rem;
	}

	.prediction-date {
		font-size: 0.75rem;
		color: #9ca3af;
		text-align: right;
	}

	@media (max-width: 768px) {
		.summary {
			flex-direction: column;
			gap: 0.5rem;
		}
		
		.prediction-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
		}
	}
</style>