import React, { useState, useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import Layout from "./components/Layout/Layout";
import Alert from "./components/Alert/Alert";
import Dashboard from "./pages/Dashboard/Dashboard";
import Tasks from "./pages/Tasks/Tasks";
import Teams from "./pages/Teams/Teams";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import TaskModal from "./components/TaskModal/TaskModal";
import TeamModal from "./components/TeamModal/TeamModal";

function App() {
  const { user, loading } = useContext(AuthContext);
  const [alert, setAlert] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);

  const showAlert = (msg, type) => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 1500);
  };

  if (loading) return null;

  return (
    <BrowserRouter>
      <Alert alert={alert} />

      <Routes>
        <Route path="/login" element={<Login showAlert={showAlert} />} />
        <Route path="/signup" element={<Signup showAlert={showAlert} />} />

        <Route
          path="/"
          element={user ? <Layout user={user} /> : <Navigate to="/login" />}
        >
          <Route
            index
            element={
              <Dashboard
                user={user}
                showAlert={showAlert}
                setOpenTask={setShowTaskModal}
                setOpenTeam={setShowTeamModal}
              />
            }
          />
          <Route
            path="tasks"
            element={
              <Tasks
                user={user}
                showAlert={showAlert}
                setOpenTask={setShowTaskModal}
              />
            }
          />
          <Route
            path="teams"
            element={
              <Teams
                user={user}
                setOpenTeam={setShowTeamModal}
                showAlert={showAlert}
              />
            }
          />
        </Route>
      </Routes>

      <TaskModal
        isOpen={showTaskModal}
        setOpen={setShowTaskModal}
        showAlert={showAlert}
        user={user}
      />

      <TeamModal
        isOpen={showTeamModal}
        onClose={() => setShowTeamModal(false)}
        showAlert={showAlert}
      />
    </BrowserRouter>
  );
}

export default App;
