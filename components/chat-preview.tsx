"use client"

interface Message {
  id: string
  sender: "user" | "other"
  text: string
  time: string
}

interface ChatPreviewProps {
  theme: "messenger" | "whatsapp" | "instagram" | "facebook"
  messages: Message[]
  systemStatus: { time: string; battery: number; signal: number }
  onDeleteMessage: (id: string) => void
}

export default function ChatPreview({ theme, messages, systemStatus, onDeleteMessage }: ChatPreviewProps) {
  const getThemeStyles = () => {
    switch (theme) {
      case "messenger":
        return {
          bg: "bg-white",
          userBg: "bg-blue-500",
          userText: "text-white",
          otherBg: "bg-gray-200",
          otherText: "text-gray-900",
          header: "bg-white border-b",
          headerText: "text-gray-900",
        }
      case "whatsapp":
        return {
          bg: "bg-green-50",
          userBg: "bg-green-500",
          userText: "text-white",
          otherBg: "bg-white",
          otherText: "text-gray-900",
          header: "bg-green-600",
          headerText: "text-white",
        }
      case "instagram":
        return {
          bg: "bg-gray-50",
          userBg: "bg-pink-500",
          userText: "text-white",
          otherBg: "bg-gray-300",
          otherText: "text-gray-900",
          header: "bg-white border-b",
          headerText: "text-gray-900",
        }
      case "facebook":
        return {
          bg: "bg-gray-100",
          userBg: "bg-blue-600",
          userText: "text-white",
          otherBg: "bg-gray-300",
          otherText: "text-gray-900",
          header: "bg-blue-600",
          headerText: "text-white",
        }
    }
  }

  const styles = getThemeStyles()

  return (
    <div
      id="chat-preview"
      className={`${styles.bg} rounded-lg shadow-xl overflow-hidden flex flex-col h-full max-h-96 md:max-h-screen`}
    >
      {/* Header */}
      <div className={`${styles.header} p-4 flex items-center justify-between`}>
        <div>
          <h3 className={`${styles.headerText} font-semibold`}>
            {theme === "messenger" && "John Doe"}
            {theme === "whatsapp" && "John Doe"}
            {theme === "instagram" && "john_doe"}
            {theme === "facebook" && "John Doe"}
          </h3>
          <p className={`${styles.headerText} text-xs opacity-75`}>Active now</p>
        </div>
        <div className="flex gap-2">
          <span className={`${styles.headerText} text-xs opacity-75`}>{systemStatus.time}</span>
        </div>
      </div>

      {/* System Status Bar */}
      <div className={`${styles.headerText} bg-gray-50 px-4 py-2 text-xs flex justify-between items-center border-b`}>
        <span>{systemStatus.time}</span>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`w-1 h-2 ${i < systemStatus.signal ? "bg-gray-900" : "bg-gray-300"}`} />
          ))}
        </div>
        <span>🔋 {systemStatus.battery}%</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <p className="text-gray-400 text-center text-sm py-8">No messages yet. Add one to get started!</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} group`}>
              <div
                className={`max-w-xs px-3 py-2 rounded-lg ${
                  msg.sender === "user"
                    ? `${styles.userBg} ${styles.userText}`
                    : `${styles.otherBg} ${styles.otherText}`
                }`}
              >
                <p className="text-sm break-words">{msg.text}</p>
                <p className="text-xs opacity-70 mt-1">{msg.time}</p>
              </div>
              <button
                onClick={() => onDeleteMessage(msg.id)}
                className="ml-2 opacity-0 group-hover:opacity-100 text-red-500 text-xs hover:text-red-700"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Input Bar */}
      <div className={`${theme === "whatsapp" ? "bg-gray-100" : "bg-white"} border-t p-3`}>
        <div className="flex gap-2 items-center">
          <span className="text-gray-400 text-lg">+</span>
          <input type="text" placeholder="Aa" className="flex-1 outline-none text-sm" disabled />
          <span className="text-gray-400 text-lg">😊</span>
        </div>
      </div>
    </div>
  )
}
