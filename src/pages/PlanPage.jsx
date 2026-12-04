export default function PlanPage({readingPlan, onRemoveReading}) {
    const totalReadingTime = readingPlan.reduce(
        (total, book) => total + book.minutes, 0);
    return (
     <section>
     <h2>My Reading Plan</h2>
     <p>Total reading time: {totalReadingTime} minutes</p>
        {readingPlan.length === 0 ? (
        <p>Your reading plan is empty.</p>
    ) : (
        <ul>
            {readingPlan.map((book) => (
                <li key={book.id}>
                    <h3>{book.title}</h3>
                    <p>by {book.creator}</p>
                    <p>Reading time: {book.minutes} minutes</p>
                    <button
                        type="button"
                        onClick={() => onRemoveReading(book.id)}
                        >
                            Remove
                        </button>
                </li>
            ))}
        </ul>
    )}      
    </section>
    ); 
}