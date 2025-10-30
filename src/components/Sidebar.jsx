import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Hedamo</h2>
      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/products">View Products</Link>
        <Link to="/add-product">Add Product</Link>
        <Link to="/insights">AI Insights</Link>
      </nav>
    </div>
  );
}
