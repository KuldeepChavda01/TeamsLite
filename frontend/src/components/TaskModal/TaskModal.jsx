import "./TaskModal.css";
import { useState, useEffect } from "react";
import api from "../../utils/api";

const TaskModal = ({ isOpen, setOpen, showAlert, user }) => {
  const [teams, setTeams] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    assignedTo: "",
    teamId: "",
  });

  useEffect(() => {
    if (isOpen) {
      const fetchData = async () => {
        try {
          if (user.role === "admin") {
            const res = await api.get("/team/teams");
            setTeams(res.data.teams || []);
          } else {
            const res = await api.get("/team/my-team");
            setTeams([res.data.team]);
            setForm((prev) => ({ ...prev, teamId: res.data.team._id }));
            setMembers(res.data.team.members || []);
          }
        } catch (err) {
          console.error("Error loading modal data", err);
        }
      };
      fetchData();
    }
  }, [isOpen, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "teamId" && user.role === "admin") {
      const selectedTeam = teams.find((t) => t._id === value);
      setMembers(selectedTeam?.members || []);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/task", form);
      showAlert("Task created successfully!", "success");
      setOpen(false);
      setForm({
        title: "",
        description: "",
        status: "todo",
        assignedTo: "",
        teamId: "",
      });
    } catch (err) {
      showAlert(
        err.response?.data?.message || "Failed to create task",
        "error",
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Create New Task</h2>
        <p>Fill in the details to assign a new task.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Title</label>
            <input
              name="title"
              placeholder="e.g. Fix Navigation Bug"
              required
              value={form.title}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Provide details about the task..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="input-group">
            <label>Select Team</label>
            <select
              name="teamId"
              value={form.teamId}
              onChange={handleChange}
              required
            >
              <option value="">Choose a team</option>
              {teams.map((team) => (
                <option key={team._id} value={team._id}>
                  {team.name}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Assign Member</label>
            <select
              name="assignedTo"
              value={form.assignedTo}
              onChange={handleChange}
              required
            >
              <option value="">Choose a member</option>
              {members.map((member) => (
                <option key={member._id} value={member._id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="create-confirm-btn">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
