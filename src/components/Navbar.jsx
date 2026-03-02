import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Book Library</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add">Add Book</Link>
      </div>
    </div>
  );
}

export default Navbar;