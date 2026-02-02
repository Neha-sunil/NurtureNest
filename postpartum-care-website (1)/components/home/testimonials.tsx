"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "First-time mom",
    avatar: "/woman-portrait-warm-smile.jpg",
    content:
      "NurtureNest helped me through the most challenging weeks of my life. The exercise tracker was a game-changer for my recovery, and the mental health resources made me feel less alone.",
  },
  {
    name: "Emily Chen",
    role: "Mom of twins",
    avatar: "/asian-woman-portrait-friendly.jpg",
    content:
      "After my C-section, I was lost on how to safely exercise again. The guided workouts with pose tracking gave me the confidence to rebuild my core strength properly.",
  },
  {
    name: "Jessica Williams",
    role: "Second pregnancy",
    avatar: "/african-american-woman-portrait-caring.jpg",
    content:
      "The community here is incredible. Being able to connect with other mothers who understood what I was going through made all the difference in my postpartum journey.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Stories from Our Community</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Real experiences from mothers who have found support and healing with NurtureNest.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative bg-card">
              <CardContent className="p-6 pt-8">
                <Quote className="absolute -top-4 left-6 h-8 w-8 text-primary/20" />
                <p className="mb-6 text-muted-foreground leading-relaxed italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
