import BookCard from "./BookCard.jsx";

function ReadingList({ items, onStatus, onNotes, onRemove }) {
  return (
    <div>
      <h2>Mi Lista de Lectura</h2>

      {(!items || items.length === 0) && <p>Está vacía (agrega un libro de arriba)</p>}

      {items && items.map((book) => (
        <div key={book.id}>
        
          <BookCard book={book} showAddButton={false} />

          <label>
            Estado:
            <select
              value={book.status}
              onChange={(e) => onStatus(book.id, e.target.value)}
            >
              <option value="Pendiente">Pendiente</option>
              <option value="Leyendo">Leyendo</option>
              <option value="Terminado">Terminado</option>
            </select>
          </label>

          <br />
      
          <label>
            Notas:
            <br />
            <textarea
              rows={3}
              value={book.notes}
              onChange={(e) => onNotes(book.id, e.target.value)}
            />
          </label>

          <br />
          <button onClick={() => onRemove(book.id)}>Eliminar</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default ReadingList;
