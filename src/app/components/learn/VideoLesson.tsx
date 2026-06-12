import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  MessageSquare,
} from "lucide-react";

export function VideoLesson() {
  const { id, lessonId } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [activeTab, setActiveTab] = useState<"overview" | "notes" | "discussion">("overview");

  const lesson = {
    title: "Primitive Data Types",
    duration: "30:00",
    description: "Learn about the fundamental data types in JavaScript including strings, numbers, booleans, null, and undefined.",
  };

  const notes = [
    {
      timestamp: "02:15",
      content: "String is used for text data, enclosed in quotes",
    },
    {
      timestamp: "05:42",
      content: "Number type includes both integers and decimals",
    },
    {
      timestamp: "12:30",
      content: "Boolean has only two values: true or false",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-6xl lg:px-6">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate(`/course/${id}`)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold truncate">{lesson.title}</h2>
            <p className="text-xs text-muted-foreground">Lesson 5 of 11</p>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative bg-black aspect-video lg:rounded-xl lg:mx-6 lg:mt-4 lg:overflow-hidden">
          {/* Video Thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <Play className="h-16 w-16 text-white opacity-80" />
          </div>

          {/* Play/Pause Overlay */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors"
          >
            {isPlaying ? (
              <Pause className="h-12 w-12 text-white" />
            ) : (
              <Play className="h-12 w-12 text-white" />
            )}
          </button>

          {/* Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            {/* Progress Bar */}
            <div className="mb-3">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs text-white mt-1">
                <span>10:30</span>
                <span>30:00</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/20 rounded-lg">
                  <SkipBack className="h-5 w-5 text-white" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 hover:bg-white/20 rounded-lg"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5 text-white" />
                  ) : (
                    <Play className="h-5 w-5 text-white" />
                  )}
                </button>
                <button className="p-2 hover:bg-white/20 rounded-lg">
                  <SkipForward className="h-5 w-5 text-white" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/20 rounded-lg">
                  <Volume2 className="h-5 w-5 text-white" />
                </button>
                <button className="p-2 hover:bg-white/20 rounded-lg">
                  <Maximize className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border bg-card">
          <div className="flex">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "overview"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <BookOpen className="h-4 w-4 inline-block mr-1" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab("notes")}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "notes"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              Notes ({notes.length})
            </button>
            <button
              onClick={() => setActiveTab("discussion")}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "discussion"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <MessageSquare className="h-4 w-4 inline-block mr-1" />
              Discussion
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 lg:px-6 py-6 lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            {activeTab === "overview" && (
              <div className="space-y-4 lg:space-y-6">
              <div>
                <h3 className="font-semibold mb-2">About This Lesson</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lesson.description}
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Key Concepts</h3>
                <div className="space-y-2">
                  {[
                    "String data type for text",
                    "Number data type for numeric values",
                    "Boolean for true/false values",
                    "Null and undefined",
                    "typeof operator",
                  ].map((concept, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{concept}</span>
                    </div>
                  ))}
                </div>
                </div>
              </div>
            )}

            {activeTab === "notes" && (
            <div className="space-y-3">
              {notes.map((note, idx) => (
                <div key={idx} className="bg-card border border-border rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium text-primary">{note.timestamp}</span>
                  </div>
                  <p className="text-sm">{note.content}</p>
                </div>
              ))}
              <button className="w-full py-3 border border-dashed border-border rounded-xl text-sm text-muted-foreground hover:bg-accent transition-colors">
                + Add Note
              </button>
              </div>
            )}

            {activeTab === "discussion" && (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">
                No discussions yet. Be the first to ask a question!
              </p>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm">
                Start Discussion
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 mt-6 lg:mt-0">
            {/* Next Lesson */}
            <div className="mb-6">
              <div className="bg-card border border-border rounded-xl p-4 lg:p-5">
                <p className="text-xs lg:text-sm text-muted-foreground mb-2">Up Next</p>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <h4 className="font-medium lg:text-lg">Practice: Data Types</h4>
                    <p className="text-sm text-muted-foreground">15 min exercise</p>
                  </div>
                  <button
                    onClick={() => navigate(`/course/${id}/exercise/6`)}
                    className="p-2 lg:p-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <ChevronRight className="h-5 w-5 lg:h-6 lg:w-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
