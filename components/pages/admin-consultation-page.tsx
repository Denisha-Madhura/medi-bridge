export function AdminConsultationPage() {
  const patient = {
    name: "Akshita M",
    age: 20,
    medical_history: ["Hypertension", "Type 2 Diabetes"],
    current_symptoms: "Persistent headache and dizziness for 3 days",
    vitals: { bp: "138/88", hr: "92", temp: "98.6°F" },
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white px-4 py-6">
        <h1 className="text-2xl font-bold">Patient Consultation</h1>
        <p className="text-blue-100 mt-1">{patient.name}</p>
      </div>

      <div className="p-4 space-y-6 pb-28">
        {/* Patient Info Card */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h2 className="font-bold text-foreground mb-3">Patient Information</h2>
          <div className="space-y-2">
            <p className="text-sm">
              <span className="text-muted-foreground">Age:</span>{" "}
              <span className="font-medium">{patient.age} years</span>
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Medical History:</span>{" "}
              <span className="font-medium">{patient.medical_history.join(", ")}</span>
            </p>
          </div>
        </div>

        {/* Current Symptoms */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h2 className="font-bold text-foreground mb-3">Current Symptoms</h2>
          <p className="text-sm text-foreground">{patient.current_symptoms}</p>
        </div>

        {/* Vitals */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h2 className="font-bold text-foreground mb-3">Vital Signs</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Blood Pressure</p>
              <p className="font-bold text-foreground">{patient.vitals.bp}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Heart Rate</p>
              <p className="font-bold text-foreground">{patient.vitals.hr}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Temperature</p>
              <p className="font-bold text-foreground">{patient.vitals.temp}</p>
            </div>
          </div>
        </div>

        {/* Consultation Notes */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h2 className="font-bold text-foreground mb-3">Consultation Notes</h2>
          <textarea
            placeholder="Add your consultation notes here..."
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            rows={4}
          />
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Complete Consultation
          </button>
          <button className="w-full py-3 bg-secondary text-white font-semibold rounded-lg hover:bg-amber-600 transition-colors">
            Request Lab Tests
          </button>
        </div>
      </div>
    </div>
  )
}
