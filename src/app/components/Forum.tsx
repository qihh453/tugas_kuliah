import { useState } from "react";
import { Search, MessageSquare, ThumbsUp, MessageCircle, TrendingUp, Plus } from "lucide-react";

export function Forum() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "trending" | "my-posts">("all");

  const discussions = [
    {
      id: 1,
      title: "How to use async/await with fetch?",
      author: "John Doe",
      avatar: "bg-gradient-to-br from-blue-400 to-cyan-500",
      course: "JavaScript Fundamentals",
      replies: 12,
      likes: 24,
      timeAgo: "2 hours ago",
      tags: ["JavaScript", "Async"],
    },
    {
      id: 2,
      title: "Best practices for React component structure",
      author: "Sarah Miller",
      avatar: "bg-gradient-to-br from-pink-400 to-purple-500",
      course: "React Masterclass",
      replies: 8,
      likes: 15,
      timeAgo: "5 hours ago",
      tags: ["React", "Best Practices"],
    },
    {
      id: 3,
      title: "Understanding Python decorators",
      author: "Mike Chen",
      avatar: "bg-gradient-to-br from-green-400 to-emerald-500",
      course: "Python for Beginners",
      replies: 6,
      likes: 18,
      timeAgo: "1 day ago",
      tags: ["Python", "Decorators"],
    },
    {
      id: 4,  
      title: "How to optimize CSS animations for mobile?",
      author: "Emma Wilson",
      avatar: "bg-gradient-to-br from-orange-400 to-red-500",
      course: "Advanced CSS",
      replies: 15,
      likes: 32,
      timeAgo: "2 days ago",
      tags: ["CSS", "Performance"],
    },
  ];

  const filteredDiscussions = discussions.filter((discussion) =>
    discussion.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 lg:px-6 py-6 max-w-5xl space-y-4 lg:space-y-6">
        {/* Header & Search */}
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-6">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-2xl lg:text-3xl font-bold mb-1">Discussion Forum</h1>
            <p className="text-muted-foreground">Ask questions and share knowledge</p>
          </div>

          {/* Search */}
          <div className="relative lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {(["all", "trending", "my-posts"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:bg-accent"
              }`}
            >
              {tab === "all" && "All Discussions"}
              {tab === "trending" && "Trending"}
              {tab === "my-posts" && "My Posts"}
            </button>
          ))}
        </div>

        {/* New Post Button */}
        <button className="w-full lg:max-w-xs py-3 lg:py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
          <Plus className="h-5 w-5" />
          Start New Discussion
        </button>

        {/* Main Grid */}
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Discussions List */}
          <div className="lg:col-span-2 space-y-3 lg:space-y-4 mb-6 lg:mb-0">
            {filteredDiscussions.map((discussion) => (
              <div
                key={discussion.id}
                className="bg-card border border-border rounded-xl p-4 lg:p-5 hover:shadow-md transition-shadow cursor-pointer"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`${discussion.avatar} w-10 h-10 lg:w-12 lg:h-12 rounded-full flex-shrink-0`}></div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold lg:text-lg mb-1 line-clamp-2">{discussion.title}</h3>
                    <div className="flex items-center gap-2 text-xs lg:text-sm text-muted-foreground">
                      <span>{discussion.author}</span>
                      <span>•</span>
                      <span>{discussion.timeAgo}</span>
                    </div>
                  </div>
                </div>

              {/* Course */}
              <div className="mb-3">
                <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {discussion.course}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {discussion.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="h-4 w-4" />
                    <span>{discussion.replies}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{discussion.likes}</span>
                  </div>
                </div>
              </div>
            ))}

            {filteredDiscussions.length === 0 && (
              <div className="text-center py-16">
                <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground">No discussions found</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Popular Topics */}
            <div className="bg-card border border-border rounded-xl p-4 lg:p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg">Popular Topics</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["JavaScript", "React", "Python", "CSS", "Node.js", "TypeScript"].map((topic) => (
                  <button
                    key={topic}
                    className="px-3 py-1.5 bg-muted hover:bg-accent rounded-lg text-sm transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
