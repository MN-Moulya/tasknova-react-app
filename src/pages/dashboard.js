import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const loggedInUser = localStorage.getItem("loggedInUser") || "Student";
  const storageKey = `tasks_${loggedInUser}`;

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  });

  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }, [tasks, storageKey]);

  function resetForm() {
    setTaskName("");
    setPriority("Medium");
    setStatus("Pending");
    setDueDate("");
    setEditingId(null);
  }

  function addOrUpdateTask() {
    if (taskName.trim() === "") {
      alert("Enter task name");
      return;
    }

    if (editingId) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? {
                ...task,
                name: taskName,
                priority,
                status,
                dueDate,
              }
            : task
        )
      );

      resetForm();
      setActiveMenu("My Tasks");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: taskName,
      priority,
      status,
      dueDate,
      createdAt: new Date().toLocaleDateString(),
    };

    setTasks([...tasks, newTask]);
    resetForm();
    setActiveMenu("My Tasks");
  }

  function editTask(task) {
    setTaskName(task.name);
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(task.dueDate);
    setEditingId(task.id);
    setActiveMenu("Add Task");
  }

  function deleteTask(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  }

  function logout() {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  }

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filter === "All" || task.status === filter;
    const searchMatch = task.name.toLowerCase().includes(search.toLowerCase());
    return statusMatch && searchMatch;
  });

  const pendingCount = tasks.filter((task) => task.status === "Pending").length;
  const progressCount = tasks.filter((task) => task.status === "In Progress").length;
  const completedCount = tasks.filter((task) => task.status === "Completed").length;

  const completionPercentage =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className={darkMode ? "dashboard-page dark" : "dashboard-page"}>
      <div className="sidebar">
        <h2>🚀 TaskNova</h2>

        {["Dashboard", "My Tasks", "Add Task", "Reports", "Profile"].map((menu) => (
          <button
            key={menu}
            className={activeMenu === menu ? "menu active" : "menu"}
            onClick={() => setActiveMenu(menu)}
          >
            {menu}
          </button>
        ))}

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="main-content">
        <div className="topbar">
          <div>
            <h1>{activeMenu}</h1>
            <p>Welcome back, {loggedInUser} 👋</p>
          </div>

          <div className="top-actions">
            <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>

            <div className="profile">
              {loggedInUser.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        {activeMenu === "Dashboard" && (
          <>
            <div className="hero-card">
              <h2>Smart Student Productivity System</h2>
              <p>
                Track your academic work, deadlines, priorities, and completion progress.
              </p>
            </div>

            <div className="stats">
              <div className="stat-card">
                <h2>{tasks.length}</h2>
                <p>Total Tasks</p>
              </div>

              <div className="stat-card orange">
                <h2>{pendingCount}</h2>
                <p>Pending</p>
              </div>

              <div className="stat-card purple">
                <h2>{progressCount}</h2>
                <p>In Progress</p>
              </div>

              <div className="stat-card green">
                <h2>{completedCount}</h2>
                <p>Completed</p>
              </div>
            </div>

            <div className="progress-box">
              <h3>Overall Completion</h3>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
              <p>{completionPercentage}% completed</p>
            </div>
          </>
        )}

        {activeMenu === "Add Task" && (
          <div className="add-box">
            <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>

            <input
              type="text"
              placeholder="Example: Complete React routing"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />

            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <button onClick={addOrUpdateTask}>
              {editingId ? "Update Task" : "Add Task"}
            </button>
          </div>
        )}

        {activeMenu === "My Tasks" && (
          <>
            <div className="task-tools">
              <input
                type="text"
                placeholder="Search task..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className="filters">
                {["All", "Pending", "In Progress", "Completed"].map((item) => (
                  <button
                    key={item}
                    className={filter === item ? "filter active-filter" : "filter"}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="task-list">
              {filteredTasks.length === 0 ? (
                <p className="empty">No tasks available.</p>
              ) : (
                filteredTasks.map((task) => (
                  <div className="task-card" key={task.id}>
                    <div>
                      <h3>{task.name}</h3>

                      <p>
                        <span className={`badge ${task.status.replace(" ", "-")}`}>
                          {task.status}
                        </span>

                        <span className={`badge ${task.priority}`}>
                          {task.priority}
                        </span>
                      </p>

                      <small>
                        Due Date: {task.dueDate || "Not set"} | Created:{" "}
                        {task.createdAt}
                      </small>
                    </div>

                    <div className="task-actions">
                      <button onClick={() => editTask(task)}>Edit</button>
                      <button className="delete" onClick={() => deleteTask(task.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {activeMenu === "Reports" && (
          <div className="report-card">
            <h2>Progress Report</h2>

            <div className="report-grid">
              <p>Total Tasks: {tasks.length}</p>
              <p>Pending Tasks: {pendingCount}</p>
              <p>In Progress: {progressCount}</p>
              <p>Completed Tasks: {completedCount}</p>
              <p>Completion: {completionPercentage}%</p>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        )}

        {activeMenu === "Profile" && (
          <div className="profile-card">
            <div className="big-avatar">
              {loggedInUser.charAt(0).toUpperCase()}
            </div>

            <h2>{loggedInUser}</h2>
            <p>Student Task Manager User</p>

            <div className="profile-stats">
              <div>
                <h3>{tasks.length}</h3>
                <p>Total</p>
              </div>

              <div>
                <h3>{completedCount}</h3>
                <p>Completed</p>
              </div>

              <div>
                <h3>{completionPercentage}%</h3>
                <p>Progress</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;