export function AdminRequestsPage() {
  const requests = [
    {
      id: 1,
      patient: "Akshita M",
      type: "Lab Results Approval",
      date: "Today at 10:30 AM",
      status: "Pending",
    },
    {
      id: 2,
      patient: "Denisha Madhura",
      type: "Follow-up Appointment",
      date: "Yesterday at 3:45 PM",
      status: "Pending",
    },
    {
      id: 3,
      patient: "Diya Rose Anil",
      type: "Prescription Refill",
      date: "2 days ago",
      status: "Approved",
    },
    {
      id: 4,
      patient: "Rena Mary Anil",
      type: "Medical Certificate",
      date: "3 days ago",
      status: "Rejected",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white px-4 py-6">
        <h1 className="text-2xl font-bold">Pending Requests</h1>
        <p className="text-blue-100 mt-1">Manage patient requests and approvals</p>
      </div>

      <div className="p-4 space-y-3 pb-28">
        {requests.map((req) => (
          <div key={req.id} className="bg-white rounded-lg border border-gray-100 p-4 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-foreground">{req.patient}</h3>
                <p className="text-xs text-muted-foreground mt-1">{req.type}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  req.status === "Pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : req.status === "Approved"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                }`}
              >
                {req.status}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{req.date}</p>
            {req.status === "Pending" && (
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-700 transition-colors">
                  Approve
                </button>
                <button className="flex-1 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors">
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
