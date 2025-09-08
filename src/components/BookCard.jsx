function BookCard({ book, showAddButton, onAdd }) {
  return (
    <div>
      <h3>{book.title}</h3>
      <p>Autor: {book.author}</p>
      <p>Año: {book.year ?? "—"}</p>
      {showAddButton ? (<button onClick={onAdd}>Agregar a Lista</button>) : null}
    </div>
  );
}

export default BookCard;