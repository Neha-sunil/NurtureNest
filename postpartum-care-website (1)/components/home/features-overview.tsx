import { Activity, Camera, LineChart, Shield, Clock, Heart } from "lucide-react"

const features = [
  {
    icon: Camera,
    title: "AI Pose Tracking",
    description: "Real-time camera-based exercise guidance that corrects your form and counts reps automatically.",
  },
  {
    icon: Activity,
    title: "Personalized Recovery",
    description: "Tailored healing plans based on your delivery type and specific postpartum needs.",
  },
  {
    icon: LineChart,
    title: "Progress Tracking",
    description: "Visual dashboards to monitor your recovery journey with streaks and improvement graphs.",
  },
  {
    icon: Shield,
    title: "Medically Verified",
    description: "All content reviewed by healthcare professionals specializing in postpartum care.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Access resources and community support whenever you need it, day or night.",
  },
  {
    icon: Heart,
    title: "Holistic Care",
    description: "Comprehensive approach covering physical, mental, and emotional well-being.",
  },
]

export function FeaturesOverview() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Everything You Need to Recover</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Our platform combines medical expertise with technology to provide comprehensive postpartum support.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
