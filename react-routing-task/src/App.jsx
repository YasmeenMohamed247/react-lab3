import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";

function App() {
  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "20px",
            background: "#eee",
            padding: "10px",
          }}
        >
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/shop">Shop</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop/*" element={<Shop />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
