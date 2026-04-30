import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import "./TeamModal.css";

const TeamModal = ({ isOpen, onClose, showAlert }) => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    manager: "",
    members: [],
  });

  useEffect(() => {
    if (isOpen) {
      const fetchUsers = async () => {
        try {
          const res = await api.get("/auth/users");
          setUsers(res.data.users || []);
        } catch (err) {
          showAlert("Could not load users", "error");
        }
      };
      fetchUsers();
    }
  }, [isOpen, showAlert]);

  const handleMemberChange = (e) => {
    const options = e.target.options;
    const selectedIds = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedIds.push(options[i].value);
      }
    }
    setFormData({ ...formData, members: selectedIds });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/team", formData);
      showAlert("Team created successfully!", "success");
      onClose();
    } catch (err) {
      showAlert(
        err.response?.data?.message || "Failed to create team",
        "error",
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Create New Team</h2>
        <p>Assign a manager and select team members.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Team Name</label>
            <input
              type="text"
              placeholder="e.g. Moto Development Team"
              required
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="input-group">
            <label>Manager</label>
            <select
              required
              onChange={(e) =>
                setFormData({ ...formData, manager: e.target.value })
              }
            >
              <option value="">Select Manager</option>
              {users
                .filter((u) => u.role === "manager")
                .map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="input-group">
            <label>Members (Hold Ctrl/Cmd to select multiple)</label>
            <select
              multiple
              className="multi-select"
              onChange={handleMemberChange}
            >
              {users
                .filter((u) => u.role === "employee")
                .map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="create-confirm-btn">
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeamModal;
