"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Camera, CameraOff, RefreshCw, AlertTriangle, Heart, TrendingUp, Info } from "lucide-react"

type Emotion = "happy" | "sad" | "anxious" | "neutral" | "tired" | "stressed"

interface EmotionResult {
  emotion: Emotion
  confidence: number
  timestamp: Date
}

interface EmotionHistory {
  date: string
  emotions: { emotion: Emotion; count: number }[]
}

const emotionColors: Record<Emotion, string> = {
  happy: "bg-green-500",
  sad: "bg-blue-500",
  anxious: "bg-amber-500",
  neutral: "bg-gray-500",
  tired: "bg-purple-500",
  stressed: "bg-red-500",
}

const emotionDescriptions: Record<Emotion, string> = {
  happy: "You seem to be in good spirits! Keep nurturing these positive moments.",
  sad: "It's okay to feel sad. Consider talking to someone or trying a calming activity.",
  anxious: "You may be feeling anxious. Try some breathing exercises to help calm your mind.",
  neutral: "You appear calm and balanced. This is a good baseline emotional state.",
  tired: "Fatigue is common postpartum. Rest when you can and ask for help with baby care.",
  stressed: "High stress detected. Consider taking a break and practicing self-care.",
}

const ppdIndicators = [
  "Persistent sadness over multiple days",
  "Frequent anxiety readings",
  "Low energy combined with sadness",
  "Emotional patterns not improving over time",
]

export function EmotionRecognition() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentEmotion, setCurrentEmotion] = useState<EmotionResult | null>(null)
  const [emotionHistory, setEmotionHistory] = useState<EmotionResult[]>([])
  const [showPPDWarning, setShowPPDWarning] = useState(false)
  const [weeklyTrend, setWeeklyTrend] = useState<EmotionHistory[]>([])

  const analyzeEmotion = useCallback(() => {
    // Simulated emotion analysis - in production this would use a real ML model
    const emotions: Emotion[] = ["happy", "sad", "anxious", "neutral", "tired", "stressed"]
    const weights = [0.25, 0.15, 0.15, 0.25, 0.1, 0.1] // Weighted probabilities

    const random = Math.random()
    let cumulative = 0
    let selectedEmotion: Emotion = "neutral"

    for (let i = 0; i < emotions.length; i++) {
      cumulative += weights[i]
      if (random <= cumulative) {
        selectedEmotion = emotions[i]
        break
      }
    }

    const result: EmotionResult = {
      emotion: selectedEmotion,
      confidence: 0.7 + Math.random() * 0.25,
      timestamp: new Date(),
    }

    setCurrentEmotion(result)
    setEmotionHistory((prev) => {
      const updated = [...prev, result].slice(-20) // Keep last 20 readings

      // Check for PPD indicators
      const sadCount = updated.filter((e) => e.emotion === "sad").length
      const anxiousCount = updated.filter((e) => e.emotion === "anxious").length

      if (updated.length >= 10 && (sadCount >= 5 || anxiousCount >= 5)) {
        setShowPPDWarning(true)
      }

      return updated
    })
  }, [])

  const startCamera = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play()
          setIsActive(true)
          setIsLoading(false)
        }
      }
    } catch (err) {
      setError("Unable to access camera. Please ensure you've granted camera permissions.")
      setIsLoading(false)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsActive(false)
    setCurrentEmotion(null)
  }

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive) {
      interval = setInterval(analyzeEmotion, 3000) // Analyze every 3 seconds
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, analyzeEmotion])

  useEffect(() => {
    // Generate mock weekly trend data
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    const mockTrend: EmotionHistory[] = days.map((day) => ({
      date: day,
      emotions: [
        { emotion: "happy" as Emotion, count: Math.floor(Math.random() * 5) + 1 },
        { emotion: "neutral" as Emotion, count: Math.floor(Math.random() * 4) + 1 },
        { emotion: "sad" as Emotion, count: Math.floor(Math.random() * 3) },
        { emotion: "anxious" as Emotion, count: Math.floor(Math.random() * 2) },
      ],
    }))
    setWeeklyTrend(mockTrend)

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const getEmotionStats = () => {
    const stats: Record<Emotion, number> = {
      happy: 0,
      sad: 0,
      anxious: 0,
      neutral: 0,
      tired: 0,
      stressed: 0,
    }
    emotionHistory.forEach((e) => stats[e.emotion]++)
    return stats
  }

  const stats = getEmotionStats()
  const totalReadings = emotionHistory.length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Emotion Recognition</h2>
        <p className="text-muted-foreground">
          Use your camera to track emotional patterns over time. This can help identify early signs of postpartum mood
          changes.
        </p>
      </div>

      {showPPDWarning && (
        <Alert className="border-destructive/50 bg-destructive/10">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <AlertTitle>Emotional Pattern Notice</AlertTitle>
          <AlertDescription>
            We've noticed some patterns in your emotional readings that may indicate you're struggling. This is not a
            diagnosis, but we encourage you to speak with a healthcare provider or use our self-assessment tool for a
            more comprehensive check-in.
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="destructive">
                Take Self-Assessment
              </Button>
              <Button size="sm" variant="outline" onClick={() => setShowPPDWarning(false)}>
                Dismiss
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Camera View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-primary" />
              Live Analysis
            </CardTitle>
            <CardDescription>Position your face in the frame for emotion detection</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${isActive ? "block" : "hidden"}`}
              />
              <canvas ref={canvasRef} className="hidden" />

              {!isActive && !isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <CameraOff className="h-12 w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground text-sm">Camera is off</p>
                </div>
              )}

              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <RefreshCw className="h-8 w-8 text-primary animate-spin" />
                </div>
              )}

              {isActive && currentEmotion && (
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-background/90 backdrop-blur rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${emotionColors[currentEmotion.emotion]} text-white`}>
                        {currentEmotion.emotion.charAt(0).toUpperCase() + currentEmotion.emotion.slice(1)}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(currentEmotion.confidence * 100)}% confidence
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{emotionDescriptions[currentEmotion.emotion]}</p>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex gap-3">
              {!isActive ? (
                <Button onClick={startCamera} disabled={isLoading} className="flex-1">
                  <Camera className="mr-2 h-4 w-4" />
                  Start Analysis
                </Button>
              ) : (
                <Button onClick={stopCamera} variant="outline" className="flex-1 bg-transparent">
                  <CameraOff className="mr-2 h-4 w-4" />
                  Stop
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Session Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Session Summary
            </CardTitle>
            <CardDescription>Emotional distribution from this session ({totalReadings} readings)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {totalReadings > 0 ? (
              <div className="space-y-3">
                {Object.entries(stats)
                  .filter(([_, count]) => count > 0)
                  .sort((a, b) => b[1] - a[1])
                  .map(([emotion, count]) => (
                    <div key={emotion} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="capitalize text-foreground">{emotion}</span>
                        <span className="text-muted-foreground">{Math.round((count / totalReadings) * 100)}%</span>
                      </div>
                      <Progress value={(count / totalReadings) * 100} className="h-2" />
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Heart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Start a session to see your emotional summary</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Weekly Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Emotional Trend</CardTitle>
          <CardDescription>Your emotional patterns over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {weeklyTrend.map((day, idx) => {
              const total = day.emotions.reduce((sum, e) => sum + e.count, 0)
              const dominant = day.emotions.sort((a, b) => b.count - a.count)[0]

              return (
                <div key={idx} className="text-center">
                  <div
                    className={`h-16 rounded-lg mb-2 flex items-end justify-center ${
                      dominant ? `${emotionColors[dominant.emotion]}/20` : "bg-muted"
                    }`}
                  >
                    <div
                      className={`w-full rounded-lg ${emotionColors[dominant?.emotion || "neutral"]}`}
                      style={{ height: `${Math.min(100, total * 10)}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{day.date}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* PPD Indicators Info */}
      <Card className="bg-accent/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Info className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-2">What We Look For</h4>
              <p className="text-sm text-muted-foreground mb-3">
                While this tool cannot diagnose any condition, we monitor for patterns that may indicate you need
                additional support:
              </p>
              <ul className="grid gap-2 md:grid-cols-2">
                {ppdIndicators.map((indicator, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                    {indicator}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
