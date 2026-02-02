"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ClipboardList, ArrowRight, ArrowLeft, AlertTriangle, CheckCircle2, Info } from "lucide-react"

const questions = [
  {
    id: 1,
    text: "Over the past 2 weeks, how often have you felt down, depressed, or hopeless?",
    category: "depression",
  },
  {
    id: 2,
    text: "How often have you had little interest or pleasure in doing things you usually enjoy?",
    category: "depression",
  },
  {
    id: 3,
    text: "How often have you felt nervous, anxious, or on edge?",
    category: "anxiety",
  },
  {
    id: 4,
    text: "How often have you had trouble relaxing or felt you couldn't stop worrying?",
    category: "anxiety",
  },
  {
    id: 5,
    text: "How often have you had trouble sleeping, even when your baby is asleep?",
    category: "general",
  },
  {
    id: 6,
    text: "How often have you felt unable to bond with or enjoy time with your baby?",
    category: "bonding",
  },
  {
    id: 7,
    text: "How often have you had thoughts of harming yourself or your baby?",
    category: "crisis",
  },
  {
    id: 8,
    text: "How often have you felt overwhelmed or unable to cope with daily tasks?",
    category: "coping",
  },
  {
    id: 9,
    text: "How often have you cried unexpectedly or felt emotionally fragile?",
    category: "emotional",
  },
  {
    id: 10,
    text: "How often have you withdrawn from friends, family, or social activities?",
    category: "social",
  },
]

const options = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
]

export function SelfAssessment() {
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: number }>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: Number.parseInt(value) })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleReset = () => {
    setStarted(false)
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
  }

  const calculateScore = () => {
    return Object.values(answers).reduce((sum, val) => sum + val, 0)
  }

  const getResultsInterpretation = () => {
    const score = calculateScore()
    const hasCrisisAnswer = answers[7] >= 1 // Question about harming thoughts

    if (hasCrisisAnswer) {
      return {
        level: "urgent",
        title: "Please Reach Out Now",
        message:
          "Your responses indicate you may be having thoughts of harm. This is a sign you need immediate support. Please contact a crisis helpline or your healthcare provider right away. You are not alone, and help is available.",
        color: "destructive",
      }
    }

    if (score >= 20) {
      return {
        level: "high",
        title: "Consider Seeking Support",
        message:
          "Your responses suggest you may be experiencing significant symptoms. We strongly encourage you to speak with your healthcare provider or a mental health professional. Treatment is highly effective, and you deserve support.",
        color: "destructive",
      }
    }

    if (score >= 10) {
      return {
        level: "moderate",
        title: "Monitor Your Symptoms",
        message:
          "Your responses indicate you may be experiencing some challenges. It would be helpful to discuss these feelings with your healthcare provider or a trusted person. Continue to prioritize self-care and monitor how you're feeling.",
        color: "warning",
      }
    }

    return {
      level: "low",
      title: "Continue Your Self-Care",
      message:
        "Your responses suggest you're managing well. Continue practicing self-care, staying connected with your support system, and being kind to yourself during this transition. If things change, don't hesitate to seek support.",
      color: "success",
    }
  }

  if (!started) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
            <ClipboardList className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Emotional Wellness Check-In</CardTitle>
          <CardDescription className="text-base">
            This brief questionnaire can help you reflect on how you're feeling. It's not a diagnosis—only a healthcare
            provider can diagnose—but it can help you understand when to seek support.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Important Note</AlertTitle>
            <AlertDescription>
              This assessment is based on validated screening tools but is not a substitute for professional evaluation.
              Your answers are private and not stored.
            </AlertDescription>
          </Alert>
          <Button className="w-full" size="lg" onClick={() => setStarted(true)}>
            Begin Assessment
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (showResults) {
    const result = getResultsInterpretation()
    const score = calculateScore()

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Your Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div
              className={`inline-flex h-20 w-20 items-center justify-center rounded-full mb-4 ${
                result.level === "urgent" || result.level === "high"
                  ? "bg-destructive/10"
                  : result.level === "moderate"
                    ? "bg-chart-5/20"
                    : "bg-primary/10"
              }`}
            >
              {result.level === "low" ? (
                <CheckCircle2 className="h-10 w-10 text-primary" />
              ) : (
                <AlertTriangle
                  className={`h-10 w-10 ${
                    result.level === "urgent" || result.level === "high" ? "text-destructive" : "text-chart-5"
                  }`}
                />
              )}
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">{result.title}</h3>
            <p className="text-muted-foreground mb-4">Score: {score} out of 30</p>
          </div>

          <Alert
            className={
              result.level === "urgent" || result.level === "high"
                ? "border-destructive/50 bg-destructive/10"
                : result.level === "moderate"
                  ? "border-chart-5/50 bg-chart-5/10"
                  : "border-primary/50 bg-primary/10"
            }
          >
            <AlertDescription className="text-foreground">{result.message}</AlertDescription>
          </Alert>

          {(result.level === "urgent" || result.level === "high") && (
            <div className="space-y-3">
              <p className="font-medium text-foreground">Immediate Resources:</p>
              <div className="flex flex-col gap-2">
                <Button variant="destructive" className="w-full">
                  Call Crisis Line: 988
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Text HOME to 741741
                </Button>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <Button variant="outline" onClick={handleReset} className="flex-1 bg-transparent">
              Take Again
            </Button>
            <Button className="flex-1">Find Support Resources</Button>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            This screening is adapted from the Edinburgh Postnatal Depression Scale and PHQ-9. It is for informational
            purposes only and does not constitute medical advice.
          </p>
        </CardContent>
      </Card>
    )
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const question = questions[currentQuestion]
  const currentAnswer = answers[question.id]

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <h3 className="text-lg font-medium text-foreground leading-relaxed">{question.text}</h3>

        <RadioGroup value={currentAnswer?.toString()} onValueChange={handleAnswer} className="space-y-3">
          {options.map((option) => (
            <div key={option.value} className="flex items-center space-x-3">
              <RadioGroupItem value={option.value.toString()} id={`option-${option.value}`} />
              <Label htmlFor={`option-${option.value}`} className="flex-1 cursor-pointer text-foreground">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentQuestion === 0}
            className="flex-1 bg-transparent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={handleNext} disabled={currentAnswer === undefined} className="flex-1">
            {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
