import { useParams, Link } from "react-router-dom";
import { dummyBooks } from "../data/dummyBooks";

function BrowseBooks() {
  const { category } = useParams();

  const filtered = dummyBooks.filter(
    book => book.category === category
  );

  return (
    <div>
      <h2>{category} Books</h2>

      {filtered.map(book => (
        <div key={book.id}>
          <h4>{book.title}</h4>
          <Link to={`/book/${book.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default BrowseBooks;