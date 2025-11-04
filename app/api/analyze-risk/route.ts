import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Weights for each factor in fraud detection
    const weights = {
      callFrequency: 0.2,
      smsCount: 0.25,
      uniqueContacts: -0.15, // More unique contacts is actually lower risk
      complaints: 0.4, // Complaints heavily influence risk
    }

    // Normalize inputs (0-10 scale to 0-1)
    const normalized = {
      callFrequency: data.callFrequency / 10,
      smsCount: data.smsCount / 10,
      uniqueContacts: Math.max(0, 1 - data.uniqueContacts / 10), // Inverse: more contacts = lower risk
      complaints: data.complaints / 10,
    }

    // Calculate weighted risk score
    let riskScore =
      normalized.callFrequency * weights.callFrequency +
      normalized.smsCount * weights.smsCount +
      normalized.uniqueContacts * weights.uniqueContacts +
      normalized.complaints * weights.complaints

    // Add some variation based on patterns
    if (data.complaints >= 3) {
      riskScore = Math.min(100, riskScore * 1.5) // High complaints spike risk
    }

    if (data.callFrequency >= 8 && data.smsCount >= 8) {
      riskScore = Math.min(100, riskScore * 1.3) // High activity pattern
    }

    // Clamp score to 0-100
    riskScore = Math.max(0, Math.min(100, riskScore * 100))

    // Determine risk level
    let riskLevel: "low" | "medium" | "high"
    if (riskScore >= 70) {
      riskLevel = "high"
    } else if (riskScore >= 40) {
      riskLevel = "medium"
    } else {
      riskLevel = "low"
    }

    return NextResponse.json({
      phoneNumber: data.phoneNumber,
      riskScore: Math.round(riskScore),
      riskLevel,
      timestamp: new Date().toISOString(),
      factors: {
        callFrequency: data.callFrequency,
        smsCount: data.smsCount,
        uniqueContacts: data.uniqueContacts,
        complaints: data.complaints,
      },
    })
  } catch (error) {
    console.error("Error analyzing risk:", error)
    return NextResponse.json({ error: "Failed to analyze risk" }, { status: 500 })
  }
}
