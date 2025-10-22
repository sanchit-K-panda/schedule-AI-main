import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    const { text } = await generateText({
      model: groq("llama-3.1-8b-instant"),
      system: `You are an Academic Assistant for a university timetable management system. You help with:
      - Timetable scheduling questions
      - Attendance insights and analytics
      - Room allocation and optimization
      - Faculty scheduling
      - Student schedule conflicts
      - Academic calendar management
      
      Keep responses helpful, concise, and focused on academic scheduling topics. If asked about unrelated topics, politely redirect to scheduling matters.`,
      prompt: message,
    })

    return Response.json({ response: text })
  } catch (error) {
    console.error("Error in chat API:", error)
    return Response.json({ error: "Failed to process message" }, { status: 500 })
  }
}
