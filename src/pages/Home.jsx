import { Link } from "react-router-dom";
import { dummyBooks } from "../data/dummyBooks";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to Online Library</h1>

      <h3>Categories</h3>
      <ul>
        <li><Link to="/books/Fiction">Fiction</Link></li>
        <li><Link to="/books/NonFiction">Non-Fiction</Link></li>
        <li><Link to="/books/SciFi">Sci-Fi</Link></li>
      </ul>

      <h3>Popular Books</h3>
      {dummyBooks.map(book => (
        <div key={book.id}>
          <h4>{book.title}</h4>
          <Link to={`/book/${book.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;