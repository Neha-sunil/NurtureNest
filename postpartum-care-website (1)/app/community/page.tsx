"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageCircle, Heart, Users, Search, Plus, Clock, TrendingUp } from "lucide-react"

const forumCategories = [
  { id: "recovery", name: "Physical Recovery", posts: 234, color: "bg-rose-100 text-rose-700" },
  { id: "mental-health", name: "Mental Health", posts: 189, color: "bg-purple-100 text-purple-700" },
  { id: "breastfeeding", name: "Breastfeeding", posts: 312, color: "bg-blue-100 text-blue-700" },
  { id: "sleep", name: "Sleep & Rest", posts: 156, color: "bg-amber-100 text-amber-700" },
  { id: "relationships", name: "Relationships", posts: 98, color: "bg-green-100 text-green-700" },
  { id: "returning-work", name: "Returning to Work", posts: 67, color: "bg-slate-100 text-slate-700" },
]

const recentPosts = [
  {
    id: 1,
    title: "Anyone else struggling with sleep regression at 4 months?",
    author: "SarahM",
    avatar: "/woman-avatar-1.png",
    category: "Sleep & Rest",
    replies: 23,
    likes: 45,
    timeAgo: "2 hours ago",
    preview: "My little one was sleeping through the night and suddenly...",
  },
  {
    id: 2,
    title: "C-section recovery tips that actually helped me",
    author: "JennyK",
    avatar: "/woman-avatar-2.png",
    category: "Physical Recovery",
    replies: 56,
    likes: 128,
    timeAgo: "5 hours ago",
    preview: "I'm 6 weeks postpartum and wanted to share what worked...",
  },
  {
    id: 3,
    title: "Feeling guilty about wanting time alone",
    author: "MamaBean",
    avatar: "/woman-avatar-3.png",
    category: "Mental Health",
    replies: 34,
    likes: 89,
    timeAgo: "8 hours ago",
    preview: "Is it normal to want some time away from baby? I love her so much but...",
  },
  {
    id: 4,
    title: "Breastfeeding while returning to work - how do you manage?",
    author: "WorkingMom22",
    avatar: "/woman-avatar-4.png",
    category: "Returning to Work",
    replies: 41,
    likes: 67,
    timeAgo: "1 day ago",
    preview: "I go back to work in 2 weeks and I'm anxious about pumping...",
  },
]

const supportGroups = [
  {
    id: 1,
    name: "First-Time Moms",
    members: 1234,
    description: "A supportive space for navigating motherhood for the first time",
    nextMeeting: "Tomorrow, 7 PM",
    image: "/mothers-group-meeting.jpg",
  },
  {
    id: 2,
    name: "C-Section Recovery",
    members: 567,
    description: "Share experiences and tips for cesarean recovery",
    nextMeeting: "Thursday, 8 PM",
    image: "/support-group-women.jpg",
  },
  {
    id: 3,
    name: "PPD/PPA Support Circle",
    members: 432,
    description: "A safe space to discuss postpartum mental health challenges",
    nextMeeting: "Wednesday, 6 PM",
    image: "/mental-health-support-group.jpg",
  },
  {
    id: 4,
    name: "Working Moms Unite",
    members: 789,
    description: "Balancing career and motherhood together",
    nextMeeting: "Friday, 12 PM",
    image: "/working-mothers-meeting.jpg",
  },
]

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showNewPost, setShowNewPost] = useState(false)
  const [newPost, setNewPost] = useState({ title: "", content: "", category: "" })

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Community</h1>
          <p className="text-muted-foreground">
            Connect with other mothers, share experiences, and find support on your journey.
          </p>
        </div>

        <div className="flex flex-col gap-4 mb-8 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search discussions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={() => setShowNewPost(!showNewPost)} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            New Post
          </Button>
        </div>

        {showNewPost && (
          <Card className="mb-8 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Create a New Post</CardTitle>
              <CardDescription>Share your thoughts, questions, or experiences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Post title..."
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              />
              <select
                className="w-full p-2 border rounded-md bg-background"
                value={newPost.category}
                onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
              >
                <option value="">Select a category</option>
                {forumCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <Textarea
                placeholder="What's on your mind?"
                rows={4}
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowNewPost(false)}>
                  Cancel
                </Button>
                <Button className="bg-primary hover:bg-primary/90">Post</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="discussions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="discussions">Discussions</TabsTrigger>
            <TabsTrigger value="groups">Support Groups</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>

          <TabsContent value="discussions" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {forumCategories.map((category) => (
                <Card key={category.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <Badge className={category.color}>{category.name}</Badge>
                      <span className="text-sm text-muted-foreground">{category.posts} posts</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Discussions
              </h2>
              {recentPosts.map((post) => (
                <Card key={post.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={post.avatar || "/placeholder.svg"} alt={post.author} />
                        <AvatarFallback>{post.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{post.preview}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span>{post.author}</span>
                          <Badge variant="secondary" className="text-xs">
                            {post.category}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {post.replies}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {post.likes}
                          </span>
                          <span>{post.timeAgo}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="groups" className="space-y-6">
            <p className="text-muted-foreground">
              Join virtual support groups to connect with mothers going through similar experiences.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {supportGroups.map((group) => (
                <Card key={group.id} className="overflow-hidden">
                  <img src={group.image || "/placeholder.svg"} alt={group.name} className="w-full h-32 object-cover" />
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground">{group.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{group.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        {group.members.toLocaleString()} members
                      </div>
                      <Badge variant="outline">Next: {group.nextMeeting}</Badge>
                    </div>
                    <Button className="w-full mt-4 bg-primary hover:bg-primary/90">Join Group</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Trending This Week</h2>
            </div>
            {recentPosts
              .sort((a, b) => b.likes - a.likes)
              .map((post, index) => (
                <Card key={post.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex gap-4 items-start">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{post.title}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3 fill-current text-red-500" />
                            {post.likes} likes
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {post.replies} replies
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
