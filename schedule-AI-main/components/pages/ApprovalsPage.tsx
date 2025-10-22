import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, Clock, Eye } from "lucide-react"

export default function ApprovalsPage() {
  const pendingApprovals = [
    {
      id: 1,
      type: "Schedule Change",
      course: "CS301 - Database Systems",
      requestedBy: "Dr. Smith",
      date: "2025-01-15",
      priority: "High",
      description: "Request to move from Monday 9AM to Wednesday 2PM",
    },
    {
      id: 2,
      type: "Room Change",
      course: "MATH201 - Calculus II",
      requestedBy: "Prof. Johnson",
      date: "2025-01-14",
      priority: "Medium",
      description: "Need larger room due to increased enrollment",
    },
    {
      id: 3,
      type: "Faculty Assignment",
      course: "ENG101 - English Composition",
      requestedBy: "Dr. Williams",
      date: "2025-01-13",
      priority: "Low",
      description: "Request to assign additional teaching assistant",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Approvals</h1>
          <p className="text-muted-foreground mt-1">Review and approve schedule changes and requests</p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="secondary" className="gap-2">
            <Clock className="h-3 w-3" />3 Pending
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {pendingApprovals.map((approval) => (
          <Card key={approval.id} className="border-l-4 border-l-orange-500 border-2 border-black">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{approval.type}</CardTitle>
                  <CardDescription className="mt-1">
                    {approval.course} • Requested by {approval.requestedBy}
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant={
                      approval.priority === "High"
                        ? "destructive"
                        : approval.priority === "Medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {approval.priority}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{approval.date}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{approval.description}</p>
              <div className="flex space-x-2">
                <Button size="sm" className="gap-2 bg-green-600 hover:bg-green-700 border border-black">
                  <Check className="h-4 w-4" />
                  Approve
                </Button>
                <Button size="sm" variant="destructive" className="gap-2 border border-black">
                  <X className="h-4 w-4" />
                  Reject
                </Button>
                <Button size="sm" variant="outline" className="gap-2 bg-transparent border-black">
                  <Eye className="h-4 w-4" />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-2 border-black">
        <CardHeader>
          <CardTitle>Recent Approvals</CardTitle>
          <CardDescription>Previously processed requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <span className="text-sm font-medium">Room Change - PHY201</span>
                <p className="text-xs text-muted-foreground">Approved by Admin</p>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Approved
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div>
                <span className="text-sm font-medium">Schedule Change - HIST301</span>
                <p className="text-xs text-muted-foreground">Rejected by Admin</p>
              </div>
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                Rejected
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
