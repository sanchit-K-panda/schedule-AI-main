import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const Reports = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-academic bg-clip-text text-transparent">
          Reports
        </h1>
        <p className="text-muted-foreground mt-1">
          Analytics and insights for timetable performance
        </p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>Analytics & Reports</span>
          </CardTitle>
          <CardDescription>Generate comprehensive timetable reports and analytics</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">Reports interface will be available here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
