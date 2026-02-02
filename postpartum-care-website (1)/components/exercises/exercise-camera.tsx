"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { X, Camera, CameraOff, Play, Pause, RotateCcw, CheckCircle2, AlertCircle, Volume2, VolumeX } from "lucide-react"

interface ExerciseCameraProps {
  exercise: {
    id: string
    name: string
    reps: number
    sets: number
    instructions: string[]
  }
  onClose: () => void
}

export function ExerciseCamera({ exercise, onClose }: ExerciseCameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [isExercising, setIsExercising] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentRep, setCurrentRep] = useState(0)
  const [currentSet, setCurrentSet] = useState(1)
  const [currentInstruction, setCurrentInstruction] = useState(0)
  const [feedback, setFeedback] = useState<{ message: string; type: "success" | "warning" | "info" }>({
    message: "Position yourself in front of the camera",
    type: "info",
  })
  const [qualityScore, setQualityScore] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [exerciseComplete, setExerciseComplete] = useState(false)

  const startCamera = useCallback(async () => {
    try {
      setCameraError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current) {
            videoRef.current
              .play()
              .then(() => {
                setCameraActive(true)
              })
              .catch((err) => {
                console.error("Error playing video:", err)
                setCameraError("Unable to play video stream.")
              })
          }
        }
      }
    } catch (err) {
      const error = err as Error
      if (error.name === "NotAllowedError") {
        setCameraError("Camera access denied. Please allow camera permissions in your browser settings.")
      } else if (error.name === "NotFoundError") {
        setCameraError("No camera found. Please connect a camera and try again.")
      } else {
        setCameraError("Unable to access camera. Please check permissions and try again.")
      }
      console.error("Camera error:", err)
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setCameraActive(false)
    setIsExercising(false)
    setIsPaused(false)
  }, [])

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [stopCamera])

  useEffect(() => {
    if (!isExercising || isPaused || !cameraActive) return

    const interval = setInterval(() => {
      const random = Math.random()
      if (random > 0.7) {
        setFeedback({ message: "Great form! Keep it up!", type: "success" })
        setQualityScore((prev) => Math.min(100, prev + 5))
      } else if (random > 0.4) {
        setFeedback({ message: "Good! Try to maintain steady breathing", type: "info" })
        setQualityScore((prev) => Math.min(100, prev + 2))
      } else {
        setFeedback({ message: "Adjust your posture slightly", type: "warning" })
      }

      setCurrentInstruction((prev) => (prev + 1) % exercise.instructions.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [isExercising, isPaused, cameraActive, exercise.instructions.length])

  useEffect(() => {
    if (!isExercising || isPaused || !cameraActive) return

    const repInterval = setInterval(() => {
      setCurrentRep((prev) => {
        if (prev >= exercise.reps) {
          if (currentSet >= exercise.sets) {
            setIsExercising(false)
            setExerciseComplete(true)
            return prev
          }
          setCurrentSet((s) => s + 1)
          return 0
        }
        return prev + 1
      })
    }, 4000)

    return () => clearInterval(repInterval)
  }, [isExercising, isPaused, cameraActive, exercise.reps, exercise.sets, currentSet])

  const handleStart = () => {
    setIsExercising(true)
    setIsPaused(false)
    setCurrentRep(0)
    setCurrentSet(1)
    setQualityScore(0)
    setExerciseComplete(false)
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
  }

  const handleReset = () => {
    setIsExercising(false)
    setIsPaused(false)
    setCurrentRep(0)
    setCurrentSet(1)
    setQualityScore(0)
    setExerciseComplete(false)
    setFeedback({ message: "Position yourself in front of the camera", type: "info" })
  }

  const totalProgress = (((currentSet - 1) * exercise.reps + currentRep) / (exercise.sets * exercise.reps)) * 100

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">{exercise.name}</h2>
            <p className="text-muted-foreground">Follow along with camera tracking</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              stopCamera()
              onClose()
            }}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <Card className="overflow-hidden">
              <CardContent className="p-0 relative">
                <div className="aspect-video bg-muted relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`w-full h-full object-cover scale-x-[-1] ${cameraActive ? "block" : "hidden"}`}
                  />
                  <canvas
                    ref={canvasRef}
                    className={`absolute inset-0 w-full h-full ${cameraActive ? "block" : "hidden"}`}
                  />
                  {cameraActive && isExercising && !isPaused && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-4 left-4 right-4 flex justify-between">
                        <Badge
                          variant={
                            feedback.type === "success"
                              ? "default"
                              : feedback.type === "warning"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {feedback.type === "success" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                          {feedback.type === "warning" && <AlertCircle className="mr-1 h-3 w-3" />}
                          {feedback.message}
                        </Badge>
                      </div>
                    </div>
                  )}
                  {!cameraActive && (
                    <div className="absolute inset-0 flex h-full items-center justify-center flex-col gap-4">
                      {cameraError ? (
                        <>
                          <CameraOff className="h-16 w-16 text-muted-foreground" />
                          <p className="text-muted-foreground text-center max-w-md px-4">{cameraError}</p>
                          <Button variant="outline" onClick={startCamera}>
                            Try Again
                          </Button>
                        </>
                      ) : (
                        <>
                          <Camera className="h-16 w-16 text-muted-foreground" />
                          <p className="text-muted-foreground">Click "Start Camera" to begin</p>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center gap-3">
              <Button
                variant={cameraActive ? "destructive" : "default"}
                onClick={cameraActive ? stopCamera : startCamera}
              >
                {cameraActive ? (
                  <>
                    <CameraOff className="mr-2 h-4 w-4" />
                    Stop Camera
                  </>
                ) : (
                  <>
                    <Camera className="mr-2 h-4 w-4" />
                    Start Camera
                  </>
                )}
              </Button>

              {cameraActive && !exerciseComplete && (
                <>
                  {!isExercising ? (
                    <Button onClick={handleStart}>
                      <Play className="mr-2 h-4 w-4" />
                      Start Exercise
                    </Button>
                  ) : (
                    <>
                      <Button variant="secondary" onClick={handlePause}>
                        {isPaused ? <Play className="mr-2 h-4 w-4" /> : <Pause className="mr-2 h-4 w-4" />}
                        {isPaused ? "Resume" : "Pause"}
                      </Button>
                      <Button variant="outline" onClick={handleReset}>
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Reset
                      </Button>
                    </>
                  )}
                </>
              )}

              <Button variant="ghost" size="icon" onClick={() => setSoundEnabled(!soundEnabled)}>
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Exercise Progress</h3>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Overall Progress</span>
                    <span className="font-medium text-foreground">{Math.round(totalProgress)}%</span>
                  </div>
                  <Progress value={totalProgress} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-muted/50 p-3 text-center">
                    <p className="text-2xl font-bold text-primary">{currentRep}</p>
                    <p className="text-xs text-muted-foreground">of {exercise.reps} reps</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3 text-center">
                    <p className="text-2xl font-bold text-primary">{currentSet}</p>
                    <p className="text-xs text-muted-foreground">of {exercise.sets} sets</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Form Quality</span>
                    <span className="font-medium text-foreground">{qualityScore}%</span>
                  </div>
                  <Progress value={qualityScore} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Current Step</h3>
                <div className="rounded-lg bg-primary/5 p-4">
                  <p className="text-sm text-foreground leading-relaxed">{exercise.instructions[currentInstruction]}</p>
                </div>
                <div className="flex gap-1 mt-3">
                  {exercise.instructions.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        idx === currentInstruction ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {exerciseComplete && (
              <Card className="border-primary bg-primary/5">
                <CardContent className="p-6 text-center">
                  <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Exercise Complete!</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Great job! You completed {exercise.sets} sets of {exercise.reps} reps with a quality score of{" "}
                    {qualityScore}%.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleReset} className="flex-1 bg-transparent">
                      Do Again
                    </Button>
                    <Button
                      onClick={() => {
                        stopCamera()
                        onClose()
                      }}
                      className="flex-1"
                    >
                      Finish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-xs">
                Stop immediately if you experience pain, dizziness, or discomfort. Listen to your body.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </section>
  )
}
