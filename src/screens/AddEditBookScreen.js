import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { useBooks } from '../context/BookContext';
import { COLORS, SPACING, FONTS } from '../constants/theme';

const AddEditBookScreen = ({ navigation, route }) => {
    const { addBook, updateBook } = useBooks();
    const { book } = route.params || {};
    const isEditing = !!book;

    const [title, setTitle] = useState(book?.title || '');
    const [author, setAuthor] = useState(book?.author || '');
    const [status, setStatus] = useState(book?.status || 'Want to Read');
    const [notes, setNotes] = useState(book?.notes || '');

    const handleSave = async () => {
        if (!title.trim() || !author.trim()) {
            Alert.alert('Error', 'Please enter both title and author.');
            return;
        }

        const bookData = {
            title,
            author,
            status,
            notes,
        };

        try {
            if (isEditing) {
                await updateBook(book.id, bookData);
            } else {
                await addBook(bookData);
            }
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to save book.');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.formGroup}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Enter book title"
                />
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>Author</Text>
                <TextInput
                    style={styles.input}
                    value={author}
                    onChangeText={setAuthor}
                    placeholder="Enter author name"
                />
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>Status</Text>
                <View style={styles.statusContainer}>
                    {['Want to Read', 'Currently Reading', 'Read'].map((s) => (
                        <TouchableOpacity
                            key={s}
                            style={[
                                styles.statusButton,
                                status === s && styles.statusButtonActive,
                            ]}
                            onPress={() => setStatus(s)}
                        >
                            <Text
                                style={[
                                    styles.statusText,
                                    status === s && styles.statusTextActive,
                                ]}
                            >
                                {s}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>Notes</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Enter notes..."
                    multiline
                    numberOfLines={4}
                />
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>
                    {isEditing ? 'Update Book' : 'Add Book'}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SPACING.m,
        backgroundColor: COLORS.background,
    },
    formGroup: {
        marginBottom: SPACING.l,
    },
    label: {
        ...FONTS.medium,
        fontSize: FONTS.sizes.medium,
        color: COLORS.text,
        marginBottom: SPACING.s,
    },
    input: {
        backgroundColor: COLORS.surface,
        padding: SPACING.m,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.border,
        fontSize: FONTS.sizes.medium,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    statusContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.s,
    },
    statusButton: {
        paddingVertical: SPACING.s,
        paddingHorizontal: SPACING.m,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.primary,
        marginBottom: SPACING.s,
    },
    statusButtonActive: {
        backgroundColor: COLORS.primary,
    },
    statusText: {
        color: COLORS.primary,
        ...FONTS.medium,
    },
    statusTextActive: {
        color: COLORS.surface,
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        padding: SPACING.m,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: SPACING.m,
    },
    saveButtonText: {
        color: COLORS.surface,
        ...FONTS.bold,
        fontSize: FONTS.sizes.medium,
    },
});

export default AddEditBookScreen;
