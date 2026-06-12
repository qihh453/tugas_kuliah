import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Login } from "./components/auth/Login";
import { Register } from "./components/auth/Register";
import { Dashboard } from "./components/dashboard/Dashboard";
import { CourseCatalog } from "./components/courses/CourseCatalog";
import { LearningPath } from "./components/courses/LearningPath";
import { CourseDetail } from "./components/courses/CourseDetail";
import { VideoLesson } from "./components/learn/VideoLesson";
import { CodingExercise } from "./components/learn/CodingExercise";
import { Quiz } from "./components/learn/Quiz";
import { Certificate } from "./components/Certificate";
import { Forum } from "./components/Forum";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Login },
      { path: "register", Component: Register },
      { path: "dashboard", Component: Dashboard },
      { path: "courses", Component: CourseCatalog },
      { path: "learning-path", Component: LearningPath },
      { path: "course/:id", Component: CourseDetail },
      { path: "course/:id/lesson/:lessonId", Component: VideoLesson },
      { path: "course/:id/exercise/:exerciseId", Component: CodingExercise },
      { path: "course/:id/quiz/:quizId", Component: Quiz },
      { path: "certificate/:id", Component: Certificate },
      { path: "forum", Component: Forum },
    ],
  },
]);
