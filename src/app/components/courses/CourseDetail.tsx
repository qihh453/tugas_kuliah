import { useNavigate, useParams } from "react-router";
import {
  Play,
  Clock,
  Users,
  Star,
  Award,
  ChevronRight,
  Code,
  FileQuestion,
  CheckCircle2,
  Circle,
} from "lucide-react";

export function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = {
    title: "JavaScript Fundamentals",
    description:
      "Master the core concepts of JavaScript programming. This comprehensive course covers everything from basic syntax to advanced topics like closures and async programming.",
    instructor: "Sarah Johnson",
    rating: 4.8,
    students: 12500,
    duration: "8 hours",
    level: "Beginner",
    thumbnail: "bg-gradient-to-br from-yellow-400 to-orange-500",
    progress: 65,
  };

  const curriculum = [
    {
      title: "Getting Started",
      lessons: [
        { id: "1", title: "Introduction to JavaScript", duration: "15 min", type: "video", completed: true },
        { id: "2", title: "Setting Up Environment", duration: "20 min", type: "video", completed: true },
        { id: "3", title: "Your First Program", duration: "10 min", type: "exercise", completed: true },
      ],
    },
    {
      title: "Variables & Data Types",
      lessons: [
        { id: "4", title: "Variables and Constants", duration: "25 min", type: "video", completed: true },
        { id: "5", title: "Primitive Data Types", duration: "30 min", type: "video", completed: false },
        { id: "6", title: "Practice: Data Types", duration: "15 min", type: "exercise", completed: false },
        { id: "7", title: "Quiz: Variables", duration: "10 min", type: "quiz", completed: false },
      ],
    },
    {
      title: "Functions & Scope",
      lessons: [
        { id: "8", title: "Function Basics", duration: "35 min", type: "video", completed: false },
        { id: "9", title: "Arrow Functions", duration: "20 min", type: "video", completed: false },
        { id: "10", title: "Scope & Closures", duration: "40 min", type: "video", completed: false },
        { id: "11", title: "Practice: Functions", duration: "25 min", type: "exercise", completed: false },
      ],
    },
  ];

  const handleLessonClick = (lesson: any) => {
    if (lesson.type === "video") {
      navigate(`/course/${id}/lesson/${lesson.id}`);
    } else if (lesson.type === "exercise") {
      navigate(`/course/${id}/exercise/${lesson.id}`);
    } else if (lesson.type === "quiz") {
      navigate(`/course/${id}/quiz/${lesson.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl lg:px-6">
        {/* Course Header */}
        <div className={`${course.thumbnail} px-4 lg:px-8 pt-6 lg:pt-12 pb-20 lg:pb-32 relative`}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
          <div className="relative z-10 lg:max-w-4xl">
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 lg:mb-6">
              <Play className="h-8 w-8 lg:h-10 lg:w-10 text-white" />
            </div>
            <h1 className="text-2xl lg:text-4xl font-bold text-white mb-2 lg:mb-4">{course.title}</h1>
            <div className="flex items-center gap-3 lg:gap-4 text-white/90 text-sm lg:text-base">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-white" />
                <span>{course.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{(course.students / 1000).toFixed(1)}K</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Card */}
        <div className="px-4 lg:px-8 -mt-12 lg:-mt-20 relative z-20 mb-6 lg:mb-8">
          <div className="bg-card rounded-xl border border-border p-4 lg:p-6 shadow-lg lg:max-w-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Your Progress</span>
              <span className="text-sm font-semibold">{course.progress}%</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] h-2 rounded-full"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <button
              onClick={() => handleLessonClick({ id: "5", type: "video" })}
              className="w-full py-3 lg:py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-base"
            >
              <Play className="h-5 w-5 lg:h-6 lg:w-6" />
              Continue Learning
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="lg:grid lg:grid-cols-3 lg:gap-8 px-4 lg:px-8">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6 mb-6 lg:mb-0">
            {/* About */}
            <div>
              <h2 className="font-semibold text-lg lg:text-xl mb-3">About This Course</h2>
              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">{course.description}</p>
              <div className="mt-3 lg:mt-4 flex items-center gap-2 text-sm lg:text-base">
                <span className="text-muted-foreground">Instructor:</span>
                <span className="font-medium">{course.instructor}</span>
              </div>
            </div>

            {/* Curriculum */}
            <div>
              <h2 className="font-semibold text-lg lg:text-xl mb-4">Course Curriculum</h2>
              <div className="space-y-3 lg:space-y-4">
                {curriculum.map((section, sectionIdx) => (
                  <div key={sectionIdx} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow">
                    <div className="bg-muted px-4 lg:px-5 py-3 lg:py-4">
                      <h3 className="font-medium lg:text-lg">{section.title}</h3>
                      <p className="text-xs lg:text-sm text-muted-foreground mt-1">
                        {section.lessons.length} lessons
                      </p>
                    </div>
                    <div className="divide-y divide-border">
                      {section.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          onClick={() => handleLessonClick(lesson)}
                          className="px-4 lg:px-5 py-3 lg:py-4 flex items-center gap-3 hover:bg-accent cursor-pointer transition-colors"
                        >
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        {lesson.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : lesson.type === "video" ? (
                          <Play className="h-5 w-5 text-primary" />
                        ) : lesson.type === "exercise" ? (
                          <Code className="h-5 w-5 text-orange-500" />
                        ) : (
                          <FileQuestion className="h-5 w-5 text-purple-500" />
                        )}
                      </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm lg:text-base font-medium truncate">{lesson.title}</p>
                            <p className="text-xs lg:text-sm text-muted-foreground">{lesson.duration}</p>
                          </div>

                          {/* Arrow */}
                          <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            {/* What You'll Learn */}
            <div className="mb-6">
              <h2 className="font-semibold text-lg lg:text-xl mb-4">What You'll Learn</h2>
              <div className="bg-card rounded-xl border border-border p-4 lg:p-5 space-y-2 lg:space-y-3">
                {[
                  "Master JavaScript fundamentals and syntax",
                  "Understand variables, data types, and operators",
                  "Work with functions and closures",
                  "Handle asynchronous programming",
                  "Build real-world projects",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 lg:gap-3 text-sm lg:text-base">
                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
