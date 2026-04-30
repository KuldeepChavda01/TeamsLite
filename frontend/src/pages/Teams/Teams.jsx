import React, { useState, useEffect, useCallback } from "react";
import api from "../../utils/api";
import "./Teams.css";

const Teams = ({ user, setOpenTeam, showAlert }) => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState(null);

  const role = user?.role;

  const fetchTeams = useCallback(async () => {
    try {
      const res = await api.get("/team/teams");
      setTeams(res.data.teams || []);
    } catch (err) {
      console.error("Error fetching teams:", err);
      showAlert?.("Failed to load teams", "error");
    } finally {
      setLoading(false);
    }
  }, [showAlert]);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const handleCreateClick = () => {
    setOpenTeam({
      show: true,
      onSuccess: fetchTeams,
    });
  };

  if (loading) return <div className="teams-page">Loading teams...</div>;

  return (
    <div className="teams-page">
      <div className="page-header">
        <h2 className="title">Teams</h2>

        {role === "admin" && (
          <button onClick={handleCreateClick} className="create-btn">
            + Create Team
          </button>
        )}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Team Name</th>
              <th>Manager</th>
              <th>Members</th>
              <th>Created</th>
              <th style={{ textAlign: "right" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {teams.length > 0 ? (
              teams.map((team) => (
                <tr key={team._id}>
                  <td className="team-name">{team.name}</td>
                  <td>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <strong>{team.manager?.name}</strong>
                      <span style={{ fontSize: "12px", opacity: 0.7 }}>
                        {team.manager?.email}
                      </span>
                    </div>
                  </td>
                  <td>
                    <strong>{team.members?.length || 0} members</strong>
                    <div style={{ fontSize: "12px", opacity: 0.7 }}>
                      {team.members
                        ?.slice(0, 2)
                        .map((m) => m.name)
                        .join(", ")}
                      {team.members?.length > 2 ? "..." : ""}
                    </div>
                  </td>
                  <td>{new Date(team.createdAt).toLocaleDateString()}</td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      className="edit-link"
                      onClick={() => setSelectedTeam(team)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="no-data">
                  No teams found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedTeam && (
        <div className="modal-overlay" onClick={() => setSelectedTeam(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="info-label">Team Identity</span>
              <h2>{selectedTeam.name}</h2>
            </div>
            <div className="modal-body">
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Established</span>
                  <div className="info-value">
                    {new Date(selectedTeam.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-label">Capacity</span>
                  <div className="info-value">
                    {selectedTeam.members?.length || 0} Members
                  </div>
                </div>
              </div>
              <span className="section-title">Leadership</span>
              <div className="manager-card">
                <div className="manager-avatar">
                  {selectedTeam.manager?.name?.charAt(0)}
                </div>
                <div>
                  <div className="info-value" style={{ fontSize: "16px" }}>
                    {selectedTeam.manager?.name}
                  </div>
                  <div
                    className="info-label"
                    style={{ textTransform: "lowercase" }}
                  >
                    {selectedTeam.manager?.email}
                  </div>
                </div>
              </div>
              <span className="section-title">Team Roster</span>
              <div className="members-list">
                {selectedTeam.members?.map((m) => (
                  <div key={m._id} className="member-row">
                    <div className="member-init">{m.name?.charAt(0)}</div>
                    <div style={{ flex: 1 }}>
                      <div className="info-value">{m.name}</div>
                      <div
                        className="info-label"
                        style={{ textTransform: "lowercase" }}
                      >
                        {m.email}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="close-btn"
                onClick={() => setSelectedTeam(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teams;
