"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { ExerciseCamera } from "./exercise-camera"
import { ProgressDashboard } from "./progress-dashboard"
import { Play, Clock, Target, ArrowRight, Shield } from "lucide-react"

const exerciseCategories = [
  {
    id: "pelvic-floor",
    name: "Pelvic Floor",
    description: "Strengthen weakened pelvic floor muscles",
    icon: "🎯",
    color: "bg-primary/10 text-primary",
    exercises: [
      {
        id: "kegels",
        name: "Basic Kegels",
        description: "Squeeze and hold pelvic floor muscles",
        duration: "5 min",
        reps: 10,
        sets: 3,
        difficulty: "Beginner",
        instructions: [
          "Lie on your back with knees bent",
          "Imagine stopping the flow of urine",
          "Squeeze and hold for 5 seconds",
          "Relax for 5 seconds",
          "Repeat 10 times for 3 sets",
        ],
      },
      {
        id: "bridge-squeeze",
        name: "Bridge with Squeeze",
        description: "Combine bridge pose with pelvic floor engagement",
        duration: "8 min",
        reps: 8,
        sets: 3,
        difficulty: "Intermediate",
        instructions: [
          "Lie on your back, knees bent, feet flat",
          "Engage your pelvic floor",
          "Lift hips toward ceiling",
          "Hold for 3 seconds",
          "Lower slowly while maintaining engagement",
        ],
      },
    ],
  },
  {
    id: "diastasis-recti",
    name: "Diastasis Recti",
    description: "Heal abdominal separation safely",
    icon: "💪",
    color: "bg-chart-2/20 text-chart-2",
    exercises: [
      {
        id: "diaphragm-breathing",
        name: "Diaphragmatic Breathing",
        description: "Foundation exercise for core healing",
        duration: "5 min",
        reps: 10,
        sets: 2,
        difficulty: "Beginner",
        instructions: [
          "Lie on your back, knees bent",
          "Place hands on belly",
          "Inhale deeply, letting belly rise",
          "Exhale slowly, drawing belly inward",
          "Focus on the connection breath to core",
        ],
      },
      {
        id: "heel-slides",
        name: "Heel Slides",
        description: "Gentle core activation",
        duration: "6 min",
        reps: 10,
        sets: 2,
        difficulty: "Beginner",
        instructions: [
          "Lie on your back, knees bent",
          "Engage core by drawing belly button in",
          "Slowly slide one heel away",
          "Keep lower back pressed into floor",
          "Return to start, alternate legs",
        ],
      },
      {
        id: "dead-bug",
        name: "Modified Dead Bug",
        description: "Progressive core strengthening",
        duration: "8 min",
        reps: 8,
        sets: 3,
        difficulty: "Intermediate",
        instructions: [
          "Lie on back, legs in tabletop position",
          "Arms extended toward ceiling",
          "Engage core throughout",
          "Lower opposite arm and leg slowly",
          "Return to center, alternate sides",
        ],
      },
    ],
  },
  {
    id: "back-pain",
    name: "Back Pain Relief",
    description: "Exercises to alleviate postpartum back pain",
    icon: "🦴",
    color: "bg-chart-3/20 text-chart-3",
    exercises: [
      {
        id: "cat-cow",
        name: "Cat-Cow Stretch",
        description: "Gentle spine mobilization",
        duration: "4 min",
        reps: 10,
        sets: 2,
        difficulty: "Beginner",
        instructions: [
          "Start on hands and knees",
          "Inhale: arch back, look up (cow)",
          "Exhale: round spine, tuck chin (cat)",
          "Move slowly and mindfully",
          "Repeat 10 times",
        ],
      },
      {
        id: "child-pose",
        name: "Child's Pose",
        description: "Relaxing lower back stretch",
        duration: "3 min",
        reps: 1,
        sets: 3,
        difficulty: "Beginner",
        instructions: [
          "Kneel on floor, big toes touching",
          "Sit back on heels",
          "Fold forward, arms extended",
          "Rest forehead on floor",
          "Hold for 30-60 seconds",
        ],
      },
    ],
  },
  {
    id: "core-strength",
    name: "Core Strengthening",
    description: "Rebuild core strength safely",
    icon: "🔥",
    color: "bg-chart-4/20 text-chart-4",
    exercises: [
      {
        id: "bird-dog",
        name: "Bird Dog",
        description: "Core stability and balance",
        duration: "6 min",
        reps: 8,
        sets: 3,
        difficulty: "Intermediate",
        instructions: [
          "Start on hands and knees",
          "Engage core muscles",
          "Extend opposite arm and leg",
          "Keep back flat, hips level",
          "Hold 3 seconds, alternate",
        ],
      },
      {
        id: "plank-modified",
        name: "Modified Plank",
        description: "Build core endurance",
        duration: "5 min",
        reps: 3,
        sets: 3,
        difficulty: "Intermediate",
        instructions: [
          "Start on forearms and knees",
          "Engage core, maintain straight line",
          "Don't let hips sag or pike",
          "Hold for 20-30 seconds",
          "Rest and repeat",
        ],
      },
    ],
  },
  {
    id: "posture",
    name: "Posture Correction",
    description: "Improve posture affected by pregnancy",
    icon: "🧘",
    color: "bg-chart-5/20 text-chart-5",
    exercises: [
      {
        id: "shoulder-rolls",
        name: "Shoulder Rolls",
        description: "Release tension in shoulders",
        duration: "3 min",
        reps: 10,
        sets: 2,
        difficulty: "Beginner",
        instructions: [
          "Sit or stand tall",
          "Roll shoulders forward slowly",
          "Then up toward ears",
          "Back and down",
          "Reverse direction",
        ],
      },
      {
        id: "chest-opener",
        name: "Chest Opener Stretch",
        description: "Counteract nursing posture",
        duration: "4 min",
        reps: 3,
        sets: 2,
        difficulty: "Beginner",
        instructions: [
          "Stand in doorway",
          "Place forearms on frame",
          "Step forward gently",
          "Feel stretch across chest",
          "Hold 20-30 seconds",
        ],
      },
    ],
  },
]

const safetyChecklist = [
  "I have received clearance from my healthcare provider to exercise",
  "It has been at least 6 weeks since vaginal delivery (or 8+ weeks for C-section)",
  "I am not experiencing any unusual pain or bleeding",
  "I have not been diagnosed with complications that restrict exercise",
  "I will stop immediately if I feel pain, dizziness, or discomfort",
]

export function ExerciseTracker() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedExercise, setSelectedExercise] = useState<any | null>(null)
  const [showCamera, setShowCamera] = useState(false)
  const [safetyChecked, setSafetyChecked] = useState<boolean[]>(new Array(safetyChecklist.length).fill(false))
  const [showSafetyWarning, setShowSafetyWarning] = useState(true)

  const allSafetyChecked = safetyChecked.every(Boolean)
  const category = exerciseCategories.find((c) => c.id === selectedCategory)

  const handleSafetyCheck = (index: number) => {
    const newChecked = [...safetyChecked]
    newChecked[index] = !newChecked[index]
    setSafetyChecked(newChecked)
  }

  const handleStartExercise = (exercise: any) => {
    setSelectedExercise(exercise)
    setShowCamera(true)
  }

  if (showCamera && selectedExercise) {
    return (
      <ExerciseCamera
        exercise={selectedExercise}
        onClose={() => {
          setShowCamera(false)
          setSelectedExercise(null)
        }}
      />
    )
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <Tabs defaultValue="exercises" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="exercises">Exercises</TabsTrigger>
            <TabsTrigger value="progress">My Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="exercises" className="space-y-8">
            {/* Safety Disclaimer */}
            {showSafetyWarning && (
              <Alert className="border-chart-5/50 bg-chart-5/10">
                <Shield className="h-5 w-5 text-chart-5" />
                <AlertTitle>Safety First</AlertTitle>
                <AlertDescription>
                  <p className="mb-4">
                    Please complete this safety checklist before starting any exercises. Your health and safety are our
                    priority.
                  </p>
                  <div className="space-y-3">
                    {safetyChecklist.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Checkbox
                          id={`safety-${index}`}
                          checked={safetyChecked[index]}
                          onCheckedChange={() => handleSafetyCheck(index)}
                        />
                        <label htmlFor={`safety-${index}`} className="text-sm leading-relaxed cursor-pointer">
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>
                  {allSafetyChecked && (
                    <Button className="mt-4" onClick={() => setShowSafetyWarning(false)}>
                      Continue to Exercises
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </AlertDescription>
              </Alert>
            )}

            {/* Category Selection */}
            {!showSafetyWarning && !selectedCategory && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Choose Your Focus Area</h2>
                  <p className="text-muted-foreground mt-2">Select an area you'd like to work on today</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {exerciseCategories.map((cat) => (
                    <Card
                      key={cat.id}
                      className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      <CardContent className="p-6">
                        <div
                          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${cat.color} text-2xl`}
                        >
                          {cat.icon}
                        </div>
                        <h3 className="font-semibold text-card-foreground mb-1">{cat.name}</h3>
                        <p className="text-sm text-muted-foreground">{cat.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">{cat.exercises.length} exercises</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Exercise List */}
            {!showSafetyWarning && selectedCategory && category && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Button variant="ghost" className="mb-2 -ml-4" onClick={() => setSelectedCategory(null)}>
                      ← Back to Categories
                    </Button>
                    <h2 className="font-serif text-2xl font-bold text-foreground">{category.name}</h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  {category.exercises.map((exercise) => (
                    <Card key={exercise.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>{exercise.name}</CardTitle>
                            <CardDescription>{exercise.description}</CardDescription>
                          </div>
                          <Badge variant="secondary">{exercise.difficulty}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {exercise.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            {exercise.reps} reps × {exercise.sets} sets
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium mb-2 text-foreground">Instructions:</h4>
                          <ol className="text-sm text-muted-foreground space-y-1">
                            {exercise.instructions.map((step, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span className="text-primary font-medium">{idx + 1}.</span>
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>

                        <Button className="w-full gap-2" onClick={() => handleStartExercise(exercise)}>
                          <Play className="h-4 w-4" />
                          Start with Camera Tracking
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="progress">
            <ProgressDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
