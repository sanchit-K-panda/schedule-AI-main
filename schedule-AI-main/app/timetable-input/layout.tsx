import type React from "react"
import { AppLayout } from "@/components/layout/AppLayout"

export default function TimetableInputLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AppLayout>{children}</AppLayout>
}
