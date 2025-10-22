import { Bell, User, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function TopNavigation() {
  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between px-4 md:px-6 h-full">
        {/* Mobile Sidebar Trigger and Logo */}
        <div className="flex items-center space-x-4">
          <SidebarTrigger className="md:hidden" />

          <div className="hidden md:flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md">
              U
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">University College</h1>
              <p className="text-xs text-muted-foreground font-medium">Timetable Management</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden sm:flex flex-1 max-w-md mx-4 lg:mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search courses, rooms, faculty..."
              className="pl-10 bg-muted/50 border-border focus:bg-background focus:border-primary transition-all duration-200 rounded-xl"
            />
          </div>
        </div>

        {/* Mobile Search Button */}
        <Button variant="ghost" size="icon" className="sm:hidden">
          <Search className="h-5 w-5 text-muted-foreground" />
        </Button>

        {/* User Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-accent transition-colors duration-200">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center animate-pulse"
                >
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 border border-border shadow-xl">
              <DropdownMenuLabel className="font-bold text-foreground">Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="hover:bg-accent transition-colors">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-semibold text-foreground">Schedule Conflict Detected</p>
                  <p className="text-xs text-muted-foreground">Room A101 has overlapping bookings</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-accent transition-colors">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-semibold text-foreground">New Approval Request</p>
                  <p className="text-xs text-muted-foreground">Prof. Smith requests room change</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-10 w-10 rounded-full hover:bg-accent transition-colors duration-200"
              >
                <Avatar className="h-10 w-10 border-2 border-primary/20 shadow-md">
                  <AvatarImage src="/placeholder-user.jpg" alt="User" />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground font-bold">
                    AD
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 border border-border shadow-xl" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-bold leading-none text-foreground">Admin User</p>
                  <p className="text-xs leading-none text-muted-foreground">admin@university.edu</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="hover:bg-accent transition-colors">
                <User className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-accent transition-colors">
                <span className="font-medium">Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="hover:bg-destructive/10 text-destructive transition-colors">
                <span className="font-medium">Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
