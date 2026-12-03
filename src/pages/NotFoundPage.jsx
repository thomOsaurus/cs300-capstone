import { Link } from "react-router";

export default function NotFoundPage() {
    return (
        <section>
            <h2>404 - Page Not Found</h2>
            <p>The requested page does not exist.</p>
            <Link to="/books">Return to Explore Books</Link>
        </section>
    );
}