import { Phone, MessageCircle, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmergencyHelpline() {
  return (
    <section className="bg-primary/5 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-card p-8 shadow-sm md:flex-row md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <AlertTriangle className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground">Need Immediate Support?</h3>
              <p className="text-sm text-muted-foreground">Our helpline is available 24/7 for urgent concerns</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Phone className="h-4 w-4" />
              1-800-NURTURE
            </Button>
            <Button className="gap-2">
              <MessageCircle className="h-4 w-4" />
              Chat with Expert
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
