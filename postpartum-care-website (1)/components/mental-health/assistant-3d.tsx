"use client"

import { useState, Suspense, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Float, Html, ContactShadows } from "@react-three/drei"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type * as THREE from "three"
import { Heart, Sparkles, MessageCircle, Sun, Wind, Flower2 } from "lucide-react"

interface AssistantProps {
  mood: "calm" | "encouraging" | "supportive"
  speaking: boolean
  message: string
}

function HeartAssistant({ mood, speaking, message }: AssistantProps) {
  const groupRef = useRef<THREE.Group>(null)
  const heartRef = useRef<THREE.Mesh>(null)

  const moodColors = {
    calm: "#a8d5ba", // Soft sage green
    encouraging: "#f4a7b9", // Soft pink
    supportive: "#b8d4e8", // Soft blue
  }

  useFrame((state) => {
    if (heartRef.current) {
      // Gentle breathing animation
      const breathe = Math.sin(state.clock.elapsedTime * 0.8) * 0.1 + 1
      heartRef.current.scale.setScalar(breathe)

      // Subtle rotation
      heartRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Main heart shape using spheres */}
        <group ref={heartRef}>
          {/* Left lobe */}
          <mesh position={[-0.3, 0.3, 0]}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial
              color={moodColors[mood]}
              roughness={0.3}
              metalness={0.1}
              emissive={moodColors[mood]}
              emissiveIntensity={speaking ? 0.3 : 0.1}
            />
          </mesh>
          {/* Right lobe */}
          <mesh position={[0.3, 0.3, 0]}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial
              color={moodColors[mood]}
              roughness={0.3}
              metalness={0.1}
              emissive={moodColors[mood]}
              emissiveIntensity={speaking ? 0.3 : 0.1}
            />
          </mesh>
          {/* Bottom point */}
          <mesh position={[0, -0.3, 0]} rotation={[0, 0, Math.PI / 4]}>
            <coneGeometry args={[0.6, 0.9, 32]} />
            <meshStandardMaterial
              color={moodColors[mood]}
              roughness={0.3}
              metalness={0.1}
              emissive={moodColors[mood]}
              emissiveIntensity={speaking ? 0.3 : 0.1}
            />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.2, 0.35, 0.45]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          <mesh position={[0.2, 0.35, 0.45]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#333" />
          </mesh>

          {/* Smile */}
          <mesh position={[0, 0.1, 0.5]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.12, 0.02, 8, 16, Math.PI]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>

        {/* Floating particles around the heart */}
        {[...Array(8)].map((_, i) => (
          <Float key={i} speed={3 + i * 0.5} floatIntensity={1}>
            <mesh position={[Math.cos((i * Math.PI) / 4) * 1.2, Math.sin((i * Math.PI) / 4) * 0.8, 0.3]}>
              <sphereGeometry args={[0.03 + Math.random() * 0.02, 8, 8]} />
              <meshStandardMaterial color={moodColors[mood]} emissive={moodColors[mood]} emissiveIntensity={0.5} />
            </mesh>
          </Float>
        ))}

        {/* Speech bubble when speaking */}
        {speaking && message && (
          <Html position={[1.2, 0.8, 0]} center>
            <div className="bg-white/95 backdrop-blur rounded-xl px-4 py-3 shadow-lg max-w-[200px] text-sm text-gray-700 leading-relaxed">
              {message}
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-white/95" />
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

const affirmations = [
  { mood: "calm" as const, text: "Take a deep breath. You are safe. You are loved." },
  { mood: "encouraging" as const, text: "You're doing an amazing job, mama. One moment at a time." },
  { mood: "supportive" as const, text: "It's okay to ask for help. You don't have to do this alone." },
  { mood: "calm" as const, text: "This moment will pass. You have survived every hard day so far." },
  { mood: "encouraging" as const, text: "Your baby doesn't need a perfect mom, just a loving one." },
  { mood: "supportive" as const, text: "Your feelings are valid. Be gentle with yourself today." },
]

const activities = [
  { icon: Sun, label: "Morning Intention", description: "Set a positive intention for your day" },
  { icon: Wind, label: "Breathing Break", description: "A quick calming breath exercise" },
  { icon: Heart, label: "Self-Compassion", description: "A gentle reminder of your worth" },
  { icon: Flower2, label: "Gratitude Moment", description: "Find one small thing to appreciate" },
]

export function Assistant3D() {
  const [currentAffirmation, setCurrentAffirmation] = useState(affirmations[0])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)

  const playAffirmation = (affirmation: (typeof affirmations)[0]) => {
    setCurrentAffirmation(affirmation)
    setIsSpeaking(true)

    // Stop speaking after a few seconds
    setTimeout(() => setIsSpeaking(false), 5000)
  }

  const getRandomAffirmation = () => {
    const random = affirmations[Math.floor(Math.random() * affirmations.length)]
    playAffirmation(random)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Your Supportive Companion</h2>
        <p className="text-muted-foreground">
          Meet your 3D wellness companion - here to offer gentle affirmations and guide you through calming activities.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 3D Model View */}
        <Card className="lg:col-span-2">
          <CardContent className="p-0">
            <div className="h-[400px] rounded-lg overflow-hidden bg-gradient-to-b from-primary/5 to-accent/10">
              <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <pointLight position={[-5, -5, 5]} intensity={0.3} color="#f4a7b9" />

                <Suspense fallback={null}>
                  <HeartAssistant
                    mood={currentAffirmation.mood}
                    speaking={isSpeaking}
                    message={isSpeaking ? currentAffirmation.text : ""}
                  />
                  <ContactShadows position={[0, -1.5, 0]} opacity={0.3} scale={5} blur={2} />
                  <Environment preset="sunset" />
                </Suspense>

                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  minPolarAngle={Math.PI / 3}
                  maxPolarAngle={Math.PI / 1.8}
                />
              </Canvas>
            </div>
          </CardContent>
        </Card>

        {/* Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Affirmations
            </CardTitle>
            <CardDescription>Click to receive a supportive message</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={getRandomAffirmation} className="w-full gap-2">
              <MessageCircle className="h-4 w-4" />
              Get Affirmation
            </Button>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Mood Selection</p>
              <div className="flex flex-wrap gap-2">
                {["calm", "encouraging", "supportive"].map((mood) => (
                  <Badge
                    key={mood}
                    variant={currentAffirmation.mood === mood ? "default" : "secondary"}
                    className="cursor-pointer capitalize"
                    onClick={() => {
                      const moodAffirmations = affirmations.filter((a) => a.mood === mood)
                      playAffirmation(moodAffirmations[Math.floor(Math.random() * moodAffirmations.length)])
                    }}
                  >
                    {mood}
                  </Badge>
                ))}
              </div>
            </div>

            {currentAffirmation && (
              <div className="p-4 rounded-lg bg-accent/50">
                <p className="text-sm text-foreground italic leading-relaxed">"{currentAffirmation.text}"</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Guided Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Guided Activities</CardTitle>
          <CardDescription>Quick wellness activities guided by your companion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activities.map((activity, idx) => (
              <Button
                key={idx}
                variant={selectedActivity === activity.label ? "default" : "outline"}
                className="h-auto flex-col gap-2 p-4"
                onClick={() => {
                  setSelectedActivity(activity.label)
                  // Find a matching affirmation
                  const matchingAffirmation = affirmations[idx % affirmations.length]
                  playAffirmation(matchingAffirmation)
                }}
              >
                <activity.icon className="h-6 w-6" />
                <span className="font-medium">{activity.label}</span>
                <span className="text-xs opacity-80 font-normal">{activity.description}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
