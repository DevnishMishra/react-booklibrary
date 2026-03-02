import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import BookCard from "../components/BookCard";

function BrowseBooks() {
  const { category } = useParams();
  const books = useSelector((state) => state.books.books);
  const [search, setSearch] = useState("");

  // Filter by category
  const categoryFiltered = books.filter((book) =>
    category
      ? book.category.toLowerCase() === category.toLowerCase()
      : true
  );

  // Filter by search (title OR author)
  const finalFiltered = categoryFiltered.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Browse Books</h2>

      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {finalFiltered.length === 0 ? (
        <p>No books found</p>
      ) : (
        finalFiltered.map((book) => (
          <BookCard key={book.id} book={book} />
        ))
      )}
    </div>
  );
}

export default BrowseBooks;