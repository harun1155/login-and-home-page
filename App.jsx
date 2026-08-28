import { useState } from "react";

function App() {
  const [page, setPage] = useState("signup");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [savedUser, setSavedUser] = useState("");
  const [savedPass, setSavedPass] = useState("");

  const handleSignup = () => {
    if (username && password) {
      setSavedUser(username);
      setSavedPass(password);
      setUsername("");
      setPassword("");
      setPage("login");
    } else {
      alert("Please fill all fields.");
    }
  };

  const handleLogin = () => {
    if (username === savedUser && password === savedPass) {
      setPage("home");
    } else {
      alert("Wrong username or password.");
    }
  };

  if (page === "home") {
    return (
      <div>
        <h1>Home Page</h1>
        <p>Welcome, {savedUser}!</p>

        <button onClick={() => {
          setUsername("");
          setPassword("");
          setPage("login");
        }}>
          Logout
        </button>
      </div>
    );
  }

  if (page === "signup") {
    return (
      <div>
        <h1>Sign Up</h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button onClick={handleSignup}>Sign Up</button>

        <p>
          Already have an account?{" "}
          <button onClick={() => setPage("login")}>Login</button>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have an account?{" "}
        <button onClick={() => setPage("signup")}>Sign Up</button>
      </p>
    </div>
  );

  return (
  <div className="container">
    <h1>Sign Up</h1>

    <input
      type="text"
      placeholder="Enter Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />

    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={handleSignup}>Sign Up</button>

    <p>
      Already have an account?{" "}
      <button onClick={() => setPage("login")}>Login</button>
    </p>
  </div>
);
}

export default App;