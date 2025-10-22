import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";

const Optimization = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-academic bg-clip-text text-transparent">
          Optimization Results
        </h1>
        <p className="text-muted-foreground mt-1">
          AI-generated schedule optimizations and recommendations
        </p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-primary" />
            <span>Schedule Optimization</span>
          </CardTitle>
          <CardDescription>Intelligent timetable generation and conflict resolution</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">Optimization interface will be available here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Optimization;
