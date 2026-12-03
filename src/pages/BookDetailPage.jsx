import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";

export default function BookDetailPage() {
const { id } = useParams();
const [book, setBook] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`${import.meta.env.BASE_URL}data/books.json`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to load books");
            }
            return response.json();
        })
        .then((data) => {
            const selectedBook = data.find(
                (book) => book.id === id
            );
            setBook(selectedBook);
            setLoading(false);
        })
        .catch((error) => {
            setError(error.message);
            setLoading(false);
        });
}, [id]);

if (loading) {
    return <p>Loading book details...</p>;
}
if (error) {
    return <p>Error: {error}</p>;
}   
if (!book) {
    return (
        <section>
    <p>Book not found.</p>
            <Link to="/books">Return to Explore Books</Link>
        </section>
    );
}

return (
    <section className="book-detail">
        <h2>{book.title}</h2>
        <p>Author: {book.creator}</p>
        <p>Category: {book.category}</p>
        <p>Reading time: {book.minutes} minutes</p>
        <p>Description: {book.description}</p>

        <Link to="/books">Return to Explore Books</Link>
    </section>
);
}
