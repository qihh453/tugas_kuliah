import { useNavigate } from "react-router";
import { CheckCircle2, Circle, Lock, Play, Trophy, TrendingUp } from "lucide-react";

export function LearningPath() {
  const navigate = useNavigate();

  const paths = [
    {
      id: "1",
      title: "Frontend Developer Path",
      description: "Become a professional frontend developer",
      progress: 45,
      totalCourses: 8,
      completedCourses: 4,
      estimatedTime: "3 months",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "2",
      title: "Full Stack JavaScript",
      description: "Master both frontend and backend",
      progress: 20,
      totalCourses: 12,
      completedCourses: 2,
      estimatedTime: "6 months",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const milestones = [
    {
      title: "HTML & CSS Basics",
      status: "completed",
      courses: ["HTML Fundamentals", "CSS Styling"],
    },
    {
      title: "JavaScript Essentials",
      status: "completed",
      courses: ["JavaScript Basics", "DOM Manipulation"],
    },
    {
      title: "React Framework",
      status: "in-progress",
      courses: ["React Fundamentals", "React Hooks", "State Management"],
    },
    {
      title: "Advanced Topics",
      status: "locked",
      courses: ["TypeScript", "Testing", "Performance"],
    },
    {
      title: "Build Projects",
      status: "locked",
      courses: ["Portfolio Project", "E-commerce App"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 lg:px-6 py-6 max-w-6xl">
        <div className="lg:grid lg:grid-cols-5 lg:gap-8 space-y-6 lg:space-y-0">
          {/* Left Sidebar - Path Selection */}
          <div className="lg:col-span-2 space-y-4">
            {/* Header */}
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold mb-1">Learning Paths</h1>
              <p className="text-muted-foreground">Structured journey to master skills</p>
            </div>

            {/* Active Paths */}
            <div className="space-y-3">
              {paths.map((path) => (
            <div key={path.id} className="bg-card rounded-xl border border-border p-4">
              <div className={`bg-gradient-to-r ${path.color} h-24 rounded-lg mb-3 p-4 flex items-center justify-center`}>
                <Trophy className="h-12 w-12 text-white" />
              </div>

              <h3 className="font-semibold mb-1">{path.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{path.description}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{path.progress}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${path.color} h-2 rounded-full`}
                    style={{ width: `${path.progress}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{path.completedCourses} of {path.totalCourses} courses completed</span>
                  <span>{path.estimatedTime}</span>
                </div>
              </div>
            </div>
              ))}
            </div>

            {/* Stats - Desktop Only */}
            <div className="hidden lg:block bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] rounded-xl p-6 text-white">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5" />
                <h3 className="font-semibold">Your Progress</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">45%</div>
                  <div className="text-xs text-blue-100">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">4/8</div>
                  <div className="text-xs text-blue-100">Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">47h</div>
                  <div className="text-xs text-blue-100">Learned</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Milestones */}
          <div className="lg:col-span-3">
            <h2 className="font-semibold text-lg lg:text-xl mb-4">Frontend Developer Milestones</h2>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 lg:left-5 top-0 bottom-0 w-0.5 bg-border"></div>

              <div className="space-y-6 lg:space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative pl-12 lg:pl-16">
                    {/* Icon */}
                    <div className="absolute left-0 top-0">
                      {milestone.status === "completed" ? (
                        <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-green-500 flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 lg:h-6 lg:w-6 text-white" />
                        </div>
                      ) : milestone.status === "in-progress" ? (
                        <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-primary flex items-center justify-center animate-pulse">
                          <Play className="h-4 w-4 lg:h-5 lg:w-5 text-white" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-muted flex items-center justify-center">
                          <Lock className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div
                      className={`bg-card rounded-xl border border-border p-4 lg:p-6 hover:shadow-md transition-shadow ${
                        milestone.status === "locked" ? "opacity-60" : ""
                      }`}
                    >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{milestone.title}</h3>
                      {milestone.status === "completed" && (
                        <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                          Completed
                        </span>
                      )}
                      {milestone.status === "in-progress" && (
                        <span className="text-xs text-primary font-medium">In Progress</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      {milestone.courses.map((course, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            if (milestone.status !== "locked") {
                              navigate(`/course/${index + 1}`);
                            }
                          }}
                          className={`text-sm flex items-center gap-2 ${
                            milestone.status === "locked"
                              ? "text-muted-foreground cursor-not-allowed"
                              : "text-foreground hover:text-primary cursor-pointer"
                          }`}
                        >
                          <Circle className="h-3 w-3" />
                          {course}
                        </div>
                      ))}
                    </div>

                    {milestone.status === "in-progress" && (
                      <button
                        onClick={() => navigate("/course/2")}
                        className="mt-3 w-full py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity"
                      >
                        Continue Learning
                      </button>
                    )}
                      </div>
                    </div>
                  
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats - Mobile */}
        <div className="lg:hidden bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-5 w-5" />
            <h3 className="font-semibold">Your Progress</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold">45%</div>
              <div className="text-xs text-blue-100">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">4/8</div>
              <div className="text-xs text-blue-100">Courses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">47h</div>
              <div className="text-xs text-blue-100">Learned</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
