"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function SymptomCheckerPage() {
  const [symptoms, setSymptoms] = useState("")
  const [urgency, setUrgency] = useState<"low" | "medium" | "high" | null>(null)
  const [loading, setLoading] = useState(false)

  const handleCheck = async () => {
    if (!symptoms.trim()) return

    setLoading(true)
    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock urgency rating
    const mockUrgency: ("low" | "medium" | "high")[] = ["low", "medium", "high"]
    setUrgency(mockUrgency[Math.floor(Math.random() * 3)])
    setLoading(false)
  }

  const urgencyColors = {
    low: "bg-green-50 border-green-200",
    medium: "bg-yellow-50 border-yellow-200",
    high: "bg-red-50 border-red-200",
  }

  const urgencyTextColors = {
    low: "text-green-700",
    medium: "text-yellow-700",
    high: "text-red-700",
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Symptom Checker</h1>
          <p className="text-sm text-muted-foreground">AI-powered symptom analysis</p>
        </div>
      </div>

      {/* Input Section */}
      <Card className="p-6 mb-6">
        <label className="block text-sm font-semibold text-foreground mb-3">Describe your symptoms</label>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g., I have a headache and sore throat for 2 days..."
          className="w-full p-4 border-2 border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none text-base"
          rows={5}
          aria-label="Symptom description"
        />
        <Button
          onClick={handleCheck}
          disabled={!symptoms.trim() || loading}
          className="w-full mt-4 h-12 text-base font-semibold"
          size="lg"
        >
          {loading ? "Analyzing..." : "Analyze Symptoms"}
        </Button>
      </Card>

      {/* Results */}
      {urgency && (
        <Card className={`p-6 border-2 ${urgencyColors[urgency]}`}>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground mb-2">Urgency Rating</h3>
            <p className={`text-2xl font-bold ${urgencyTextColors[urgency]} capitalize`}>{urgency}</p>
          </div>

          <div className="space-y-3 mb-6">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Recommendation:</span> Based on your symptoms, please consider consulting
              with a healthcare provider.
            </p>
            {urgency === "high" && (
              <p className="text-sm text-red-700 font-semibold">
                ⚠️ If you're experiencing severe symptoms, please seek immediate medical attention.
              </p>
            )}
          </div>

          <Button
            className="w-full"
            onClick={() => {
              /* Navigate to book appointment */
            }}
          >
            Book Appointment
          </Button>
        </Card>
      )}

      {/* Info Card */}
      <Card className="p-4 bg-muted mt-8">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Disclaimer:</span> This tool is for informational purposes only and should not
          replace professional medical advice.
        </p>
      </Card>
    </div>
  )
}
