"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Wind, Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react"

const exercises = [
  {
    id: "box-breathing",
    name: "Box Breathing",
    description: "A calming technique used by Navy SEALs to reduce stress and anxiety",
    duration: "4 minutes",
    steps: [
      { action: "Inhale", duration: 4 },
      { action: "Hold", duration: 4 },
      { action: "Exhale", duration: 4 },
      { action: "Hold", duration: 4 },
    ],
    benefits: ["Reduces stress", "Calms nervous system", "Improves focus"],
  },
  {
    id: "4-7-8",
    name: "4-7-8 Breathing",
    description: "Dr. Andrew Weil's relaxation technique for reducing anxiety and aiding sleep",
    duration: "3 minutes",
    steps: [
      { action: "Inhale", duration: 4 },
      { action: "Hold", duration: 7 },
      { action: "Exhale", duration: 8 },
    ],
    benefits: ["Promotes sleep", "Reduces anxiety", "Helps with panic"],
  },
  {
    id: "diaphragmatic",
    name: "Belly Breathing",
    description: "Deep breathing that engages the diaphragm for full relaxation",
    duration: "5 minutes",
    steps: [
      { action: "Inhale deeply", duration: 5 },
      { action: "Exhale slowly", duration: 5 },
    ],
    benefits: ["Activates relaxation response", "Lowers heart rate", "Reduces cortisol"],
  },
]

export function BreathingExercises() {
  const [selectedExercise, setSelectedExercise] = useState<(typeof exercises)[0] | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [countdown, setCountdown] = useState(0)
  const [cycles, setCycles] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isActive && !isPaused && selectedExercise) {
      intervalRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Move to next step
            const nextStep = (currentStep + 1) % selectedExercise.steps.length
            setCurrentStep(nextStep)

            // Count cycles
            if (nextStep === 0) {
              setCycles((c) => c + 1)
            }

            return selectedExercise.steps[nextStep].duration
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, isPaused, currentStep, selectedExercise])

  const handleStart = (exercise: (typeof exercises)[0]) => {
    setSelectedExercise(exercise)
    setCurrentStep(0)
    setCountdown(exercise.steps[0].duration)
    setCycles(0)
    setIsActive(true)
    setIsPaused(false)
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
  }

  const handleStop = () => {
    setIsActive(false)
    setIsPaused(false)
    setCurrentStep(0)
    setCountdown(0)
    setCycles(0)
    setSelectedExercise(null)
  }

  const getCircleProgress = () => {
    if (!selectedExercise) return 0
    const stepDuration = selectedExercise.steps[currentStep].duration
    return ((stepDuration - countdown) / stepDuration) * 100
  }

  if (isActive && selectedExercise) {
    const step = selectedExercise.steps[currentStep]
    const progress = getCircleProgress()

    return (
      <Card className="max-w-lg mx-auto">
        <CardHeader className="text-center">
          <CardTitle>{selectedExercise.name}</CardTitle>
          <CardDescription>Cycle {cycles + 1}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Breathing Circle */}
          <div className="relative flex items-center justify-center">
            <svg className="w-64 h-64 transform -rotate-90">
              <circle cx="128" cy="128" r="120" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-bold text-foreground">{countdown}</span>
              <span className="text-lg text-primary font-medium">{step.action}</span>
            </div>
          </div>

          {/* Steps Indicator */}
          <div className="flex justify-center gap-2">
            {selectedExercise.steps.map((s, idx) => (
              <div
                key={idx}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  idx === currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {s.action}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <Button variant="outline" size="icon" onClick={() => setSoundEnabled(!soundEnabled)}>
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
            <Button onClick={handlePause} size="lg">
              {isPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
            </Button>
            <Button variant="outline" size="icon" onClick={handleStop}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            {isPaused ? "Paused - Click play to continue" : "Focus on your breath and follow the rhythm"}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Breathing & Mindfulness</h2>
        <p className="text-muted-foreground">
          These calming techniques can help reduce anxiety, promote relaxation, and give you a moment of peace.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {exercises.map((exercise) => (
          <Card key={exercise.id} className="flex flex-col">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3">
                <Wind className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">{exercise.name}</CardTitle>
              <CardDescription>{exercise.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Pattern:</p>
                <div className="flex flex-wrap gap-2">
                  {exercise.steps.map((step, idx) => (
                    <Badge key={idx} variant="secondary">
                      {step.action}: {step.duration}s
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Benefits:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {exercise.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <Button className="mt-auto w-full" onClick={() => handleStart(exercise)}>
                <Play className="mr-2 h-4 w-4" />
                Start ({exercise.duration})
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-6">
          <h3 className="font-semibold text-foreground mb-3">Tips for Practice</h3>
          <ul className="grid gap-3 md:grid-cols-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
              Find a quiet, comfortable place where you won't be disturbed
            </li>
            <li className="flex items-start gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
              Start with just 2-3 minutes if you're new to breathing exercises
            </li>
            <li className="flex items-start gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
              Practice during nap times or when baby is settled
            </li>
            <li className="flex items-start gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
              If you feel dizzy, return to normal breathing
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
