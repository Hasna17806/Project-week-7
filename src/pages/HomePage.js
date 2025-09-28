import React, { useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import BlogList from "../components/BlogList";

const HomePage = () => {
  const { blogs, loading } = useContext(BlogContext);

  if (loading) return <p>Loading blogs...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Blogs</h2>
      <BlogList blogs={blogs} />
    </div>
  );
};

export default HomePage;

// const Dummy = ({ blogs }) => <p>Number of blogs: {blogs.length}</p>;

// const HomePage = () => {
//   const { blogs, loading } = useContext(BlogContext);

//   if (loading) return <p>Loading blogs...</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>All Blogs</h2>
//       <Dummy blogs={blogs} />
//     </div>
//   );
// };
// export default HomePage;
