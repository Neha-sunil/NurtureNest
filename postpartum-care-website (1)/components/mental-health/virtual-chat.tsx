"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, Send, User, Heart, Sparkles, RefreshCw } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const quickPrompts = [
  "I'm feeling overwhelmed today",
  "I can't stop worrying about my baby",
  "I'm having trouble sleeping",
  "I feel disconnected from my baby",
  "I need some encouragement",
]

const empathyResponses: Record<string, string[]> = {
  overwhelmed: [
    "I hear you, and feeling overwhelmed is so common in the postpartum period. Your feelings are completely valid. Would you like to talk about what's weighing on you the most right now?",
    "It's okay to feel overwhelmed - you're doing so much. Remember, you don't have to do everything perfectly. What's one small thing you could let go of today?",
  ],
  worried: [
    "Worrying about your baby shows how much you care. It's natural to feel anxious, especially as a new mother. Can you tell me more about what's on your mind?",
    "Those worries come from a place of love. Let's work through them together. Sometimes naming our fears can help reduce their power over us.",
  ],
  sleep: [
    "Sleep deprivation is one of the hardest parts of new motherhood. It affects everything - mood, patience, even how we bond with our babies. Have you been able to rest when your baby sleeps?",
    "Lack of sleep can make everything feel harder. Your body and mind need rest to heal. Is there someone who could help with night feedings so you could get a longer stretch?",
  ],
  disconnected: [
    "Not feeling an instant bond doesn't mean anything is wrong with you as a mother. Bonding can take time, and that's completely normal. Please be gentle with yourself.",
    "Many mothers experience this, though it's rarely talked about. The connection will come. In the meantime, small moments - skin-to-skin contact, talking to your baby - can help.",
  ],
  encouragement: [
    "You are doing an amazing job. I know it doesn't always feel that way, but the fact that you're here, seeking support, shows incredible strength. Your baby is lucky to have you.",
    "Remember: you are exactly the mother your baby needs. Not a perfect mother - those don't exist - but a real, loving, trying-your-best mother. That's more than enough.",
  ],
  default: [
    "Thank you for sharing that with me. I'm here to listen and support you. Would you like to tell me more about how you're feeling?",
    "I appreciate you opening up. Your feelings matter, and I want to help however I can. What would feel most supportive right now?",
  ],
}

function getResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes("overwhelm") || lowerMessage.includes("too much") || lowerMessage.includes("can't cope")) {
    return empathyResponses.overwhelmed[Math.floor(Math.random() * empathyResponses.overwhelmed.length)]
  }
  if (lowerMessage.includes("worr") || lowerMessage.includes("anxious") || lowerMessage.includes("scared")) {
    return empathyResponses.worried[Math.floor(Math.random() * empathyResponses.worried.length)]
  }
  if (lowerMessage.includes("sleep") || lowerMessage.includes("tired") || lowerMessage.includes("exhausted")) {
    return empathyResponses.sleep[Math.floor(Math.random() * empathyResponses.sleep.length)]
  }
  if (lowerMessage.includes("disconnect") || lowerMessage.includes("bond") || lowerMessage.includes("don't feel")) {
    return empathyResponses.disconnected[Math.floor(Math.random() * empathyResponses.disconnected.length)]
  }
  if (
    lowerMessage.includes("encourag") ||
    lowerMessage.includes("help me feel") ||
    lowerMessage.includes("need support")
  ) {
    return empathyResponses.encouragement[Math.floor(Math.random() * empathyResponses.encouragement.length)]
  }

  return empathyResponses.default[Math.floor(Math.random() * empathyResponses.default.length)]
}

export function VirtualChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello, I'm here to listen and support you on your motherhood journey. This is a safe space to share how you're feeling. What's on your mind today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1500))

    const response = getResponse(messageText)

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Virtual Support Chat</h2>
        <p className="text-muted-foreground">
          A compassionate AI companion to listen and support you. While not a replacement for professional help, this
          chat can offer comfort and understanding.
        </p>
      </div>

      <Card className="h-[600px] flex flex-col">
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 bg-primary/10">
              <AvatarFallback>
                <Heart className="h-5 w-5 text-primary" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">Supportive Companion</CardTitle>
              <CardDescription className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Always here for you
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                <Avatar className={`h-8 w-8 shrink-0 ${message.role === "assistant" ? "bg-primary/10" : "bg-muted"}`}>
                  <AvatarFallback>
                    {message.role === "assistant" ? (
                      <Bot className="h-4 w-4 text-primary" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`rounded-2xl px-4 py-3 max-w-[80%] ${
                    message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <span
                    className={`text-xs mt-1 block ${
                      message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 bg-primary/10">
                  <AvatarFallback>
                    <Bot className="h-4 w-4 text-primary" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span
                      className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t space-y-3">
          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-2">
            {quickPrompts.slice(0, 3).map((prompt, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                className="text-xs bg-transparent"
                onClick={() => handleSend(prompt)}
                disabled={isTyping}
              >
                <Sparkles className="h-3 w-3 mr-1" />
                {prompt}
              </Button>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              disabled={isTyping}
              className="flex-1"
            />
            <Button onClick={() => handleSend()} disabled={!input.trim() || isTyping}>
              {isTyping ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </Card>

      <Card className="bg-accent/30">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Important:</strong> This AI companion provides emotional support but is
            not a substitute for professional mental health care. If you're experiencing severe symptoms or thoughts of
            self-harm, please contact a crisis helpline (988) or your healthcare provider immediately.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
