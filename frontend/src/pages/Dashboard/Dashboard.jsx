import React, { useState, useEffect, useCallback } from "react";
import api from "../../utils/api";
import "./Dashboard.css";

const Dashboard = ({ user, showAlert, setOpenTask, setOpenTeam }) => {
  const role = user?.role;
  const [allTasks, setAllTasks] = useState([]); // Holds everything for counts
  const [recentTasks, setRecentTasks] = useState([]); // Holds only the top 5[cite: 6]
  const [loading, setLoading] = useState(true);
  const [userCount, setUserCount] = useState(0);
  const [teamCount, setTeamCount] = useState(0);

  const fetchDashboardData = useCallback(async () => {
    try {
      const taskRes = await api.get("/task");
      const tasksFromServer = taskRes.data.tasks || [];

      // 1. Store everything for the "Total Tasks" cards[cite: 6]
      setAllTasks(tasksFromServer);

      // 2. Filter only the top 5 for the "Recent Tasks" table[cite: 6]
      const sorted = [...tasksFromServer]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
      setRecentTasks(sorted);

      if (role === "admin") {
        const [uRes, tRes] = await Promise.all([
          api.get("/auth/users"),
          api.get("/team/teams"),
        ]);
        setUserCount(uRes.data.users?.length || 0);
        setTeamCount(tRes.data.count || 0);
      }
    } catch (err) {
      console.error("Dashboard data error:", err);
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Pass the refresh function to the modals
  const handleTaskCreate = () => {
    setOpenTask({
      show: true,
      onSuccess: fetchDashboardData,
    });
  };

  const handleTeamCreate = () => {
    setOpenTeam({
      show: true,
      onSuccess: fetchDashboardData,
    });
  };

  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      await api.patch(`/task/${taskId}`, { status: newStatus });
      // Refresh data to keep counts and table in sync
      fetchDashboardData();
      showAlert(`Status updated to ${newStatus}`, "success");
    } catch (err) {
      showAlert("Failed to update status", "error");
    }
  };

  if (loading) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard">
      <h2 className="title">Welcome back, {user?.name}</h2>

      <div className="cards">
        {role === "admin" && (
          <>
            <div className="card">
              <p>Total Users</p>
              <h3>{userCount}</h3>
            </div>
            <div className="card">
              <p>Total Teams</p>
              <h3>{teamCount}</h3>
            </div>
          </>
        )}
        <div className="card">
          <p>Total Tasks</p>
          <h3>{allTasks.length}</h3> {/* Uses full list[cite: 6] */}
        </div>
        <div className="card">
          <p>In Progress</p>
          <h3>{allTasks.filter((t) => t.status === "in-progress").length}</h3>
        </div>
        <div className="card">
          <p>Completed</p>
          <h3>{allTasks.filter((t) => t.status === "done").length}</h3>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h3>Recent Tasks</h3>
          <div className="header-actions">
            {role === "admin" && (
              <button className="create-btn" onClick={handleTeamCreate}>
                + Create Team
              </button>
            )}
            {role !== "employee" && (
              <button className="create-btn" onClick={handleTaskCreate}>
                + Create Task
              </button>
            )}
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Status</th>
              <th>Assigned To</th>
              {role === "admin" && <th>Team</th>}
              <th>Quick Edit</th>
            </tr>
          </thead>
          <tbody>
            {recentTasks.map((task) => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>
                  <span className={`status ${task.status}`}>{task.status}</span>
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
