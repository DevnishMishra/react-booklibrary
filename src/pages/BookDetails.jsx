import { useParams, Link } from "react-router-dom";
import { dummyBooks } from "../data/dummyBooks";

function BookDetails() {
  const { id } = useParams();
  const book = dummyBooks.find(b => b.id === Number(id));

  if (!book) return <h2>Book not found</h2>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>{book.description}</p>
      <p>Rating: {book.rating}</p>

      <Link to="/books/Fiction">Back to Browse</Link>
    </div>
  );
}

export default BookDetails;