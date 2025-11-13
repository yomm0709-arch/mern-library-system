import React, { useEffect, useState } from "react";
import API from "../api";

function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await API.get("/books");
        setBooks(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div>
      <h2>Books List</h2>
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        <ul>
          {books.map((b) => (
            <li key={b._id}>
              <strong>{b.title}</strong> by {b.author} ({b.year})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Books;
