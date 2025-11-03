"use client"

import { useState } from "react"
import { MobileNav } from "@/components/mobile-nav"
import { HomePage } from "@/components/pages/home-page"
import { SymptomCheckerPage } from "@/components/pages/symptom-checker-page"
import { AppointmentsPage } from "@/components/pages/appointments-page"
import { ProfilePage } from "@/components/pages/profile-page"
import { AdminDashboardPage } from "@/components/pages/admin-dashboard-page"
import { AdminConsultationPage } from "@/components/pages/admin-consultation-page"
import { AdminRequestsPage } from "@/components/pages/admin-requests-page"
import { LoginPage } from "@/components/pages/login-page"

type PageType =
  | "home"
  | "symptoms"
  | "appointments"
  | "profile"
  | "admin-dashboard"
  | "admin-consultation"
  | "admin-requests"
type UserRole = "patient" | "admin" | null

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>(null)
  const [currentPage, setCurrentPage] = useState<PageType>("home")

  const handleLogout = () => {
    setUserRole(null)
    setCurrentPage("home")
  }

  if (!userRole) {
    return <LoginPage onLoginSuccess={setUserRole} />
  }

  if (userRole === "admin") {
    const renderAdminPage = () => {
      switch (currentPage) {
        case "admin-consultation":
          return <AdminConsultationPage />
        case "admin-requests":
          return <AdminRequestsPage />
        case "admin-dashboard":
        default:
          return <AdminDashboardPage onLogout={handleLogout} />
      }
    }

    return (
      <div className="min-h-screen bg-background">
        <main className="pb-24">{renderAdminPage()}</main>
        <MobileNav currentPage={currentPage} onNavigate={setCurrentPage} isAdmin onLogout={handleLogout} />
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case "symptoms":
        return <SymptomCheckerPage />
      case "appointments":
        return <AppointmentsPage />
      case "profile":
        return <ProfilePage onLogout={handleLogout} />
      case "home":
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="pb-24">{renderPage()}</main>
      <MobileNav currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} />
    </div>
  )
}
