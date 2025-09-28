import React, { useState, useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import { useNavigate } from "react-router-dom";

const BlogForm = () => {
//   const { addBlog } = useContext(BlogContext);
const { addBlog, processing } = useContext(BlogContext);

<button type="submit" disabled={processing}>
  {processing ? "Adding..." : "Add Blog"}
</button>


  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addBlog(title, body);
    setTitle("");
    setBody("");
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      />
      <textarea
        placeholder="Blog Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px", minHeight: "100px" }}
      />
      <button type="submit" style={{ padding: "10px 20px" }}>Add Blog</button>
    </form>
  );
};

export default BlogForm;
