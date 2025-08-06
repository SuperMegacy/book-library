import React from 'react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  // This component renders a search bar that allows users to filter books by title or author.
  return (
    <input
      type="text"
      className="form-control mb-3"
      placeholder="Search by title or author"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)} // Update search term on input change
    />
  );
};

export default SearchBar;
// This component renders a search bar that allows users to filter books by title or author.