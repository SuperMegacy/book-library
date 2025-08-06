import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';

const ViewAll = () => {
  // Fetch the list of books from the Redux store
  const books = useSelector(state => state.books.list);
  const location = useLocation();
  const filterParam = new URLSearchParams (location.search).get('filter'); // Get the filter parameter from the URL

  // State for the search term
  const [searchTerm, setSearchTerm] = useState('');

  // Filter based on read/unread filter from URL
  const filteredByReadStatus = books.filter(book => {
    if (filterParam === 'read') return book.isRead;
    if (filterParam === 'unread') return !book.isRead;
    return true;
  });

  // Further filter by search term (title or author)
  const finalFilteredBooks = filteredByReadStatus.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Render the component
  // Display a message based on the filter applied
  return (
    <div className="container mt-4">
      <h3 className="mb-4">📚 {filterParam === 'read' ? 'Read Books' : filterParam === 'unread' ? 'Unread Books' : 'All Books'}</h3>

      {/* Search input */}
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="row">
        {finalFilteredBooks.length > 0 ? (
          finalFilteredBooks.map(book => (
            <div className="col-md-6 col-lg-4 mb-4" key={book.id}>
              <BookCard book={book} />
            </div>
          ))
        ) : (
          <p>No books match your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default ViewAll;
// This component displays all books in the library, allowing users to filter by read/unread status and search by title or author.