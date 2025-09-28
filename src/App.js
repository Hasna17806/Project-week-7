import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { BlogProvider } from "./context/BlogContext";
import HomePage from "./pages/HomePage";
import AddBlogPage from "./pages/AddBlogPage";

function App() {
  return (
    <BlogProvider>
      <Router>
        <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
          <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
          <Link to="/add">Add Blog</Link>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddBlogPage />} />
        </Routes>
      </Router>
    </BlogProvider>
  );
}

export default App;
