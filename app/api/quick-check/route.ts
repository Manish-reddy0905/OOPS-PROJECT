import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { phoneNumber } = await req.json()

    if (!phoneNumber) {
      return NextResponse.json({ error: "Phone number required" }, { status: 400 })
    }

    // Hash the phone number to get a consistent "risk" value
    const hash = phoneNumber.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
    const riskScore = (hash % 100) + 1

    let riskLevel: "low" | "medium" | "high"
    if (riskScore > 70) {
      riskLevel = "high"
    } else if (riskScore > 40) {
      riskLevel = "medium"
    } else {
      riskLevel = "low"
    }

    return NextResponse.json({
      phoneNumber,
      riskScore,
      riskLevel,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Quick check error:", error)
    return NextResponse.json({ error: "Quick check failed" }, { status: 500 })
  }
}
