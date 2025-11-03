interface AdminDashboardPageProps {
  onLogout: () => void
}

export function AdminDashboardPage({ onLogout }: AdminDashboardPageProps) {
  const upcomingAppointments = [
    { id: 1, patient: "Akshita M", time: "10:30 AM", type: "In-person" },
    { id: 2, patient: "Denisha Madhura", time: "11:00 AM", type: "Virtual" },
    { id: 3, patient: "Diya Rose Anil", time: "2:00 PM", type: "In-person" },
  ]

  const pendingRequests = [
    { id: 1, patient: "Rena Mary Anil", type: "Lab Results", priority: "High" },
    { id: 2, patient: "Aviskha Talukdar", type: "Follow-up Appointment", priority: "Medium" },
  ]

  const stats = [
    { label: "Total Patients", value: "247" },
    { label: "Today's Consultations", value: "8" },
    { label: "Pending Requests", value: "5" },
    { label: "Follow-ups Needed", value: "12" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white px-4 py-6">
        <h1 className="text-2xl font-bold">Clinician Dashboard</h1>
        <p className="text-blue-100 mt-1">Welcome back, Dr. Johnson</p>
      </div>

      <div className="p-4 space-y-6 pb-28">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Urgent Alerts */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h2 className="font-semibold text-red-900 mb-2">⚠️ Urgent Alerts</h2>
          <p className="text-sm text-red-800">
            1 patient flagged with HIGH symptom severity requiring immediate attention
          </p>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <h2 className="font-bold text-lg text-foreground mb-3">Upcoming Appointments</h2>
          <div className="space-y-2">
            {upcomingAppointments.map((apt) => (
              <div
                key={apt.id}
                className="bg-white p-4 rounded-lg border border-gray-100 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-foreground">{apt.patient}</p>
                  <p className="text-xs text-muted-foreground">
                    {apt.time} • {apt.type}
                  </p>
                </div>
                <button className="px-3 py-1 bg-primary text-white text-xs rounded-full hover:bg-blue-700 transition-colors">
                  Start
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Requests */}
        <div>
          <h2 className="font-bold text-lg text-foreground mb-3">Pending Requests</h2>
          <div className="space-y-2">
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white p-4 rounded-lg border border-gray-100 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-foreground">{req.patient}</p>
                  <p className="text-xs text-muted-foreground">{req.type}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    req.priority === "High" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {req.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
