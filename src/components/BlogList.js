import React, { useContext } from "react";
import { BlogContext } from "../context/BlogContext";

const BlogList = ({ blogs }) => {
  const { deleteBlog } = useContext(BlogContext);

  return (
    <div>
      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        blogs.map(blog => (
          <div key={blog.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
            <h3>{blog.title}</h3>
            <p>{blog.body}</p>
            <button onClick={() => deleteBlog(blog.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default BlogList;
