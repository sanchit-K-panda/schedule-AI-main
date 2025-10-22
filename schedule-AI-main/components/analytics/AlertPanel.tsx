"use client"

import type React from "react"
import { AlertTriangle, Bell, CheckCircle, Clock, Users } from "lucide-react"
import { useEffect, useState } from "react"
import { mockAlerts } from "../../lib/data/mockData"

const AlertPanel: React.FC = () => {
  const [alerts, setAlerts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchAlerts = async () => {
    try {
      // Simulate API delay for realistic loading
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Use mock data with some randomization for demo effect
      const randomizedAlerts = mockAlerts.map((alert) => ({
        ...alert,
        created_at: new Date(Date.now() - Math.random() * 86400000).toISOString(), // Random time within last 24 hours
        is_read: Math.random() > 0.7, // 30% chance of being read
      }))

      setAlerts(randomizedAlerts)
    } catch (error) {
      console.error("Error fetching alerts:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAlerts()

    const interval = setInterval(() => {
      fetchAlerts()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case "medium":
        return <Bell className="h-5 w-5 text-yellow-500" />
      default:
        return <CheckCircle className="h-5 w-5 text-blue-500" />
    }
  }

  const getAlertBorderColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-red-500"
      case "medium":
        return "border-l-yellow-500"
      default:
        return "border-l-blue-500"
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Real-time Alerts</h3>
            <p className="text-sm text-gray-600">Proactive notifications and warnings</p>
          </div>
          <div className="flex items-center">
            <Bell className="h-5 w-5 text-blue-500 mr-2" />
            <span className="text-sm font-medium text-blue-600 transition-all duration-300">{alerts.length} new</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading alerts...</div>
          ) : alerts.length > 0 ? (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 border-l-4 ${getAlertBorderColor(alert.severity)} bg-gray-50 rounded-r-lg transition-all duration-200 hover:shadow-md`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-0.5">{getAlertIcon(alert.severity)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-gray-900 capitalize">
                        {alert.alert_type ? alert.alert_type.replace("_", " ") : alert.type || "Alert"}
                      </h4>
                      {!alert.is_read && <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>}
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{alert.message}</p>

                    {/* Subject and Student Info */}
                    <div className="mt-2 flex items-center space-x-4">
                      <div className="flex items-center text-xs text-gray-600">
                        <Users className="h-3 w-3 mr-1" />
                        {alert.student_name || alert.studentName || "Unknown Student"}
                      </div>
                      <div className="flex items-center text-xs text-gray-600">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatTime(alert.created_at)}
                      </div>
                    </div>

                    {/* Subject Badge */}
                    {(alert.subject_name || alert.subject) && (
                      <div className="mt-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                          {alert.subject_name || alert.subject}
                        </span>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-3 flex space-x-2">
                      <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-colors">
                        View Details
                      </button>
                      <button className="text-xs bg-gray-600 text-white px-3 py-1 rounded-md hover:bg-gray-700 transition-colors">
                        Mark as Read
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">No active alerts</div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h4>
          <div className="space-y-2">
            <button className="w-full text-left p-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              📧 Send bulk email to at-risk students
            </button>
            <button className="w-full text-left p-2 text-sm text-green-600 hover:bg-green-50 rounded-md transition-colors">
              📞 Schedule parent-teacher meetings
            </button>
            <button className="w-full text-left p-2 text-sm text-purple-600 hover:bg-purple-50 rounded-md transition-colors">
              📊 Generate detailed report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertPanel
