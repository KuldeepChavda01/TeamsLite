import React, { useState, useEffect, useCallback } from "react";
import api from "../../utils/api";
import "./Tasks.css";

const Tasks = ({ user, setOpenTask, showAlert }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = user?.role;

  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.get("/task");
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();

    window.addEventListener("focus", fetchTasks);
    return () => window.removeEventListener("focus", fetchTasks);
  }, [fetchTasks]);

  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      await api.patch(`/task/${taskId}`, { status: newStatus });
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t)),
      );
      showAlert(`Task updated to ${newStatus}`, "success");
    } catch (err) {
      showAlert("Failed to update status", "error");
    }
  };

  if (loading) return <div className="tasks">Loading tasks...</div>;

  return (
    <div className="tasks">
      <div className="tasks-header">
        <h2 className="title">Task Management</h2>
        {role !== "employee" && (
          <button onClick={() => setOpenTask(true)} className="create-btn">
            + Create Task
          </button>
        )}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Assigned To</th>
              {role === "admin" && <th>Team</th>}
              <th>Quick Edit</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <tr key={task._id}>
                  <td className="task-title">{task.title}</td>
                  <td>
                    <span className={`status ${task.status}`}>
                      {task.status}
                    </span>
                  </td>
                  <td>{task.assignedTo?.name || "Unassigned"}</td>
                  {role === "admin" && <td>{task.teamId?.name || "N/A"}</td>}
                  <td>
                    <select
                      className="status-select"
                      value={task.status}
                      onChange={(e) =>
                        handleStatusUpdate(task._id, e.target.value)
                      }
                    >
                      <option value="todo">Todo</option>
                      <option value="in-progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === "admin" ? 5 : 4} className="no-data">
                  No tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tasks;
