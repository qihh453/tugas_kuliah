import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Star, Clock, Users, BookOpen } from "lucide-react";

export function CourseCatalog() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "JavaScript", "Python", "React", "Node.js", "CSS", "Data Science"];

  const courses = [
    {
      id: "1",
      title: "JavaScript Fundamentals",
      description: "Master the basics of JavaScript programming",
      category: "JavaScript",
      level: "Beginner",
      rating: 4.8,
      students: 12500,
      duration: "8 hours",
      thumbnail: "bg-gradient-to-br from-yellow-400 to-orange-500",
      enrolled: true,
    },
    {
      id: "2",
      title: "React Masterclass",
      description: "Build modern web apps with React",
      category: "React",
      level: "Intermediate",
      rating: 4.9,
      students: 9800,
      duration: "12 hours",
      thumbnail: "bg-gradient-to-br from-blue-400 to-cyan-500",
      enrolled: true,
    },
    {
      id: "3",
      title: "Python for Beginners",
      description: "Learn Python from scratch",
      category: "Python",
      level: "Beginner",
      rating: 4.7,
      students: 15600,
      duration: "10 hours",
      thumbnail: "bg-gradient-to-br from-green-400 to-emerald-500",
      enrolled: true,
    },
    {
      id: "4",
      title: "Advanced CSS & Animations",
      description: "Create stunning UI with CSS",
      category: "CSS",
      level: "Advanced",
      rating: 4.6,
      students: 6200,
      duration: "6 hours",
      thumbnail: "bg-gradient-to-br from-pink-400 to-purple-500",
      enrolled: false,
    },
    {
      id: "5",
      title: "Node.js Backend Development",
      description: "Build scalable backend applications",
      category: "Node.js",
      level: "Intermediate",
      rating: 4.8,
      students: 8900,
      duration: "15 hours",
      thumbnail: "bg-gradient-to-br from-green-500 to-teal-500",
      enrolled: false,
    },
    {
      id: "6",
      title: "Data Science with Python",
      description: "Analyze data and build ML models",
      category: "Data Science",
      level: "Advanced",
      rating: 4.9,
      students: 11300,
      duration: "20 hours",
      thumbnail: "bg-gradient-to-br from-indigo-400 to-blue-500",
      enrolled: false,
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 lg:px-6 py-6 max-w-7xl">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold mb-1">Course Catalog</h1>
          <p className="text-muted-foreground">Explore and learn new skills</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4 lg:mb-6">
          <Search className="absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="w-full lg:max-w-md pl-10 lg:pl-12 pr-4 py-3 lg:py-4 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 lg:mb-8 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:bg-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => navigate(`/course/${course.id}`)}
              className="bg-card rounded-xl border border-border overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group"
            >
              {/* Thumbnail */}
              <div className={`${course.thumbnail} h-40 lg:h-48 flex items-center justify-center relative`}>
                <BookOpen className="h-12 w-12 lg:h-16 lg:w-16 text-white/80 group-hover:scale-110 transition-transform" />
                {course.enrolled && (
                  <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                    Enrolled
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 lg:p-5">
                <div className="mb-3">
                  <h3 className="font-semibold mb-2 line-clamp-1">{course.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs lg:text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 lg:h-4 lg:w-4 text-yellow-500 fill-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                    <span>{(course.students / 1000).toFixed(1)}K</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Level Badge & Action */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      course.level === "Beginner"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : course.level === "Intermediate"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                        : "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                    }`}
                  >
                    {course.level}
                  </span>
                  {!course.enrolled && (
                    <button className="text-sm text-primary font-medium hover:underline">
                      Enroll Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">No courses found</p>
          </div>
        )}
      </div>
    </div>
  );
}
