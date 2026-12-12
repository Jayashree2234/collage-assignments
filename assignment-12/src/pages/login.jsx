import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../features/auth/authslice.js";

function Login() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();

  const { isLoggedIn, user } = useSelector(
    (state) => state.auth
  );

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() === "") {
      alert("Please enter your name");
      return;
    }

    dispatch(login({ name: username }));
    setUsername("");
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="login-container">
      <h2>User Login</h2>

      {isLoggedIn ? (
        <>
          <h3>Welcome, {user.name}!</h3>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
}

export default Login;
