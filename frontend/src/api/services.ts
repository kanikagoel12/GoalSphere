import api from './client'
import type { Comment, DashboardAnalytics, Goal, GoalFormData, QuarterlyUpdate, User, UserRole } from '@/types'

export const userApi = {
  getByRole: (role: UserRole) => api.get<User>(`/users/role/${role}`).then((r) => r.data),
  getById: (id: number) => api.get<User>(`/users/${id}`).then((r) => r.data),
  getTeam: (managerId: number) => api.get<User[]>(`/users/manager/${managerId}/team`).then((r) => r.data),
}

export const goalApi = {
  getByEmployee: (employeeId: number) => api.get<Goal[]>(`/goals/employee/${employeeId}`).then((r) => r.data),
  getByManager: (managerId: number) => api.get<Goal[]>(`/goals/manager/${managerId}`).then((r) => r.data),
  getAll: () => api.get<Goal[]>('/goals').then((r) => r.data),
  create: (employeeId: number, data: GoalFormData) =>
    api.post<Goal>(`/goals/employee/${employeeId}`, data).then((r) => r.data),
  update: (id: number, employeeId: number, data: GoalFormData) =>
    api.put<Goal>(`/goals/${id}/employee/${employeeId}`, data).then((r) => r.data),
  delete: (id: number, employeeId: number) =>
    api.delete(`/goals/${id}/employee/${employeeId}`),
  submit: (employeeId: number) =>
    api.post<Goal[]>(`/goals/employee/${employeeId}/submit`).then((r) => r.data),
  approve: (id: number, managerId: number, data: { status: string; comment?: string; target?: string; weightage?: number }) =>
    api.patch<Goal>(`/goals/${id}/approve?managerId=${managerId}`, data).then((r) => r.data),
  unlock: (id: number, adminId: number) =>
    api.patch<Goal>(`/goals/${id}/unlock?adminId=${adminId}`).then((r) => r.data),
}

export const quarterlyApi = {
  getByGoal: (goalId: number) => api.get<QuarterlyUpdate[]>(`/quarterly-updates/goal/${goalId}`).then((r) => r.data),
  upsert: (goalId: number, employeeId: number, data: Partial<QuarterlyUpdate>) =>
    api.put<QuarterlyUpdate>(`/quarterly-updates/goal/${goalId}/employee/${employeeId}`, data).then((r) => r.data),
  addFeedback: (id: number, managerId: number, feedback: string) =>
    api.patch<QuarterlyUpdate>(`/quarterly-updates/${id}/feedback?managerId=${managerId}`, { feedback }).then((r) => r.data),
}

export const commentApi = {
  getByGoal: (goalId: number) => api.get<Comment[]>(`/comments/goal/${goalId}`).then((r) => r.data),
  add: (goalId: number, authorId: number, content: string, commentType = 'GENERAL') =>
    api.post<Comment>(`/comments/goal/${goalId}?authorId=${authorId}`, { content, commentType }).then((r) => r.data),
}

export const analyticsApi = {
  getDashboard: () => api.get<DashboardAnalytics>('/analytics/dashboard').then((r) => r.data),
}
