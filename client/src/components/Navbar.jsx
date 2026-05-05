
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Task Manager</h2>

      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </div>
  );
}

export default Navbar;