"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle2, Star, Calendar } from "lucide-react"

const milestonesByAge = [
  {
    age: "1 month",
    ageKey: "1m",
    milestones: [
      { id: "1m-1", category: "Physical", text: "Lifts head briefly during tummy time", checked: false },
      { id: "1m-2", category: "Physical", text: "Makes jerky arm movements", checked: false },
      { id: "1m-3", category: "Social", text: "Recognizes parent's voice", checked: false },
      { id: "1m-4", category: "Social", text: "Makes eye contact", checked: false },
      { id: "1m-5", category: "Cognitive", text: "Responds to loud sounds", checked: false },
      { id: "1m-6", category: "Cognitive", text: "Focuses on faces 8-12 inches away", checked: false },
    ],
  },
  {
    age: "2 months",
    ageKey: "2m",
    milestones: [
      { id: "2m-1", category: "Physical", text: "Holds head up more steadily", checked: false },
      { id: "2m-2", category: "Physical", text: "Pushes up during tummy time", checked: false },
      { id: "2m-3", category: "Social", text: "First real smile (social smile)", checked: false },
      { id: "2m-4", category: "Social", text: "Coos and makes gurgling sounds", checked: false },
      { id: "2m-5", category: "Cognitive", text: "Follows objects with eyes", checked: false },
      { id: "2m-6", category: "Cognitive", text: "Begins to recognize people at a distance", checked: false },
    ],
  },
  {
    age: "4 months",
    ageKey: "4m",
    milestones: [
      { id: "4m-1", category: "Physical", text: "Holds head steady without support", checked: false },
      { id: "4m-2", category: "Physical", text: "Pushes down on legs when feet on hard surface", checked: false },
      { id: "4m-3", category: "Physical", text: "May roll from tummy to back", checked: false },
      { id: "4m-4", category: "Social", text: "Smiles spontaneously", checked: false },
      { id: "4m-5", category: "Social", text: "Likes to play with people", checked: false },
      { id: "4m-6", category: "Cognitive", text: "Reaches for toy with one hand", checked: false },
      { id: "4m-7", category: "Cognitive", text: "Uses hands and eyes together", checked: false },
    ],
  },
  {
    age: "6 months",
    ageKey: "6m",
    milestones: [
      { id: "6m-1", category: "Physical", text: "Rolls over in both directions", checked: false },
      { id: "6m-2", category: "Physical", text: "Begins to sit without support", checked: false },
      { id: "6m-3", category: "Physical", text: "Supports weight on legs and might bounce", checked: false },
      { id: "6m-4", category: "Social", text: "Knows familiar faces", checked: false },
      { id: "6m-5", category: "Social", text: "Responds to own name", checked: false },
      { id: "6m-6", category: "Cognitive", text: "Brings things to mouth", checked: false },
      { id: "6m-7", category: "Cognitive", text: "Shows curiosity and reaches for objects", checked: false },
      { id: "6m-8", category: "Language", text: "Strings vowels together when babbling", checked: false },
    ],
  },
  {
    age: "9 months",
    ageKey: "9m",
    milestones: [
      { id: "9m-1", category: "Physical", text: "Stands while holding on", checked: false },
      { id: "9m-2", category: "Physical", text: "Can get into sitting position", checked: false },
      { id: "9m-3", category: "Physical", text: "Sits without support", checked: false },
      { id: "9m-4", category: "Physical", text: "Pulls to stand", checked: false },
      { id: "9m-5", category: "Social", text: "May be afraid of strangers", checked: false },
      { id: "9m-6", category: "Social", text: "Has favorite toys", checked: false },
      { id: "9m-7", category: "Cognitive", text: "Watches path of something as it falls", checked: false },
      { id: "9m-8", category: "Cognitive", text: "Plays peek-a-boo", checked: false },
      { id: "9m-9", category: "Language", text: "Understands 'no'", checked: false },
      { id: "9m-10", category: "Language", text: "Makes sounds like 'mama' and 'dada'", checked: false },
    ],
  },
  {
    age: "12 months",
    ageKey: "12m",
    milestones: [
      { id: "12m-1", category: "Physical", text: "Gets to sitting position without help", checked: false },
      { id: "12m-2", category: "Physical", text: "Pulls up to stand, walks holding on", checked: false },
      { id: "12m-3", category: "Physical", text: "May stand alone or take first steps", checked: false },
      { id: "12m-4", category: "Social", text: "Shy or nervous with strangers", checked: false },
      { id: "12m-5", category: "Social", text: "Shows fear in some situations", checked: false },
      { id: "12m-6", category: "Social", text: "Has favorite things and people", checked: false },
      { id: "12m-7", category: "Cognitive", text: "Explores things in different ways", checked: false },
      { id: "12m-8", category: "Cognitive", text: "Follows simple directions", checked: false },
      { id: "12m-9", category: "Language", text: "Says 'mama' and 'dada' with meaning", checked: false },
      { id: "12m-10", category: "Language", text: "Uses simple gestures like shaking head", checked: false },
    ],
  },
]

export function MilestoneTracker() {
  const [milestones, setMilestones] = useState(milestonesByAge)
  const [selectedAge, setSelectedAge] = useState("2m")

  const toggleMilestone = (ageKey: string, milestoneId: string) => {
    setMilestones((prev) =>
      prev.map((age) => {
        if (age.ageKey !== ageKey) return age
        return {
          ...age,
          milestones: age.milestones.map((m) => (m.id === milestoneId ? { ...m, checked: !m.checked } : m)),
        }
      }),
    )
  }

  const getCompletionForAge = (ageKey: string) => {
    const age = milestones.find((a) => a.ageKey === ageKey)
    if (!age) return 0
    const completed = age.milestones.filter((m) => m.checked).length
    return Math.round((completed / age.milestones.length) * 100)
  }

  const currentAgeData = milestones.find((a) => a.ageKey === selectedAge)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Growth Milestones</h2>
        <p className="text-muted-foreground">
          Track your baby's developmental milestones. Remember, every baby develops at their own pace— these are general
          guidelines, not strict timelines.
        </p>
      </div>

      {/* Age Selection */}
      <div className="grid gap-4 grid-cols-3 md:grid-cols-6">
        {milestones.map((age) => {
          const completion = getCompletionForAge(age.ageKey)
          return (
            <Card
              key={age.ageKey}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedAge === age.ageKey ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedAge(age.ageKey)}
            >
              <CardContent className="p-4 text-center">
                <p className="font-medium text-foreground">{age.age}</p>
                <Progress value={completion} className="h-1 mt-2" />
                <p className="text-xs text-muted-foreground mt-1">{completion}%</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Milestone Checklist */}
      {currentAgeData && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  {currentAgeData.age} Milestones
                </CardTitle>
                <CardDescription>Check off milestones as your baby reaches them</CardDescription>
              </div>
              <Badge variant="secondary">
                {currentAgeData.milestones.filter((m) => m.checked).length} / {currentAgeData.milestones.length}{" "}
                complete
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {["Physical", "Social", "Cognitive", "Language"].map((category) => {
                const categoryMilestones = currentAgeData.milestones.filter((m) => m.category === category)
                if (categoryMilestones.length === 0) return null

                return (
                  <div key={category}>
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <Star className="h-4 w-4 text-primary" />
                      {category}
                    </h4>
                    <ul className="space-y-3">
                      {categoryMilestones.map((milestone) => (
                        <li key={milestone.id} className="flex items-start gap-3">
                          <Checkbox
                            id={milestone.id}
                            checked={milestone.checked}
                            onCheckedChange={() => toggleMilestone(currentAgeData.ageKey, milestone.id)}
                          />
                          <label
                            htmlFor={milestone.id}
                            className={`text-sm cursor-pointer leading-relaxed ${
                              milestone.checked ? "text-muted-foreground line-through" : "text-foreground"
                            }`}
                          >
                            {milestone.text}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Important Note */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Every Baby is Different</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Milestones are guidelines based on when most babies develop certain skills. It's normal for babies to
                reach milestones earlier or later than listed. If you have concerns about your baby's development, talk
                to your pediatrician— they can assess your baby's individual progress and provide personalized guidance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
