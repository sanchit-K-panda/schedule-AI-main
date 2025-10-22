"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ApprovalsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Approvals</h1>
        <p className="text-muted-foreground mt-1">Review and approve timetable changes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Approvals</CardTitle>
          <CardDescription>Review timetable modifications that require approval</CardDescription>
        </CardHeader>
        <CardContent>
          <p>No pending approvals at this time.</p>
        </CardContent>
      </Card>
    </div>
  )
}
