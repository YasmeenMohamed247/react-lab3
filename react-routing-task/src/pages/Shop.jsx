import { Link, Routes, Route } from "react-router-dom";
import AllProducts from "./AllProducts";
import Mens from "./Mens";
import Womens from "./Womens";

function Shop() {
  return (
    <div>
      <h1>Shop Page</h1>

      {/* Sub Navbar */}
      <nav
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          background: "#ddd",
          padding: "10px",
        }}
      >
        <Link to="/">All Products</Link>
        <Link to="/mens">Mens</Link>
        <Link to="/womens">Womens</Link>
      </nav>

      {/* Nested Routes */}
      <Routes>
        <Route path="/" element={<AllProducts />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="/womens" element={<Womens />} />
      </Routes>
    </div>
  );
}

export default Shop;
