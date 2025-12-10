import React, { useEffect, useState } from "react";

function Crud() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", body: "" });
  const [editingId, setEditingId] = useState(null);

  // READ
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=0")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  // CREATE
  const handleCreate = () => {
    const newPost = {
      id: Math.floor(Math.random() * 10000),
      title: form.title,
      body: form.body
    };

    setPosts([newPost, ...posts]);
    setForm({ title: "", body: "" });
  };

  // UPDATE → save edited data in UI
  const handleSave = () => {
    const updatedPost = {
      id: editingId,
      title: form.title,
      body: form.body
    };
;
    setPosts(posts.map((p) => (p.id === editingId ? updatedPost : p)));

    setEditingId(null);
    setForm({ title: "", body: "" });
  };

  // DELETE
  const handleDelete = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>React CRUD Operations</h2>

      {/* FORM */}
      <input
        style={styles.input}
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        style={styles.input}
        placeholder="Body"
        value={form.body}
        onChange={(e) => setForm({ ...form, body: e.target.value })}
      />

      {editingId ? (
        <button
          style={{ ...styles.button, ...styles.saveBtn }}
          onClick={handleSave}
        >
          Save
        </button>
      ) : (
        <button
          style={{ ...styles.button, ...styles.addBtn }}
          onClick={handleCreate}
        >
          Add
        </button>
      )}

      <hr />

      {/* LIST */}
      {posts.map((post) => (
        <div key={post.id} style={styles.postCard}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <button
            style={{ ...styles.button, ...styles.updateBtn }}
            onClick={() => {
              setEditingId(post.id);
              setForm({ title: post.title, body: post.body });
            }}
          >
            Update
          </button>

          <button
            style={{ ...styles.button, ...styles.deleteBtn }}
            onClick={() => handleDelete(post.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

 // INLINE CSS
  const styles = {
    container: {
      maxWidth: "600px",
      margin: "30px auto",
      padding: "25px",
      background: "#fff",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      fontFamily: "Arial"
    },
    input: {
      width: "100%",
      padding: "12px",
      margin: "8px 0",
      fontSize: "16px",
      border: "1px solid #ccc",
      borderRadius: "6px"
    },
    button: {
      padding: "10px 20px",
      margin: "5px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "15px"
    },
    addBtn: { background: "#28a745", color: "#fff" },
    updateBtn: { background: "#007bff", color: "#fff" },
    saveBtn: { background: "#17a2b8", color: "#fff" },
    deleteBtn: { background: "#dc3545", color: "#fff" },
    postCard: {
      background: "#f9f9f9",
      padding: "15px",
      marginBottom: "15px",
      borderLeft: "4px solid #007bff",
      borderRadius: "6px"
    }
  };

export default Crud;
