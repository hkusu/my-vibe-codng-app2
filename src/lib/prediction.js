/**
 * 従業員の離職リスクを予測する機械学習モデル
 */

/**
 * 特徴量を正規化する
 * @param {number} value - 正規化する値
 * @param {number} min - 最小値
 * @param {number} max - 最大値
 * @returns {number} 正規化された値（0-1）
 */
function normalize(value, min, max) {
	return (value - min) / (max - min);
}

/**
 * 従業員データから特徴量を抽出・正規化
 * @param {import('./types.js').Employee} employee
 * @returns {number[]} 正規化された特徴量配列
 */
function extractFeatures(employee) {
	return [
		normalize(employee.age, 20, 65),
		normalize(employee.yearsAtCompany, 0, 40),
		normalize(employee.salary, 3000000, 15000000),
		normalize(employee.workload, 120, 300),
		normalize(employee.satisfaction, 1, 10),
		normalize(employee.performance, 1, 10),
		employee.department === 'IT' ? 1 : 0,
		employee.department === '営業' ? 1 : 0,
		employee.department === '人事' ? 1 : 0,
		employee.position === '管理職' ? 1 : 0
	];
}

/**
 * シンプルな線形回帰モデルによる離職予測
 * 実際のプロダクションではより高度なMLアルゴリズムを使用
 * @param {number[]} features - 特徴量配列
 * @returns {number} 離職確率（0-1）
 */
function predictWithLinearModel(features) {
	// 重み（実際の学習データから算出されたと仮定）
	const weights = [
		0.2,   // age
		-0.3,  // yearsAtCompany（勤続年数が長いほど離職リスク低）
		-0.1,  // salary（給与が高いほど離職リスク低）
		0.4,   // workload（労働時間が長いほど離職リスク高）
		-0.5,  // satisfaction（満足度が高いほど離職リスク低）
		-0.3,  // performance（業績が良いほど離職リスク低）
		0.1,   // IT部署
		0.15,  // 営業部署
		-0.05, // 人事部署
		-0.2   // 管理職
	];
	
	const bias = 0.3;
	
	// 線形結合を計算
	let score = bias;
	for (let i = 0; i < features.length; i++) {
		score += features[i] * weights[i];
	}
	
	// シグモイド関数で0-1の確率に変換
	return 1 / (1 + Math.exp(-score));
}

/**
 * リスク要因を特定
 * @param {import('./types.js').Employee} employee
 * @returns {string[]} リスク要因の配列
 */
function identifyRiskFactors(employee) {
	const factors = [];
	
	if (employee.satisfaction <= 4) {
		factors.push('満足度が低い');
	}
	if (employee.workload >= 200) {
		factors.push('労働時間が長い');
	}
	if (employee.performance <= 4) {
		factors.push('業績評価が低い');
	}
	if (employee.yearsAtCompany >= 3 && employee.yearsAtCompany <= 7) {
		factors.push('中堅社員（転職しやすい時期）');
	}
	if (employee.salary < 5000000 && employee.age >= 30) {
		factors.push('年齢に対して給与が低い');
	}
	if (employee.department === '営業') {
		factors.push('営業職（離職率が高い傾向）');
	}
	
	return factors;
}

/**
 * 従業員の離職リスクを予測
 * @param {import('./types.js').Employee} employee
 * @returns {import('./types.js').PredictionResult}
 */
export function predictTurnoverRisk(employee) {
	const features = extractFeatures(employee);
	const leaveRisk = predictWithLinearModel(features);
	
	let riskLevel;
	if (leaveRisk >= 0.7) {
		riskLevel = '高';
	} else if (leaveRisk >= 0.4) {
		riskLevel = '中';
	} else {
		riskLevel = '低';
	}
	
	const factors = identifyRiskFactors(employee);
	
	return {
		employeeId: employee.id,
		leaveRisk: Math.round(leaveRisk * 100) / 100,
		riskLevel,
		factors,
		predictedDate: new Date()
	};
}

/**
 * 複数従業員の離職リスクを一括予測
 * @param {import('./types.js').Employee[]} employees
 * @returns {import('./types.js').PredictionResult[]}
 */
export function predictMultiple(employees) {
	return employees.map(predictTurnoverRisk);
}