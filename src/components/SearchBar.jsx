function SearchBar({ query, setQuery, onSearch }) {
 
  return (
    <div>
      <input
        type="text" placeholder="Escribe título..." value={query} onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={onSearch}>Buscar</button>
    </div>
  );
}

export default SearchBar;