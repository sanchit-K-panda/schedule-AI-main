import type { AttendanceRecord, PredictiveInsight, Student, Subject } from "../types"

// Simulated AI prediction algorithm
export const calculateAttendancePrediction = (
  student: Student,
  subject: Subject,
  attendanceRecords: AttendanceRecord[],
): PredictiveInsight => {
  // Get student's attendance records for the subject
  const studentRecords = attendanceRecords.filter(
    (record) => record.studentId === student.id && record.subjectId === subject.id,
  )

  // Calculate current attendance percentage
  const totalClasses = studentRecords.length
  const attendedClasses = studentRecords.filter((record) => record.isPresent).length
  const currentAttendance = totalClasses > 0 ? (attendedClasses / totalClasses) * 100 : 0

  // Analyze attendance pattern (last 4 weeks)
  const recentRecords = studentRecords.slice(-20) // Assuming ~5 classes per week
  const recentAttendance =
    recentRecords.length > 0
      ? (recentRecords.filter((record) => record.isPresent).length / recentRecords.length) * 100
      : currentAttendance

  // Calculate trend
  const trend = recentAttendance - currentAttendance

  // Predict future attendance based on trend
  const weeksAhead = 4
  const predictedAttendance = Math.max(0, Math.min(100, currentAttendance + trend * weeksAhead))

  // Determine risk level
  let riskLevel: "low" | "medium" | "high" = "low"
  if (predictedAttendance < 70) {
    riskLevel = "high"
  } else if (predictedAttendance < 75) {
    riskLevel = "medium"
  }

  // Calculate days to reach critical threshold
  const daysToTarget = Math.ceil(Math.abs((currentAttendance - 75) / (trend / 7)))

  // Generate recommendations based on risk level
  const recommendedActions = generateRecommendations(riskLevel, predictedAttendance)

  return {
    studentId: student.id,
    subjectId: subject.id,
    currentAttendance: Math.round(currentAttendance * 10) / 10,
    predictedAttendance: Math.round(predictedAttendance * 10) / 10,
    riskLevel,
    daysToTarget: Math.min(daysToTarget, 30),
    recommendedActions,
  }
}

const generateRecommendations = (riskLevel: string, predictedAttendance: number): string[] => {
  const recommendations: string[] = []

  switch (riskLevel) {
    case "high":
      recommendations.push("Immediate intervention required")
      recommendations.push("Schedule urgent counseling session")
      recommendations.push("Contact parents/guardians")
      recommendations.push("Provide additional academic support")
      if (predictedAttendance < 70) {
        recommendations.push("Consider academic probation warning")
      }
      break

    case "medium":
      recommendations.push("Send attendance warning notice")
      recommendations.push("Schedule meeting with academic advisor")
      recommendations.push("Monitor attendance closely")
      recommendations.push("Provide motivational counseling")
      break

    default:
      recommendations.push("Continue regular monitoring")
      recommendations.push("Provide positive reinforcement")
      break
  }

  return recommendations
}

// Machine Learning simulation for pattern recognition
export const analyzeAttendancePatterns = (attendanceRecords: AttendanceRecord[]) => {
  const patterns = {
    weekdayAttendance: {} as Record<string, number>,
    timeSlotAttendance: {} as Record<string, number>,
    classTypeAttendance: {} as Record<string, number>,
  }

  attendanceRecords.forEach((record) => {
    const date = new Date(record.date)
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" })

    // Weekday patterns
    patterns.weekdayAttendance[weekday] = (patterns.weekdayAttendance[weekday] || 0) + (record.isPresent ? 1 : 0)

    // Class type patterns
    patterns.classTypeAttendance[record.classType] =
      (patterns.classTypeAttendance[record.classType] || 0) + (record.isPresent ? 1 : 0)
  })

  return patterns
}
