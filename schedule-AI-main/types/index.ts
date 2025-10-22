export interface Student {
  id: string
  name: string
  rollNumber: string
  semester: number
  branch: string
  email: string
  phone: string
}

export interface Subject {
  id: string
  name: string
  code: string
  credits: number
  faculty: string
  totalClasses: number
}

export interface AttendanceRecord {
  id: string
  studentId: string
  subjectId: string
  date: string
  isPresent: boolean
  classType: "lecture" | "practical" | "tutorial"
}

export interface PredictiveInsight {
  studentId: string
  subjectId: string
  currentAttendance: number
  predictedAttendance: number
  riskLevel: "low" | "medium" | "high"
  daysToTarget: number
  recommendedActions: string[]
}

export interface AlertNotification {
  id: string
  type: "critical" | "warning" | "info"
  title: string
  message: string
  timestamp: string
  isRead: boolean
  students: string[]
  subject: string
}

export interface TimetableEntry {
  id: string
  subjectId: string
  day: string
  startTime: string
  endTime: string
  classType: "lecture" | "practical" | "tutorial"
  venue: string
}
