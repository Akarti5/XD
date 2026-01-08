"use client"

import { Button } from "@/components/ui/button"

interface ChatThemeSelectorProps {
  theme: "messenger" | "whatsapp" | "instagram" | "facebook"
  onThemeChange: (theme: "messenger" | "whatsapp" | "instagram" | "facebook") => void
}

export default function ChatThemeSelector({ theme, onThemeChange }: ChatThemeSelectorProps) {
  const themes = [
    { id: "messenger", label: "Messenger", color: "bg-blue-500" },
    { id: "whatsapp", label: "WhatsApp", color: "bg-green-500" },
    { id: "instagram", label: "Instagram DM", color: "bg-pink-500" },
    { id: "facebook", label: "Facebook", color: "bg-blue-600" },
  ] as const

  return (
    <div className="space-y-2">
      {themes.map((t) => (
        <Button
          key={t.id}
          variant={theme === t.id ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => onThemeChange(t.id)}
        >
          <div className={`w-3 h-3 rounded-full ${t.color} mr-2`} />
          {t.label}
        </Button>
      ))}
    </div>
  )
}
