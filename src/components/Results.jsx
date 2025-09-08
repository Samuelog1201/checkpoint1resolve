import BookCard from "./BookCard.jsx";

export default function Results({ results, onAdd }) {
  if (!results.length) return null;

  return (
    <div>
      <h2>Resultados</h2>
      {results.map((book) => (
        <BookCard
          key={book.id} // ahora uso book.id
          book={book}
          showAddButton={true}
          onAdd={() => onAdd(book)}
        />
      ))}
    </div>
  );
}
