export type UserRole = 'EMPLOYEE' | 'MANAGER' | 'ADMIN'
export type GoalStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED'
export type UnitOfMeasurement = 'NUMERIC' | 'PERCENTAGE' | 'TIMELINE' | 'ZERO_BASED'
export type CheckinStatus = 'NOT_STARTED' | 'ON_TRACK' | 'COMPLETED'
export type CommentType = 'APPROVAL' | 'CHECKIN' | 'GENERAL'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  managerId?: number
  department?: string
}

export interface Goal {
  id: number
  employeeId: number
  employeeName: string
  thrustArea: string
  title: string
  description?: string
  unitOfMeasurement: UnitOfMeasurement
  target: string
  weightage: number
  status: GoalStatus
  submitted: boolean
  locked: boolean
  managerComment?: string
  createdAt?: string
  updatedAt?: string
  quarterlyUpdates?: QuarterlyUpdate[]
}

export interface QuarterlyUpdate {
  id: number
  goalId: number
  quarter: number
  achievement?: string
  plannedValue?: string
  actualValue?: string
  status: CheckinStatus
  managerFeedback?: string
  updatedAt?: string
}

export interface Comment {
  id: number
  goalId: number
  authorId: number
  authorName: string
  content: string
  commentType: CommentType
  createdAt: string
}

export interface DashboardAnalytics {
  goalCompletionPercent: number
  totalGoals: number
  approvedGoals: number
  pendingApprovals: number
  pendingCheckins: number
  quarterlyTrends: { quarter: string; onTrack: number; completed: number; notStarted: number }[]
  teamPerformance: { employeeName: string; totalGoals: number; completedCheckins: number; completionRate: number }[]
  statusDistribution: { status: string; count: number }[]
  heatmap: { department: string; metric: string; value: number }[]
}

export interface GoalFormData {
  thrustArea: string
  title: string
  description: string
  unitOfMeasurement: UnitOfMeasurement
  target: string
  weightage: number
}
