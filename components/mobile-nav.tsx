"use client"
import { Home, Search, Calendar, User, LogOut, FileCheck } from "lucide-react"

interface MobileNavProps {
  currentPage: string
  onNavigate: (page: any) => void
  isAdmin?: boolean
  onLogout?: () => void
}

export function MobileNav({ currentPage, onNavigate, isAdmin, onLogout }: MobileNavProps) {
  const patientNavItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "symptoms", label: "Symptoms", icon: Search },
    { id: "appointments", label: "Book", icon: Calendar },
    { id: "profile", label: "Profile", icon: User },
  ]

  const adminNavItems = [
    { id: "admin-dashboard", label: "Dashboard", icon: Home },
    { id: "admin-consultation", label: "Consult", icon: Search },
    { id: "admin-requests", label: "Requests", icon: FileCheck },
  ]

  const navItems = isAdmin ? adminNavItems : patientNavItems

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex-1 flex flex-col items-center justify-center py-4 gap-1 transition-colors ${
                  isActive ? "text-primary border-t-2 border-primary" : "text-muted-foreground"
                }`}
                aria-label={item.label}
              >
                <Icon size={28} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
          <button
            onClick={onLogout}
            className="flex-1 flex flex-col items-center justify-center py-4 gap-1 transition-colors text-muted-foreground hover:text-red-600"
            aria-label="Logout"
          >
            <LogOut size={28} />
            <span className="text-xs font-medium">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
