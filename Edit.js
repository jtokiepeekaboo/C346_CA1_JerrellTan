import React, { useState } from 'react';
import { View, Text, Button, TextInput, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { datasource } from './Data.js';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        marginTop: 30,
        backgroundColor: '#fff',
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
    buttonRow: {
        flexDirection: 'row', // Place Save and Delete buttons side-by-side
    },
    buttonBox: {
        margin: 10,
        flex: 1, // Give Save and Delete equal 50% width
    },
});

const Edit = ({ navigation, route }) => {
    // 1. Pre-fill the input boxes using the clicked item's values from route.params
    const [food, setFood] = useState(route.params.food);
    const [calories, setCalories] = useState(route.params.calories.toString());

    // 2. Save updated JSON string to phone storage, then return to Home
    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
    };

    return (
        <View style={styles.container}>
            {/* 3. Pre-filled Food Item input */}
            <Text style={styles.label}>Food Item: </Text>
            <TextInput
                placeholder="e.g. Cheeseburger"
                value={food}
                maxLength={100}
                style={styles.input}
                onChangeText={(text) => setFood(text)}
            />

            {/* 4. Pre-filled Calories input */}
            <Text style={styles.label}>Calories: </Text>
            <TextInput
                placeholder="e.g. 303"
                value={calories}
                keyboardType="numeric"
                maxLength={6}
                style={styles.input}
                onChangeText={(text) => setCalories(text)}
            />

            {/* 5. Side-by-side Save and Delete buttons */}
            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let myData = JSON.parse(route.params.datastring);
                            if (food.trim() === '' || calories.trim() === '') {
                                Alert.alert('Error', 'Please enter both food item and calories.');
                                return;
                            }
                            // Overwrite the clicked item at route.params.index with updated values
                            myData[0].data[route.params.index].food = food.trim();
                            myData[0].data[route.params.index].calories = Number(calories.trim());
                            let stringdata = JSON.stringify(myData);
                            setData(stringdata);
                        }}
                    />
                </View>

                <View style={styles.buttonBox}>
                    <Button
                        title="Delete"
                        onPress={() => {
                            // Unpacks the string such that I can modify it
                            let mydata = JSON.parse(route.params.datastring);
                            // Show confirmation alert before deleting
                            Alert.alert('Are you sure?', '', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        // Remove 1 item, then save
                                        mydata[0].data.splice(route.params.index, 1);
                                        let stringdata = JSON.stringify(mydata);
                                        // Saves that updated string into AsyncStorage ("alphadata"
                                        setData(stringdata);
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;