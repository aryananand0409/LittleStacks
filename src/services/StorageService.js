import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = '@littlestacks_books';

export const StorageService = {
    // Get all books
    getBooks: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error reading books from storage', e);
            return [];
        }
    },

    // Save a new book
    addBook: async (bookData) => {
        try {
            const existingBooks = await StorageService.getBooks();
            const newBook = {
                id: uuidv4(),
                createdAt: Date.now(),
                ...bookData,
            };
            const updatedBooks = [newBook, ...existingBooks];
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
            return newBook;
        } catch (e) {
            console.error('Error adding book', e);
            throw e;
        }
    },

    // Update a book
    updateBook: async (id, updates) => {
        try {
            const existingBooks = await StorageService.getBooks();
            const updatedBooks = existingBooks.map((book) =>
                book.id === id ? { ...book, ...updates } : book
            );
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
            return updatedBooks.find((book) => book.id === id);
        } catch (e) {
            console.error('Error updating book', e);
            throw e;
        }
    },

    // Delete a book
    deleteBook: async (id) => {
        try {
            const existingBooks = await StorageService.getBooks();
            const updatedBooks = existingBooks.filter((book) => book.id !== id);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
        } catch (e) {
            console.error('Error deleting book', e);
            throw e;
        }
    },

    // Clear all data (useful for debugging)
    clearAll: async () => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
        } catch (e) {
            console.error('Error clearing storage', e);
        }
    }
};
