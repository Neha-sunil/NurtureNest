import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MilestoneTracker } from "@/components/baby-care/milestone-tracker"
import {
  Baby,
  Milk,
  Moon,
  Syringe,
  AlertTriangle,
  ThermometerSun,
  Heart,
  CheckCircle2,
  XCircle,
  Info,
} from "lucide-react"

const feedingGuides = {
  breastfeeding: {
    title: "Breastfeeding",
    tips: [
      { title: "Frequency", content: "Newborns typically nurse 8-12 times per day (every 2-3 hours)" },
      { title: "Duration", content: "Let baby feed until satisfied, usually 10-20 minutes per breast" },
      { title: "Latch", content: "Baby's mouth should cover most of the areola, not just the nipple" },
      { title: "Positioning", content: "Support baby's head and neck, ensure tummy-to-tummy contact" },
      { title: "Signs of good feeding", content: "Rhythmic sucking, audible swallowing, relaxed hands" },
    ],
    troubleshooting: [
      { problem: "Sore nipples", solution: "Check latch, use lanolin cream, air dry after feeding" },
      { problem: "Engorgement", solution: "Feed frequently, use warm compress before and cold after" },
      {
        problem: "Low supply concerns",
        solution: "Focus on frequent feeding, stay hydrated, consult lactation specialist",
      },
      { problem: "Clogged ducts", solution: "Massage toward nipple while feeding, apply warm compress" },
    ],
  },
  formula: {
    title: "Formula Feeding",
    tips: [
      { title: "Preparation", content: "Always follow package instructions exactly for water-to-powder ratio" },
      { title: "Temperature", content: "Test on wrist - should feel lukewarm, not hot" },
      { title: "Amount", content: "Newborns: 1-2 oz every 2-3 hours, increasing as they grow" },
      { title: "Bottle hygiene", content: "Sterilize bottles for newborns, wash thoroughly for older babies" },
      { title: "Storage", content: "Prepared formula is good for 1 hour at room temp, 24 hours refrigerated" },
    ],
    troubleshooting: [
      { problem: "Excessive gas", solution: "Try anti-colic bottles, burp frequently, check formula type" },
      { problem: "Refusing bottle", solution: "Try different nipple flows, adjust temperature, check for hunger cues" },
      { problem: "Spit-up", solution: "Keep baby upright after feeding, don't overfeed, burp well" },
      { problem: "Constipation", solution: "Ensure proper dilution, consult doctor about formula changes" },
    ],
  },
  pumping: {
    title: "Pumping & Storage",
    tips: [
      { title: "When to pump", content: "After morning feeds when supply is highest, or between feeds" },
      { title: "Duration", content: "15-20 minutes per session, or 2-5 minutes after milk stops" },
      { title: "Flange fit", content: "Nipple should move freely without rubbing sides" },
      { title: "Building supply", content: "Pump at the same times daily to establish routine" },
      { title: "Cleaning", content: "Wash pump parts after each use with soap and water" },
    ],
    storage: [
      { location: "Room temperature", duration: "Up to 4 hours" },
      { location: "Refrigerator", duration: "Up to 4 days" },
      { location: "Freezer", duration: "6-12 months" },
      { location: "Thawed milk", duration: "Use within 24 hours, never refreeze" },
    ],
  },
}

const sleepGuidelines = {
  safeSleep: [
    { do: true, text: "Place baby on their back for every sleep" },
    { do: true, text: "Use a firm, flat sleep surface" },
    { do: true, text: "Keep crib bare - no blankets, pillows, or toys" },
    { do: true, text: "Share room (not bed) for first 6-12 months" },
    { do: true, text: "Use a sleep sack instead of loose blankets" },
    { do: false, text: "Never sleep with baby on sofa or armchair" },
    { do: false, text: "Avoid overheating - dress baby in one more layer than you" },
    { do: false, text: "Don't use positioners or wedges" },
  ],
  routines: [
    { age: "0-6 weeks", sleep: "16-17 hours total", pattern: "Sleep in 2-4 hour stretches" },
    { age: "6-12 weeks", sleep: "15-16 hours total", pattern: "May start longer night stretch (4-6 hrs)" },
    { age: "3-6 months", sleep: "14-15 hours total", pattern: "3-4 naps, longer night sleep" },
    { age: "6-12 months", sleep: "13-14 hours total", pattern: "2-3 naps, 10-12 hours at night" },
  ],
}

const immunizationSchedule = [
  { age: "Birth", vaccines: ["Hepatitis B (1st dose)"] },
  { age: "2 months", vaccines: ["DTaP", "Hib", "IPV", "PCV13", "Rotavirus", "Hepatitis B (2nd)"] },
  { age: "4 months", vaccines: ["DTaP", "Hib", "IPV", "PCV13", "Rotavirus"] },
  { age: "6 months", vaccines: ["DTaP", "Hib", "PCV13", "Rotavirus", "Hepatitis B (3rd)", "Flu (yearly)"] },
  { age: "12 months", vaccines: ["MMR", "Varicella", "Hepatitis A", "PCV13 (booster)"] },
  { age: "15-18 months", vaccines: ["DTaP (booster)", "Hib (booster)"] },
]

const commonIssues = [
  {
    name: "Colic",
    description: "Excessive crying for more than 3 hours a day, 3 days a week",
    symptoms: ["Intense crying, often in evening", "Clenched fists", "Arched back", "Pulling legs to tummy"],
    remedies: ["Swaddling", "White noise", "Gentle motion (rocking, car ride)", "Warm bath", "Bicycle legs for gas"],
    whenToCall: "If crying is accompanied by fever, vomiting, or refusing to eat",
  },
  {
    name: "Diaper Rash",
    description: "Red, irritated skin in the diaper area",
    symptoms: ["Red patches", "Bumpy skin", "Warm to touch", "Baby seems uncomfortable during changes"],
    remedies: ["Change diapers frequently", "Let bottom air dry", "Apply barrier cream", "Use fragrance-free wipes"],
    whenToCall: "If rash has blisters, pus, spreads beyond diaper area, or doesn't improve in 3 days",
  },
  {
    name: "Baby Acne",
    description: "Small red or white bumps on face, usually appearing around 2-4 weeks",
    symptoms: ["Small bumps on cheeks, nose, forehead", "May look worse after crying"],
    remedies: ["Gently wash with water", "Pat dry", "Don't use lotions or oils", "Usually clears on its own"],
    whenToCall: "If bumps are widespread, have pus, or baby seems unwell",
  },
  {
    name: "Cradle Cap",
    description: "Crusty, scaly patches on baby's scalp",
    symptoms: ["Yellow/brown scales", "Flaky skin", "May appear oily"],
    remedies: ["Massage with oil before bath", "Gently brush with soft brush", "Use mild baby shampoo"],
    whenToCall: "If it spreads to face/body, becomes red and irritated, or doesn't improve",
  },
  {
    name: "Fever",
    description: "Temperature above 100.4°F (38°C) rectal",
    symptoms: ["Warm to touch", "Fussy or lethargic", "Poor feeding", "Flushed skin"],
    remedies: ["Light clothing", "Plenty of fluids", "Infant acetaminophen (if over 2 months, per doctor)"],
    whenToCall:
      "IMMEDIATELY if under 3 months with any fever, or over 3 months with temp above 102°F or lasting more than 24 hours",
  },
]

export default function BabyCarePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <Badge className="mb-4" variant="secondary">
                <Baby className="mr-1 h-3 w-3" />
                Baby Care
              </Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Caring for Your Newborn</h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Everything you need to know about feeding, sleep, health, and milestones. Remember, you're learning
                together—trust yourself and your baby.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="feeding" className="space-y-8">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
                <TabsTrigger value="feeding">Feeding</TabsTrigger>
                <TabsTrigger value="sleep">Sleep</TabsTrigger>
                <TabsTrigger value="immunizations">Immunizations</TabsTrigger>
                <TabsTrigger value="issues">Common Issues</TabsTrigger>
                <TabsTrigger value="milestones">Milestones</TabsTrigger>
              </TabsList>

              {/* Feeding Tab */}
              <TabsContent value="feeding" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Feeding Your Baby</h2>
                  <p className="text-muted-foreground">
                    Whether breastfeeding, formula feeding, or a combination, fed is best. Choose what works for you and
                    your family.
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Breastfeeding */}
                  <Card>
                    <CardHeader>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                        <Heart className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>{feedingGuides.breastfeeding.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="tips">
                          <AccordionTrigger className="text-sm">Getting Started</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-3">
                              {feedingGuides.breastfeeding.tips.map((tip, idx) => (
                                <li key={idx} className="text-sm">
                                  <span className="font-medium text-foreground">{tip.title}:</span>{" "}
                                  <span className="text-muted-foreground">{tip.content}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="trouble">
                          <AccordionTrigger className="text-sm">Troubleshooting</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-3">
                              {feedingGuides.breastfeeding.troubleshooting.map((item, idx) => (
                                <li key={idx} className="text-sm">
                                  <span className="font-medium text-foreground">{item.problem}:</span>{" "}
                                  <span className="text-muted-foreground">{item.solution}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </CardContent>
                  </Card>

                  {/* Formula */}
                  <Card>
                    <CardHeader>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/20 mb-2">
                        <Milk className="h-5 w-5 text-chart-2" />
                      </div>
                      <CardTitle>{feedingGuides.formula.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="tips">
                          <AccordionTrigger className="text-sm">Preparation Tips</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-3">
                              {feedingGuides.formula.tips.map((tip, idx) => (
                                <li key={idx} className="text-sm">
                                  <span className="font-medium text-foreground">{tip.title}:</span>{" "}
                                  <span className="text-muted-foreground">{tip.content}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="trouble">
                          <AccordionTrigger className="text-sm">Common Concerns</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-3">
                              {feedingGuides.formula.troubleshooting.map((item, idx) => (
                                <li key={idx} className="text-sm">
                                  <span className="font-medium text-foreground">{item.problem}:</span>{" "}
                                  <span className="text-muted-foreground">{item.solution}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </CardContent>
                  </Card>

                  {/* Pumping */}
                  <Card>
                    <CardHeader>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/20 mb-2">
                        <Milk className="h-5 w-5 text-chart-3" />
                      </div>
                      <CardTitle>{feedingGuides.pumping.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="tips">
                          <AccordionTrigger className="text-sm">Pumping Tips</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-3">
                              {feedingGuides.pumping.tips.map((tip, idx) => (
                                <li key={idx} className="text-sm">
                                  <span className="font-medium text-foreground">{tip.title}:</span>{" "}
                                  <span className="text-muted-foreground">{tip.content}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="storage">
                          <AccordionTrigger className="text-sm">Storage Guidelines</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2">
                              {feedingGuides.pumping.storage.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex justify-between text-sm border-b border-border pb-2 last:border-0"
                                >
                                  <span className="text-muted-foreground">{item.location}</span>
                                  <span className="font-medium text-foreground">{item.duration}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </CardContent>
                  </Card>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Fed is Best</AlertTitle>
                  <AlertDescription>
                    However you choose to feed your baby is the right choice for your family. If you're struggling with
                    breastfeeding, a lactation consultant can help. If formula works better for you, that's perfectly
                    okay too.
                  </AlertDescription>
                </Alert>
              </TabsContent>

              {/* Sleep Tab */}
              <TabsContent value="sleep" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Safe Sleep & Routines</h2>
                  <p className="text-muted-foreground">
                    Creating safe sleep habits from the start helps protect your baby and eventually leads to better
                    sleep for everyone.
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Safe Sleep Guidelines */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Moon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle>Safe Sleep ABCs</CardTitle>
                          <CardDescription>Alone, on Back, in Crib</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {sleepGuidelines.safeSleep.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            {item.do ? (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                            ) : (
                              <XCircle className="h-5 w-5 shrink-0 text-destructive mt-0.5" />
                            )}
                            <span className="text-sm text-muted-foreground">{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Sleep by Age */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Sleep by Age</CardTitle>
                      <CardDescription>What to expect as baby grows</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {sleepGuidelines.routines.map((routine, idx) => (
                          <div key={idx} className="border-l-2 border-primary/30 pl-4">
                            <p className="font-medium text-foreground">{routine.age}</p>
                            <p className="text-sm text-muted-foreground">{routine.sleep}</p>
                            <p className="text-sm text-muted-foreground">{routine.pattern}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-accent/30">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-3">Tips for Better Sleep</h3>
                    <ul className="grid gap-3 md:grid-cols-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                        Establish a consistent bedtime routine (bath, feed, book, bed)
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                        Watch for sleep cues: yawning, eye rubbing, fussiness
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                        Keep room dark and cool (68-72°F is ideal)
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                        White noise can help baby sleep more soundly
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Immunizations Tab */}
              <TabsContent value="immunizations" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Immunization Schedule</h2>
                  <p className="text-muted-foreground">
                    Vaccines protect your baby from serious diseases. This schedule follows CDC recommendations—your
                    pediatrician may adjust based on your baby's needs.
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {immunizationSchedule.map((schedule, idx) => (
                        <div
                          key={idx}
                          className="flex gap-4 items-start border-b border-border pb-4 last:border-0 last:pb-0"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Syringe className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">{schedule.age}</h4>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {schedule.vaccines.map((vaccine, vIdx) => (
                                <Badge key={vIdx} variant="secondary">
                                  {vaccine}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>After Vaccines</AlertTitle>
                  <AlertDescription>
                    It's normal for babies to be fussy, have a mild fever, or be sleepy after vaccines. Hold and comfort
                    your baby, and contact your doctor if you have concerns.
                  </AlertDescription>
                </Alert>
              </TabsContent>

              {/* Common Issues Tab */}
              <TabsContent value="issues" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Common Newborn Issues</h2>
                  <p className="text-muted-foreground">
                    Many conditions are normal parts of newborn life. Here's what to expect and when to seek help.
                  </p>
                </div>

                <div className="grid gap-6">
                  {commonIssues.map((issue, idx) => (
                    <Card key={idx}>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-5/20">
                            <ThermometerSun className="h-5 w-5 text-chart-5" />
                          </div>
                          <div>
                            <CardTitle>{issue.name}</CardTitle>
                            <CardDescription>{issue.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div>
                            <h4 className="font-medium text-foreground mb-2 text-sm">Symptoms</h4>
                            <ul className="space-y-1">
                              {issue.symptoms.map((symptom, sIdx) => (
                                <li key={sIdx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                                  {symptom}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground mb-2 text-sm">Remedies</h4>
                            <ul className="space-y-1">
                              {issue.remedies.map((remedy, rIdx) => (
                                <li key={rIdx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                                  {remedy}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-lg bg-destructive/10 p-3">
                            <h4 className="font-medium text-destructive mb-2 text-sm flex items-center gap-1">
                              <AlertTriangle className="h-4 w-4" />
                              Call Doctor If
                            </h4>
                            <p className="text-sm text-muted-foreground">{issue.whenToCall}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Milestones Tab */}
              <TabsContent value="milestones">
                <MilestoneTracker />
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
