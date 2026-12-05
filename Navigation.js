// 1. Import React, NavigationContainer, Stack Navigator, and our 3 screen files
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
// Brings in your 3 screen pages so Navigation knows they exist
import Home from './Home.js';
import Add from './Add.js';
import Edit from './Edit.js';

// 2. Create the Stack object (manages moving forward and backward between screens)
const Stack = createNativeStackNavigator();

const Navigation = () => {
    return (
        // 3. NavigationContainer wraps the whole app to track which screen is active
        <NavigationContainer>
            {/* 4. Stack.Navigator holds all screens; headerShown: false hides the default top bar */}
            <Stack.Navigator screenOptions={{headerShown: false}}>
                {/* 5. Listed first = opens first! Gives each screen a route name */}
                <Stack.Screen name = 'Home' component={Home} />
                <Stack.Screen name = 'Add' component={Add} />
                <Stack.Screen name = 'Edit' component={Edit} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
// Shares Navigation so App.js can use it
export default Navigation;