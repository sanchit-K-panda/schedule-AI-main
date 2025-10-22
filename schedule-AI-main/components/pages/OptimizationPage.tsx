import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, Settings, Zap } from "lucide-react"

export default function OptimizationPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Schedule Optimization</h1>
          <p className="text-muted-foreground mt-1">
            Run AI-powered optimization to create the best possible timetable
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="gap-2 bg-transparent border-black">
            <Settings className="h-4 w-4" />
            Configure
          </Button>
          <Button className="gap-2 bg-gradient-to-r from-primary to-academic border border-black">
            <Zap className="h-4 w-4" />
            Start Optimization
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle>Optimization Status</CardTitle>
              <CardDescription>Current optimization run progress and results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <Badge variant="secondary">Running</Badge>
              </div>
              <Progress value={67} className="h-3" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Conflicts Resolved:</span>
                  <span className="ml-2 font-medium">23/34</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Efficiency Score:</span>
                  <span className="ml-2 font-medium">87%</span>
                </div>
              </div>
              <div className="flex space-x-2 pt-4">
                <Button size="sm" className="gap-2 border border-black">
                  <Play className="h-4 w-4" />
                  Resume
                </Button>
                <Button size="sm" variant="outline" className="gap-2 bg-transparent border-black">
                  <Pause className="h-4 w-4" />
                  Pause
                </Button>
                <Button size="sm" variant="outline" className="gap-2 bg-transparent border-black">
                  <RotateCcw className="h-4 w-4" />
                  Restart
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle>Optimization Results</CardTitle>
              <CardDescription>Detailed breakdown of optimization improvements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-sm">Room Utilization</span>
                  <span className="font-medium text-green-700">+15%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm">Faculty Workload Balance</span>
                  <span className="font-medium text-blue-700">+22%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm">Student Schedule Conflicts</span>
                  <span className="font-medium text-purple-700">-67%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                  <span className="text-sm">Resource Allocation</span>
                  <span className="font-medium text-orange-700">+31%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle>Optimization Settings</CardTitle>
              <CardDescription>Configure optimization parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Priority Weights</label>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Room Efficiency</span>
                    <span className="font-medium">High</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Faculty Preferences</span>
                    <span className="font-medium">Medium</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Student Conflicts</span>
                    <span className="font-medium">High</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Courses</span>
                <span className="font-medium">247</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Available Rooms</span>
                <span className="font-medium">45</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Faculty Members</span>
                <span className="font-medium">89</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Time Slots</span>
                <span className="font-medium">120</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
