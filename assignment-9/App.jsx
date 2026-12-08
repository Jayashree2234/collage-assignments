import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:3001/blogs";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    content: "",
    image: "",
    video: ""
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch Blogs
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API);
      setBlogs(response.data);
    } catch (error) {
      setError("Unable to load blogs. Please check JSON Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Word Count
  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  // Add or Update Blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      alert("Please enter title and content!");
      return;
    }

    if (wordCount > 1000) {
      alert("Maximum 1000 words allowed!");
      return;
    }

    try {
      setError("");

      if (editingId !== null) {
        const oldBlog = blogs.find(
          blog => blog.id === editingId
        );

        await axios.put(`${API}/${editingId}`, {
          ...form,
          createdAt: oldBlog?.createdAt || new Date().toISOString().slice(0, 10)
        });

        alert("Blog Updated Successfully!");
      } else {
        await axios.post(API, {
          ...form,
          createdAt: new Date().toISOString().slice(0, 10)
        });

        alert("Blog Added Successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchBlogs();

    } catch (error) {
      setError("Unable to save blog. Please try again.");
    }
  };

  // Edit Blog
  const handleEdit = (blog) => {
    setForm({
      title: blog.title,
      content: blog.content,
      image: blog.image || "",
      video: blog.video || ""
    });

    setEditingId(blog.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete Blog
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      await axios.delete(`${API}/${id}`);

      setBlogs(prev =>
        prev.filter(blog => blog.id !== id)
      );

      alert("Blog Deleted Successfully!");

    } catch (error) {
      setError("Unable to delete blog.");
    }
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // Search Blog
  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>📝 My Blog Application</h1>
        <p>Create, Read, Update and Delete Blogs</p>
      </header>

      {/* Error Message */}
      {error && (
        <div className="error">
          {error}
          <button onClick={fetchBlogs}>Retry</button>
        </div>
      )}

      {/* Add Blog Form */}
      <section className="form-section">

        <h2>
          {editingId !== null
            ? "✏️ Edit Blog"
            : "➕ Add New Blog"}
        </h2>

        <form onSubmit={handleSubmit}>

          <label>Blog Title</label>

          <input
            type="text"
            placeholder="Enter blog title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value
              })
            }
            required
          />

          <label>Blog Content</label>

          <textarea
            placeholder="Write your blog here..."
            rows="6"
            value={form.content}
            onChange={(e) =>
              setForm({
                ...form,
                content: e.target.value
              })
            }
            required
          />

          <p className={
            wordCount > 1000 ? "word-error" : "word-count"
          }>
            Word Count: {wordCount}/1000
          </p>

          <label>Image URL (Optional)</label>

          <input
            type="url"
            placeholder="Enter image URL"
            value={form.image}
            onChange={(e) =>
              setForm({
                ...form,
                image: e.target.value
              })
            }
          />

          <label>Video URL (Optional)</label>

          <input
            type="url"
            placeholder="Enter video URL"
            value={form.video}
            onChange={(e) =>
              setForm({
                ...form,
                video: e.target.value
              })
            }
          />

          <button
            type="submit"
            className="submit-btn"
            disabled={wordCount > 1000}
          >
            {editingId !== null
              ? "Update Blog"
              : "Add Blog"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}

        </form>
      </section>

      {/* Blog List */}
      <section className="blog-section">

        <div className="blog-heading">
          <h2>📚 All Blogs ({filteredBlogs.length})</h2>

          <input
            type="search"
            placeholder="🔍 Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading blogs...</p>
          </div>
        )}

        {/* Empty Message */}
        {!loading && !error &&
          filteredBlogs.length === 0 && (
            <div className="empty">
              <h3>No Blogs Available!</h3>
              <p>Create your first blog using the form.</p>
            </div>
          )}

        {/* Display Blogs */}
        {!loading && filteredBlogs.length > 0 && (
          <div className="blog-grid">

            {filteredBlogs.map((blog) => (

              <div className="blog-card" key={blog.id}>

                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="blog-image"
                  />
                )}

                <div className="blog-content">

                  <h3>{blog.title}</h3>

                  <p className="date">
                    📅 {blog.createdAt}
                  </p>

                  <p className="description">
                    {blog.content}
                  </p>

                  {blog.video && (
                    <a
                      href={blog.video}
                      target="_blank"
                      rel="noreferrer"
                      className="video-link"
                    >
                      ▶ Watch Video
                    </a>
                  )}

                  <div className="actions">

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(blog)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(blog.id)}
                    >
                      🗑 Delete
                    </button>

                  </div>
                </div>

              </div>

            ))}

          </div>
        )}

      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 My Blog Application | Created with React.js
        </p>
      </footer>

    </div>
  );
}

export default App;