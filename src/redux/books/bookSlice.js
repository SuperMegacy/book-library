import { createSlice } from '@reduxjs/toolkit';

//  Initial dummy book data
const initialState = {
  list: [
    {
      id: '1',
      title: '1984',
      author: 'George Orwell',
      genre: 'Fiction',
      description: 'A dystopian novel set in a totalitarian society.',
      isbn: 'ISBN-1234567',
      isRead: true,
    },
    {
      id: '2',
      title: 'Dune',
      author: 'Frank Herbert',
      genre: 'Sci-Fi',
      description: 'Epic science fiction saga on the desert planet Arrakis.',
      isbn: 'ISBN-2345678',
      isRead: false,
    },
    {
      id: '3',
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      genre: 'History',
      description: 'A brief history of humankind.',
      isbn: 'ISBN-3456789',
      isRead: true,
    },
    {
      id: '4',
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      genre: 'Fiction',
      description: 'A fantasy adventure of a hobbit named Bilbo.',
      isbn: 'ISBN-4567890',
      isRead: false,
    },
    {
      id: '5',
      title: 'The Martian',
      author: 'Andy Weir',
      genre: 'Sci-Fi',
      description: 'An astronaut stranded on Mars tries to survive.',
      isbn: 'ISBN-5678901',
      isRead: true,
    },
    {
      id: '6',
      title: 'Educated',
      author: 'Tara Westover',
      genre: 'History',
      description: 'A memoir about growing up in a strict and abusive household.',
      isbn: 'ISBN-6789012',
      isRead: false,
    },
    {
      id: '7',
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      genre: 'Fiction',
      description: 'Classic novel about racism and justice.',
      isbn: 'ISBN-7890123',
      isRead: true,
    },
    {
      id: '8',
      title: 'Foundation',
      author: 'Isaac Asimov',
      genre: 'Sci-Fi',
      description: 'A mathematician predicts the fall of the Galactic Empire.',
      isbn: 'ISBN-8901234',
      isRead: false,
    },
    {
      id: '9',
      title: 'Guns, Germs, and Steel',
      author: 'Jared Diamond',
      genre: 'History',
      description: 'The fates of human societies through geographic and environmental factors.',
      isbn: 'ISBN-9012345',
      isRead: true,
    },
    {
      id: '10',
      title: 'Brave New World',
      author: 'Aldous Huxley',
      genre: 'Fiction',
      description: 'A futuristic society driven by technology and control.',
      isbn: 'ISBN-0123456',
      isRead: false,
    },
  ]
};

// Define the slice
const bookSlice = createSlice({
  name: 'books', // Name of the slice
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.list.push(action.payload);
    },

    //  Update a book by its ID
    updateBook: (state, action) => {
      const index = state.list.findIndex(book => book.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },

    //  Delete a book by its ID
    deleteBook: (state, action) => {
      state.list = state.list.filter(book => book.id !== action.payload); // Remove the book with the specified ID
    },

    //  Toggle the read status of a book
    toggleReadStatus: (state, action) => { 
      const book = state.list.find(book => book.id === action.payload);
      if (book) {
        book.isRead = !book.isRead;
      }
    },
  }
});

//  Export actions
export const { addBook, updateBook, deleteBook, toggleReadStatus } = bookSlice.actions;

//  Export reducer
export default bookSlice.reducer;
// The bookSlice reducer is responsible for managing the state of books in the application.
// It handles actions related to adding, updating, deleting, and toggling the read status of books. 