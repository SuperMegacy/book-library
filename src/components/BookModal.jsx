// src/components/BookModal.jsx
import React, { useEffect, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { addBook, updateBook } from '../redux/books/bookSlice';
import { showNotification } from '../redux/notification/notificationSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const BookModal = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const existingBook = useSelector(state =>
    state.books.list.find(book => book.id === id)
  );

  const books = useSelector(state => state.books.list);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    description: '',
    isbn: '',
    isRead: false,
  });

  const [formErrors, setFormErrors] = useState({
    title: '',
    author: '',
    genre: '',
    description: ''
  });

  useEffect(() => {
    if (isEditMode && existingBook) {
      setFormData(existingBook);
    }
  }, [isEditMode, existingBook]);

  // Validate fields and update errors state
  const validateForm = (fieldValues = formData) => {
    const errors = {};

    if (!fieldValues.title) errors.title = 'Title is required.';
    else if (fieldValues.title.length > 100) errors.title = 'Title must be under 100 characters.';

    if (!fieldValues.author) errors.author = 'Author is required.';
    else if (fieldValues.author.length > 50) errors.author = 'Author must be under 50 characters.';

    if (!fieldValues.genre) errors.genre = 'Genre is required.';

    if (fieldValues.description.length > 300) errors.description = 'Description must be under 300 characters.';

    setFormErrors(errors);
    return errors;
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    const updatedFormData = {
      ...formData,
      [name]: newValue,
    };

    setFormData(updatedFormData);
    validateForm(updatedFormData);
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      return; // Do not proceed if validation errors
    }

    // Check for duplicate book titles
    const isDuplicate = books.some(
      book =>
        book.title.trim().toLowerCase() === formData.title.trim().toLowerCase() &&
        book.id !== formData.id
    );

    if (isDuplicate) {
      dispatch(showNotification({ message: 'A book with this title already exists.', type: 'danger' }));
      return;
    }

    const confirmMessage = isEditMode
      ? `Are you sure you want to update "${formData.title}"?`
      : `Are you sure you want to add "${formData.title}"?`;

    if (!window.confirm(confirmMessage)) {
      return; // Abort if user cancels
    }

    if (isEditMode) {
      dispatch(updateBook(formData));
      dispatch(showNotification({ message: 'Book updated!', type: 'success' }));
    } else {
      const newBook = {
        ...formData,
        id: uuidv4(),
        isbn: `ISBN-${Math.floor(Math.random() * 9000000 + 1000000)}`,
      };
      dispatch(addBook(newBook));
      dispatch(showNotification({ message: 'Book added!', type: 'success' }));
    }

    navigate('/books');
  };

  const handleClose = () => navigate('/books');

  // Disable submit if errors exist or required fields empty
  const isSubmitDisabled =
    Object.keys(formErrors).length > 0 ||
    !formData.title ||
    !formData.author ||
    !formData.genre;

  return (
    <Modal show onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{isEditMode ? 'Edit Book' : 'Add Book'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit} noValidate>
        <Modal.Body>
          <Form.Group className="mb-2">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              isInvalid={!!formErrors.title}
              required
            />
            <div className="d-flex justify-content-between small">
              <div>{formErrors.title && <span className="text-danger">{formErrors.title}</span>}</div>
              <div>{formData.title.length}/100</div>
            </div>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Author</Form.Label>
            <Form.Control
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              isInvalid={!!formErrors.author}
              required
            />
            <div className="d-flex justify-content-between small">
              <div>{formErrors.author && <span className="text-danger">{formErrors.author}</span>}</div>
              <div>{formData.author.length}/50</div>
            </div>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Genre</Form.Label>
            <Form.Select
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              isInvalid={!!formErrors.genre}
              required
            >
              <option value="">Choose genre</option>
              <option value="Fiction">Fiction</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="History">History</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {formErrors.genre}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter book description"
              isInvalid={!!formErrors.description}
            />
            <div className="d-flex justify-content-between small">
              <div>{formErrors.description && <span className="text-danger">{formErrors.description}</span>}</div>
              <div>{formData.description.length}/300</div>
            </div>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>ISBN</Form.Label>
            <Form.Control
              type="text"
              name="isbn"
              value={formData.isbn}
              readOnly
              placeholder="ISBN will be auto-generated"
            />
          </Form.Group>

          <Form.Group className="form-check mb-2">
            <Form.Check
              type="checkbox"
              label="Mark as Read"
              name="isRead"
              checked={formData.isRead}
              onChange={handleChange}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={isSubmitDisabled}>
            {isEditMode ? 'Update' : 'Add'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default BookModal;
// This component provides a modal for adding or editing books in the library.
// It includes form validation, duplicate title checks, and auto-generated ISBN.