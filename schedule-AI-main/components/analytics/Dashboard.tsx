"use client"

import type React from "react"
import { AlertTriangle, TrendingUp, Users, BookOpen, Calendar, Bell } from "lucide-react"
import { useEffect, useState } from "react"
import PredictiveChart from "./PredictiveChart"
import AlertPanel from "./AlertPanel"

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    highRiskStudents: 0,
    mediumRiskStudents: 0,
    totalAlerts: 0,
    averageAttendance: 0,
  })
  const [predictions, setPredictions] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchData = async () => {
    try {
      setIsLoading(true)

      // Fetch predictions and alerts from API
      const [predictionsRes, alertsRes, attendanceRes] = await Promise.all([
        fetch("/api/analytics/predictions"),
        fetch("/api/analytics/alerts"),
        fetch("/api/analytics/attendance"),
      ])

      const predictionsData = await predictionsRes.json()
      const alertsData = await alertsRes.json()
      const attendanceData = await attendanceRes.json()

      // Calculate stats from real data
      const highRisk = predictionsData.filter((p: any) => p.risk_level === "high").length
      const mediumRisk = predictionsData.filter((p: any) => p.risk_level === "medium").length

      // Calculate average attendance from real data
      const avgAttendance =
        attendanceData.length > 0
          ? attendanceData.reduce(
              (sum: number, record: any) => sum + Number.parseFloat(record.attendance_percentage),
              0,
            ) / attendanceData.length
          : 0

      setStats({
        highRiskStudents: highRisk,
        mediumRiskStudents: mediumRisk,
        totalAlerts: alertsData.length,
        averageAttendance: Math.round(avgAttendance * 10) / 10,
      })

      setPredictions(predictionsData)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()

    const interval = setInterval(() => {
      fetchData()
    }, 30000) // Update every 30 seconds for real-time feel

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Predictive Analytics Dashboard</h1>
                <p className="text-sm text-gray-600">AI-powered attendance insights and predictions</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="h-6 w-6 text-gray-400 hover:text-gray-600 cursor-pointer" />
                {stats.totalAlerts > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {stats.totalAlerts}
                  </span>
                )}
              </div>
              <div className="text-sm text-gray-600">Last updated: {new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">High Risk Students</p>
                <p className="text-2xl font-bold text-red-600 transition-all duration-500">{stats.highRiskStudents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Medium Risk Students</p>
                <p className="text-2xl font-bold text-yellow-600 transition-all duration-500">
                  {stats.mediumRiskStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BookOpen className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Average Attendance</p>
                <p className="text-2xl font-bold text-blue-600 transition-all duration-500">
                  {stats.averageAttendance}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Alerts</p>
                <p className="text-2xl font-bold text-green-600 transition-all duration-500">{stats.totalAlerts}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Charts and Analytics */}
          <div className="lg:col-span-2 space-y-8">
            <PredictiveChart />

            {/* Student Risk Cards */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">At-Risk Students</h3>
                <p className="text-sm text-gray-600">Students predicted to fall below 75% attendance</p>
              </div>
              <div className="p-6 space-y-4">
                {isLoading ? (
                  <div className="text-center py-8 text-gray-500">Loading student data...</div>
                ) : predictions.length > 0 ? (
                  predictions.slice(0, 5).map((prediction, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium text-gray-900">{prediction.student_name}</h4>
                          <p className="text-sm text-gray-600">{prediction.subject_name}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-red-600">
                            {Math.round(prediction.predicted_attendance)}%
                          </p>
                          <span
                            className={`inline-block px-2 py-1 text-xs rounded-full ${
                              prediction.risk_level === "high"
                                ? "bg-red-100 text-red-800"
                                : prediction.risk_level === "medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {prediction.risk_level} risk
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">No at-risk students found</div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Alerts */}
          <div className="lg:col-span-1">
            <AlertPanel />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
