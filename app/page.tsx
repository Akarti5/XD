"use client"

import { useState } from "react"
import ChatThemeSelector from "@/components/chat-theme-selector"
import ChatSystemBar from "@/components/chat-system-bar"
import ChatMessageInput from "@/components/chat-message-input"
import ChatPreview from "@/components/chat-preview"
import { Button } from "@/components/ui/button"
import html2canvas from "html2canvas"

export default function Home() {
  const [theme, setTheme] = useState<"messenger" | "whatsapp" | "instagram" | "facebook">("messenger")
  const [messages, setMessages] = useState<Array<{ id: string; sender: "user" | "other"; text: string; time: string }>>(
    [
      { id: "1", sender: "other", text: "Hey! How are you?", time: "10:30 AM" },
      { id: "2", sender: "user", text: "I'm doing great!", time: "10:31 AM" },
    ],
  )
  const [systemStatus, setSystemStatus] = useState({ time: "10:32", battery: 85, signal: 3 })

  const addMessage = (text: string, sender: "user" | "other") => {
    const now = new Date()
    const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
    setMessages([...messages, { id: String(messages.length + 1), sender, text, time }])
  }

  const deleteMessage = (id: string) => {
    setMessages(messages.filter((m) => m.id !== id))
  }

  const exportAsImage = async () => {
    const element = document.getElementById("chat-preview")
    if (element) {
      const canvas = await html2canvas(element, { backgroundColor: "#ffffff" })
      const link = document.createElement("a")
      link.href = canvas.toDataURL()
      link.download = `fake-chat-${theme}.png`
      link.click()
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Fake Chat Generator</h1>
        <p className="text-gray-600 mb-8">Create realistic-looking fake chat messages from your favorite platforms</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Control Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-3">Theme</h2>
                <ChatThemeSelector theme={theme} onThemeChange={setTheme} />
              </div>

              <div>
                <h2 className="text-lg font-semibold mb-3">System Status</h2>
                <ChatSystemBar status={systemStatus} onStatusChange={setSystemStatus} />
              </div>

              <div>
                <h2 className="text-lg font-semibold mb-3">Add Message</h2>
                <ChatMessageInput onAddMessage={addMessage} />
              </div>

              <div className="pt-4 space-y-2">
                <Button onClick={exportAsImage} className="w-full">
                  Export as PNG
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => {
                    setMessages([])
                  }}
                >
                  Clear All Messages
                </Button>
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-2">
            <ChatPreview
              theme={theme}
              messages={messages}
              systemStatus={systemStatus}
              onDeleteMessage={deleteMessage}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
