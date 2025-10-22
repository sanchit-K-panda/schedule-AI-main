import { neon } from "@neondatabase/serverless"

let sql: ReturnType<typeof neon> | null = null

function getConnection() {
  if (!sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is not set")
    }
    sql = neon(process.env.DATABASE_URL)
  }
  return sql
}

export async function getStudents() {
  try {
    const connection = getConnection()
    const students = await connection`SELECT * FROM students ORDER BY name`
    return students
  } catch (error) {
    console.error("Error fetching students:", error)
    return []
  }
}

export async function getAttendanceData() {
  try {
    const connection = getConnection()
    const data = await connection`
      SELECT 
        s.name as student_name,
        sub.name as subject_name,
        COUNT(ar.id) as total_classes,
        COUNT(CASE WHEN ar.status = 'present' THEN 1 END) as attended_classes,
        ROUND(
          (COUNT(CASE WHEN ar.status = 'present' THEN 1 END)::decimal / COUNT(ar.id)) * 100, 
          2
        ) as attendance_percentage
      FROM students s
      JOIN attendance_records ar ON s.id = ar.student_id
      JOIN subjects sub ON ar.subject_id = sub.id
      GROUP BY s.id, s.name, sub.id, sub.name
      ORDER BY attendance_percentage DESC
    `
    return data
  } catch (error) {
    console.error("Error fetching attendance data:", error)
    return []
  }
}

export async function getPredictions() {
  try {
    const connection = getConnection()
    const predictions = await connection`
      SELECT 
        s.name as student_name,
        sub.name as subject_name,
        p.predicted_attendance,
        p.risk_level,
        p.prediction_date
      FROM predictions p
      JOIN students s ON p.student_id = s.id
      JOIN subjects sub ON p.subject_id = sub.id
      ORDER BY p.predicted_attendance ASC
    `
    return predictions
  } catch (error) {
    console.error("Error fetching predictions:", error)
    return []
  }
}

export async function getAlerts() {
  try {
    const connection = getConnection()
    const alerts = await connection`
      SELECT 
        a.*,
        s.name as student_name,
        sub.name as subject_name
      FROM alerts a
      JOIN students s ON a.student_id = s.id
      LEFT JOIN subjects sub ON a.subject_id = sub.id
      WHERE a.is_read = FALSE
      ORDER BY a.created_at DESC
    `
    return alerts
  } catch (error) {
    console.error("Error fetching alerts:", error)
    return []
  }
}
