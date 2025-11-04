"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, AlertTriangle, Activity, Phone } from "lucide-react"
import RiskAnalyzer from "@/components/risk-analyzer"
import EventsList from "@/components/events-list"
import RiskGauge from "@/components/risk-gauge"
import IncomingCallDetector from "@/components/incoming-call-detector"

export default function Home() {
  const [riskScore, setRiskScore] = useState(0)
  const [riskLevel, setRiskLevel] = useState<"low" | "medium" | "high" | null>(null)
  const [events, setEvents] = useState<
    Array<{
      id: string
      timestamp: string
      message: string
      severity: "info" | "warning" | "critical"
    }>
  >([])

  const handleAnalyze = useCallback(
    async (data: {
      phoneNumber: string
      callFrequency: number
      smsCount: number
      uniqueContacts: number
      complaints: number
    }) => {
      // Simulate API call to backend
      try {
        const response = await fetch("/api/analyze-risk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })

        if (response.ok) {
          const result = await response.json()
          setRiskScore(result.riskScore)
          setRiskLevel(result.riskLevel)

          setEvents((prev) => [
            {
              id: Date.now().toString(),
              timestamp: new Date().toISOString(),
              message: `Risk analysis for ${data.phoneNumber}: ${result.riskLevel.toUpperCase()} risk (${result.riskScore}%)`,
              severity: result.riskLevel === "high" ? "critical" : result.riskLevel === "medium" ? "warning" : "info",
            },
            ...prev,
          ])
        }
      } catch (error) {
        console.error("Error analyzing risk:", error)
        setEvents((prev) => [
          {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            message: "Error performing risk analysis",
            severity: "critical",
          },
          ...prev,
        ])
      }
    },
    [],
  )

  const handleQuickCheck = useCallback(
    (phoneNumber: string, riskData: { riskScore: number; riskLevel: "low" | "medium" | "high" }) => {
      setEvents((prev) => [
        {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          message: `Incoming call from ${phoneNumber}: ${riskData.riskLevel.toUpperCase()} risk (${riskData.riskScore}%)`,
          severity: riskData.riskLevel === "high" ? "critical" : riskData.riskLevel === "medium" ? "warning" : "info",
        },
        ...prev,
      ])
    },
    [],
  )

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
                <AlertCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Fraud Risk Analyzer</h1>
                <p className="text-sm text-muted-foreground">Real-time phone communication analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-500" />
              <span className="text-sm font-medium text-muted-foreground">System Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Analyzer */}
          <div className="lg:col-span-2">
            <div className="grid gap-8">
              <Card className="border-border border-orange-500/30 bg-orange-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-600">
                    <Phone className="h-5 w-5" />
                    Incoming Call Detector
                  </CardTitle>
                  <CardDescription>Identify spam calls in real-time when phone rings</CardDescription>
                </CardHeader>
                <CardContent>
                  <IncomingCallDetector onQuickCheck={handleQuickCheck} />
                </CardContent>
              </Card>

              {/* Risk Analyzer */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Analyze Risk</CardTitle>
                  <CardDescription>Adjust communication patterns to assess fraud probability</CardDescription>
                </CardHeader>
                <CardContent>
                  <RiskAnalyzer onAnalyze={handleAnalyze} />
                </CardContent>
              </Card>

              {/* Recent Events */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Latest analysis and system events</CardDescription>
                </CardHeader>
                <CardContent>
                  <EventsList events={events} />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Risk Gauge */}
          <div>
            <Card className="border-border sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Current Risk</CardTitle>
                <CardDescription>Overall fraud probability assessment</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-6">
                <RiskGauge score={riskScore} level={riskLevel} />

                {riskLevel && (
                  <div className="w-full space-y-3">
                    <div className="rounded-lg border border-border bg-card/50 p-4">
                      <div className="flex items-start gap-3">
                        {riskLevel === "high" && (
                          <>
                            <AlertTriangle className="h-5 w-5 flex-shrink-0 text-red-500 mt-0.5" />
                            <div>
                              <p className="font-semibold text-red-600">High Risk</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Pattern indicates likely fraudulent activity
                              </p>
                            </div>
                          </>
                        )}
                        {riskLevel === "medium" && (
                          <>
                            <AlertCircle className="h-5 w-5 flex-shrink-0 text-amber-500 mt-0.5" />
                            <div>
                              <p className="font-semibold text-amber-600">Medium Risk</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Suspicious patterns detected, monitor closely
                              </p>
                            </div>
                          </>
                        )}
                        {riskLevel === "low" && (
                          <>
                            <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-500 mt-0.5" />
                            <div>
                              <p className="font-semibold text-emerald-600">Low Risk</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Normal communication patterns observed
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white">
                      Report Account
                    </Button>
                  </div>
                )}

                {!riskLevel && (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <AlertCircle className="h-12 w-12 text-muted-foreground/40 mb-3" />
                    <p className="text-sm text-muted-foreground">Run analysis to see risk assessment</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
