"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Stethoscope, FileText, Activity } from "lucide-react"

interface HomePageProps {
  onNavigate: (page: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const upcomingAppointment = {
    date: "Nov 5, 2025",
    time: "2:30 PM",
    doctor: "Dr. Akshita M",
    type: "Virtual Consultation",
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-1">Welcome Back</h1>
        <p className="text-muted-foreground">Akshita, 20 years old</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <Button
          size="lg"
          className="h-24 flex flex-col items-center justify-center gap-2 text-base"
          onClick={() => onNavigate("symptoms")}
        >
          <AlertCircle size={32} />
          <span>Check Symptoms</span>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-24 flex flex-col items-center justify-center gap-2 text-base bg-transparent"
          onClick={() => onNavigate("appointments")}
        >
          <Stethoscope size={32} />
          <span>Book Appointment</span>
        </Button>
      </div>

      {/* Upcoming Appointment */}
      <Card className="p-6 mb-6 border-2 border-blue-100 bg-blue-50">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary rounded-lg text-white">
            <Calendar size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-1">Upcoming Appointment</h3>
            <p className="text-sm text-muted-foreground mb-2">{upcomingAppointment.doctor}</p>
            <p className="text-sm font-medium text-primary">{upcomingAppointment.type}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {upcomingAppointment.date} at {upcomingAppointment.time}
            </p>
          </div>
        </div>
      </Card>

      {/* Health Records */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Health Records</h2>
        <div className="space-y-3">
          <Card className="p-4 flex items-center gap-4 cursor-pointer hover:bg-muted transition-colors">
            <div className="p-3 bg-secondary/20 rounded-lg text-secondary">
              <FileText size={24} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Recent Prescriptions</p>
              <p className="text-sm text-muted-foreground">3 active prescriptions</p>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-4 cursor-pointer hover:bg-muted transition-colors">
            <div className="p-3 bg-accent/20 rounded-lg text-accent">
              <Activity size={24} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Medical History</p>
              <p className="text-sm text-muted-foreground">View past appointments</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Accessibility Info */}
      <Card className="p-4 bg-muted mb-8">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Tip:</span> Use voice commands to navigate. Say "Book appointment" or "Check
          symptoms"
        </p>
      </Card>
    </div>
  )
}

function Calendar({ size }: { size: number }) {
  return <div className="w-6 h-6 bg-white rounded" />
}
