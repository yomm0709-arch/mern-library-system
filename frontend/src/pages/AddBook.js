import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const [form, setForm] = useState({ title: "", author: "", year: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/books", form);
      navigate("/");
    } catch (err) {
      alert("Only admins can add books");
    }
  };

  return (
    <div>
      <h2>Add Book</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="author" placeholder="Author" onChange={handleChange} />
        <input name="year" placeholder="Year" onChange={handleChange} />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddBook;
