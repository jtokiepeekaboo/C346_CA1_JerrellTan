import React, { useState } from 'react';
import { View, Text, Button, TextInput, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { datasource } from './Data.js';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        marginTop: 30,
        backgroundColor: 'white',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 5,
        padding: 8,
        marginBottom: 10,
    },
});

const Add = ({ navigation, route }) => {
    // 1. State variables to store what the user types into the 2 input boxes
    const [food, setFood] = useState('');
    const [calories, setCalories] = useState('');

    // 2. Save updated JSON string to phone storage, then return to Home
    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
    };

    return (
        <View style={styles.container}>
            {/* 3. Text input for food name */}
            <Text style={styles.label}>Food Item: </Text>
            <TextInput
                placeholder="e.g. Cheeseburger"
                maxLength={100}
                style={styles.input}
                onChangeText={(text) => setFood(text)}
            />

            <Text style={styles.label}>Calories: </Text>
            <TextInput
                placeholder="e.g. 303"
                keyboardType="numeric"
                maxLength={6}
                style={styles.input}
                onChangeText={(text) => setCalories(text)}
            />

            {/* 5. Submit button: validates, adds new item, and saves to storage */}
            <Button
                title="Submit"
                onPress={() => {
                    // Turn the JSON string sent from Home back into an array
                    let myData = JSON.parse(route.params.datastring);
                    // Prevent blank submissions
                    if (food.trim() === '' || calories.trim() === '') {
                        Alert.alert('Error', 'Please enter both food item and calories.');
                        return;
                    }
                    // Create new food object with calories stored as a Number
                    let item = { food: food.trim(), calories: Number(calories.trim()) };
                    // Push new item into the list, stringify it, and save
                    myData[0].data.push(item);
                    let stringdata = JSON.stringify(myData);
                    setData(stringdata);
                }}
            />
        </View>
    );
};

export default Add;