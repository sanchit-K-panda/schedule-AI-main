import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, User, Eye, Edit, AlertCircle } from "lucide-react"

const scheduleData = [
  {
    time: "08:00 - 09:30",
    monday: { course: "CS101", room: "A101", instructor: "Dr. Smith", students: 45, status: "confirmed" },
    tuesday: { course: "MATH201", room: "B205", instructor: "Prof. Johnson", students: 32, status: "confirmed" },
    wednesday: { course: "PHY301", room: "C103", instructor: "Dr. Wilson", students: 28, status: "pending" },
    thursday: { course: "CHEM102", room: "D207", instructor: "Prof. Brown", students: 38, status: "confirmed" },
    friday: { course: "ENG201", room: "E101", instructor: "Dr. Davis", students: 42, status: "confirmed" },
  },
  {
    time: "10:00 - 11:30",
    monday: { course: "MATH201", room: "B205", instructor: "Prof. Johnson", students: 32, status: "confirmed" },
    tuesday: { course: "CS102", room: "A102", instructor: "Dr. Smith", students: 40, status: "conflict" },
    wednesday: { course: "CHEM102", room: "D207", instructor: "Prof. Brown", students: 38, status: "confirmed" },
    thursday: { course: "PHY301", room: "C103", instructor: "Dr. Wilson", students: 28, status: "confirmed" },
    friday: null,
  },
  {
    time: "13:00 - 14:30",
    monday: { course: "ENG201", room: "E101", instructor: "Dr. Davis", students: 42, status: "confirmed" },
    tuesday: { course: "PHY301", room: "C103", instructor: "Dr. Wilson", students: 28, status: "confirmed" },
    wednesday: { course: "CS101", room: "A101", instructor: "Dr. Smith", students: 45, status: "confirmed" },
    thursday: null,
    friday: { course: "MATH201", room: "B205", instructor: "Prof. Johnson", students: 32, status: "confirmed" },
  },
]

const days = ["monday", "tuesday", "wednesday", "thursday", "friday"]
const dayLabels = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed":
      return "bg-accent/20 text-accent"
    case "pending":
      return "bg-warning/20 text-warning"
    case "conflict":
      return "bg-destructive/20 text-destructive"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "confirmed":
      return "default"
    case "pending":
      return "secondary"
    case "conflict":
      return "destructive"
    default:
      return "outline"
  }
}

export function TimetablePreview() {
  return (
    <Card className="border-2 border-black/20 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Weekly Schedule Preview</span>
            </CardTitle>
            <CardDescription>Current timetable optimization for Week 1, Fall 2024</CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View Full
            </Button>
            <Button variant="default" size="sm" className="bg-gradient-to-r from-primary to-academic">
              <Edit className="h-4 w-4 mr-2" />
              Optimize
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-6 gap-1 mb-2">
              <div className="p-3 text-sm font-medium text-muted-foreground">Time</div>
              {dayLabels.map((day) => (
                <div key={day} className="p-3 text-sm font-medium text-center bg-muted/30 rounded-lg">
                  {day}
                </div>
              ))}
            </div>

            {/* Schedule Grid */}
            <div className="space-y-2">
              {scheduleData.map((row, rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-6 gap-1">
                  <div className="flex items-center p-3 text-sm font-medium bg-muted/20 rounded-lg">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    {row.time}
                  </div>
                  {days.map((day) => {
                    const classInfo = row[day as keyof typeof row] as any
                    return (
                      <div key={day} className="min-h-[80px]">
                        {classInfo ? (
                          <div
                            className={`p-3 rounded-lg border transition-all hover:shadow-sm ${getStatusColor(classInfo.status)}`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-semibold">{classInfo.course}</span>
                              {classInfo.status === "conflict" && <AlertCircle className="h-3 w-3 text-destructive" />}
                            </div>
                            <div className="space-y-1 text-xs">
                              <div className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                <span>{classInfo.room}</span>
                              </div>
                              <div className="flex items-center">
                                <User className="h-3 w-3 mr-1" />
                                <span className="truncate">{classInfo.instructor}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>{classInfo.students} students</span>
                                <Badge variant={getStatusBadge(classInfo.status)} className="text-xs px-1">
                                  {classInfo.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="h-full bg-muted/10 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">Free</span>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">15</div>
            <div className="text-xs text-muted-foreground">Classes Scheduled</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-accent">85%</div>
            <div className="text-xs text-muted-foreground">Room Efficiency</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-warning">1</div>
            <div className="text-xs text-muted-foreground">Conflicts</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-academic">12</div>
            <div className="text-xs text-muted-foreground">Faculty Assigned</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
