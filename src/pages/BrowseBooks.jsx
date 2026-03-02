import { useParams, Link } from "react-router-dom";
import { dummyBooks } from "../data/dummyBooks";
import { useState } from "react";

function BrowseBooks() {
  const { category } = useParams();
  const [search, setSearch] = useState(""); 
  const filtered = dummyBooks.filter(
    book => book.category === category
  ).filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <h2>{category} Books</h2>

      {filtered.map(book => (
        <div key={book.id}>
          <h4>{book.title}</h4>
          <Link to={`/book/${book.id}`}>View Details</Link>
          <input
  type="text"
  placeholder="Search..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
        </div>
      ))}
    </div>
  );
}

export default BrowseBooks;