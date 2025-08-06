import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './books/bookSlice';
import notificationReducer from './notification/notificationSlice';
import themeReducer from './theme/themeSlice'; // Import the theme reducer



// Load state from localStorage
function loadState() {
  try { 
    // Attempt to retrieve the serialized state from localStorage
    const serializedState = localStorage.getItem('bookLibraryState');
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Failed to load state:', err);
    return undefined;
  }
}

// Save state to localStorage
function saveState(state) {
  try {
    // Serialize the state and save it to localStorage
    const serializedState = JSON.stringify(state);
    localStorage.setItem('bookLibraryState', serializedState);
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}

const preloadedState = loadState(); // Load initial state from localStorage

export const store = configureStore({
  reducer: {
    books: booksReducer,
    notification: notificationReducer,
    theme: themeReducer, // Add the theme reducer
  },
  preloadedState,
});

// Subscribe to store changes to save to localStorage
store.subscribe(() => {
  saveState({
    books: store.getState().books, // Save books state
    theme: store.getState().theme, // Save theme state
  });
});
// The store is configured with a single reducer for managing the book library state.
// The loadState and saveState functions handle loading and saving the state to localStorage.
// The store is also set up to persist the book list across page reloads by saving it to localStorage.