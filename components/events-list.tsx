"use client"

import { AlertCircle, AlertTriangle, Info } from "lucide-react"

interface Event {
  id: string
  timestamp: string
  message: string
  severity: "info" | "warning" | "critical"
}

interface EventsListProps {
  events: Event[]
}

export default function EventsList({ events }: EventsListProps) {
  const getIcon = (severity: string) => {
    if (severity === "critical") return <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0" />
    if (severity === "warning") return <AlertCircle className="h-4 w-4 text-amber-500 flex-shrink-0" />
    return <Info className="h-4 w-4 text-blue-500 flex-shrink-0" />
  }

  const getSeverityColor = (severity: string) => {
    if (severity === "critical") return "border-l-red-500 bg-red-50 dark:bg-red-950/30"
    if (severity === "warning") return "border-l-amber-500 bg-amber-50 dark:bg-amber-950/30"
    return "border-l-blue-500 bg-blue-50 dark:bg-blue-950/30"
  }

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground/40 mb-3" />
        <p className="text-sm text-muted-foreground">No events yet. Run an analysis to get started.</p>
      </div>
    )
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {events.map((event) => (
        <div key={event.id} className={`flex gap-3 rounded-lg border-l-4 p-3 ${getSeverityColor(event.severity)}`}>
          <div className="flex-shrink-0 mt-0.5">{getIcon(event.severity)}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground break-words">{event.message}</p>
            <p className="text-xs text-muted-foreground mt-1">{new Date(event.timestamp).toLocaleTimeString()}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
