import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckSquare, Clock, AlertTriangle, Check, X, MessageSquare, Calendar, Users, BookOpen } from "lucide-react";
import { useState } from "react";

const Approvals = () => {
  const { toast } = useToast();
  const [comment, setComment] = useState("");

  // Mock data for timetable variants
  const timetableVariants = [
    {
      id: 1,
      name: "Computer Science - Semester 5",
      department: "Computer Science",
      createdBy: "Dr. Smith",
      createdDate: "2024-01-15",
      status: "pending",
      conflicts: 2,
      utilization: 85,
      lastModified: "2024-01-16"
    },
    {
      id: 2,
      name: "Electronics - Semester 3", 
      department: "Electronics",
      createdBy: "Prof. Johnson",
      createdDate: "2024-01-14",
      status: "approved",
      conflicts: 0,
      utilization: 92,
      lastModified: "2024-01-15"
    },
    {
      id: 3,
      name: "Mechanical - Semester 7",
      department: "Mechanical",
      createdBy: "Dr. Wilson",
      createdDate: "2024-01-13",
      status: "needs_revision",
      conflicts: 5,
      utilization: 78,
      lastModified: "2024-01-14"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case "approved":
        return <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200"><Check className="w-3 h-3 mr-1" />Approved</Badge>;
      case "needs_revision":
        return <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-200"><AlertTriangle className="w-3 h-3 mr-1" />Needs Revision</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleApprove = (variantId: number) => {
    toast({
      title: "Timetable Approved",
      description: "The timetable has been successfully approved.",
    });
  };

  const handleReject = (variantId: number) => {
    toast({
      title: "Revision Requested",
      description: "The timetable has been sent back for revision.",
      variant: "destructive"
    });
  };

  const handleSubmitComment = () => {
    if (comment.trim()) {
      toast({
        title: "Comment Added",
        description: "Your comment has been added to the timetable.",
      });
      setComment("");
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-academic bg-clip-text text-transparent">
          Review & Approvals
        </h1>
        <p className="text-muted-foreground mt-1">
          Review timetable variants and approve or request changes
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Variants</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="revision">Needs Revision</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {timetableVariants.map((variant) => (
            <Card key={variant.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg">{variant.name}</CardTitle>
                      <CardDescription>
                        {variant.department} • Created by {variant.createdBy} on {variant.createdDate}
                      </CardDescription>
                    </div>
                  </div>
                  {getStatusBadge(variant.status)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <span className="text-sm">
                      <span className="font-medium">{variant.conflicts}</span> conflicts
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">
                      <span className="font-medium">{variant.utilization}%</span> utilization
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      Modified {variant.lastModified}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {variant.status === "pending" && (
                    <>
                      <Button 
                        size="sm" 
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApprove(variant.id)}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleReject(variant.id)}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Request Revision
                      </Button>
                    </>
                  )}
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Add Comment
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Review Comment</DialogTitle>
                        <DialogDescription>
                          Provide feedback for the timetable: {variant.name}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Textarea
                          placeholder="Enter your review comments here..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          rows={4}
                        />
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" onClick={() => setComment("")}>
                            Cancel
                          </Button>
                          <Button onClick={handleSubmitComment}>
                            Submit Comment
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Button size="sm" variant="outline">
                    <BookOpen className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending">
          {timetableVariants.filter(v => v.status === "pending").map((variant) => (
            <Card key={variant.id} className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>{variant.name}</span>
                  </CardTitle>
                  {getStatusBadge(variant.status)}
                </div>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="approved">
          {timetableVariants.filter(v => v.status === "approved").map((variant) => (
            <Card key={variant.id} className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>{variant.name}</span>
                  </CardTitle>
                  {getStatusBadge(variant.status)}
                </div>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="revision">
          {timetableVariants.filter(v => v.status === "needs_revision").map((variant) => (
            <Card key={variant.id} className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>{variant.name}</span>
                  </CardTitle>
                  {getStatusBadge(variant.status)}
                </div>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Approvals;
