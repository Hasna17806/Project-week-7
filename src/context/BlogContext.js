import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:3001/blogs";

  const fetchBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setBlogs(response.data);
    } catch (err) {
      setError("Failed to load blogs. Please try again.");
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  const addBlog = async (title, body) => {
    if (!title.trim() || !body.trim()) {
      setError("Title and body cannot be empty.");
      return;
    }

    const tempBlog = { id: Date.now(), title, body };
    setBlogs(prev => [...prev, tempBlog]);

    setProcessing(true);
    setError(null);
    try {
      await axios.post(API_URL, { title, body });
      await fetchBlogs();
    } catch (err) {
      setError("Failed to add blog. Please try again.");
      console.error("Error adding blog:", err);
      setBlogs(prev => prev.filter(b => b.id !== tempBlog.id));
    } finally {
      setProcessing(false);
    }
  };

  const deleteBlog = async (id) => {
    setProcessing(true);
    setError(null);
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBlogs(prev => prev.filter(blog => blog.id !== id));
    } catch (err) {
      setError("Failed to delete blog. Please try again.");
      console.error("Error deleting blog:", err);
    } finally {
      setProcessing(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <BlogContext.Provider
      value={{ blogs, loading, processing, error, addBlog, deleteBlog }}
    >
      {children}
    </BlogContext.Provider>
  );
};
