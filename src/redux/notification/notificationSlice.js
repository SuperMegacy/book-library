import { createSlice } from '@reduxjs/toolkit';

// This slice manages the notification state in the application.
const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    message: '',
    type: 'success', // success | error | info | warning
  },
  

  // This slice manages the notification state in the application.
  // It includes actions to show and clear notifications.
  reducers: {
    showNotification(state, action) {
      const { message, type } = action.payload;
      state.message = message;
      state.type = type || 'success';
    },
    clearNotification(state) {
      state.message = '';
    },
  },
});

export const { showNotification, clearNotification } = notificationSlice.actions; // Export the actions to be used in components
export default notificationSlice.reducer;
// The notificationSlice reducer is responsible for managing the state of notifications in the application.
// It handles actions related to showing and clearing notifications.