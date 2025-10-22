import type React from "react"
import { AppLayout } from "@/components/layout/AppLayout"

export default function OptimizationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AppLayout>{children}</AppLayout>
}
