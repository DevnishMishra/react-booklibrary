import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Rating:</strong> {book.rating}</p>

      <Link to={`/book/${book.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default BookCard;