import React, { createContext, useState, useEffect, useContext } from 'react';
import { StorageService } from '../services/StorageService';

const BookContext = createContext();

export const BookProvider = ({ children }) => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = async () => {
        try {
            const storedBooks = await StorageService.getBooks();
            setBooks(storedBooks);
        } catch (e) {
            console.error('Failed to load books', e);
        } finally {
            setLoading(false);
        }
    };

    const addBook = async (bookData) => {
        try {
            const newBook = await StorageService.addBook(bookData);
            setBooks((prevBooks) => [newBook, ...prevBooks]);
            return newBook;
        } catch (e) {
            console.error('Failed to add book', e);
            throw e;
        }
    };

    const updateBook = async (id, updates) => {
        try {
            await StorageService.updateBook(id, updates);
            setBooks((prevBooks) =>
                prevBooks.map((book) => (book.id === id ? { ...book, ...updates } : book))
            );
        } catch (e) {
            console.error('Failed to update book', e);
            throw e;
        }
    };

    const deleteBook = async (id) => {
        try {
            await StorageService.deleteBook(id);
            setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
        } catch (e) {
            console.error('Failed to delete book', e);
            throw e;
        }
    };

    return (
        <BookContext.Provider
            value={{
                books,
                loading,
                addBook,
                updateBook,
                deleteBook,
                refreshBooks: loadBooks,
            }}
        >
            {children}
        </BookContext.Provider>
    );
};

export const useBooks = () => {
    const context = useContext(BookContext);
    if (!context) {
        throw new Error('useBooks must be used within a BookProvider');
    }
    return context;
};
