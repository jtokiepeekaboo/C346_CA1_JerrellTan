// 1. Import UI components, icons, AsyncStorage (for saving data), and starter datasource
import React, { useState } from 'react';
import { StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { datasource } from './Data.js';

// 2. StyleSheet using Flexbox to arrange rows, headers, and buttons neatly
const styles = StyleSheet.create({
    container: {
        flex: 1, // Fill the whole screen
        backgroundColor: 'white',
        marginTop: 20,
        marginBottom: 20,
    },
    opacityStyle: {
        borderWidth: 1,
        flexDirection: 'row', // Place food name (left) and calories (right) side-by-side
        justifyContent: 'space-around', // Space them out evenly
        alignItems: 'center', // Center text vertically
        backgroundColor: 'lavender',
    },
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
    },
    headerContainer: {
        flexDirection: 'row', // Place icon and title side-by-side
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    headerText: {
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    buttonContainer: {
        padding: 15,
    },
    buttonBox: {
        marginVertical: 5, // Gap between the two buttons
    },
});

const Home = ({ navigation }) => {
    // 3. Create a state variable 'myData' (starting with default datasource) that updates the screen when changed
    const [myData, setMyData] = useState(datasource);

    // 4. Load saved data from phone storage ("alphadata")
    const getData = async () => {
        // Read the text saved under the key name "alphadata"
        let datastr = await AsyncStorage.getItem("alphadata");
        // Check if saved data exists on the phone (not null)
        if (datastr != null) {
            // Convert saved JSON string back into JavaScript array/object
            let jsondata = JSON.parse(datastr);
            // Update 'myData' state so SectionList displays the saved food items
            setMyData(jsondata);
        } else {
            // If nothing was saved before, load the starter items from Data.js
            setMyData(datasource);
        }
    };
    // Call getData() so it runs and loads your saved list
    getData();

    // 5. Add up all calories and compare against daily recommended limits
    const calculateCalories = () => {
        let totalCalories = 0;
        let totalItems = myData[0].data.length;

        // Stop early if the list is empty
        if (totalItems === 0) {
            Alert.alert('Calorie Summary', 'No food items added yet.');
            return;
        }

        // Loop through every food item and sum its calories as a Number
        for (let i = 0; i < totalItems; i++) {
            totalCalories = totalCalories + Number(myData[0].data[i].calories);
        }

        // Check men's 2200 calorie limit
        let menStatus = '';
        if (totalCalories > 2200) {
            menStatus = 'Above Recommended Daily Intake of 2,200 for men';
        } else {
            menStatus = 'Below Recommended Daily Intake of 2,200 for men';
        }

        // Check women's 1800 calorie limit
        let womenStatus = '';
        if (totalCalories > 1800) {
            womenStatus = 'Above Recommended Daily Intake of 1,800 for women';
        } else {
            womenStatus = 'Below Recommended Daily Intake of 1,800 for women';
        }

        // Show popup summary box
        Alert.alert(
            'Calorie Summary',
            'Total Calories: ' + totalCalories + '\n' +
            menStatus + '\n' +
            womenStatus
        );
    };

    // 6. How each individual food row is drawn in SectionList
    const renderItem = ({ item, index }) => {
        return (
            // TouchableOpacity makes the whole row clickable
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {
                    // Convert current 'myData' list into text string to send to Edit.js
                    let datastr = JSON.stringify(myData);
                    navigation.navigate('Edit', {
                        index: index,
                        food: item.food,
                        calories: item.calories,
                        datastring: datastr,
                    });
                }}
            >
                <Text style={styles.textStyle}>{item.food}</Text>
                <Text style={styles.textStyle}>Calories: {item.calories}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar />
            {/* 7. SectionList renders the header banner and all food rows */}
            <SectionList
                sections={myData}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 15 }}
                renderSectionHeader={({ section: { title, bgcolor, icon_name, icon_color } }) => (
                    <View style={[styles.headerContainer, { backgroundColor: bgcolor }]}>
                        <FontAwesome6 name={icon_name} size={24} color={icon_color} />
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}
            />
            {/* 8. Bottom buttons to Add Food or Calculate Calories */}
            <View style={styles.buttonContainer}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Add Food"
                        onPress={() => {
                            // Convert current 'myData' list into a text string to send to Add.js
                            let datastr = JSON.stringify(myData);
                            navigation.navigate("Add", {datastring: datastr});
                        }}
                    />
                </View>
                <View style={styles.buttonBox}>
                    <Button title="Calculate Calories" color="green" onPress={calculateCalories} />
                </View>
            </View>
        </View>
    );
};

export default Home;