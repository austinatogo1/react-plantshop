import React from "react";
 
function Search({ searchQuery, onSearch }) {
  return (
    <div className="searchbar">
      <label htmlFor="searchBar">Search Plants:</label>
      <input
        type="text"
        id="searchBar"
        placeholder="Type a name to search..."
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
 
export default Search;



