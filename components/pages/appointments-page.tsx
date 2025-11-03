"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Video } from "lucide-react"

export function AppointmentsPage() {
  const [selectedType, setSelectedType] = useState<"physical" | "virtual" | null>(null)

  const doctors = [
    { id: 1, name: "Dr. Akshita M", specialty: "General Practice", avatar: "👩‍⚕️" },
    { id: 2, name: "Dr. Denisha Madhura", specialty: "Cardiology", avatar: "👨‍⚕️" },
    { id: 3, name: "Dr. Diya R Anil", specialty: "Dermatology", avatar: "👩‍⚕️" },
  ]

  const slots = [
    { date: "Nov 15", time: "10:00 AM" },
    { date: "Nov 15", time: "2:30 PM" },
    { date: "Nov 16", time: "11:00 AM" },
    { date: "Nov 16", time: "3:00 PM" },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 pt-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-foreground mb-2">Book Appointment</h1>
      <p className="text-muted-foreground mb-6">Choose your appointment type and clinician</p>

      {/* Appointment Type Selection */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <Button
          variant={selectedType === "physical" ? "default" : "outline"}
          className="h-20 flex flex-col items-center justify-center gap-2"
          onClick={() => setSelectedType("physical")}
        >
          <MapPin size={24} />
          <span>In-Person</span>
        </Button>
        <Button
          variant={selectedType === "virtual" ? "default" : "outline"}
          className="h-20 flex flex-col items-center justify-center gap-2"
          onClick={() => setSelectedType("virtual")}
        >
          <Video size={24} />
          <span>Teleconsult</span>
        </Button>
      </div>

      {selectedType && (
        <>
          {/* Doctors */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Available Clinicians</h2>
            <div className="space-y-3">
              {doctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  className="p-4 flex items-center gap-4 cursor-pointer hover:bg-muted transition-colors"
                >
                  <span className="text-4xl">{doctor.avatar}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Time Slots */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Available Times</h2>
            <div className="grid grid-cols-2 gap-3">
              {slots.map((slot, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center gap-1 bg-transparent"
                >
                  <Clock size={18} />
                  <span className="text-sm font-medium">{slot.time}</span>
                  <span className="text-xs text-muted-foreground">{slot.date}</span>
                </Button>
              ))}
            </div>
          </div>

          <Button className="w-full h-12 text-base font-semibold mb-8">Confirm Booking</Button>
        </>
      )}

      {/* Upcoming Appointments */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Appointments</h2>
        <Card className="p-6 border-2 border-primary/20">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-foreground">Dr. Akshita M</h3>
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Confirmed</span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">General Practice - Virtual</p>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Clock size={16} />
            Nov 15, 2024 at 2:30 PM
          </div>
        </Card>
      </div>
    </div>
  )
}
