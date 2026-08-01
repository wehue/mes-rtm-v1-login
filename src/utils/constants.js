export const ROLES = [
  { value: 'production_supervisor', label: '生产主管' },
  { value: 'leader', label: '班组长' },
  { value: 'operator', label: '操作工' },
  { value: 'quality_engineer', label: '质量工程师' },
  { value: 'rtm_admin', label: 'RTM管理员' },
]

export const DEFAULT_ACCOUNTS = [
  { username: 'admin', password: '123456', role: 'rtm_admin', label: 'RTM管理员' },
  { username: 'manager', password: '123456', role: 'production_supervisor', label: '生产主管' },
  { username: 'leader', password: '123456', role: 'leader', label: '班组长' },
  { username: 'operator', password: '123456', role: 'operator', label: '操作工' },
  { username: 'quality', password: '123456', role: 'quality_engineer', label: '质量工程师' },
]
