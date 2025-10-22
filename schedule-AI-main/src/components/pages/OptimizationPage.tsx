"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function OptimizationPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Optimization</h1>
        <p className="text-muted-foreground mt-1">Optimize your timetable for better efficiency</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Timetable Optimization</CardTitle>
          <CardDescription>Run optimization algorithms to improve your schedule</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Optimization features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  )
}
