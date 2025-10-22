import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, FileText, BarChart3, Calendar, Users } from "lucide-react"

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Generate comprehensive reports and analyze timetable performance</p>
        </div>
        <div className="flex space-x-3">
          <Select>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fall2024">1st SEM</SelectItem>
              <SelectItem value="spring2024">2nd SEM</SelectItem>
              <SelectItem value="summer2024">3rd SEM</SelectItem>
            </SelectContent>
          </Select>
          <Button className="gap-2 border border-black">
            <Download className="h-4 w-4" />
            Export All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 border-black">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <span>Utilization Report</span>
            </CardTitle>
            <CardDescription>Room and resource utilization statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Average Room Usage</span>
                <span className="font-medium">78%</span>
              </div>
              <div className="flex justify-between">
                <span>Peak Hours</span>
                <span className="font-medium">10AM-2PM</span>
              </div>
              <div className="flex justify-between">
                <span>Underutilized Rooms</span>
                <span className="font-medium">7</span>
              </div>
            </div>
            <Button className="w-full mt-4 gap-2 border border-black" size="sm">
              <FileText className="h-4 w-4" />
              Generate Report
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 border-black">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-600" />
              <span>Faculty Report</span>
            </CardTitle>
            <CardDescription>Faculty workload and assignment analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Average Workload</span>
                <span className="font-medium">16 hrs/week</span>
              </div>
              <div className="flex justify-between">
                <span>Overloaded Faculty</span>
                <span className="font-medium">3</span>
              </div>
              <div className="flex justify-between">
                <span>Satisfaction Score</span>
                <span className="font-medium">8.2/10</span>
              </div>
            </div>
            <Button className="w-full mt-4 gap-2 border border-black" size="sm">
              <FileText className="h-4 w-4" />
              Generate Report
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 border-black">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span>Schedule Conflicts</span>
            </CardTitle>
            <CardDescription>Conflict analysis and resolution tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total Conflicts</span>
                <span className="font-medium">12</span>
              </div>
              <div className="flex justify-between">
                <span>Resolved This Week</span>
                <span className="font-medium">8</span>
              </div>
              <div className="flex justify-between">
                <span>Critical Conflicts</span>
                <span className="font-medium">2</span>
              </div>
            </div>
            <Button className="w-full mt-4 gap-2 border border-black" size="sm">
              <FileText className="h-4 w-4" />
              Generate Report
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 border-black">
        <CardHeader>
          <CardTitle>Custom Report Builder</CardTitle>
          <CardDescription>Create custom reports with specific parameters</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Report Type</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utilization">Utilization Analysis</SelectItem>
                  <SelectItem value="conflicts">Conflict Report</SelectItem>
                  <SelectItem value="faculty">Faculty Workload</SelectItem>
                  <SelectItem value="student">Student Schedule</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Date Range</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select date range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="semester">This Semester</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Format</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="excel">Excel</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button className="gap-2 border border-black">
            <Download className="h-4 w-4" />
            Generate Custom Report
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
