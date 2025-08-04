/**
 * @typedef {Object} Employee
 * @property {string} id - 従業員ID
 * @property {string} name - 氏名
 * @property {number} age - 年齢
 * @property {number} yearsAtCompany - 勤続年数
 * @property {number} salary - 年収
 * @property {string} department - 部署
 * @property {string} position - 役職
 * @property {number} workload - 労働時間（月平均）
 * @property {number} satisfaction - 満足度（1-10）
 * @property {number} performance - 業績評価（1-10）
 * @property {boolean} hasLeft - 離職済みフラグ（学習データ用）
 */

/**
 * @typedef {Object} PredictionResult
 * @property {string} employeeId - 従業員ID
 * @property {number} leaveRisk - 離職リスク（0-1の確率）
 * @property {string} riskLevel - リスクレベル（'低', '中', '高'）
 * @property {string[]} factors - リスク要因
 * @property {Date} predictedDate - 予測実行日
 */

export {};