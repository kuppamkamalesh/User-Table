import React from "react";

const Filter = ({ query, setQuery }) => {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder='Filter: "@domain", first letter, or full name/email'
      style={{ flex: 1, padding: "8px", minWidth: "200px" }}
    />
  );
};

export default Filter;
