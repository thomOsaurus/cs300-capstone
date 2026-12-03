import { useParams } from "react-router";

export default function BookDetailPage() {
  const { id } = useParams();
  return <h2>Book Detail Page for Book ID: {id}</h2>
}