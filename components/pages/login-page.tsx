"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface LoginPageProps {
  onLoginSuccess: (role: "patient" | "admin") => void
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (role: "patient" | "admin") => {
    if (email && password) {
      onLoginSuccess(role)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-background flex flex-col justify-center px-4 py-8">
      <div className="max-w-md mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Patient Portal</h1>
          <p className="text-muted-foreground">Healthcare Management System</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary text-base"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary text-base"
            />
          </div>
        </div>

        {/* Role Selection */}
        <div className="space-y-3">
          <h2 className="text-center font-semibold text-foreground mb-4">Continue as:</h2>

          <Button
            onClick={() => handleLogin("patient")}
            disabled={!email || !password}
            className="w-full h-14 bg-primary hover:bg-blue-700 text-white font-semibold rounded-lg text-base transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            Patient
          </Button>

          <Button
            onClick={() => handleLogin("admin")}
            disabled={!email || !password}
            className="w-full h-14 bg-secondary hover:bg-amber-600 text-white font-semibold rounded-lg text-base transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
            Clinician
          </Button>
        </div>

        {/* Demo Info */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-xs text-muted-foreground text-center">Demo: Enter any email and password to login</p>
        </div>
      </div>
    </div>
  )
}
