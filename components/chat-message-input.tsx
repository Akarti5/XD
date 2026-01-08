"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ChatMessageInputProps {
  onAddMessage: (text: string, sender: "user" | "other") => void
}

export default function ChatMessageInput({ onAddMessage }: ChatMessageInputProps) {
  const [text, setText] = useState("")
  const [sender, setSender] = useState<"user" | "other">("user")

  const handleAdd = () => {
    if (text.trim()) {
      onAddMessage(text, sender)
      setText("")
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button
          variant={sender === "user" ? "default" : "outline"}
          className="flex-1"
          onClick={() => setSender("user")}
        >
          You
        </Button>
        <Button
          variant={sender === "other" ? "default" : "outline"}
          className="flex-1"
          onClick={() => setSender("other")}
        >
          Other
        </Button>
      </div>

      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAdd()}
        />
        <Button onClick={handleAdd}>Add</Button>
      </div>
    </div>
  )
}
