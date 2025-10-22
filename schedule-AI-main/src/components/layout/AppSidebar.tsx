"use client"

import { Calendar, Home, Settings, BarChart3, CheckSquare, FileText, GraduationCap } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Timetable Input",
    url: "/timetable-input",
    icon: Calendar,
  },
  {
    title: "Optimization",
    url: "/optimization",
    icon: BarChart3,
  },
  {
    title: "Approvals",
    url: "/approvals",
    icon: CheckSquare,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-border shadow-sm">
      <SidebarContent className="bg-sidebar-background">
        <div className="p-6 border-b border-sidebar-border bg-gradient-to-r from-sidebar-primary to-sidebar-accent">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-sidebar-primary-foreground/20 backdrop-blur-sm rounded-xl border border-sidebar-primary-foreground/30">
              <GraduationCap className="h-8 w-8 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-sidebar-primary-foreground leading-tight">Academic Route</h1>
              <p className="text-lg font-semibold text-sidebar-primary-foreground/90">Master</p>
            </div>
          </div>
          <p className="text-sm text-sidebar-primary-foreground/80 mt-2 font-medium">
            Intelligent Timetable Management
          </p>
        </div>

        <SidebarGroup className="px-4 py-6">
          <SidebarGroupLabel className="text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wider mb-4 px-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    className="h-12 px-4 rounded-xl transition-all duration-200 hover:bg-sidebar-accent hover:shadow-sm data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:shadow-md border border-transparent hover:border-sidebar-border data-[active=true]:border-sidebar-primary/20"
                  >
                    <Link href={item.url} className="flex items-center space-x-3">
                      <div className="p-1.5 rounded-lg bg-sidebar-accent/50 data-[active=true]:bg-sidebar-primary-foreground/20">
                        <item.icon className="h-4 w-4 text-sidebar-foreground data-[active=true]:text-sidebar-primary-foreground" />
                      </div>
                      <span className="font-medium text-sidebar-foreground data-[active=true]:text-sidebar-primary-foreground">
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-auto p-4 border-t border-sidebar-border bg-sidebar-accent/30">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-sidebar-background/80 rounded-full border border-sidebar-border">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-sidebar-foreground">System Online</span>
            </div>
            <div className="text-xs text-sidebar-foreground/60 space-y-0.5">
              <p className="font-medium">Version 2.1.0</p>
              <p>© 2024 Academic Route Master</p>
            </div>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  )
}
