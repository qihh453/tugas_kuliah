import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  XCircle,
  Award,
  Trophy,
} from "lucide-react";

export function Quiz() {
  const { id, quizId } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);

  const quiz = {
    title: "Variables Quiz",
    description: "Test your knowledge of JavaScript variables",
    totalQuestions: 5,
    passingScore: 70,
    timeLimit: 10,
  };

  const questions = [
    {
      id: 1,
      question: "Which keyword is used to declare a constant variable in JavaScript?",
      options: ["var", "let", "const", "constant"],
      correctAnswer: 2,
      explanation: "The 'const' keyword is used to declare constants in JavaScript.",
    },
    {
      id: 2,
      question: "What will be the output of: typeof 42",
      options: ["'integer'", "'number'", "'digit'", "'float'"],
      correctAnswer: 1,
      explanation: "In JavaScript, all numbers are of type 'number', including integers.",
    },
    {
      id: 3,
      question: "Which of these is NOT a primitive data type in JavaScript?",
      options: ["string", "boolean", "array", "number"],
      correctAnswer: 2,
      explanation: "Array is an object type, not a primitive data type.",
    },
    {
      id: 4,
      question: "What is the value of: let x; console.log(x);",
      options: ["null", "undefined", "0", "''"],
      correctAnswer: 1,
      explanation: "Variables declared but not assigned a value are undefined.",
    },
    {
      id: 5,
      question: "Can you reassign a value to a variable declared with 'const'?",
      options: ["Yes", "No", "Only once", "Only numbers"],
      correctAnswer: 1,
      explanation: "Variables declared with 'const' cannot be reassigned.",
    },
  ];

  const handleSelectAnswer = (answerIndex: number) => {
    if (!isSubmitted) {
      setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: answerIndex });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const score = isSubmitted ? calculateScore() : 0;
  const passed = score >= quiz.passingScore;

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 lg:px-6 py-6 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-6">
            <div
              className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                passed
                  ? "bg-gradient-to-br from-green-400 to-emerald-500"
                  : "bg-gradient-to-br from-orange-400 to-red-500"
              }`}
            >
              {passed ? (
                <Trophy className="h-10 w-10 text-white" />
              ) : (
                <Award className="h-10 w-10 text-white" />
              )}
            </div>
            <h1 className="text-2xl font-bold mb-2">
              {passed ? "Congratulations!" : "Good Effort!"}
            </h1>
            <p className="text-muted-foreground">
              {passed
                ? "You passed the quiz!"
                : "Keep practicing to improve your score"}
            </p>
          </div>

          {/* Score Card */}
          <div className="bg-card border border-border rounded-xl p-6 lg:p-8 mb-6 lg:mb-8">
            <div className="text-center mb-6">
              <div className="text-5xl lg:text-6xl font-bold mb-3">{score}%</div>
              <p className="text-lg text-muted-foreground">Your Score</p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-xl font-semibold text-green-600 dark:text-green-400">
                  {Object.keys(selectedAnswers).filter(
                    (key) =>
                      selectedAnswers[Number(key)] ===
                      questions[Number(key)].correctAnswer
                  ).length}
                </div>
                <div className="text-xs text-muted-foreground">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-red-600 dark:text-red-400">
                  {questions.length -
                    Object.keys(selectedAnswers).filter(
                      (key) =>
                        selectedAnswers[Number(key)] ===
                        questions[Number(key)].correctAnswer
                    ).length}
                </div>
                <div className="text-xs text-muted-foreground">Wrong</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold">{questions.length}</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
            </div>
          </div>

          {/* Review Answers */}
          <div className="space-y-4 lg:space-y-5 mb-6 lg:mb-8">
            <h2 className="font-semibold text-lg lg:text-xl">Review Answers</h2>
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div key={question.id} className="bg-card border border-border rounded-xl p-4">
                  <div className="flex items-start gap-2 mb-3">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium mb-2">
                        {index + 1}. {question.question}
                      </p>
                      {userAnswer !== undefined && (
                        <p className="text-sm mb-1">
                          <span className="text-muted-foreground">Your answer: </span>
                          <span className={isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                            {question.options[userAnswer]}
                          </span>
                        </p>
                      )}
                      {!isCorrect && (
                        <p className="text-sm mb-1">
                          <span className="text-muted-foreground">Correct answer: </span>
                          <span className="text-green-600 dark:text-green-400">
                            {question.options[question.correctAnswer]}
                          </span>
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground mt-2">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {passed && (
              <button
                onClick={() => navigate("/certificate/1")}
                className="w-full py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl hover:opacity-90 transition-opacity"
              >
                View Certificate
              </button>
            )}
            <button
              onClick={() => navigate(`/course/${id}`)}
              className="w-full py-3 border border-border rounded-xl hover:bg-accent transition-colors"
            >
              Back to Course
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate(`/course/${id}`)}
              className="p-2 hover:bg-accent rounded-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="font-semibold">{quiz.title}</h2>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}</span>
            </div>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-secondary rounded-full h-1.5">
              <div
                className="bg-primary h-1.5 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {currentQuestion + 1}/{questions.length}
            </span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="mb-6">
            <span className="text-sm text-muted-foreground">Question {currentQuestion + 1}</span>
            <h3 className="text-lg font-semibold mt-1">{question.question}</h3>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  selectedAnswer === index
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-accent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedAnswer === index
                        ? "border-primary bg-primary"
                        : "border-border"
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky bottom-0 bg-card border-t border-border px-4 py-4">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-4 py-2 border border-border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent transition-colors"
          >
            Previous
          </button>

          <div className="flex-1"></div>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length !== questions.length}
              className="px-6 py-2 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
