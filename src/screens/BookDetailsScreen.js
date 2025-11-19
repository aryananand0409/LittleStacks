import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useBooks } from '../context/BookContext';
import { COLORS, SPACING, FONTS } from '../constants/theme';

const BookDetailsScreen = ({ navigation, route }) => {
    const { deleteBook } = useBooks();
    const { book } = route.params;

    const handleDelete = () => {
        Alert.alert(
            'Delete Book',
            'Are you sure you want to delete this book?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteBook(book.id);
                        navigation.goBack();
                    },
                },
            ]
        );
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{book.title}</Text>
                <Text style={styles.author}>by {book.author}</Text>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{book.status}</Text>
                </View>
            </View>

            {book.notes ? (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Notes</Text>
                    <Text style={styles.notes}>{book.notes}</Text>
                </View>
            ) : null}

            <View style={styles.actions}>
                <TouchableOpacity
                    style={[styles.button, styles.editButton]}
                    onPress={() => navigation.navigate('AddEditBook', { book })}
                >
                    <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.button, styles.deleteButton]}
                    onPress={handleDelete}
                >
                    <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: SPACING.m,
    },
    header: {
        backgroundColor: COLORS.surface,
        padding: SPACING.l,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: SPACING.l,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    title: {
        ...FONTS.bold,
        fontSize: FONTS.sizes.xlarge,
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.s,
    },
    author: {
        ...FONTS.regular,
        fontSize: FONTS.sizes.medium,
        color: COLORS.textSecondary,
        marginBottom: SPACING.m,
    },
    statusBadge: {
        backgroundColor: COLORS.secondary,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.xs,
        borderRadius: 16,
    },
    statusText: {
        color: COLORS.text,
        ...FONTS.medium,
        fontSize: FONTS.sizes.small,
    },
    section: {
        marginBottom: SPACING.l,
    },
    sectionTitle: {
        ...FONTS.bold,
        fontSize: FONTS.sizes.large,
        color: COLORS.text,
        marginBottom: SPACING.s,
    },
    notes: {
        ...FONTS.regular,
        fontSize: FONTS.sizes.medium,
        color: COLORS.text,
        lineHeight: 24,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: SPACING.m,
    },
    button: {
        flex: 1,
        padding: SPACING.m,
        borderRadius: 8,
        alignItems: 'center',
    },
    editButton: {
        backgroundColor: COLORS.primary,
    },
    deleteButton: {
        backgroundColor: COLORS.error,
    },
    buttonText: {
        color: COLORS.surface,
        ...FONTS.bold,
        fontSize: FONTS.sizes.medium,
    },
});

export default BookDetailsScreen;
