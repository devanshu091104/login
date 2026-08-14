import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">

      <nav className="navbar">
        <div className="logo">
          🍴 Food's Restaurant
        </div>

        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <div className="home">
        <h1>
          Welcome to Food's
          <br />
          Kitchen
        </h1>

        <Link to="/menu">
          <button>GO TO MENU</button>
        </Link>
      </div>

    </div>
  );
}

export default Home;