import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  HeartPulse,
  Clock,
  Utensils,
  AlertTriangle,
  Baby,
  Stethoscope,
  Droplets,
  Shield,
  CheckCircle2,
  XCircle,
} from "lucide-react"

export default function MothersHealthPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <Badge className="mb-4" variant="secondary">
                <HeartPulse className="mr-1 h-3 w-3" />
                Mother's Health
              </Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Your Recovery Guide</h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Comprehensive information to support your physical healing after childbirth. Every recovery journey is
                unique—use this as a guide and always consult your healthcare provider.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="timeline" className="space-y-8">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                <TabsTrigger value="timeline">Recovery Timeline</TabsTrigger>
                <TabsTrigger value="care">Daily Care</TabsTrigger>
                <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
                <TabsTrigger value="warning">Warning Signs</TabsTrigger>
              </TabsList>

              {/* Recovery Timeline */}
              <TabsContent value="timeline" className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Vaginal Delivery */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Baby className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle>Vaginal Delivery Recovery</CardTitle>
                          <CardDescription>Typical healing timeline</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <TimelineItem
                        week="Week 1-2"
                        title="Initial Recovery"
                        items={[
                          "Vaginal soreness and swelling",
                          "Heavy lochia (postpartum bleeding)",
                          "Perineal discomfort",
                          "Uterine cramping during breastfeeding",
                        ]}
                      />
                      <TimelineItem
                        week="Week 3-4"
                        title="Continued Healing"
                        items={[
                          "Bleeding decreases and changes color",
                          "Perineal stitches dissolve",
                          "Energy slowly returning",
                          "Hormonal fluctuations common",
                        ]}
                      />
                      <TimelineItem
                        week="Week 5-6"
                        title="Postpartum Checkup"
                        items={[
                          "6-week checkup with provider",
                          "Can usually resume exercise",
                          "Discussion about contraception",
                          "Mental health assessment",
                        ]}
                      />
                      <TimelineItem
                        week="Month 2-3"
                        title="Full Recovery"
                        items={[
                          "Most physical symptoms resolved",
                          "Pelvic floor strengthening continues",
                          "Regular activities resume",
                          "Ongoing hormonal adjustments",
                        ]}
                      />
                    </CardContent>
                  </Card>

                  {/* C-Section */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/20">
                          <Stethoscope className="h-5 w-5 text-chart-2" />
                        </div>
                        <div>
                          <CardTitle>C-Section Recovery</CardTitle>
                          <CardDescription>Extended healing timeline</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <TimelineItem
                        week="Week 1-2"
                        title="Hospital & Early Home"
                        items={[
                          "Incision pain and soreness",
                          "Limited mobility",
                          "Avoid lifting anything heavy",
                          "Support needed for basic tasks",
                        ]}
                      />
                      <TimelineItem
                        week="Week 3-4"
                        title="Gradual Improvement"
                        items={[
                          "Incision healing continues",
                          "Walking short distances",
                          "Pain medication tapering",
                          "Still no heavy lifting",
                        ]}
                      />
                      <TimelineItem
                        week="Week 5-8"
                        title="Increased Activity"
                        items={[
                          "Incision mostly healed externally",
                          "Internal healing continues",
                          "Light activities resume",
                          "6-week checkup important",
                        ]}
                      />
                      <TimelineItem
                        week="Month 3-6"
                        title="Full Recovery"
                        items={[
                          "Full internal healing",
                          "Core exercises can begin (with clearance)",
                          "Numbness around incision may persist",
                          "Strength gradually returns",
                        ]}
                      />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Daily Care */}
              <TabsContent value="care" className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Droplets className="h-5 w-5 text-primary" />
                        Managing Bleeding
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>Lochia (postpartum bleeding) is normal and typically lasts 4-6 weeks.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Use maternity pads (not tampons)
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Change pads every 4-6 hours
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Color changes: red → pink → brown → white
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                          Seek help if soaking a pad in 1 hour
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-primary" />
                        Perineal Care
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>Proper perineal care helps prevent infection and promotes healing.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Use peri bottle with warm water
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Pat dry gently, front to back
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Sitz baths can provide relief
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Ice packs for swelling (20 min on/off)
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <HeartPulse className="h-5 w-5 text-primary" />
                        Incision Care (C-Section)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>Keep your incision clean and dry to prevent infection.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Wash gently with soap and water
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Pat dry after showering
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Wear loose, comfortable clothing
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                          Report redness, swelling, or discharge
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Rest & Sleep
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>Rest is crucial for healing. Sleep when baby sleeps.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Aim for short, frequent rest periods
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Accept help from family/friends
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Limit visitors if needed
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Prioritize sleep over chores
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Droplets className="h-5 w-5 text-primary" />
                        Breast Care
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>Whether breastfeeding or not, breast care is important.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Wear supportive nursing bra
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Use lanolin for cracked nipples
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Warm compress before feeding
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Cold compress for engorgement
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-primary" />
                        Pain Management
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>Managing discomfort helps you focus on recovery and bonding.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Take prescribed medications as directed
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Use ice packs for swelling
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Gentle movement helps
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          Communicate pain levels to provider
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Nutrition */}
              <TabsContent value="nutrition" className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Utensils className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle>Recovery Nutrition</CardTitle>
                          <CardDescription>Foods to support healing</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <NutritionSection
                          title="Protein-Rich Foods"
                          description="Essential for tissue repair and healing"
                          items={["Lean meats", "Fish", "Eggs", "Legumes", "Greek yogurt"]}
                        />
                        <NutritionSection
                          title="Iron-Rich Foods"
                          description="Replenish blood lost during delivery"
                          items={["Spinach", "Red meat", "Fortified cereals", "Lentils", "Tofu"]}
                        />
                        <NutritionSection
                          title="Fiber-Rich Foods"
                          description="Prevent constipation (common postpartum)"
                          items={["Whole grains", "Fruits", "Vegetables", "Beans", "Oats"]}
                        />
                        <NutritionSection
                          title="Hydration"
                          description="Essential, especially if breastfeeding"
                          items={["Water (8-12 glasses)", "Herbal teas", "Coconut water", "Broths", "Fresh juices"]}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/20">
                          <Baby className="h-5 w-5 text-chart-2" />
                        </div>
                        <div>
                          <CardTitle>Breastfeeding Diet</CardTitle>
                          <CardDescription>Supporting milk production</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <NutritionSection
                          title="Galactagogues"
                          description="Foods that may support milk supply"
                          items={["Oatmeal", "Fenugreek", "Fennel", "Brewer's yeast", "Almonds"]}
                        />
                        <NutritionSection
                          title="Omega-3 Rich Foods"
                          description="Important for baby's brain development"
                          items={["Salmon", "Sardines", "Walnuts", "Chia seeds", "Flaxseeds"]}
                        />
                        <NutritionSection
                          title="Calcium Sources"
                          description="Support bone health for you and baby"
                          items={["Dairy products", "Fortified plant milks", "Leafy greens", "Sardines", "Tofu"]}
                        />
                        <div className="rounded-lg bg-muted/50 p-4">
                          <p className="text-sm text-muted-foreground">
                            <strong>Note:</strong> Most foods are safe while breastfeeding. If you notice baby seems
                            fussy after you eat certain foods, try eliminating them one at a time.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Warning Signs */}
              <TabsContent value="warning" className="space-y-8">
                <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
                  <AlertTriangle className="h-5 w-5" />
                  <AlertTitle>When to Seek Immediate Help</AlertTitle>
                  <AlertDescription>
                    If you experience any of the following symptoms, contact your healthcare provider immediately or go
                    to the emergency room.
                  </AlertDescription>
                </Alert>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <WarningCard
                    title="Heavy Bleeding"
                    items={[
                      "Soaking more than 1 pad per hour",
                      "Passing clots larger than a golf ball",
                      "Bleeding that increases instead of decreases",
                      "Foul-smelling discharge",
                    ]}
                    severity="urgent"
                  />
                  <WarningCard
                    title="Signs of Infection"
                    items={[
                      "Fever over 100.4°F (38°C)",
                      "Redness, swelling at incision site",
                      "Pus or discharge from wound",
                      "Increasing pain instead of decreasing",
                    ]}
                    severity="urgent"
                  />
                  <WarningCard
                    title="Blood Clot Warning"
                    items={[
                      "Severe leg pain or swelling",
                      "Redness or warmth in one leg",
                      "Chest pain or difficulty breathing",
                      "Sudden shortness of breath",
                    ]}
                    severity="emergency"
                  />
                  <WarningCard
                    title="Preeclampsia (can occur postpartum)"
                    items={["Severe headaches", "Vision changes", "Upper abdominal pain", "Swelling in face or hands"]}
                    severity="emergency"
                  />
                  <WarningCard
                    title="Mental Health Concerns"
                    items={[
                      "Thoughts of harming yourself or baby",
                      "Inability to care for yourself/baby",
                      "Severe anxiety or panic attacks",
                      "Hallucinations or confusion",
                    ]}
                    severity="emergency"
                  />
                  <WarningCard
                    title="Breast Concerns"
                    items={[
                      "Breast lump with fever",
                      "Red streaks on breast",
                      "Severe breast pain",
                      "Flu-like symptoms with breast pain",
                    ]}
                    severity="urgent"
                  />
                </div>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Stethoscope className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Trust Your Instincts</h3>
                        <p className="text-muted-foreground">
                          You know your body best. If something doesn't feel right, even if it's not on this list, reach
                          out to your healthcare provider. It's always better to ask than to wait.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function TimelineItem({ week, title, items }: { week: string; title: string; items: string[] }) {
  return (
    <div className="border-l-2 border-primary/30 pl-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-semibold text-primary">{week}</span>
        <span className="text-sm font-medium text-foreground">{title}</span>
      </div>
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index} className="text-xs text-muted-foreground">
            • {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function NutritionSection({ title, description, items }: { title: string; description: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-medium text-foreground">{title}</h4>
      <p className="text-xs text-muted-foreground mb-2">{description}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  )
}

function WarningCard({ title, items, severity }: { title: string; items: string[]; severity: "urgent" | "emergency" }) {
  return (
    <Card className={severity === "emergency" ? "border-destructive/50" : "border-chart-5/50"}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <AlertTriangle className={`h-4 w-4 ${severity === "emergency" ? "text-destructive" : "text-chart-5"}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <XCircle className="mt-0.5 h-3 w-3 shrink-0 text-destructive" />
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
