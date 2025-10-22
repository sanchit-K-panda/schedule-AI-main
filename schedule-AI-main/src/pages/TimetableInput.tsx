import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { 
  Calendar as CalendarIcon,
  Plus,
  Minus,
  MapPin,
  Users,
  BookOpen,
  UserCheck,
  Clock,
  Save,
  Trash2,
  Edit
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const TimetableInput = () => {
  const { toast } = useToast();
  
  // State for form data
  const [classrooms, setClassrooms] = useState([
    { id: 1, name: "Room A-101", capacity: 45, type: "Lecture Hall", equipment: ["Projector", "AC"] }
  ]);
  const [batches, setBatches] = useState([
    { id: 1, name: "CS Year 1", students: 45, section: "A" }
  ]);
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Data Structures", weeklyHours: 4, type: "Core", department: "Computer Science" }
  ]);
  const [faculty, setFaculty] = useState([
    { id: 1, name: "Dr. Smith", maxHours: 18, leaveStart: new Date(), leaveEnd: new Date(), specialization: "Algorithms" }
  ]);
  const [specialSlots, setSpecialSlots] = useState([
    { id: 1, subject: "Lab Session", day: "Monday", startTime: "14:00", endTime: "17:00", room: "Lab-01" }
  ]);

  // Helper functions for managing arrays
  const addClassroom = () => {
    const newId = Math.max(...classrooms.map(c => c.id), 0) + 1;
    setClassrooms([...classrooms, { 
      id: newId, 
      name: `Room ${String.fromCharCode(65 + classrooms.length)}-${101 + classrooms.length}`, 
      capacity: 30, 
      type: "Standard", 
      equipment: [] 
    }]);
  };

  const addBatch = () => {
    const newId = Math.max(...batches.map(b => b.id), 0) + 1;
    setBatches([...batches, { 
      id: newId, 
      name: `Batch ${newId}`, 
      students: 30, 
      section: "A" 
    }]);
  };

  const addSubject = () => {
    const newId = Math.max(...subjects.map(s => s.id), 0) + 1;
    setSubjects([...subjects, { 
      id: newId, 
      name: "New Subject", 
      weeklyHours: 3, 
      type: "Core", 
      department: "General" 
    }]);
  };

  const addFaculty = () => {
    const newId = Math.max(...faculty.map(f => f.id), 0) + 1;
    setFaculty([...faculty, { 
      id: newId, 
      name: "New Faculty", 
      maxHours: 16, 
      leaveStart: new Date(), 
      leaveEnd: new Date(), 
      specialization: "General" 
    }]);
  };

  const addSpecialSlot = () => {
    const newId = Math.max(...specialSlots.map(s => s.id), 0) + 1;
    setSpecialSlots([...specialSlots, { 
      id: newId, 
      subject: "Special Class", 
      day: "Monday", 
      startTime: "09:00", 
      endTime: "10:30", 
      room: "TBD" 
    }]);
  };

  const handleSaveAll = () => {
    toast({
      title: "Configuration Saved",
      description: "All timetable parameters have been saved successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-academic bg-clip-text text-transparent">
            Timetable Input
          </h1>
          <p className="text-muted-foreground mt-1">
            Configure all parameters for optimal schedule generation
          </p>
        </div>
        <Button onClick={handleSaveAll} className="gap-2 bg-gradient-to-r from-primary to-academic">
          <Save className="h-4 w-4" />
          Save All Configuration
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Classrooms Configuration */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Classrooms</span>
              <Badge variant="secondary">{classrooms.length}</Badge>
            </CardTitle>
            <CardDescription>Configure available rooms and their capacities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {classrooms.map((classroom, index) => (
              <div key={classroom.id} className="p-4 bg-muted/30 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Room {index + 1}</Label>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setClassrooms(classrooms.filter(c => c.id !== classroom.id))}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Room Name</Label>
                    <Input 
                      value={classroom.name}
                      onChange={(e) => {
                        const updated = classrooms.map(c => 
                          c.id === classroom.id ? {...c, name: e.target.value} : c
                        );
                        setClassrooms(updated);
                      }}
                      className="h-8"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Capacity</Label>
                    <div className="flex items-center space-x-1">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => {
                          const updated = classrooms.map(c => 
                            c.id === classroom.id ? {...c, capacity: Math.max(1, c.capacity - 5)} : c
                          );
                          setClassrooms(updated);
                        }}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <Input 
                        value={classroom.capacity}
                        onChange={(e) => {
                          const updated = classrooms.map(c => 
                            c.id === classroom.id ? {...c, capacity: parseInt(e.target.value) || 0} : c
                          );
                          setClassrooms(updated);
                        }}
                        className="h-8 text-center"
                        type="number"
                      />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => {
                          const updated = classrooms.map(c => 
                            c.id === classroom.id ? {...c, capacity: c.capacity + 5} : c
                          );
                          setClassrooms(updated);
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Room Type</Label>
                  <Select 
                    value={classroom.type} 
                    onValueChange={(value) => {
                      const updated = classrooms.map(c => 
                        c.id === classroom.id ? {...c, type: value} : c
                      );
                      setClassrooms(updated);
                    }}
                  >
                    <SelectTrigger className="h-8 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border shadow-md z-50">
                      <SelectItem value="Standard">Standard Classroom</SelectItem>
                      <SelectItem value="Lecture Hall">Lecture Hall</SelectItem>
                      <SelectItem value="Laboratory">Laboratory</SelectItem>
                      <SelectItem value="Seminar Room">Seminar Room</SelectItem>
                      <SelectItem value="Auditorium">Auditorium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
            <Button 
              onClick={addClassroom} 
              variant="outline" 
              className="w-full gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Classroom
            </Button>
          </CardContent>
        </Card>

        {/* Student Batches Configuration */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-academic" />
              <span>Student Batches</span>
              <Badge variant="secondary">{batches.length}</Badge>
            </CardTitle>
            <CardDescription>Define student groups and class sizes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {batches.map((batch, index) => (
              <div key={batch.id} className="p-4 bg-muted/30 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Batch {index + 1}</Label>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setBatches(batches.filter(b => b.id !== batch.id))}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Batch Name</Label>
                    <Input 
                      value={batch.name}
                      onChange={(e) => {
                        const updated = batches.map(b => 
                          b.id === batch.id ? {...b, name: e.target.value} : b
                        );
                        setBatches(updated);
                      }}
                      className="h-8"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Section</Label>
                    <Select 
                      value={batch.section} 
                      onValueChange={(value) => {
                        const updated = batches.map(b => 
                          b.id === batch.id ? {...b, section: value} : b
                        );
                        setBatches(updated);
                      }}
                    >
                      <SelectTrigger className="h-8 bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card border shadow-md z-50">
                        <SelectItem value="A">Section A</SelectItem>
                        <SelectItem value="B">Section B</SelectItem>
                        <SelectItem value="C">Section C</SelectItem>
                        <SelectItem value="D">Section D</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Number of Students</Label>
                  <div className="flex items-center space-x-1">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      onClick={() => {
                        const updated = batches.map(b => 
                          b.id === batch.id ? {...b, students: Math.max(1, b.students - 1)} : b
                        );
                        setBatches(updated);
                      }}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <Input 
                      value={batch.students}
                      onChange={(e) => {
                        const updated = batches.map(b => 
                          b.id === batch.id ? {...b, students: parseInt(e.target.value) || 0} : b
                        );
                        setBatches(updated);
                      }}
                      className="h-8 text-center"
                      type="number"
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      onClick={() => {
                        const updated = batches.map(b => 
                          b.id === batch.id ? {...b, students: b.students + 1} : b
                        );
                        setBatches(updated);
                      }}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            <Button 
              onClick={addBatch} 
              variant="outline" 
              className="w-full gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Batch
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subjects Configuration */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-accent" />
              <span>Subjects</span>
              <Badge variant="secondary">{subjects.length}</Badge>
            </CardTitle>
            <CardDescription>Define subjects and weekly class requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjects.map((subject, index) => (
              <div key={subject.id} className="p-4 bg-muted/30 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Subject {index + 1}</Label>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSubjects(subjects.filter(s => s.id !== subject.id))}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <div>
                  <Label className="text-xs">Subject Name</Label>
                  <Input 
                    value={subject.name}
                    onChange={(e) => {
                      const updated = subjects.map(s => 
                        s.id === subject.id ? {...s, name: e.target.value} : s
                      );
                      setSubjects(updated);
                    }}
                    className="h-8"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Weekly Hours</Label>
                    <div className="flex items-center space-x-1">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => {
                          const updated = subjects.map(s => 
                            s.id === subject.id ? {...s, weeklyHours: Math.max(1, s.weeklyHours - 1)} : s
                          );
                          setSubjects(updated);
                        }}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <Input 
                        value={subject.weeklyHours}
                        onChange={(e) => {
                          const updated = subjects.map(s => 
                            s.id === subject.id ? {...s, weeklyHours: parseInt(e.target.value) || 0} : s
                          );
                          setSubjects(updated);
                        }}
                        className="h-8 text-center"
                        type="number"
                      />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => {
                          const updated = subjects.map(s => 
                            s.id === subject.id ? {...s, weeklyHours: s.weeklyHours + 1} : s
                          );
                          setSubjects(updated);
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Subject Type</Label>
                    <Select 
                      value={subject.type} 
                      onValueChange={(value) => {
                        const updated = subjects.map(s => 
                          s.id === subject.id ? {...s, type: value} : s
                        );
                        setSubjects(updated);
                      }}
                    >
                      <SelectTrigger className="h-8 bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card border shadow-md z-50">
                        <SelectItem value="Core">Core Subject</SelectItem>
                        <SelectItem value="Elective">Elective</SelectItem>
                        <SelectItem value="Laboratory">Laboratory</SelectItem>
                        <SelectItem value="Practical">Practical</SelectItem>
                        <SelectItem value="Seminar">Seminar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Department</Label>
                  <Select 
                    value={subject.department} 
                    onValueChange={(value) => {
                      const updated = subjects.map(s => 
                        s.id === subject.id ? {...s, department: value} : s
                      );
                      setSubjects(updated);
                    }}
                  >
                    <SelectTrigger className="h-8 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border shadow-md z-50">
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="General">General Studies</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
            <Button 
              onClick={addSubject} 
              variant="outline" 
              className="w-full gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Subject
            </Button>
          </CardContent>
        </Card>

        {/* Faculty Availability */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserCheck className="h-5 w-5 text-info" />
              <span>Faculty Availability</span>
              <Badge variant="secondary">{faculty.length}</Badge>
            </CardTitle>
            <CardDescription>Configure faculty workload and availability</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {faculty.map((member, index) => (
              <div key={member.id} className="p-4 bg-muted/30 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Faculty {index + 1}</Label>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setFaculty(faculty.filter(f => f.id !== member.id))}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <div>
                  <Label className="text-xs">Faculty Name</Label>
                  <Input 
                    value={member.name}
                    onChange={(e) => {
                      const updated = faculty.map(f => 
                        f.id === member.id ? {...f, name: e.target.value} : f
                      );
                      setFaculty(updated);
                    }}
                    className="h-8"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Max Weekly Hours</Label>
                    <div className="flex items-center space-x-1">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => {
                          const updated = faculty.map(f => 
                            f.id === member.id ? {...f, maxHours: Math.max(1, f.maxHours - 1)} : f
                          );
                          setFaculty(updated);
                        }}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <Input 
                        value={member.maxHours}
                        onChange={(e) => {
                          const updated = faculty.map(f => 
                            f.id === member.id ? {...f, maxHours: parseInt(e.target.value) || 0} : f
                          );
                          setFaculty(updated);
                        }}
                        className="h-8 text-center"
                        type="number"
                      />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => {
                          const updated = faculty.map(f => 
                            f.id === member.id ? {...f, maxHours: f.maxHours + 1} : f
                          );
                          setFaculty(updated);
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Specialization</Label>
                    <Input 
                      value={member.specialization}
                      onChange={(e) => {
                        const updated = faculty.map(f => 
                          f.id === member.id ? {...f, specialization: e.target.value} : f
                        );
                        setFaculty(updated);
                      }}
                      className="h-8"
                      placeholder="e.g., Algorithms"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Leave Start Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "h-8 justify-start text-left font-normal bg-background",
                            !member.leaveStart && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-3 w-3" />
                          {member.leaveStart ? format(member.leaveStart, "PPP") : <span>Pick date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-card border shadow-md z-50" align="start">
                        <Calendar
                          mode="single"
                          selected={member.leaveStart}
                          onSelect={(date) => {
                            if (date) {
                              const updated = faculty.map(f => 
                                f.id === member.id ? {...f, leaveStart: date} : f
                              );
                              setFaculty(updated);
                            }
                          }}
                          initialFocus
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="text-xs">Leave End Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "h-8 justify-start text-left font-normal bg-background",
                            !member.leaveEnd && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-3 w-3" />
                          {member.leaveEnd ? format(member.leaveEnd, "PPP") : <span>Pick date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-card border shadow-md z-50" align="start">
                        <Calendar
                          mode="single"
                          selected={member.leaveEnd}
                          onSelect={(date) => {
                            if (date) {
                              const updated = faculty.map(f => 
                                f.id === member.id ? {...f, leaveEnd: date} : f
                              );
                              setFaculty(updated);
                            }
                          }}
                          initialFocus
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>
            ))}
            <Button 
              onClick={addFaculty} 
              variant="outline" 
              className="w-full gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Faculty Member
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Special Slots Configuration */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-warning" />
            <span>Special Fixed Slots</span>
            <Badge variant="secondary">{specialSlots.length}</Badge>
          </CardTitle>
          <CardDescription>Define fixed-time classes and special sessions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {specialSlots.map((slot, index) => (
              <div key={slot.id} className="p-4 bg-muted/30 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Slot {index + 1}</Label>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSpecialSlots(specialSlots.filter(s => s.id !== slot.id))}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <div>
                  <Label className="text-xs">Subject/Event</Label>
                  <Input 
                    value={slot.subject}
                    onChange={(e) => {
                      const updated = specialSlots.map(s => 
                        s.id === slot.id ? {...s, subject: e.target.value} : s
                      );
                      setSpecialSlots(updated);
                    }}
                    className="h-8"
                  />
                </div>
                <div>
                  <Label className="text-xs">Day</Label>
                  <Select 
                    value={slot.day} 
                    onValueChange={(value) => {
                      const updated = specialSlots.map(s => 
                        s.id === slot.id ? {...s, day: value} : s
                      );
                      setSpecialSlots(updated);
                    }}
                  >
                    <SelectTrigger className="h-8 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border shadow-md z-50">
                      <SelectItem value="Monday">Monday</SelectItem>
                      <SelectItem value="Tuesday">Tuesday</SelectItem>
                      <SelectItem value="Wednesday">Wednesday</SelectItem>
                      <SelectItem value="Thursday">Thursday</SelectItem>
                      <SelectItem value="Friday">Friday</SelectItem>
                      <SelectItem value="Saturday">Saturday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs">Start Time</Label>
                    <Input 
                      type="time"
                      value={slot.startTime}
                      onChange={(e) => {
                        const updated = specialSlots.map(s => 
                          s.id === slot.id ? {...s, startTime: e.target.value} : s
                        );
                        setSpecialSlots(updated);
                      }}
                      className="h-8"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">End Time</Label>
                    <Input 
                      type="time"
                      value={slot.endTime}
                      onChange={(e) => {
                        const updated = specialSlots.map(s => 
                          s.id === slot.id ? {...s, endTime: e.target.value} : s
                        );
                        setSpecialSlots(updated);
                      }}
                      className="h-8"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Room</Label>
                  <Select 
                    value={slot.room} 
                    onValueChange={(value) => {
                      const updated = specialSlots.map(s => 
                        s.id === slot.id ? {...s, room: value} : s
                      );
                      setSpecialSlots(updated);
                    }}
                  >
                    <SelectTrigger className="h-8 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border shadow-md z-50">
                      {classrooms.map(classroom => (
                        <SelectItem key={classroom.id} value={classroom.name}>
                          {classroom.name}
                        </SelectItem>
                      ))}
                      <SelectItem value="TBD">To Be Decided</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </div>
          <Button 
            onClick={addSpecialSlot} 
            variant="outline" 
            className="w-full gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Special Slot
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimetableInput;
