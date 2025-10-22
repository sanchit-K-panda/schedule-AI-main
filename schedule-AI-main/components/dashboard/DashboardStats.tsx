import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, MapPin, AlertTriangle, Clock, CheckCircle, Activity } from "lucide-react"

const stats = [
  {
    title: "Total Courses",
    value: "247",
    change: "+12%",
    changeType: "positive" as const,
    icon: Calendar,
    description: "Active this semester",
    color: "text-primary",
  },
  {
    title: "Faculty Members",
    value: "89",
    change: "+5",
    changeType: "positive" as const,
    icon: Users,
    description: "Teaching assignments",
    color: "text-blue-600",
  },
  {
    title: "Room Utilization",
    value: "87%",
    change: "+3%",
    changeType: "positive" as const,
    icon: MapPin,
    description: "Optimal efficiency",
    color: "text-green-600",
  },
  {
    title: "Schedule Conflicts",
    value: "3",
    change: "-2",
    changeType: "positive" as const,
    icon: AlertTriangle,
    description: "Requires attention",
    color: "text-orange-600",
  },
]

const recentActivities = [
  {
    action: "Schedule optimized",
    course: "Computer Science - CS101",
    time: "2 minutes ago",
    status: "completed",
    icon: CheckCircle,
  },
  {
    action: "Room conflict detected",
    course: "Mathematics - MATH201",
    time: "15 minutes ago",
    status: "pending",
    icon: AlertTriangle,
  },
  {
    action: "New course added",
    course: "Physics - PHY301",
    time: "1 hour ago",
    status: "completed",
    icon: Calendar,
  },
  {
    action: "Faculty assignment updated",
    course: "Chemistry - CHEM102",
    time: "2 hours ago",
    status: "completed",
    icon: Users,
  },
]

export function DashboardStats() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-2 border-black shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant={stat.changeType === "positive" ? "default" : "destructive"} className="text-xs">
                  {stat.change}
                </Badge>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="border-2 border-black shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-primary" />
            <span>Recent Activity</span>
          </CardTitle>
          <CardDescription>Latest timetable management activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div
                  className={`p-2 rounded-full ${
                    activity.status === "completed" ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
                  }`}
                >
                  <activity.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.course}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={activity.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {activity.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
