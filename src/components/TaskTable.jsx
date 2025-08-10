import { useState } from "react";

export default function TaskTable({ tasks, onDeleteTask, onToggleComplete, onEditTask }) {
  const [sortBy, setSortBy] = useState("date"); // 'date' or 'priority'

  // Get Tailwind color classes for priority with pulse animation
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-gradient-to-r from-red-500 to-red-700 text-white animate-pulse";
      case "Medium":
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white animate-pulse";
      case "Low":
        return "bg-gradient-to-r from-green-400 to-green-600 text-white animate-pulse";
      default:
        return "bg-gray-300 text-black";
    }
  };

  // Get due status string and color
  const getDueStatus = (dueDate) => {
    if (!dueDate) return { text: "No due date", color: "text-gray-400" };
    const today = new Date();
    const due = new Date(dueDate);
    const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: "❌ Overdue", color: "text-red-600 font-bold" };
    if (diffDays === 0) return { text: "⏳ Due today", color: "text-yellow-600 font-semibold" };
    if (diffDays === 1) return { text: "📅 Due tomorrow", color: "text-yellow-500" };
    return { text: `🗓 Due in ${diffDays} days`, color: "text-green-600" };
  };

  // Sort tasks by selected criteria
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === "date") {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === "priority") {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return 0;
  });

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-xl border border-gray-200 p-6">
      {/* Header with sort selector */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-extrabold text-gray-900 select-none">Task List</h2>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          aria-label="Sort tasks"
        >
          <option value="date">Sort by Due Date</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>

      {/* Empty state */}
      {tasks.length === 0 ? (
        <p className="text-center text-gray-500 italic py-10 select-none">
          No tasks yet. Add one above to get started!
        </p>
      ) : (
        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-indigo-100 text-indigo-900 select-none">
                <th className="p-4 border-b font-semibold text-left">Task</th>
                <th className="p-4 border-b font-semibold text-left">Priority</th>
                <th className="p-4 border-b font-semibold text-left">Due Date</th>
                <th className="p-4 border-b font-semibold text-left">Status</th>
                <th className="p-4 border-b font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedTasks.map((task) => {
                const dueStatus = getDueStatus(task.dueDate);
                return (
                  <tr
                    key={task.id}
                    className={`transition-colors duration-300 ${
                      task.completed
                        ? "bg-gray-100 line-through text-gray-400"
                        : "bg-gradient-to-r from-white via-indigo-50 to-white hover:from-indigo-50 hover:to-indigo-100"
                    }`}
                  >
                    {/* Task title & description */}
                    <td className="p-4 max-w-xs">
                      <div className="font-semibold truncate">{task.title}</div>
                      {task.description && (
                        <p className="text-sm text-gray-600 truncate">{task.description}</p>
                      )}
                    </td>

                    {/* Priority badge */}
                    <td className="p-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${getPriorityColor(
                          task.priority
                        )}`}
                        aria-label={`Priority: ${task.priority}`}
                      >
                        {task.priority}
                      </span>
                    </td>

                    {/* Due Date */}
                    <td className="p-4 text-sm text-gray-700 select-none">
                      {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : <span className="italic text-gray-400">—</span>}
                    </td>

                    {/* Due Status */}
                    <td className={`p-4 text-sm select-none ${dueStatus.color}`}>
                      {dueStatus.text}
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-center space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => onToggleComplete(task.id)}
                        aria-label={task.completed ? "Undo completion" : "Mark as complete"}
                        className={`transform transition duration-200 rounded px-3 py-1 font-semibold text-white shadow-md focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                          task.completed
                            ? "bg-gray-400 hover:bg-gray-500 focus:ring-gray-600"
                            : "bg-green-600 hover:bg-green-700 focus:ring-green-800"
                        }`}
                        type="button"
                        style={{ willChange: "transform" }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      >
                        {task.completed ? "Undo" : "Complete"}
                      </button>

                      <button
                        onClick={() => onEditTask(task)}
                        aria-label="Edit task"
                        className="transform transition duration-200 bg-blue-600 hover:bg-blue-700 focus:ring-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-1 rounded px-3 py-1 font-semibold text-white shadow-md"
                        type="button"
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => onDeleteTask(task.id)}
                        aria-label="Delete task"
                        className="transform transition duration-200 bg-red-600 hover:bg-red-700 focus:ring-red-800 focus:outline-none focus:ring-2 focus:ring-offset-1 rounded px-3 py-1 font-semibold text-white shadow-md"
                        type="button"
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
