import "./SearchBar.css";

function SearchBar({ query, onSearch }) {
  return (
    <div className="search-bar">
      <label htmlFor="searchInput" className="visually-hidden">
        일정 제목으로 검색
      </label>

      <svg
        className="search-bar__icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="16.5" y1="16.5" x2="21" y2="21" />
      </svg>

      <input
        id="searchInput"
        type="search"
        className="search-bar__input"
        placeholder="일정 검색 (TODO 제목으로 검색)"
        value={query}
        onChange={(e) => onSearch(e.target.value)}
      />

      {query && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => onSearch("")}
        >X</button>
      )}
    </div>
  );
}

export default SearchBar;
