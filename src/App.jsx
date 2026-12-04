import { Routes, Route, Navigate } from "react-router";
import Layout from "./components/Layout.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import BookDetailPage from "./pages/BookDetailPage.jsx";
import PlanFormPage from "./pages/PlanFormPage.jsx";
import PlanPage from "./pages/PlanPage.jsx"; 
import { useState } from "react";
import "./styles.css";

export default function App() {
  const [readingPlan, setReadingPlan] = useState([]);
  function addReading(entry) {
    setReadingPlan((prevPlan) => [
      ...prevPlan,
       entry
      ]);
  }
  function removeReading(id) {
    setReadingPlan((prevPlan) =>
      prevPlan.filter((book) => book.id !== id)
  );
  }
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />
        <Route
        path="/plan"
        element={
            <PlanPage 
              readingPlan={readingPlan}
              onRemoveReading={removeReading}
            />
          }
        />
        <Route
        path="/plan/new"
        element={<PlanFormPage onAddReading={addReading} />} 
        />
        <Route path="*" element={ <NotFoundPage />} />
      </Route>
    </Routes>
  );
}
