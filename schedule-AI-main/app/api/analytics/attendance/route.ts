import { NextResponse } from "next/server"
import { getAttendanceData } from "../../../../lib/database"

export async function GET() {
  try {
    const attendance = await getAttendanceData()
    return NextResponse.json(attendance)
  } catch (error) {
    console.error("Error fetching attendance:", error)
    return NextResponse.json({ error: "Failed to fetch attendance" }, { status: 500 })
  }
}
