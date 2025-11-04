"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Zap, Phone } from "lucide-react"

interface RiskAnalyzerProps {
  onAnalyze: (data: {
    phoneNumber: string
    callFrequency: number
    smsCount: number
    uniqueContacts: number
    complaints: number
  }) => void
}

export default function RiskAnalyzer({ onAnalyze }: RiskAnalyzerProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [callFrequency, setCallFrequency] = useState(5)
  const [smsCount, setSmsCount] = useState(5)
  const [uniqueContacts, setUniqueContacts] = useState(5)
  const [complaints, setComplaints] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!phoneNumber.trim()) {
      alert("Please enter a phone number")
      return
    }
    setIsLoading(true)
    try {
      await onAnalyze({
        phoneNumber,
        callFrequency,
        smsCount,
        uniqueContacts,
        complaints,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Phone Number Input */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Phone Number</label>
        <div className="flex items-center gap-2 p-3 border border-border rounded-lg bg-card/50">
          <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <input
            type="tel"
            placeholder="Enter phone number to analyze (e.g., +1234567890)"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Call Frequency */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <label className="text-sm font-semibold text-foreground">Call Frequency</label>
          <span className="text-2xl font-bold text-orange-500">{callFrequency}</span>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="10"
            value={callFrequency}
            onChange={(e) => setCallFrequency(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* SMS Count */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <label className="text-sm font-semibold text-foreground">SMS Messages Sent</label>
          <span className="text-2xl font-bold text-orange-500">{smsCount}</span>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="10"
            value={smsCount}
            onChange={(e) => setSmsCount(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* Unique Contacts */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <label className="text-sm font-semibold text-foreground">Unique Contacts</label>
          <span className="text-2xl font-bold text-orange-500">{uniqueContacts}</span>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="10"
            value={uniqueContacts}
            onChange={(e) => setUniqueContacts(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* Complaints */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <label className="text-sm font-semibold text-foreground">User Complaints</label>
          <span className="text-2xl font-bold text-red-500">{complaints}</span>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="10"
            value={complaints}
            onChange={(e) => setComplaints(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-red-500"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>None</span>
            <span>Multiple</span>
          </div>
        </div>
      </div>

      {/* Analyze Button */}
      <Button
        onClick={handleAnalyze}
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold h-11 text-base"
      >
        <Zap className="h-4 w-4 mr-2" />
        {isLoading ? "Analyzing..." : "Analyze Risk"}
      </Button>
    </div>
  )
}
