import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");

  const [users, setUsers] = useState([]);
  const [assignedUser, setAssignedUser] = useState("");

  const [dueDate, setDueDate] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  const fetchProjects = async () => {
    const res = await axios.get("http://localhost:5000/api/projects", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProjects(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(res.data);
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchUsers();
  }, []);

  const createTask = async () => {
    if (!title) return alert("Enter task");

    await axios.post(
      "http://localhost:5000/api/tasks",
      {
        title,
        projectId: selectedProject,
        assignedTo: assignedUser,
        dueDate,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setTitle("");
    fetchTasks();
  };

  const updateStatus = async (id, status) => {
    await axios.patch(
      `http://localhost:5000/api/tasks/${id}`,
      { status },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  return (
    <>
      <Navbar />

      <motion.div
        className="container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* ✨ Animated Heading */}
        <motion.h1
          className="heading"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Dashboard
        </motion.h1>

        {/* Create Task */}
        <div>
          <input
            placeholder="New task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select onChange={(e) => setSelectedProject(e.target.value)}>
            <option value="">Select Project</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>

          <select onChange={(e) => setAssignedUser(e.target.value)}>
            <option value="">Assign User</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            onChange={(e) => setDueDate(e.target.value)}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={createTask}
          >
            Add Task
          </motion.button>
        </div>

        {/* Task List */}
        {tasks.map((task, index) => {
          const isOverdue =
            task.dueDate && new Date(task.dueDate) < new Date();

          return (
            <motion.div
              key={task._id}
              className="card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02 }}
              transition={{ delay: index * 0.08 }}
            >
              <h3>{task.title}</h3>

              <p>
                Assigned: {task.assignedTo?.name || "Not assigned"}
              </p>

              <p>
                Due:{" "}
                {task.dueDate
                  ? new Date(task.dueDate).toDateString()
                  : "No date"}
              </p>

              <p style={{ color: isOverdue ? "#ff4d4d" : "#00ffae" }}>
                {isOverdue ? "Overdue" : "On Track"}
              </p>

              <select
                value={task.status}
                onChange={(e) =>
                  updateStatus(task._id, e.target.value)
                }
              >
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => deleteTask(task._id)}
                style={{ marginTop: "10px", background: "#ff4d4d", color: "#fff" }}
              >
                Delete
              </motion.button>
            </motion.div>
          );
        })}
      </motion.div>
    </>
  );
}

export default Dashboard;