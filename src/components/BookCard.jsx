import { Link } from "react-router";

export default function BookCard({ book }) {
  return (
    <article>
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>Author: {book.creator}</p>
      <p>Category: {book.category}</p>
      <p>Reading time: {book.minutes} minutes</p>
      <Link to={`/books/${book.id}`}>
      View Details
      </Link>
    </div>
    </article>
  );
}