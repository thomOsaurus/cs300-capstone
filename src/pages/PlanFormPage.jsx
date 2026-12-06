import { useState } from "react";
import { useNavigate } from "react-router";

export default function PlanFormPage({ onAddReading }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [creator, setCreator] = useState("");
  const [minutes, setMinutes] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !creator.trim()) {
        setError("Please enter a title and author.");
        return;
    }

    if (!Number.isFinite(Number(minutes)) || Number(minutes) <= 0) {
        setError("Please enter a valid number of minutes.");
        return;
    }  
    setError(null);

    onAddReading({ 
        id:crypto.randomUUID(),
        title: title.trim(),
        creator: creator.trim(),
        minutes: Number(minutes) 
    });

   navigate("/plan"); 
} 

  return (
    <section>
      <h2>Add a Book to Your Reading Plan</h2>
        <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="title">Book Title:</label>
            <input
                id="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <label htmlFor="creator">Author:</label>
            <input
                id="creator"
                type="text"
                required
                value={creator}
                onChange={(e) => setCreator(e.target.value)}
            />
            <label htmlFor="minutes">Reading Time (minutes):</label>
            <input
                id="minutes"
                type="number"
                required
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
            />
            {error && <p role="alert" style={{ color: "red" }}>{error}</p>}
            <button type="submit">Add to Reading Plan</button>
        </form>
      </section>
  );
}