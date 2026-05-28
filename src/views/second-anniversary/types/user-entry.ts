/** 接口 POST /api/v1/anniversary/user_entry 返回 data（拉取任务列表前调用） */
export interface AnniversaryUserEntryData {
  /** true：全局「首次进入」任务已完成 */
  status: boolean;
}
