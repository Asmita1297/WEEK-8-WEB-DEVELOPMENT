import { useState, useEffect } from "react";
import { useAuth } from "../context/authContext";
import apiClient from "../api/apiClient";

const emptyForm = {
  title: "",
  description: "",
  dueDate: "",
};

const getId = (task) => task.id || task._id;

export default function Dashboard() {
  const { logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Retrieve tasks from MongoDB through the API
  useEffect(() => {
    const controller = new AbortController();

    const fetchTasks = async () => {
      try {
        const res = await apiClient.get("/tasks", {
          signal: controller.signal,
        });

        setTasks(res.data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.response?.data?.message ||
              "Unable to retrieve tasks."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTasks();

    return () => controller.abort();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Create or update a task
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.title.trim()) {
      setError("Task title is required.");
      return;
    }

    setSaving(true);

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate || null,
    };

    try {
      if (editingId) {
        const res = await apiClient.patch(
          `/tasks/${editingId}`,
          payload
        );

        setTasks((previous) =>
          previous.map((task) =>
            getId(task) === editingId ? res.data : task
          )
        );

        setSuccess("Task updated successfully.");
      } else {
        const res = await apiClient.post(
          "/tasks",
          payload
        );

        setTasks((previous) => [...previous, res.data]);

        setSuccess("Task created successfully.");
      }

      setFormData(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save the task."
      );
    } finally {
      setSaving(false);
    }
  };

  // Load an existing task into the edit form
  const editTask = (task) => {
    setEditingId(getId(task));

    setFormData({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate
        ? task.dueDate.slice(0, 10)
        : "",
    });

    setError("");
    setSuccess("");
  };

  // Change task completion status
  const toggleComplete = async (task) => {
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const res = await apiClient.patch(
        `/tasks/${getId(task)}`,
        {
          isCompleted: !task.isCompleted,
        }
      );

      setTasks((previous) =>
        previous.map((item) =>
          getId(item) === getId(task)
            ? res.data
            : item
        )
      );

      setSuccess("Task status updated.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update task status."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete a task only after server success
  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) {
      return;
    }

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await apiClient.delete(`/tasks/${id}`);

      setTasks((previous) =>
        previous.filter((task) => getId(task) !== id)
      );

      if (editingId === id) {
        setEditingId(null);
        setFormData(emptyForm);
      }

      setSuccess("Task deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete the task."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") {
      return task.isCompleted;
    }

    if (filter === "incomplete") {
      return !task.isCompleted;
    }

    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.isCompleted
  ).length;

  return (
    <div className="dashboard">
      <header className="navbar">
        <h2>Task Manager</h2>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <h1>My Tasks</h1>
        <p>Organise and manage your daily activities.</p>

        <div className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <strong>{tasks.length}</strong>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <strong>{completedCount}</strong>
          </div>

          <div className="stat-card">
            <h3>Incomplete</h3>
            <strong>
              {tasks.length - completedCount}
            </strong>
          </div>
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message" role="status">
            {success}
          </div>
        )}

        <section className="task-form">
          <h2>
            {editingId ? "Edit Task" : "Add New Task"}
          </h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="task-title">Task Title</label>

            <input
              id="task-title"
              type="text"
              name="title"
              placeholder="Enter task title"
              value={formData.title}
              onChange={handleChange}
              maxLength={100}
              required
            />

            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              placeholder="Enter task description"
              value={formData.description}
              onChange={handleChange}
            />

            <label htmlFor="due-date">Due Date</label>

            <input
              id="due-date"
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={saving || loading}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Task"
                  : "Add Task"}
            </button>

            {editingId && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setEditingId(null);
                  setFormData(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <div className="filter-bar">
          <h2>Task List</h2>

          <select
            aria-label="Filter tasks"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Tasks</option>
            <option value="completed">Completed</option>
            <option value="incomplete">Incomplete</option>
          </select>
        </div>

        {loading ? (
          <div className="task-grid" role="status">
            <div className="skeleton" />
            <div className="skeleton" />
            <div className="skeleton" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <p className="empty-state">No tasks found.</p>
        ) : (
          <div className="task-grid">
            {filteredTasks.map((task) => (
              <article
                key={getId(task)}
                className={`task-card ${
                  task.isCompleted ? "completed" : ""
                }`}
              >
                <span
                  className={`status ${
                    task.isCompleted ? "done" : "pending"
                  }`}
                >
                  {task.isCompleted
                    ? "Completed"
                    : "Incomplete"}
                </span>

                <h3>{task.title}</h3>

                <p>
                  {task.description || "No description"}
                </p>

                <p className="due-date">
                  Due Date:{" "}
                  {task.dueDate
                    ? task.dueDate.slice(0, 10)
                    : "Not specified"}
                </p>

                <div className="task-actions">
                  <button
                    className="complete-btn"
                    disabled={saving}
                    onClick={() => toggleComplete(task)}
                  >
                    {task.isCompleted
                      ? "Mark Incomplete"
                      : "Complete"}
                  </button>

                  <button
                    className="edit-btn"
                    disabled={saving}
                    onClick={() => editTask(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    disabled={saving}
                    onClick={() =>
                      deleteTask(getId(task))
                    }
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}