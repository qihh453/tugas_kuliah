import { useNavigate } from "react-router";
import {
  BookOpen,
  Clock,
  Trophy,
  Target,
  TrendingUp,
  Award,
  Zap,
  Star,
  ChevronRight,
  Play,
} from "lucide-react";

export function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Courses Enrolled", value: "12", icon: BookOpen, color: "text-blue-600" },
    { label: "Hours Learned", value: "47", icon: Clock, color: "text-green-600" },
    { label: "Certificates", value: "5", icon: Trophy, color: "text-yellow-600" },
    { label: "Current Streak", value: "15", icon: Zap, color: "text-orange-600" },
  ];

  const inProgressCourses = [
    {
      id: "1",
      title: "JavaScript Fundamentals",
      progress: 65,
      thumbnail: "bg-gradient-to-br from-yellow-400 to-orange-500",
      nextLesson: "Arrays and Objects",
      timeLeft: "45 min",
    },
    {
      id: "2",
      title: "React Masterclass",
      progress: 40,
      thumbnail: "bg-gradient-to-br from-blue-400 to-cyan-500",
      nextLesson: "State Management",
      timeLeft: "1h 20min",
    },
    {
      id: "3",
      title: "Python for Beginners",
      progress: 80,
      thumbnail: "bg-gradient-to-br from-green-400 to-emerald-500",
      nextLesson: "File Handling",
      timeLeft: "30 min",
    },
  ];

  const badges = [
    { name: "Fast Learner", icon: "🚀", unlocked: true },
    { name: "Code Master", icon: "👨‍💻", unlocked: true },
    { name: "Perfect Score", icon: "💯", unlocked: true },
    { name: "7-Day Streak", icon: "🔥", unlocked: true },
    { name: "Team Player", icon: "🤝", unlocked: false },
    { name: "Bug Hunter", icon: "🐛", unlocked: false },
  ];

  const recentActivity = [
    { action: "Completed", item: "JavaScript Arrays Quiz", time: "2 hours ago" },
    { action: "Earned", item: "Fast Learner Badge", time: "1 day ago" },
    { action: "Started", item: "React Hooks Course", time: "2 days ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 lg:px-6 py-6 max-w-7xl">
        {/* Welcome Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold">Welcome back, Faith</h1>
          <p className="text-muted-foreground">Continue your learning journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6 lg:mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-4 lg:p-6 border border-border hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2 lg:mb-3">
                <stat.icon className={`h-5 w-5 lg:h-6 lg:w-6 ${stat.color}`} />
                <span className="text-2xl lg:text-3xl font-bold">{stat.value}</span>
              </div>
              <p className="text-xs lg:text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Learning Goals */}
            <div className="bg-card rounded-xl p-4 lg:p-6 border border-border">
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Weekly Goal
                </h3>
                <span className="text-sm text-muted-foreground">7/10 hours</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 lg:h-3 mb-2">
                <div className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] h-2 lg:h-3 rounded-full w-[70%]"></div>
              </div>
              <p className="text-xs lg:text-sm text-muted-foreground">3 hours to reach your weekly goal!</p>
            </div>

            {/* Continue Learning */}
            <div>
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <h2 className="font-semibold text-lg">Continue Learning</h2>
                <button
                  onClick={() => navigate("/courses")}
                  className="text-sm text-primary flex items-center gap-1 hover:underline"
                >
                  View All
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 lg:space-y-4">
                {inProgressCourses.map((course) => (
                  <div
                    key={course.id}
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="bg-card rounded-xl border border-border overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  >
                    <div className="flex gap-3 lg:gap-4 p-3 lg:p-4">
                      <div
                        className={`${course.thumbnail} w-20 h-20 lg:w-24 lg:h-24 rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <Play className="h-8 w-8 lg:h-10 lg:w-10 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1 lg:mb-2 truncate">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2 lg:mb-3 truncate">
                          Next: {course.nextLesson}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex-1 mr-2 lg:mr-3">
                            <div className="w-full bg-secondary rounded-full h-1.5 lg:h-2">
                              <div
                                className="bg-primary h-1.5 lg:h-2 rounded-full"
                                style={{ width: `${course.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <span className="text-xs lg:text-sm text-muted-foreground whitespace-nowrap">
                            {course.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions - Desktop */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <button
                onClick={() => navigate("/courses")}
                className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
              >
                <BookOpen className="h-8 w-8 mx-auto mb-3" />
                <span className="text-base font-medium">Browse Courses</span>
              </button>
              <button
                onClick={() => navigate("/learning-path")}
                className="bg-card border border-border rounded-xl p-6 text-center hover:bg-accent transition-colors"
              >
                <Target className="h-8 w-8 mx-auto mb-3" />
                <span className="text-base font-medium">Learning Path</span>
              </button>
            </div>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            {/* Achievement Badges */}
            <div id="badges">
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <h2 className="font-semibold text-lg">Achievement Badges</h2>
                <span className="text-sm text-muted-foreground">4/6</span>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-2 gap-3">
                {badges.map((badge) => (
                  <div
                    key={badge.name}
                    className={`bg-card rounded-xl p-4 border border-border text-center transition-all hover:scale-105 ${
                      badge.unlocked ? "" : "opacity-50"
                    }`}
                  >
                    <div className="text-3xl lg:text-4xl mb-2">{badge.icon}</div>
                    <p className="text-xs font-medium">{badge.name}</p>
                    {badge.unlocked && (
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="font-semibold mb-3 lg:mb-4 text-lg">Recent Activity</h2>
              <div className="bg-card rounded-xl border border-border divide-y divide-border">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="p-3 lg:p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{activity.action}</span> {activity.item}
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions - Mobile */}
        <div className="grid grid-cols-2 gap-3 mt-6 lg:hidden">
          <button
            onClick={() => navigate("/courses")}
            className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl p-4 text-center"
          >
            <BookOpen className="h-6 w-6 mx-auto mb-2" />
            <span className="text-sm font-medium">Browse Courses</span>
          </button>
          <button
            onClick={() => navigate("/learning-path")}
            className="bg-card border border-border rounded-xl p-4 text-center hover:bg-accent transition-colors"
          >
            <Target className="h-6 w-6 mx-auto mb-2" />
            <span className="text-sm font-medium">Learning Path</span>
          </button>
        </div>
      </div>
    </div>
  );
}
