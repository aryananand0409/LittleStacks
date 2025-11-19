import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import BookDetailsScreen from '../screens/BookDetailsScreen';
import AddEditBookScreen from '../screens/AddEditBookScreen';
import { COLORS } from '../constants/theme';

const Stack = createStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: COLORS.primary,
                    },
                    headerTintColor: COLORS.surface,
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{ title: 'LittleStacks' }}
                />
                <Stack.Screen
                    name="BookDetails"
                    component={BookDetailsScreen}
                    options={{ title: 'Book Details' }}
                />
                <Stack.Screen
                    name="AddEditBook"
                    component={AddEditBookScreen}
                    options={({ route }) => ({
                        title: route.params?.book ? 'Edit Book' : 'Add Book'
                    })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
