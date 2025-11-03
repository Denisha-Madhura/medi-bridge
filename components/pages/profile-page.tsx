"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Phone, FileText } from "lucide-react"

interface ProfilePageProps {
  onLogout: () => void
}

export function ProfilePage({ onLogout }: ProfilePageProps) {
  const userInfo = {
    name: "Akshita M",
    email: "akshita.m@email.com",
    phone: "+91 1234 567 890",
    age: 20,
    gender: "Female",
    conditions: "None",
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-foreground mb-6">My Profile</h1>

      {/* Profile Card */}
      <Card className="p-6 mb-6 border-2 border-primary/20">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white">
            <User size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{userInfo.name}</h2>
            <p className="text-muted-foreground">{userInfo.age} years old</p>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
        <div className="space-y-3">
          <Card className="p-4 flex items-center gap-4">
            <Mail size={24} className="text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium text-foreground">{userInfo.email}</p>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-4">
            <Phone size={24} className="text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium text-foreground">{userInfo.phone}</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Medical Information */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">Medical Information</h3>
        <div className="space-y-3">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Gender</p>
            <p className="font-medium text-foreground">{userInfo.gender}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Known Conditions</p>
            <p className="font-medium text-foreground">{userInfo.conditions}</p>
          </Card>
        </div>
      </div>

      {/* Documents */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">Documents & Records</h3>
        <Card className="p-4 flex items-center gap-4 cursor-pointer hover:bg-muted transition-colors">
          <FileText size={24} className="text-secondary" />
          <div className="flex-1">
            <p className="font-medium text-foreground">Prescriptions & Bills</p>
            <p className="text-sm text-muted-foreground">View and download</p>
          </div>
        </Card>
      </div>

      <Button onClick={onLogout} className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-semibold mb-8">
        Logout
      </Button>

      {/* Accessibility Note */}
      <Card className="p-4 bg-muted">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Accessibility:</span> This app supports voice navigation. Use "Go to home,"
          "Check symptoms," or "Book appointment" commands.
        </p>
      </Card>
    </div>
  )
}
