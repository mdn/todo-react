function SearchBar({query, onSearch}){
    return(
        <div className="search">
        <label htmlFor = "search-input" className="hidden">TODO 제목으로 검색</label>
        <input id="searchInput" type="search" className="searchInput" placeholder="일정으로 검색" value= {query} onChange={(e)=> onSearch(e.target.value)} />
        </div>
    );
}

export default SearchBar;