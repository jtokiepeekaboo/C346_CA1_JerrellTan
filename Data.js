// 1. Starter array holding 1 section object (used when the phone has no saved data yet)
const datasource = [
    {
        // 2. The default list of food items and their calories
        data: [
            {food: 'Cheeseburger', calories: 303}, // Food 1: Name is cheeseburger
            {food: 'Fries', calories: 312},
            {food: 'Sweet and sour chicken', calories: 364},
            {food: 'Chicken wings', calories: 100},
        ],
        // 3. Header title, background color, and FontAwesome6 icon details for SectionList
    title: 'Calorie Intake Tracker', bgcolor: 'lightblue', icon_name: 'utensils', icon_color:'blue'
    },
];
// 4. Export datasource so Home.js can import it
export {datasource};