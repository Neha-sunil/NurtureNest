"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Heart,
  Smile,
  Frown,
  Meh,
  Sun,
  Coffee,
  Sparkles,
  Calendar,
  CheckCircle2,
  Flower2,
  Cloud,
} from "lucide-react"

interface JournalEntry {
  id: string
  date: Date
  mood: number
  gratitude: string[]
  reflection: string
  tags: string[]
}

interface MindfulnessActivity {
  id: string
  name: string
  duration: string
  description: string
  category: "meditation" | "grounding" | "gratitude" | "movement"
  icon: typeof Sun
  steps: string[]
}

const mindfulnessActivities: MindfulnessActivity[] = [
  {
    id: "5-4-3-2-1",
    name: "5-4-3-2-1 Grounding",
    duration: "5 min",
    description: "A sensory awareness technique to bring you back to the present moment",
    category: "grounding",
    icon: Flower2,
    steps: [
      "Name 5 things you can SEE around you",
      "Name 4 things you can TOUCH or FEEL",
      "Name 3 things you can HEAR",
      "Name 2 things you can SMELL",
      "Name 1 thing you can TASTE",
    ],
  },
  {
    id: "body-scan",
    name: "Gentle Body Scan",
    duration: "10 min",
    description: "Release tension by bringing awareness to each part of your body",
    category: "meditation",
    icon: Heart,
    steps: [
      "Find a comfortable position, sitting or lying down",
      "Close your eyes and take three deep breaths",
      "Bring awareness to the top of your head",
      "Slowly move attention down through your face, neck, shoulders",
      "Continue down through your arms, chest, belly, hips",
      "Move through your legs and feet",
      "Notice any areas of tension without judgment",
      "Breathe into those areas and imagine them softening",
    ],
  },
  {
    id: "loving-kindness",
    name: "Loving-Kindness Meditation",
    duration: "8 min",
    description: "Cultivate compassion for yourself and your baby",
    category: "meditation",
    icon: Sparkles,
    steps: [
      "Sit comfortably and close your eyes",
      "Place a hand on your heart",
      "Say to yourself: 'May I be happy, May I be healthy, May I be at peace'",
      "Picture your baby and say: 'May you be happy, May you be healthy, May you be at peace'",
      "Extend this wish to your loved ones",
      "Finally, extend it to all mothers everywhere",
    ],
  },
  {
    id: "gratitude-moment",
    name: "Three Good Things",
    duration: "3 min",
    description: "Shift your focus to the positive moments in your day",
    category: "gratitude",
    icon: Sun,
    steps: [
      "Think of three good things that happened today",
      "They can be small - a warm cup of tea, a baby smile, a moment of quiet",
      "For each one, ask yourself: Why did this good thing happen?",
      "Notice how you feel after reflecting on these moments",
    ],
  },
  {
    id: "gentle-stretch",
    name: "Mindful Stretching",
    duration: "5 min",
    description: "Gentle movements to release physical and emotional tension",
    category: "movement",
    icon: Cloud,
    steps: [
      "Stand or sit tall, feet hip-width apart",
      "Roll your shoulders back slowly, 5 times",
      "Gently turn your head side to side",
      "Reach your arms overhead and stretch to each side",
      "Take a forward fold, letting your head hang heavy",
      "Return to standing slowly, one vertebra at a time",
    ],
  },
]

const journalPrompts = [
  "What made me smile today, even for a moment?",
  "What's one thing I'm doing well as a mother?",
  "What do I need to let go of today?",
  "How did my baby and I connect today?",
  "What would I tell a friend who felt the way I do right now?",
  "What's one small thing I can do for myself tomorrow?",
]

const moodOptions = [
  { value: 1, label: "Struggling", icon: Frown, color: "text-red-500" },
  { value: 2, label: "Low", icon: Meh, color: "text-orange-500" },
  { value: 3, label: "Okay", icon: Coffee, color: "text-yellow-500" },
  { value: 4, label: "Good", icon: Smile, color: "text-lime-500" },
  { value: 5, label: "Great", icon: Sun, color: "text-green-500" },
]

export function WellnessHub() {
  const [selectedActivity, setSelectedActivity] = useState<MindfulnessActivity | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [journalMood, setJournalMood] = useState<number>(3)
  const [gratitudeItems, setGratitudeItems] = useState<string[]>(["", "", ""])
  const [reflection, setReflection] = useState("")
  const [savedEntries, setSavedEntries] = useState<JournalEntry[]>([])
  const [currentPrompt] = useState(journalPrompts[Math.floor(Math.random() * journalPrompts.length)])

  const handleStartActivity = (activity: MindfulnessActivity) => {
    setSelectedActivity(activity)
    setCurrentStep(0)
  }

  const handleNextStep = () => {
    if (selectedActivity && currentStep < selectedActivity.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setSelectedActivity(null)
      setCurrentStep(0)
    }
  }

  const handleSaveJournal = () => {
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date(),
      mood: journalMood,
      gratitude: gratitudeItems.filter((g) => g.trim() !== ""),
      reflection,
      tags: [],
    }
    setSavedEntries([entry, ...savedEntries])
    setGratitudeItems(["", "", ""])
    setReflection("")
  }

  const updateGratitudeItem = (index: number, value: string) => {
    const updated = [...gratitudeItems]
    updated[index] = value
    setGratitudeItems(updated)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Wellness Hub</h2>
        <p className="text-muted-foreground">
          Mindfulness activities and journaling tools to support your mental well-being.
        </p>
      </div>

      <Tabs defaultValue="mindfulness" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="mindfulness">Mindfulness</TabsTrigger>
          <TabsTrigger value="journaling">Journaling</TabsTrigger>
        </TabsList>

        {/* Mindfulness Tab */}
        <TabsContent value="mindfulness" className="space-y-6">
          {selectedActivity ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <selectedActivity.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle>{selectedActivity.name}</CardTitle>
                      <CardDescription>{selectedActivity.duration}</CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    Step {currentStep + 1} of {selectedActivity.steps.length}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <Progress value={((currentStep + 1) / selectedActivity.steps.length) * 100} className="h-2" />

                <div className="min-h-[150px] flex items-center justify-center p-6 rounded-lg bg-accent/30">
                  <p className="text-lg text-center text-foreground leading-relaxed">
                    {selectedActivity.steps[currentStep]}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedActivity(null)
                      setCurrentStep(0)
                    }}
                    className="flex-1"
                  >
                    Exit
                  </Button>
                  <Button onClick={handleNextStep} className="flex-1">
                    {currentStep === selectedActivity.steps.length - 1 ? "Complete" : "Next Step"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {mindfulnessActivities.map((activity) => (
                  <Card key={activity.id} className="cursor-pointer hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3">
                        <activity.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{activity.name}</CardTitle>
                        <Badge variant="secondary">{activity.duration}</Badge>
                      </div>
                      <CardDescription>{activity.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" onClick={() => handleStartActivity(activity)}>
                        Start Activity
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Why Mindfulness Matters</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Regular mindfulness practice can reduce anxiety, improve sleep, and help you feel more connected
                        to the present moment. Even just 3-5 minutes a day can make a difference in how you feel.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Journaling Tab */}
        <TabsContent value="journaling" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Today's Journal
              </CardTitle>
              <CardDescription>Take a few moments to reflect on your day</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mood Selection */}
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">How are you feeling right now?</label>
                <div className="flex gap-2 flex-wrap">
                  {moodOptions.map((option) => (
                    <Button
                      key={option.value}
                      variant={journalMood === option.value ? "default" : "outline"}
                      className="flex-1 min-w-[80px] gap-2"
                      onClick={() => setJournalMood(option.value)}
                    >
                      <option.icon className={`h-4 w-4 ${journalMood === option.value ? "" : option.color}`} />
                      <span className="hidden sm:inline">{option.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Gratitude */}
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Three things I'm grateful for today
                </label>
                <div className="space-y-2">
                  {gratitudeItems.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-primary font-medium">{idx + 1}.</span>
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => updateGratitudeItem(idx, e.target.value)}
                        placeholder="Something I'm thankful for..."
                        className="flex-1 px-3 py-2 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflection */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Reflection</label>
                <div className="p-3 rounded-lg bg-accent/30 mb-2">
                  <p className="text-sm text-muted-foreground italic">Prompt: {currentPrompt}</p>
                </div>
                <Textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="Write your thoughts here..."
                  className="min-h-[120px] resize-none"
                />
              </div>

              <Button onClick={handleSaveJournal} className="w-full">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Save Entry
              </Button>
            </CardContent>
          </Card>

          {/* Past Entries */}
          {savedEntries.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Recent Entries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savedEntries.slice(0, 5).map((entry) => {
                    const moodOption = moodOptions.find((m) => m.value === entry.mood)
                    return (
                      <div key={entry.id} className="p-4 rounded-lg border bg-card">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">{entry.date.toLocaleDateString()}</span>
                          {moodOption && (
                            <Badge variant="secondary" className="gap-1">
                              <moodOption.icon className={`h-3 w-3 ${moodOption.color}`} />
                              {moodOption.label}
                            </Badge>
                          )}
                        </div>
                        {entry.gratitude.length > 0 && (
                          <div className="mb-2">
                            <p className="text-xs font-medium text-muted-foreground mb-1">Grateful for:</p>
                            <ul className="text-sm text-foreground">
                              {entry.gratitude.map((g, idx) => (
                                <li key={idx} className="flex items-start gap-1">
                                  <Heart className="h-3 w-3 text-primary mt-1 shrink-0" />
                                  {g}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {entry.reflection && (
                          <p className="text-sm text-muted-foreground line-clamp-2">{entry.reflection}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
