import { useState, useEffect } from "react";

export default function TaskForm({ onAddTask, onUpdateTask, editTask, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  // When editing, populate form
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setDueDate(editTask.dueDate || "");
      setPriority(editTask.priority);
    } else {
      // reset when no edit
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("Medium");
      setError("");
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required!");
      return;
    }

    const task = {
      id: editTask ? editTask.id : Date.now(),
      title,
      description,
      dueDate,
      priority,
      completed: editTask ? editTask.completed : false,
    };

    if (editTask) {
      onUpdateTask(task);
    } else {
      onAddTask(task);
    }

    // Clear form only if adding new
    if (!editTask) {
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("Medium");
      setError("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-500
        shadow-lg rounded-xl p-8 max-w-lg mx-auto mb-8 relative overflow-hidden
        animate-fadeIn"
      noValidate
    >
      {/* Glowing animated background effect */}
      <span
        aria-hidden="true"
        className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white opacity-10 blur-3xl animate-blob"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-pink-300 opacity-20 blur-3xl animate-blob animation-delay-2000"
      />

      <h2 className="text-3xl font-extrabold mb-6 text-white drop-shadow-lg">
        {editTask ? "Edit Task" : "Add New Task"}
      </h2>

      {/* Title */}
      <div className="mb-5">
        <label className="block text-white font-semibold mb-2">
          Task Title <span className="text-yellow-300">*</span>
        </label>
        <input
          type="text"
          value={title}
          maxLength={100}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          className={`w-full rounded-lg px-4 py-3 font-semibold
            focus:outline-none focus:ring-4 focus:ring-yellow-300
            transition-shadow duration-300
            ${
              title.length > 80
                ? "ring-2 ring-red-400 border-red-400"
                : "ring-0 border-transparent"
            }`}
        />
      </div>

      {/* Description */}
      <div className="mb-5">
        <label className="block text-white font-semibold mb-2">Description</label>
        <textarea
          value={description}
          maxLength={200}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task details (optional)"
          rows={4}
          className={`w-full rounded-lg px-4 py-3 font-semibold
            resize-none focus:outline-none focus:ring-4 focus:ring-yellow-300
            transition-shadow duration-300
            ${
              description.length > 180
                ? "ring-2 ring-red-400 border-red-400"
                : "ring-0 border-transparent"
            }`}
        />
        <div
          className={`text-sm font-mono mt-1 ${
            description.length > 180 ? "text-red-300" : "text-yellow-200"
          }`}
        >
          {description.length} / 200 characters
        </div>
      </div>

      {/* Due Date and Priority */}
      <div className="flex space-x-6 mb-5">
        <div className="flex-1">
          <label className="block text-white font-semibold mb-2">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-lg px-4 py-3 font-semibold
              focus:outline-none focus:ring-4 focus:ring-yellow-300"
          />
        </div>

        <div className="flex-1">
          <label className="block text-white font-semibold mb-2">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full rounded-lg px-4 py-3 font-semibold
              focus:outline-none focus:ring-4 focus:ring-yellow-300"
          >
            <option value="Low">🟢 Low</option>
            <option value="Medium">🟡 Medium</option>
            <option value="High">🔴 High</option>
          </select>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p className="mb-5 text-yellow-200 font-semibold text-center drop-shadow">
          {error}
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-end space-x-4">
        {editTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="bg-yellow-300 hover:bg-yellow-400 text-purple-900 font-bold px-6 py-3 rounded-lg
              shadow-lg transition transform hover:-translate-y-1"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          className="relative overflow-hidden bg-yellow-400 hover:bg-yellow-500 text-purple-900
            px-8 py-3 rounded-lg font-extrabold shadow-lg transition transform hover:scale-105
            focus:outline-none focus:ring-4 focus:ring-yellow-300"
        >
          {editTask ? "Update Task" : "Add Task"}

          <span className="absolute top-0 left-0 w-0 h-full bg-white opacity-20 animate-shimmer"></span>
        </button>
      </div>
    </form>
  );
}
