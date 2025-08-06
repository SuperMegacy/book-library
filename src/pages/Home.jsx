import React from 'react';
import { useSelector } from 'react-redux';
import BookCard from '../components/BookCard';
import AnimatedTitle from '../components/AnimatedTitle';

const Home = () => {
  const books = useSelector(state => state.books.list);

  // Featured: show latest 3 unread books, or latest added if none unread
  const unreadBooks = books.filter(book => !book.isRead);
  const featuredBooks = (unreadBooks.length ? unreadBooks : books)
    .slice(-3) // last 3
    .reverse(); // newest first

    // If there are no books, featuredBooks will be an empty array
  return (
    <div className="container mt-4">
      <AnimatedTitle />
      <p>Track your books, mark them read/unread, and keep your library organized.</p>
      <hr />
      <h4 className="mt-5">📌 Featured Books</h4>

      {featuredBooks.length === 0 ? (
        <div className="alert alert-info">No featured books yet. Start adding some!</div>
      ) : (
        featuredBooks.map(book => <BookCard key={book.id} book={book} />)
      )}
    </div>
  );
};

export default Home;
// The Home component is a functional component that serves as the landing page for the book library application.
// It displays a welcome message and features the latest three unread books or the latest added books if none are unread.