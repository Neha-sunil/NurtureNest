import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { SelfAssessment } from "@/components/mental-health/self-assessment"
import { BreathingExercises } from "@/components/mental-health/breathing-exercises"
import { EmotionRecognition } from "@/components/mental-health/emotion-recognition"
import { VirtualChat } from "@/components/mental-health/virtual-chat"
import { Assistant3D } from "@/components/mental-health/assistant-3d"
import { WellnessHub } from "@/components/mental-health/wellness-hub"
import {
  Brain,
  Heart,
  Phone,
  MessageCircle,
  AlertTriangle,
  BookOpen,
  Users,
  Camera,
  Bot,
  Sparkles,
  Flower2,
} from "lucide-react"

const conditions = [
  {
    name: "Baby Blues",
    timeline: "First 2 weeks postpartum",
    prevalence: "Up to 80% of new mothers",
    symptoms: ["Mood swings", "Crying spells", "Anxiety", "Difficulty sleeping", "Feeling overwhelmed"],
    description:
      "Baby blues are very common and typically resolve on their own within two weeks. Rest, support, and self-care help.",
    whenToSeekHelp: "If symptoms last longer than 2 weeks or interfere with daily functioning.",
  },
  {
    name: "Postpartum Depression (PPD)",
    timeline: "Can occur anytime in first year",
    prevalence: "1 in 7 mothers",
    symptoms: [
      "Persistent sadness",
      "Loss of interest in activities",
      "Difficulty bonding with baby",
      "Withdrawing from loved ones",
      "Changes in appetite",
      "Thoughts of worthlessness",
    ],
    description:
      "PPD is a medical condition requiring professional support. It's not a character flaw—treatment is highly effective.",
    whenToSeekHelp: "If you experience these symptoms for more than 2 weeks or if they're severe.",
  },
  {
    name: "Postpartum Anxiety (PPA)",
    timeline: "Can occur anytime in first year",
    prevalence: "1 in 10 mothers",
    symptoms: [
      "Racing thoughts",
      "Constant worry about baby's health",
      "Feeling on edge",
      "Difficulty relaxing",
      "Physical symptoms (racing heart, sweating)",
      "Sleep disturbances",
    ],
    description:
      "PPA involves excessive worry that interferes with daily life. Professional treatment can provide significant relief.",
    whenToSeekHelp: "When anxiety prevents you from sleeping, eating, or caring for yourself or baby.",
  },
  {
    name: "Postpartum OCD",
    timeline: "Can occur anytime in first year",
    prevalence: "About 3-5% of mothers",
    symptoms: [
      "Intrusive, unwanted thoughts",
      "Repetitive behaviors",
      "Fear of harming baby (not wanting to)",
      "Excessive checking on baby",
      "Avoidance behaviors",
    ],
    description:
      "Intrusive thoughts are common and don't mean you want to act on them. This condition is highly treatable.",
    whenToSeekHelp: "If intrusive thoughts are causing significant distress or interfering with caring for your baby.",
  },
]

const resources = [
  {
    name: "Postpartum Support International",
    type: "Helpline",
    contact: "1-800-944-4773",
    description: "Free support, information, and referrals",
    icon: Phone,
  },
  {
    name: "National Suicide Prevention Lifeline",
    type: "Crisis Line",
    contact: "988",
    description: "24/7 crisis support",
    icon: AlertTriangle,
  },
  {
    name: "Crisis Text Line",
    type: "Text Support",
    contact: "Text HOME to 741741",
    description: "Free 24/7 text-based support",
    icon: MessageCircle,
  },
]

const stories = [
  {
    name: "Michelle",
    condition: "Postpartum Depression",
    story:
      "I thought I was failing as a mother because I didn't feel that instant bond everyone talks about. With therapy and support, I learned that asking for help was the strongest thing I could do. Now, 8 months later, I can't imagine life without my little one.",
    avatar: "/woman-portrait-warm-smile.jpg",
  },
  {
    name: "Aisha",
    condition: "Postpartum Anxiety",
    story:
      "The constant worry kept me up at night. I'd check on my baby every few minutes. Once I understood it was PPA and started treatment, the fog began to lift. To any mom going through this—you're not alone, and it does get better.",
    avatar: "/woman-portrait-gentle-expression.jpg",
  },
  {
    name: "Jennifer",
    condition: "Baby Blues",
    story:
      "Those first two weeks, I cried over everything. I felt guilty for not being 'happy enough.' Talking to other moms helped me realize this was normal. Be patient with yourself—your body and mind are going through so much.",
    avatar: "/woman-portrait-kind-face.jpg",
  },
]

export default function MentalHealthPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <Badge className="mb-4" variant="secondary">
                <Brain className="mr-1 h-3 w-3" />
                Mental Wellness
              </Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Your Mental Health Matters</h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Becoming a mother is a profound transition. It's okay to not feel okay. Here you'll find resources,
                support, and tools to help you through this journey.
              </p>
            </div>
          </div>
        </section>

        {/* Crisis Banner */}
        <Alert className="rounded-none border-x-0 border-destructive/50 bg-destructive/10">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <AlertTitle>Need immediate help?</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center gap-4">
            <span>If you're having thoughts of harming yourself or your baby, please reach out now:</span>
            <Button size="sm" variant="destructive" className="gap-2">
              <Phone className="h-4 w-4" />
              Call 988
            </Button>
            <Button size="sm" variant="outline" className="gap-2 bg-transparent">
              <MessageCircle className="h-4 w-4" />
              Text HOME to 741741
            </Button>
          </AlertDescription>
        </Alert>

        {/* Main Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="emotion" className="space-y-8">
              <TabsList className="grid w-full grid-cols-3 lg:grid-cols-9">
                <TabsTrigger value="emotion" className="gap-1">
                  <Camera className="h-3 w-3 hidden sm:block" />
                  Emotion
                </TabsTrigger>
                <TabsTrigger value="chat" className="gap-1">
                  <Bot className="h-3 w-3 hidden sm:block" />
                  Chat
                </TabsTrigger>
                <TabsTrigger value="assistant" className="gap-1">
                  <Sparkles className="h-3 w-3 hidden sm:block" />
                  3D Assistant
                </TabsTrigger>
                <TabsTrigger value="assessment" className="gap-1">
                  <Heart className="h-3 w-3 hidden sm:block" />
                  Assessment
                </TabsTrigger>
                <TabsTrigger value="wellness" className="gap-1">
                  <Flower2 className="h-3 w-3 hidden sm:block" />
                  Wellness
                </TabsTrigger>
                <TabsTrigger value="breathing">Breathing</TabsTrigger>
                <TabsTrigger value="conditions">Learn</TabsTrigger>
                <TabsTrigger value="resources">Help</TabsTrigger>
                <TabsTrigger value="stories">Stories</TabsTrigger>
              </TabsList>

              {/* Emotion Recognition - NEW */}
              <TabsContent value="emotion">
                <EmotionRecognition />
              </TabsContent>

              {/* Virtual Chat - NEW */}
              <TabsContent value="chat">
                <VirtualChat />
              </TabsContent>

              {/* 3D Assistant - NEW */}
              <TabsContent value="assistant">
                <Assistant3D />
              </TabsContent>

              {/* Self Assessment */}
              <TabsContent value="assessment">
                <SelfAssessment />
              </TabsContent>

              {/* Wellness Hub - NEW */}
              <TabsContent value="wellness">
                <WellnessHub />
              </TabsContent>

              {/* Breathing Exercises */}
              <TabsContent value="breathing">
                <BreathingExercises />
              </TabsContent>

              {/* Understanding Conditions */}
              <TabsContent value="conditions" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
                    Understanding Postpartum Mental Health
                  </h2>
                  <p className="text-muted-foreground max-w-3xl">
                    Postpartum mood disorders are medical conditions, not character flaws. Understanding what you might
                    be experiencing is the first step toward feeling better.
                  </p>
                </div>

                <div className="grid gap-6">
                  {conditions.map((condition, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <div className="flex flex-wrap items-center gap-3">
                          <CardTitle>{condition.name}</CardTitle>
                          <Badge variant="secondary">{condition.timeline}</Badge>
                          <Badge variant="outline">{condition.prevalence}</Badge>
                        </div>
                        <CardDescription>{condition.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <h4 className="font-medium text-foreground mb-3">Common Symptoms</h4>
                            <ul className="space-y-2">
                              {condition.symptoms.map((symptom, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                  {symptom}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-lg bg-accent/30 p-4">
                            <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                              <Heart className="h-4 w-4 text-primary" />
                              When to Seek Help
                            </h4>
                            <p className="text-sm text-muted-foreground">{condition.whenToSeekHelp}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Remember</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Experiencing any of these conditions does not make you a bad mother. With proper support and
                          treatment, the vast majority of mothers recover fully. Reaching out for help is a sign of
                          strength and love for yourself and your baby.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Resources */}
              <TabsContent value="resources" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Professional Support Resources</h2>
                  <p className="text-muted-foreground">
                    You don't have to face this alone. Here are trusted resources available to help you.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {resources.map((resource, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                          <resource.icon className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="secondary" className="mb-2">
                          {resource.type}
                        </Badge>
                        <h3 className="font-semibold text-foreground mb-1">{resource.name}</h3>
                        <p className="text-lg font-medium text-primary mb-2">{resource.contact}</p>
                        <p className="text-sm text-muted-foreground">{resource.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Finding a Therapist
                    </CardTitle>
                    <CardDescription>Tips for finding the right mental health professional</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-3">
                        <h4 className="font-medium text-foreground">What to Look For</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            Specialization in perinatal mental health
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            Experience with postpartum depression/anxiety
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            Licensed therapist, psychologist, or psychiatrist
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            Someone you feel comfortable talking to
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium text-foreground">Questions to Ask</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            What is your experience with postpartum mothers?
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            What treatment approaches do you use?
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            Do you offer virtual sessions?
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                            Can I bring my baby to sessions if needed?
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Real Stories */}
              <TabsContent value="stories" className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Stories of Hope</h2>
                  <p className="text-muted-foreground">
                    Real experiences from mothers who have been where you are and found their way through.
                  </p>
                </div>

                <div className="grid gap-6">
                  {stories.map((story, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <img
                            src={story.avatar || "/placeholder.svg"}
                            alt={story.name}
                            className="h-16 w-16 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-foreground">{story.name}</h3>
                              <Badge variant="secondary">{story.condition}</Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed italic">"{story.story}"</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="bg-accent/30 border-accent">
                  <CardContent className="p-6 text-center">
                    <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Share Your Story</h3>
                    <p className="text-muted-foreground mb-4 max-w-lg mx-auto">
                      If you've walked through postpartum challenges and want to help other mothers by sharing your
                      experience, we'd love to hear from you.
                    </p>
                    <Button>Share Your Journey</Button>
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
