"use client";

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Upload, Download, Save, CheckCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface Course {
  courseCode: string
  courseName: string
  credits: string
  duration: string
  faculty: string
  requirements: string
}

interface Room {
  roomNumber: string
  capacity: string
  roomType: string
  equipment: string
}

export default function TimetableInputPage() {
  // Lists
  const [courses, setCourses] = useState<Course[]>([])
  const [rooms, setRooms] = useState<Room[]>([])
  const [alertVisible, setAlertVisible] = useState(false)

  // Course form state
  const [courseCode, setCourseCode] = useState("")
  const [courseName, setCourseName] = useState("")
  const [credits, setCredits] = useState("")
  const [duration, setDuration] = useState("")
  const [faculty, setFaculty] = useState("")
  const [requirements, setRequirements] = useState("")

  // Room form state
  const [roomNumber, setRoomNumber] = useState("")
  const [capacity, setCapacity] = useState("")
  const [roomType, setRoomType] = useState("")
  const [equipment, setEquipment] = useState("")

  // Handlers
  const showTemporaryAlert = () => {
    setAlertVisible(true)
    setTimeout(() => setAlertVisible(false), 3000)
  }

  const handleAddCourse = () => {
    if (courseCode.trim() && courseName.trim()) {
      const newCourse: Course = {
        courseCode: courseCode.trim(),
        courseName: courseName.trim(),
        credits: credits.trim(),
        duration: duration.trim(),
        faculty: faculty,
        requirements: requirements.trim(),
      }

      setCourses(prev => [...prev, newCourse])

      // reset form
      setCourseCode("")
      setCourseName("")
      setCredits("")
      setDuration("")
      setFaculty("")
      setRequirements("")

      showTemporaryAlert()
    }
  }

  const handleAddRoom = () => {
    if (roomNumber.trim() && capacity.trim()) {
      const newRoom: Room = {
        roomNumber: roomNumber.trim(),
        capacity: capacity.trim(),
        roomType: roomType,
        equipment: equipment.trim(),
      }

      setRooms(prev => [...prev, newRoom])

      // reset form
      setRoomNumber("")
      setCapacity("")
      setRoomType("")
      setEquipment("")

      showTemporaryAlert()
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Timetable Input</h1>
          <p className="text-muted-foreground mt-1">Add and manage course schedules, rooms, and faculty assignments</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="gap-2 bg-transparent border-black">
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent border-black">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button className="gap-2 border border-black">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Alert */}
      {alertVisible && (
        <div className="fixed top-6 right-6 z-50 w-80">
          <Alert className="border-green-600 bg-green-50 shadow-lg">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="font-bold text-green-700">Success</AlertTitle>
            <AlertDescription>Course has been added successfully!</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Input Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Course */}
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle>Add New Course</CardTitle>
            <CardDescription>Enter course details and scheduling requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="course-code">Course Code</Label>
                <Input id="course-code" value={courseCode} onChange={(e) => setCourseCode(e.target.value)} placeholder="CS101" />
              </div>
              <div>
                <Label htmlFor="course-name">Course Name</Label>
                <Input id="course-name" value={courseName} onChange={(e) => setCourseName(e.target.value)} placeholder="Introduction to Computer Science" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="credits">Credits</Label>
                <Input id="credits" type="number" value={credits} onChange={(e) => setCredits(e.target.value)} placeholder="3" />
              </div>
              <div>
                <Label htmlFor="duration">Duration (hours)</Label>
                <Input id="duration" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="2" />
              </div>
            </div>
            <div>
              <Label htmlFor="faculty">Faculty</Label>
              <Select onValueChange={(val) => setFaculty(val)} value={faculty}>
                <SelectTrigger id="faculty-select">
                  <SelectValue placeholder="Select faculty member" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Smith">Dr. Smith</SelectItem>
                  <SelectItem value="Prof. Johnson">Prof. Johnson</SelectItem>
                  <SelectItem value="Dr. Williams">Dr. Williams</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="requirements">Special Requirements</Label>
              <Textarea id="requirements" value={requirements} onChange={(e) => setRequirements(e.target.value)} placeholder="Lab equipment, projector, etc." />
            </div>
            <Button onClick={handleAddCourse} className="w-full gap-2 border border-black">
              <Plus className="h-4 w-4" />
              Add Course
            </Button>
          </CardContent>
        </Card>

        {/* Add Room */}
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle>Room Management</CardTitle>
            <CardDescription>Configure available rooms and their capacities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="room-number">Room Number</Label>
                <Input id="room-number" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} placeholder="A101" />
              </div>
              <div>
                <Label htmlFor="capacity">Capacity</Label>
                <Input id="capacity" type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="50" />
              </div>
            </div>
            <div>
              <Label htmlFor="room-type">Room Type</Label>
              <Select onValueChange={(val) => setRoomType(val)} value={roomType}>
                <SelectTrigger id="room-type-select">
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Lecture Hall">Lecture Hall</SelectItem>
                  <SelectItem value="Laboratory">Laboratory</SelectItem>
                  <SelectItem value="Seminar Room">Seminar Room</SelectItem>
                  <SelectItem value="Auditorium">Auditorium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="equipment">Available Equipment</Label>
              <Textarea id="equipment" value={equipment} onChange={(e) => setEquipment(e.target.value)} placeholder="Projector, whiteboard, computers, etc." />
            </div>
            <Button onClick={handleAddRoom} className="w-full gap-2 border border-black">
              <Plus className="h-4 w-4" />
              Add Room
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Preview Section */}
      <div className="space-y-6">
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle>Added Courses</CardTitle>
            <CardDescription>List of courses added so far</CardDescription>
          </CardHeader>
          <CardContent>
            {courses.length > 0 ? (
              <ul className="list-disc pl-6 space-y-2">
                {courses.map((course, index) => (
                  <li key={`${course.courseCode}-${index}`}>
                    <strong>{course.courseCode} - {course.courseName}</strong> ({course.credits} credits, {course.duration} hrs) <br />
                    Faculty: {course.faculty || "Not Assigned"} | Requirements: {course.requirements || "None"}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No courses added yet.</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle>Added Rooms</CardTitle>
            <CardDescription>List of rooms added so far</CardDescription>
          </CardHeader>
          <CardContent>
            {rooms.length > 0 ? (
              <ul className="list-disc pl-6 space-y-2">
                {rooms.map((room, index) => (
                  <li key={`${room.roomNumber}-${index}`}>
                    <strong>Room {room.roomNumber}</strong> (Capacity: {room.capacity}) <br />
                    Type: {room.roomType || "Not Specified"} | Equipment: {room.equipment || "None"}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No rooms added yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
