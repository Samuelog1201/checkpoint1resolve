import { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import Results from "./components/Results.jsx";
import ReadingList from "./components/ReadingList.jsx";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState("");
  const [didSearch, setDidSearch] = useState(false);
  const [readingList, setReadingList] = useState([]);

  // si el input está vacío, ahora muestro un mensaje de error
  const onSearch = async () => {
    const q = (query || "").trim();
    setDidSearch(true);
    setError("");
    setResults([]);

    if (!q) {
      setError("Debes escribir algo para buscar");
      return; // return para no llamar a la api
    }

    setLoading(true);
    try {
      // Uso encodeURIComponent(q) para evitar problemas con tildes, espacios y ñ
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=10`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("falló la busqueda :(");
      const data = await res.json();

      // - Uso key estable de la api: d.key
      // - Quite Math.random()
      const mapped = (data.docs || []).map((d) => {
        return {
          id: d.key || d.title,
          title: d.title || "Sin título",
          author: (d.author_name && d.author_name[0]) || "Autor desconocido",
          year: d.first_publish_year || null,
        };
      });

      setResults(mapped);
    } catch (e) {
      setError(e.message || "Error");
    } finally {
      setLoading(false);
    }
  }

  const addToList = (book) => {
    setReadingList((old) => {
      // Evito duplicados usando el id
      if (old.some((b) => b.id === book.id)) return old;
      return [...old, { ...book, status: "Pendiente", notes: "" }];
    });
  }

  const updateStatus = (id, newStatus) => {
    setReadingList((old) => old.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));
  }

  const updateNotes =(id, newNotes) => {
    setReadingList((old) => old.map((b) => (b.id === id ? { ...b, notes: newNotes } : b)));
  }

  const removeFromList = (id) => {
    setReadingList((old) => old.filter((b) => b.id !== id));
  }

  return (
    <div>
      <h1>Buscador de Libros</h1>

      <SearchBar query={query} setQuery={setQuery} onSearch={onSearch}/>

      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && didSearch && results.length === 0 && (
        <p>No encontré nada con: "{query}"</p>
      )}
      <Results results={results} onAdd={addToList}/>

      <ReadingList
        items={readingList}
        onStatus={updateStatus}
        onNotes={updateNotes}
        onRemove={removeFromList}
      />
    </div>
  );
}

export default App;
