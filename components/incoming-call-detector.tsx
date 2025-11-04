"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, AlertTriangle, CheckCircle2, AlertCircle, Loader } from "lucide-react"

interface IncomingCallDetectorProps {
  onQuickCheck: (
    phoneNumber: string,
    result: {
      riskScore: number
      riskLevel: "low" | "medium" | "high"
    },
  ) => void
}

export default function IncomingCallDetector({ onQuickCheck }: IncomingCallDetectorProps) {
  const [incomingNumber, setIncomingNumber] = useState("")
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<{
    riskScore: number
    riskLevel: "low" | "medium" | "high"
    timestamp: string
  } | null>(null)

  const handleQuickCheck = async () => {
    if (!incomingNumber.trim()) {
      alert("Please enter a phone number")
      return
    }

    setIsChecking(true)
    try {
      const response = await fetch("/api/quick-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: incomingNumber }),
      })

      if (response.ok) {
        const data = await response.json()
        setResult({
          riskScore: data.riskScore,
          riskLevel: data.riskLevel,
          timestamp: new Date().toLocaleTimeString(),
        })
        onQuickCheck(incomingNumber, {
          riskScore: data.riskScore,
          riskLevel: data.riskLevel,
        })
      }
    } catch (error) {
      console.error("Error checking incoming call:", error)
      alert("Error checking phone number")
    } finally {
      setIsChecking(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 p-3 border-2 border-orange-500/50 rounded-lg bg-orange-500/5">
        <Phone className="h-5 w-5 text-orange-500 flex-shrink-0 animate-pulse" />
        <input
          type="tel"
          placeholder="Enter incoming phone number"
          value={incomingNumber}
          onChange={(e) => setIncomingNumber(e.target.value)}
          className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground font-semibold"
          onKeyPress={(e) => e.key === "Enter" && handleQuickCheck()}
        />
      </div>

      <Button
        onClick={handleQuickCheck}
        disabled={isChecking}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold h-10"
      >
        {isChecking ? (
          <>
            <Loader className="h-4 w-4 mr-2 animate-spin" />
            Checking...
          </>
        ) : (
          <>
            <Phone className="h-4 w-4 mr-2" />
            Check Incoming Call
          </>
        )}
      </Button>

      {result && (
        <div
          className={`rounded-lg border-2 p-4 ${
            result.riskLevel === "high"
              ? "border-red-500/50 bg-red-500/5"
              : result.riskLevel === "medium"
                ? "border-amber-500/50 bg-amber-500/5"
                : "border-emerald-500/50 bg-emerald-500/5"
          }`}
        >
          <div className="flex items-start gap-3">
            {result.riskLevel === "high" && (
              <>
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-red-600">SPAM DETECTED</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    High fraud risk ({result.riskScore}%) - Block this call
                  </p>
                </div>
              </>
            )}
            {result.riskLevel === "medium" && (
              <>
                <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-amber-600">SUSPICIOUS</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Medium risk ({result.riskScore}%) - Answer with caution
                  </p>
                </div>
              </>
            )}
            {result.riskLevel === "low" && (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-emerald-600">SAFE</p>
                  <p className="text-sm text-muted-foreground mt-1">Low risk ({result.riskScore}%) - Safe to answer</p>
                </div>
              </>
            )}
            <span className="text-xs text-muted-foreground flex-shrink-0">{result.timestamp}</span>
          </div>
        </div>
      )}
    </div>
  )
}
