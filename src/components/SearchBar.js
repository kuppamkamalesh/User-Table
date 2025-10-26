import React from "react";

const SearchBar = ({ query, setQuery }) => {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search by name or email"
      style={{ flex: 1, padding: "8px", minWidth: "200px" }}
    />
  );
};

export default SearchBar;
