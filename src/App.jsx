import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";
import QuestionCard from "./components/QuestionCard";
import ResultCard from "./components/ResultCard";
import TaskForm from "./components/TaskForm";
import TaskTable from "./components/TaskTable";
import StatsCard from "./components/StatsCard";
import questions from "./data/questions";

export default function App() {
  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [allowNext, setAllowNext] = useState(false);

  // Task state
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  // Handle quiz answer submission (show explanation, enable next)
  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore((prev) => prev + 1);
    setAllowNext(true);
  };

  // Handle moving to next question
  const handleNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
      setAllowNext(false);
    } else {
      setQuizFinished(true);
    }
  };

  // Task handlers
  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    setEditTask(null);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const editTaskHandler = (task) => {
    setEditTask(task);
  };

  const cancelEdit = () => {
    setEditTask(null);
  };

  // Calculate progress percentage
  const progressPercentage = Math.round(
    (currentQuestionIndex / questions.length) * 100
  );

  // Background gradient based on progress percentage (blend colors)
  // The gradient color positions move based on progress percentage for a dynamic effect
  const gradientBackground = {
    background: `linear-gradient(270deg, 
      #ff6a6a,  /* red */
      #ffb86a,  /* orange */
      #fff86a,  /* yellow */
      #6aff91,  /* green */
      #6aeeff,  /* blue-ish */
      #ff6acb,  /* pink */
      #ff6a6a   /* red again for seamless looping */
    )`,
    backgroundSize: "1400% 1400%",
    animation: "gradientShift 20s ease infinite",
  };

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
      `}</style>
      <div
        style={gradientBackground}
        className="min-h-screen flex flex-col transition-colors duration-700"
      >
        {/* Navbar */}
        <Navbar />

        {/* Main content with backdrop and padding for readability */}
        <main className="flex-1 container mx-auto px-4 py-6 space-y-10 backdrop-blur-sm bg-white/40 rounded-lg shadow-lg">
          {/* Stats Section */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Dashboard Stats</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <StatsCard
                title="Completed Tasks"
                value={tasks.filter((t) => t.completed).length}
                description="Tasks finished"
                type="success"
              />
              <StatsCard
                title="Pending Tasks"
                value={tasks.filter((t) => !t.completed).length}
                description="Tasks waiting"
                type="warning"
              />
              <StatsCard
                title="Quiz Score"
                value={`${score} / ${questions.length}`}
                description="Current quiz score"
                type="info"
              />
              <StatsCard
                title="Progress"
                value={`${progressPercentage}%`}
                description="Quiz completion"
                type="default"
              />
            </div>
          </section>

          {/* Quiz Section */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Quiz</h2>
            {!quizFinished ? (
              <>
                <ProgressBar
                  current={currentQuestionIndex + 1}
                  total={questions.length}
                />
                <QuestionCard
                  question={questions[currentQuestionIndex]}
                  questionNumber={currentQuestionIndex + 1}
                  totalQuestions={questions.length}
                  onAnswer={handleAnswer}
                  onNext={handleNextQuestion}
                  allowNext={allowNext}
                />
              </>
            ) : (
              <ResultCard
                score={score}
                totalQuestions={questions.length}
                onRestart={() => {
                  setScore(0);
                  setCurrentQuestionIndex(0);
                  setQuizFinished(false);
                  setAllowNext(false);
                }}
              />
            )}
          </section>

          {/* Task Manager Section */}
          <section>
            <h2 className="text-2xl font-bold mb-4">
              {editTask ? "Edit Task" : "Add New Task"}
            </h2>
            <TaskForm
              onAddTask={addTask}
              onUpdateTask={updateTask}
              editTask={editTask}
              onCancelEdit={cancelEdit}
            />
            <TaskTable
              tasks={tasks}
              onDeleteTask={deleteTask}
              onToggleComplete={toggleComplete}
              onEditTask={editTaskHandler}
            />
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
