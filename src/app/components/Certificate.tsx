import { useNavigate, useParams } from "react-router";
import { Award, Download, Share2, CheckCircle2 } from "lucide-react";

export function Certificate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const certificate = {
    studentName: "Alex Johnson",
    courseName: "JavaScript Fundamentals",
    completionDate: "June 4, 2026",
    instructorName: "Sarah Johnson",
    score: 95,
    certificateId: "CL-JS-2026-" + id,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#1e40af] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Success Message */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-lg mb-4">
            <Award className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Congratulations!</h1>
          <p className="text-blue-100">You've successfully completed the course</p>
        </div>

        {/* Certificate */}
        <div className="bg-white dark:bg-card rounded-2xl shadow-2xl p-6 mb-6">
          {/* Header */}
          <div className="text-center mb-6 pb-4 border-b border-border">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] mb-3">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold mb-1">Certificate of Completion</h2>
            <p className="text-sm text-muted-foreground">CodeLearn Platform</p>
          </div>

          {/* Content */}
          <div className="space-y-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground mb-1">This is to certify that</p>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] bg-clip-text text-transparent">
                {certificate.studentName}
              </h3>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">has successfully completed</p>
              <h4 className="text-lg font-semibold">{certificate.courseName}</h4>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="bg-muted rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Completion Date</p>
                <p className="text-sm font-medium">{certificate.completionDate}</p>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Final Score</p>
                <p className="text-sm font-medium">{certificate.score}%</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Instructor</p>
                  <p className="text-sm font-medium">{certificate.instructorName}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Certificate ID</p>
                  <p className="text-xs font-mono">{certificate.certificateId}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Seal */}
          <div className="mt-6 flex justify-center">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full border-2 border-white dark:border-card"></div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button className="w-full py-3 bg-white dark:bg-card text-foreground rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <Download className="h-5 w-5" />
            Download Certificate
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
              <Share2 className="h-5 w-5" />
              Share
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-colors"
            >
              Dashboard
            </button>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <h3 className="font-semibold text-white mb-3 text-center">Course Achievements</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { emoji: "🏆", label: "Completed" },
              { emoji: "⚡", label: "Fast Learner" },
              { emoji: "💯", label: "Perfect Score" },
              { emoji: "🎯", label: "All Lessons" },
            ].map((achievement, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl mb-1">{achievement.emoji}</div>
                <p className="text-xs text-blue-100">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
