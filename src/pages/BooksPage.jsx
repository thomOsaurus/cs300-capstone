import BookList from "../components/BookList.jsx";
import { useState, useEffect } from "react";
export default function BooksPage() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [retryCount, setRetryCount] = useState(0);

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
                setBooks(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, [retryCount]);

    if (loading) {
        return <p role="status">Loading books...</p>;
    }

    if (error) {
        return (
            <section>
                <p role="alert">Error: {error}</p>
                <button
                 type="button"
                 onClick={() => setRetryCount((prev) => prev + 1)}
                    >
                    Retry
                </button>
            </section>
        );
    }
    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.creator.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <section>
            <h2>Explore Books</h2>
        <label htmlFor="search">Search by title or author:</label>
        <input
            type="text"
            id="search"
            placeholder="Enter title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
        {filteredBooks.length === 0 ? (
            <p>No books match your search.</p>
        ) : (
            <p>Found {filteredBooks.length} book(s).</p>
        )}
       
       <BookList books={filteredBooks} />
    </section>
    ); 
}