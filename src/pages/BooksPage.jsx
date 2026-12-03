import BookList from "../components/BookList.jsx";
import { useState, useEffect } from "react";
export default function BooksPage() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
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
    }, []);

    if (loading) {
        return <p>Loading books...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return(
        <section>
            <h2>Explore Books</h2>
            <BookList books={books} />
        </section>
    ); 
}