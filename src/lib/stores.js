import { writable } from 'svelte/store';

/**
 * 従業員データのストア
 * @type {import('svelte/store').Writable<import('./types.js').Employee[]>}
 */
export const employees = writable([]);

/**
 * 予測結果のストア
 * @type {import('svelte/store').Writable<import('./types.js').PredictionResult[]>}
 */
export const predictions = writable([]);

/**
 * サンプル従業員データ
 * @type {import('./types.js').Employee[]}
 */
export const sampleEmployees = [
	{
		id: 'EMP001',
		name: '田中太郎',
		age: 28,
		yearsAtCompany: 3,
		salary: 4500000,
		department: 'IT',
		position: '一般職',
		workload: 180,
		satisfaction: 6,
		performance: 7,
		hasLeft: false
	},
	{
		id: 'EMP002',
		name: '佐藤花子',
		age: 35,
		yearsAtCompany: 8,
		salary: 6000000,
		department: '営業',
		position: '主任',
		workload: 220,
		satisfaction: 4,
		performance: 8,
		hasLeft: false
	},
	{
		id: 'EMP003',
		name: '山田次郎',
		age: 42,
		yearsAtCompany: 15,
		salary: 8500000,
		department: '人事',
		position: '管理職',
		workload: 160,
		satisfaction: 8,
		performance: 9,
		hasLeft: false
	},
	{
		id: 'EMP004',
		name: '鈴木美咲',
		age: 26,
		yearsAtCompany: 2,
		salary: 3800000,
		department: 'IT',
		position: '一般職',
		workload: 250,
		satisfaction: 3,
		performance: 5,
		hasLeft: false
	},
	{
		id: 'EMP005',
		name: '高橋健一',
		age: 31,
		yearsAtCompany: 5,
		salary: 5200000,
		department: '営業',
		position: '一般職',
		workload: 200,
		satisfaction: 7,
		performance: 6,
		hasLeft: false
	}
];

/**
 * 従業員データを初期化
 */
export function initializeEmployees() {
	employees.set(sampleEmployees);
}

/**
 * 新しい従業員を追加
 * @param {import('./types.js').Employee} employee
 */
export function addEmployee(employee) {
	employees.update(list => [...list, employee]);
}

/**
 * 従業員データを更新
 * @param {string} id
 * @param {Partial<import('./types.js').Employee>} updates
 */
export function updateEmployee(id, updates) {
	employees.update(list => 
		list.map(emp => emp.id === id ? { ...emp, ...updates } : emp)
	);
}

/**
 * 従業員を削除
 * @param {string} id
 */
export function removeEmployee(id) {
	employees.update(list => list.filter(emp => emp.id !== id));
}