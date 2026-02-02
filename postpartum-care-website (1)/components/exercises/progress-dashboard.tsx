"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { Flame, Target, TrendingUp, Award, Clock } from "lucide-react"

// Mock data for demonstration
const weeklyProgress = [
  { day: "Mon", exercises: 2, minutes: 15 },
  { day: "Tue", exercises: 3, minutes: 22 },
  { day: "Wed", exercises: 1, minutes: 8 },
  { day: "Thu", exercises: 2, minutes: 18 },
  { day: "Fri", exercises: 3, minutes: 25 },
  { day: "Sat", exercises: 0, minutes: 0 },
  { day: "Sun", exercises: 2, minutes: 12 },
]

const monthlyQuality = [
  { week: "Week 1", score: 65 },
  { week: "Week 2", score: 72 },
  { week: "Week 3", score: 78 },
  { week: "Week 4", score: 85 },
]

const recentWorkouts = [
  { name: "Pelvic Floor - Basic Kegels", date: "Today", quality: 88, duration: "8 min" },
  { name: "Core - Diaphragmatic Breathing", date: "Yesterday", quality: 92, duration: "6 min" },
  { name: "Back Pain - Cat-Cow Stretch", date: "2 days ago", quality: 85, duration: "5 min" },
  { name: "Posture - Chest Opener", date: "3 days ago", quality: 78, duration: "4 min" },
]

const achievements = [
  { name: "First Workout", description: "Completed your first exercise", earned: true },
  { name: "7 Day Streak", description: "Exercised 7 days in a row", earned: true },
  { name: "Core Champion", description: "Complete 20 core exercises", earned: false, progress: 14 },
  { name: "Perfect Form", description: "Score 95% or higher", earned: false, progress: 88 },
]

export function ProgressDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-3xl font-bold text-foreground">5 days</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-chart-5/20">
                <Flame className="h-6 w-6 text-chart-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-3xl font-bold text-foreground">13</p>
                <p className="text-xs text-muted-foreground">exercises</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Time</p>
                <p className="text-3xl font-bold text-foreground">100</p>
                <p className="text-xs text-muted-foreground">minutes this week</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-chart-2/20">
                <Clock className="h-6 w-6 text-chart-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Quality</p>
                <p className="text-3xl font-bold text-foreground">86%</p>
                <p className="text-xs text-primary">↑ 8% from last week</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-chart-3/20">
                <TrendingUp className="h-6 w-6 text-chart-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Your exercise frequency this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyProgress}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="exercises" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quality Score Trend</CardTitle>
            <CardDescription>Your form quality over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyQuality}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="week" className="text-xs" />
                  <YAxis domain={[50, 100]} className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Workouts & Achievements */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Workouts</CardTitle>
            <CardDescription>Your latest exercise sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentWorkouts.map((workout, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{workout.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {workout.date} · {workout.duration}
                    </p>
                  </div>
                  <Badge variant={workout.quality >= 85 ? "default" : "secondary"}>{workout.quality}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
            <CardDescription>Track your milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      achievement.earned ? "bg-primary/10" : "bg-muted"
                    }`}
                  >
                    <Award className={`h-5 w-5 ${achievement.earned ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`font-medium text-sm ${achievement.earned ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {achievement.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    {!achievement.earned && achievement.progress && (
                      <Progress value={achievement.progress} className="h-1 mt-1" />
                    )}
                  </div>
                  {achievement.earned && (
                    <Badge variant="outline" className="text-primary border-primary/30">
                      Earned
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
