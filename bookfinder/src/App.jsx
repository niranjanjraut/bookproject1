import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  // Function to fetch books from Google Books API
  const searchBooks = async () => {
    if (!query) return;
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      const data = await res.json();
      setBooks(data.items || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  return (
    <div className="app">
      <h1>📚 BookFinder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchBooks}>Search</button>
      </div>

      <div className="books-container">
        {books.length > 0 ? (
          books.map((book, index) => {
            const info = book.volumeInfo;
            return (
              <div key={index} className="book-card">
                <img
                  src={
                    info.imageLinks?.thumbnail ||
                    "https://via.placeholder.com/128x180?text=No+Image"
                  }
                  alt={info.title}
                />
                <h3>{info.title}</h3>
                <p>{info.authors ? info.authors.join(", ") : "Unknown Author"}</p>
              </div>
            );
          })
        ) : (
          <p className="no-results">No books found. Try searching above!</p>
        )}
      </div>
    </div>
  );
}

export default App;
