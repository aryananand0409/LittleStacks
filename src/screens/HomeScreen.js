import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    StatusBar,
    TextInput,
} from 'react-native';
import { useBooks } from '../context/BookContext';
import { COLORS, SPACING, FONTS } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
    const { books, loading } = useBooks();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderBookItem = ({ item }) => (
        <TouchableOpacity
            style={styles.bookItem}
            onPress={() => navigation.navigate('BookDetails', { book: item })}
        >
            <View style={styles.bookInfo}>
                <Text style={styles.bookTitle} numberOfLines={1}>
                    {item.title}
                </Text>
                <Text style={styles.bookAuthor} numberOfLines={1}>
                    {item.author}
                </Text>
                <View style={styles.statusContainer}>
                    <Text style={styles.statusText}>{item.status}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search books..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor={COLORS.textSecondary}
                />
            </View>

            {filteredBooks.length === 0 ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.emptyText}>
                        {searchQuery ? 'No books found' : 'No books yet. Add one!'}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredBooks}
                    keyExtractor={(item) => item.id}
                    renderItem={renderBookItem}
                    contentContainerStyle={styles.listContent}
                />
            )}

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddEditBook')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchContainer: {
        padding: SPACING.m,
        backgroundColor: COLORS.primary,
    },
    searchInput: {
        backgroundColor: COLORS.surface,
        borderRadius: 8,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        fontSize: FONTS.sizes.medium,
        color: COLORS.text,
    },
    listContent: {
        padding: SPACING.m,
    },
    bookItem: {
        backgroundColor: COLORS.surface,
        borderRadius: 8,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    bookInfo: {
        flex: 1,
    },
    bookTitle: {
        ...FONTS.bold,
        fontSize: FONTS.sizes.medium,
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    bookAuthor: {
        ...FONTS.regular,
        fontSize: FONTS.sizes.small,
        color: COLORS.textSecondary,
        marginBottom: SPACING.s,
    },
    statusContainer: {
        alignSelf: 'flex-start',
        backgroundColor: COLORS.secondary,
        paddingHorizontal: SPACING.s,
        paddingVertical: 2,
        borderRadius: 4,
    },
    statusText: {
        ...FONTS.medium,
        fontSize: 10,
        color: COLORS.text,
    },
    emptyText: {
        ...FONTS.medium,
        fontSize: FONTS.sizes.medium,
        color: COLORS.textSecondary,
    },
    fab: {
        position: 'absolute',
        right: SPACING.l,
        bottom: SPACING.l,
        backgroundColor: COLORS.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    fabText: {
        color: COLORS.surface,
        fontSize: 32,
        marginTop: -4,
    },
});

export default HomeScreen;
