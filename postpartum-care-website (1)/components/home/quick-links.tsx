import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { HeartPulse, Dumbbell, Brain, Baby, Users, BookOpen } from "lucide-react"

const quickLinks = [
  {
    title: "Mother's Health",
    description: "Recovery guides, nutrition plans, and healing timelines",
    icon: HeartPulse,
    href: "/mothers-health",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Exercise Tracker",
    description: "Camera-guided exercises with real-time pose tracking",
    icon: Dumbbell,
    href: "/exercises",
    color: "bg-chart-2/20 text-chart-2",
  },
  {
    title: "Mental Wellness",
    description: "Support for postpartum depression, anxiety, and self-care",
    icon: Brain,
    href: "/mental-health",
    color: "bg-chart-3/20 text-chart-3",
  },
  {
    title: "Baby Care",
    description: "Feeding guides, sleep routines, and milestone tracking",
    icon: Baby,
    href: "/baby-care",
    color: "bg-chart-4/20 text-chart-4",
  },
  {
    title: "Community",
    description: "Connect with other mothers and share experiences",
    icon: Users,
    href: "/community",
    color: "bg-chart-5/20 text-chart-5",
  },
  {
    title: "Expert Support",
    description: "Book consultations with doctors and specialists",
    icon: BookOpen,
    href: "/community#consultations",
    color: "bg-accent text-accent-foreground",
  },
]

export function QuickLinks() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">How Can We Help You Today?</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive resources designed to support every aspect of your postpartum journey.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <Link key={link.title} href={link.href}>
              <Card className="group h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card">
                <CardContent className="p-6">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${link.color}`}>
                    <link.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{link.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
