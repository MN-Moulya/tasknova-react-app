import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function getUsers() {
    const savedUsers = localStorage.getItem("users");

    if (savedUsers) {
      return JSON.parse(savedUsers);
    }

    return [];
  }

  function handleSignup() {
    if (username.trim() === "" || password.trim() === "") {
      alert("Enter username and password");
      return;
    }

    const users = getUsers();

    const userExists = users.find(
      (user) => user.username === username
    );

    if (userExists) {
      alert("User already exists. Please login.");
      return;
    }

    const newUser = {
      username: username,
      password: password,
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Account created successfully. Now login.");

    setMode("login");
    setUsername("");
    setPassword("");
  }

  function handleLogin() {
    const users = getUsers();

    const validUser = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", username);
      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>TaskNova</h1>

        <p>
          {mode === "login"
            ? "Login to continue"
            : "Create your account"}
        </p>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {mode === "login" ? (
          <button onClick={handleLogin}>Login</button>
        ) : (
          <button onClick={handleSignup}>Sign Up</button>
        )}

        <p className="switch-text">
          {mode === "login"
            ? "New user?"
            : "Already have an account?"}{" "}
          <span
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setUsername("");
              setPassword("");
            }}
          >
            {mode === "login" ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;