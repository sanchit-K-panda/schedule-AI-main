import { DashboardStats } from "@/components/dashboard/DashboardStats"
import { TimetablePreview } from "@/components/dashboard/TimetablePreview"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Zap, Plus, BarChart3, TrendingUp, Calendar, Users } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-academic bg-clip-text text-orange">
            Timetable Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">Optimize and manage your university schedule efficiently</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="gap-2 bg-transparent border-black">
            <BarChart3 className="h-4 w-4" />
            Generate Report
          </Button>
          <Button className="gap-2 bg-gradient-to-r from-primary to-academic border border-black">
            <Plus className="h-4 w-4" />
            Add Course
          </Button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Data Input & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <DashboardStats />

          {/* Quick Actions */}
          <Card className="border-2 border-black shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-primary" />
                <span>Quick Actions</span>
              </CardTitle>
              <CardDescription>Common timetable management tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start bg-transparent border-black" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule New Course
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent border-black" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Assign Faculty
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent border-black" size="sm">
                <Zap className="h-4 w-4 mr-2" />
                Run Optimization
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent border-black" size="sm">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Optimization Progress */}
          <Card className="border-2 border-black shadow-lg">
            <CardHeader>
              <CardTitle className="text-sm">Optimization Progress</CardTitle>
              <CardDescription>Current semester schedule completion</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Course Assignments</span>
                    <span className="text-muted-foreground">247/280</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Room Allocations</span>
                    <span className="text-muted-foreground">189/220</span>
                  </div>
                  <Progress value={86} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Faculty Assignments</span>
                    <span className="text-muted-foreground">89/95</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Schedule Preview */}
        <div className="lg:col-span-2">
          <TimetablePreview />
        </div>
      </div>
    </div>
  )
}
