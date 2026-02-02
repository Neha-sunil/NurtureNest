import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Video, Download, ExternalLink, BookOpen, Stethoscope, Phone, MapPin } from "lucide-react"

const guides = [
  {
    title: "Complete Postpartum Recovery Guide",
    description: "A comprehensive guide covering physical and emotional recovery after childbirth",
    type: "PDF",
    pages: 45,
    icon: FileText,
  },
  {
    title: "Breastfeeding Basics",
    description: "Everything you need to know about breastfeeding, from latch to weaning",
    type: "PDF",
    pages: 28,
    icon: FileText,
  },
  {
    title: "Safe Sleep Guidelines",
    description: "AAP-recommended safe sleep practices for your newborn",
    type: "PDF",
    pages: 12,
    icon: FileText,
  },
  {
    title: "Postpartum Exercise Program",
    description: "Week-by-week exercise progression for safe recovery",
    type: "PDF",
    pages: 32,
    icon: FileText,
  },
]

const videos = [
  {
    title: "Pelvic Floor Exercises Demonstration",
    duration: "15 min",
    thumbnail: "/exercise-demonstration-video.jpg",
  },
  {
    title: "Proper Breastfeeding Positions",
    duration: "12 min",
    thumbnail: "/breastfeeding-positions-video.jpg",
  },
  {
    title: "Newborn Bathing Tutorial",
    duration: "8 min",
    thumbnail: "/baby-bathing-tutorial.jpg",
  },
  {
    title: "Managing Sleep Deprivation",
    duration: "10 min",
    thumbnail: "/sleep-tips-video.jpg",
  },
]

const helplines = [
  {
    name: "Postpartum Support International",
    phone: "1-800-944-4773",
    hours: "24/7",
    description: "Support for perinatal mental health",
  },
  {
    name: "National Suicide Prevention Lifeline",
    phone: "988",
    hours: "24/7",
    description: "Crisis support and suicide prevention",
  },
  {
    name: "La Leche League",
    phone: "1-800-525-3243",
    hours: "9 AM - 5 PM ET",
    description: "Breastfeeding support and guidance",
  },
  {
    name: "National Domestic Violence Hotline",
    phone: "1-800-799-7233",
    hours: "24/7",
    description: "Support for domestic violence situations",
  },
]

const externalResources = [
  {
    name: "CDC - Infant and Toddler Nutrition",
    url: "https://www.cdc.gov/nutrition/infantandtoddlernutrition",
    description: "Official nutrition guidelines for infants",
  },
  {
    name: "AAP - HealthyChildren.org",
    url: "https://www.healthychildren.org",
    description: "Parenting information from the American Academy of Pediatrics",
  },
  {
    name: "Office on Women's Health",
    url: "https://www.womenshealth.gov",
    description: "Women's health information and resources",
  },
  {
    name: "March of Dimes",
    url: "https://www.marchofdimes.org",
    description: "Resources for maternal and baby health",
  },
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Resources</h1>
          <p className="text-muted-foreground">
            Downloadable guides, helpful videos, and trusted external resources for your postpartum journey.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            Downloadable Guides
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {guides.map((guide, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <guide.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{guide.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{guide.description}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <Badge variant="secondary">{guide.type}</Badge>
                        <span className="text-sm text-muted-foreground">{guide.pages} pages</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Video className="h-6 w-6" />
            Video Library
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {videos.map((video, index) => (
              <Card key={index} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.title}
                    className="w-full h-40 object-cover"
                  />
                  <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">{video.duration}</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium text-foreground line-clamp-2">{video.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Phone className="h-6 w-6" />
            Helplines & Support
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {helplines.map((helpline, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">{helpline.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{helpline.description}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <a
                      href={`tel:${helpline.phone.replace(/[^0-9]/g, "")}`}
                      className="text-lg font-bold text-primary hover:underline"
                    >
                      {helpline.phone}
                    </a>
                    <Badge variant="outline">{helpline.hours}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <ExternalLink className="h-6 w-6" />
            Trusted External Resources
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {externalResources.map((resource, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{resource.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                    </div>
                    <Button variant="ghost" size="icon" asChild>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <Stethoscope className="h-12 w-12 mx-auto text-primary mb-4" />
              <h2 className="text-2xl font-semibold text-foreground mb-2">Find a Provider</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Need to find a healthcare provider, lactation consultant, or mental health professional in your area?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-primary hover:bg-primary/90">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find OB/GYN Near Me
                </Button>
                <Button variant="outline">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find Lactation Consultant
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
