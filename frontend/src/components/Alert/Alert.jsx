import React from "react";
import "./Alert.css";

const Alert = ({ alert }) => {
  if (!alert) return null;

  return (
    <div className={`alert-container ${alert.type}`}>
      <div className="alert-content">
        <strong>{alert.type === "success" ? "✓" : "✕"}</strong>
        <span>{alert.msg}</span>
      </div>
      <div className="alert-progress"></div>
    </div>
  );
};

export default Alert;
