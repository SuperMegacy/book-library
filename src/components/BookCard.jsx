import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toggleReadStatus, deleteBook } from '../redux/books/bookSlice';
import './BookCard.css';

const BookCard = ({ book }) => {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate(); // navigate to edit page
  const dispatch = useDispatch(); // send actions to the Redux store

  const handleToggle = () => {
    if (window.confirm(`Mark "${book.title}" as ${book.isRead ? 'Unread' : 'Read'}?`)) { // confirm dialog for toggling read status
      // Dispatch action to toggle read status
      dispatch(toggleReadStatus(book.id));
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) { // confirm dialog for deletion
      dispatch(deleteBook(book.id));
    }
  };

  return (
    
    <div
      className={`book-card card border-${book.isRead ? 'success' : 'warning'} h-100 position-relative`}
      onMouseEnter={() => setHovered(true)} // set hovered state to true on mouse enter
      onMouseLeave={() => setHovered(false)} // set hovered state to false on mouse leave
    >
      <div className="card-body d-flex flex-column align-items-center justify-content-center text-center">
        <h5 className="card-title">{book.title}</h5>

        {/* conditional rendering for book details */}
        {hovered && (
          <div className="book-details mt-3 w-100 fade-in">
            <h6 className="text mb-4">{book.author}</h6>
            <p className="mb-1"><strong>Genre:</strong> {book.genre}</p> 
            <p className="mb-1"><strong>ISBN:</strong> {book.isbn}</p>
            <p className="small text">{book.description}</p>
            <span className={`badge ${book.isRead ? 'bg-success' : 'bg-warning text-dark'} mb-2`}>
              {book.isRead ? 'Read' : 'Unread'}
            </span>  

            {/* Action buttons for toggling read status, editing, and deleting the book */}
            <div className="d-flex justify-content-center gap-2 flex-wrap mt-2">
              <button
                className="btn btn-outline-success btn-sm"
                title="Toggle Read Status"
                onClick={handleToggle}
              >
                Mark as {book.isRead ? 'Unread' : 'Read'}
              </button>

              {/* Edit and Delete buttons */}
              <button
                className="btn btn-outline-primary btn-sm"
                title="Edit Book"
                onClick={() => navigate(`/edit/${book.id}`)}
              >
                Edit
              </button>
              {/* Delete button */}
              <button
                className="btn btn-outline-danger btn-sm"
                title="Delete Book"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
// This component is a functional component that renders a card for each book.
// It displays the book's title, author, genre, ISBN, and description.
// It also provides buttons to mark the book as read/unread, edit, or delete the book.
// The component uses React Router for navigation and Redux for state management.
// The card has a hover effect that shows additional details and action buttons.
// The component uses Bootstrap for styling and custom CSS for additional effects.