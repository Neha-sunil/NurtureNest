import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ExerciseTracker } from "@/components/exercises/exercise-tracker"
import { Badge } from "@/components/ui/badge"
import { Dumbbell } from "lucide-react"

export default function ExercisesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary/5 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <Badge className="mb-4" variant="secondary">
                <Dumbbell className="mr-1 h-3 w-3" />
                Exercise Tracker
              </Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Guided Postpartum Exercises</h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Safe, effective exercises with real-time camera tracking to help you rebuild strength. Select your focus
                area and follow along with guided movements.
              </p>
            </div>
          </div>
        </section>

        <ExerciseTracker />
      </main>
      <Footer />
    </div>
  )
}
