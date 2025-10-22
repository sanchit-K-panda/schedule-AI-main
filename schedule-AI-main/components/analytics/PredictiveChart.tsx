"use client"

import type React from "react"
import { TrendingDown, TrendingUp, Activity } from "lucide-react"
import { useEffect, useState } from "react"

const PredictiveChart: React.FC = () => {
  const [attendanceData, setAttendanceData] = useState([
    { week: "Week 1", current: 82, predicted: 80 },
    { week: "Week 2", current: 79, predicted: 77 },
    { week: "Week 3", current: 78, predicted: 75 },
    { week: "Week 4", current: 76, predicted: 73 },
    { week: "Week 5", current: null, predicted: 71 },
    { week: "Week 6", current: null, predicted: 69 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setAttendanceData((prev) =>
        prev.map((item) => ({
          ...item,
          current: item.current ? Math.max(60, Math.min(90, item.current + (Math.random() - 0.5) * 4)) : null,
          predicted: Math.max(60, Math.min(90, item.predicted + (Math.random() - 0.5) * 3)),
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Attendance Prediction Trends</h3>
            <p className="text-sm text-gray-600">AI-powered predictions based on historical data</p>
          </div>
          <Activity className="h-6 w-6 text-blue-500" />
        </div>
      </div>

      <div className="p-6">
        {/* Chart Area */}
        <div className="relative h-64 mb-6 overflow-hidden">
          <div className="absolute inset-0 flex items-end justify-between px-2 pb-8">
            {attendanceData.map((data, index) => (
              <div key={data.week} className="flex flex-col items-center space-y-2 w-full max-w-[80px]">
                <div className="relative w-16 flex justify-center gap-1">
                  {/* Current Bar (if available) */}
                  {data.current && (
                    <div className="relative flex flex-col items-center">
                      <div
                        className="w-6 bg-blue-500 rounded-t transition-all duration-500 ease-in-out"
                        style={{ height: `${Math.min((data.current / 100) * 180, 180)}px` }}
                      ></div>
                      <div className="absolute -top-7 text-xs font-medium text-blue-600 whitespace-nowrap">
                        {Math.round(data.current)}%
                      </div>
                    </div>
                  )}

                  {/* Predicted Bar */}
                  <div className="relative flex flex-col items-center">
                    <div
                      className="w-6 bg-red-200 rounded-t transition-all duration-500 ease-in-out"
                      style={{ height: `${Math.min((data.predicted / 100) * 180, 180)}px` }}
                    ></div>
                    <div className="absolute -top-7 text-xs font-medium text-red-600 whitespace-nowrap">
                      {Math.round(data.predicted)}%
                    </div>
                  </div>
                </div>

                {/* Week Label */}
                <span className="text-xs text-gray-600 mt-2 text-center">{data.week}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Current Attendance</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-200 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Predicted Attendance</span>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center p-3 bg-red-50 rounded-lg">
            <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
            <div>
              <p className="text-sm font-medium text-red-800">Declining Trend</p>
              <p className="text-xs text-red-600">6.5% drop predicted</p>
            </div>
          </div>

          <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
            <TrendingUp className="h-5 w-5 text-yellow-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Intervention Needed</p>
              <p className="text-xs text-yellow-700">Within 2 weeks</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PredictiveChart
