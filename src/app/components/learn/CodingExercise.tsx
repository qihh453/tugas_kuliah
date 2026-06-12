import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ChevronLeft,
  Play,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Trophy,
} from "lucide-react";

export function CodingExercise() {
  const { id, exerciseId } = useParams();
  const navigate = useNavigate();
  const [code, setCode] = useState('// Write your code here\nconst greeting = "";\nconsole.log(greeting);');
  const [output, setOutput] = useState("");
  const [testResults, setTestResults] = useState<Array<{ test: string; passed: boolean }>>([]);
  const [showHint, setShowHint] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const exercise = {
    title: "Practice: Data Types",
    description: "Create a variable called 'greeting' and assign it the string 'Hello, World!'. Then log it to the console.",
    difficulty: "Easy",
    points: 50,
    hints: [
      "Use const to declare a constant variable",
      "Strings are enclosed in quotes",
      "Use console.log() to output to the console",
    ],
  };

  const handleRunCode = () => {
    try {
      const capturedLogs: string[] = [];
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        capturedLogs.push(args.join(" "));
      };

      eval(code);

      console.log = originalLog;
      setOutput(capturedLogs.join("\n"));

      const tests = [
        { test: "Variable 'greeting' is declared", passed: code.includes("greeting") },
        { test: "String value is assigned", passed: code.includes('"') || code.includes("'") },
        { test: "console.log is used", passed: code.includes("console.log") },
      ];
      setTestResults(tests);

      const allPassed = tests.every((t) => t.passed);
      if (allPassed) {
        setIsCompleted(true);
      }
    } catch (error: any) {
      setOutput(`Error: ${error.message}`);
      setTestResults([]);
    }
  };

  const handleReset = () => {
    setCode('// Write your code here\nconst greeting = "";\nconsole.log(greeting);');
    setOutput("");
    setTestResults([]);
    setIsCompleted(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(`/course/${id}`)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold truncate">{exercise.title}</h2>
            <p className="text-xs text-muted-foreground">Exercise 6</p>
          </div>
          <div className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs font-medium">
            {exercise.difficulty}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-md mx-auto px-4 py-6 space-y-4">
          {/* Instructions */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-semibold mb-2">Instructions</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {exercise.description}
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Trophy className="h-4 w-4 text-yellow-500" />
              <span className="text-muted-foreground">
                Complete to earn <span className="font-medium text-foreground">{exercise.points} points</span>
              </span>
            </div>
          </div>

          {/* Code Editor */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="bg-muted px-4 py-2 flex items-center justify-between border-b border-border">
              <span className="text-sm font-medium">Code Editor</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleReset}
                  className="p-1.5 hover:bg-accent rounded text-muted-foreground"
                  title="Reset"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm resize-none focus:outline-none"
              rows={10}
              spellCheck={false}
            />
          </div>

          {/* Run Button */}
          <button
            onClick={handleRunCode}
            className="w-full py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Play className="h-5 w-5" />
            Run Code
          </button>

          {/* Hints */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setShowHint(!showHint)}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                <span className="font-medium">Hints</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {showHint ? "Hide" : "Show"}
              </span>
            </button>
            {showHint && (
              <div className="px-4 pb-4 space-y-2">
                {exercise.hints.map((hint, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-muted-foreground">{idx + 1}.</span>
                    <span className="text-muted-foreground">{hint}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Output Console */}
          {output && (
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="bg-muted px-4 py-2 border-b border-border">
                <span className="text-sm font-medium">Console Output</span>
              </div>
              <div className="p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm min-h-[60px]">
                {output}
              </div>
            </div>
          )}

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-semibold mb-3">Test Results</h3>
              <div className="space-y-2">
                {testResults.map((result, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 text-sm p-2 rounded-lg ${
                      result.passed ? "bg-green-50 dark:bg-green-900/20" : "bg-red-50 dark:bg-red-900/20"
                    }`}
                  >
                    {result.passed ? (
                      <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                    )}
                    <span className={result.passed ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}>
                      {result.test}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Success Message */}
          {isCompleted && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-4 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Exercise Completed!</h3>
                  <p className="text-sm text-green-100">You earned {exercise.points} points</p>
                </div>
              </div>
              <button
                onClick={() => navigate(`/course/${id}`)}
                className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
              >
                Continue to Next Lesson
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
