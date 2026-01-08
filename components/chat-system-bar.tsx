"use client"

import { Input } from "@/components/ui/input"

interface ChatSystemBarProps {
  status: { time: string; battery: number; signal: number }
  onStatusChange: (status: { time: string; battery: number; signal: number }) => void
}

export default function ChatSystemBar({ status, onStatusChange }: ChatSystemBarProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Time</label>
        <Input
          type="text"
          value={status.time}
          onChange={(e) => onStatusChange({ ...status, time: e.target.value })}
          placeholder="10:30"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Battery {status.battery}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={status.battery}
          onChange={(e) => onStatusChange({ ...status, battery: Number.parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Signal Strength ({status.signal}/5)</label>
        <input
          type="range"
          min="0"
          max="5"
          value={status.signal}
          onChange={(e) => onStatusChange({ ...status, signal: Number.parseInt(e.target.value) })}
          className="w-full"
        />
      </div>
    </div>
  )
}
