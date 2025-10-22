import type React from "react"
import { AlertTriangle, Clock, User, BookOpen } from "lucide-react"
import type { PredictiveInsight, Student, Subject } from "@/types"

interface StudentRiskCardProps {
  insight: PredictiveInsight
  student: Student
  subject: Subject
}

const StudentRiskCard: React.FC<StudentRiskCardProps> = ({ insight, student, subject }) => {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return "border-red-200 bg-red-50"
      case "medium":
        return "border-yellow-200 bg-yellow-50"
      default:
        return "border-green-200 bg-green-50"
    }
  }

  const getRiskTextColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return "text-red-800"
      case "medium":
        return "text-yellow-800"
      default:
        return "text-green-800"
    }
  }

  return (
    <div
      className={`p-4 rounded-lg border-2 ${getRiskColor(insight.riskLevel)} transition-all duration-200 hover:shadow-md`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <User className="h-8 w-8 text-gray-600" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{student.name}</h4>
            <p className="text-sm text-gray-600">{student.rollNumber}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <AlertTriangle
            className={`h-5 w-5 ${insight.riskLevel === "high" ? "text-red-500" : insight.riskLevel === "medium" ? "text-yellow-500" : "text-green-500"}`}
          />
          <span className={`text-sm font-medium capitalize ${getRiskTextColor(insight.riskLevel)}`}>
            {insight.riskLevel} Risk
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div className="flex items-center space-x-2">
          <BookOpen className="h-4 w-4 text-blue-500" />
          <div>
            <p className="text-xs text-gray-600">Subject</p>
            <p className="text-sm font-medium">{subject.name}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-purple-500" />
          <div>
            <p className="text-xs text-gray-600">Days to Critical</p>
            <p className="text-sm font-medium">{insight.daysToTarget} days</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-600">Current Attendance</p>
          <p className="text-lg font-bold text-blue-600">{insight.currentAttendance}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Predicted Attendance</p>
          <p className="text-lg font-bold text-red-600">{insight.predictedAttendance}%</p>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-xs text-gray-600 mb-2">Recommended Actions:</p>
        <div className="space-y-1">
          {insight.recommendedActions.slice(0, 2).map((action, index) => (
            <p key={index} className="text-xs text-gray-700 bg-white px-2 py-1 rounded">
              • {action}
            </p>
          ))}
        </div>
      </div>

      <div className="flex space-x-2">
        <button className="flex-1 text-xs bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors">
          View Details
        </button>
        <button className="flex-1 text-xs bg-gray-600 text-white px-3 py-2 rounded-md hover:bg-gray-700 transition-colors">
          Take Action
        </button>
      </div>
    </div>
  )
}

export default StudentRiskCard
