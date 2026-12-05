// 1. Import React and the Navigation component we made in Navigation.js
import React from 'react';
import Navigation from './Navigation.js';

// 2. Main entry component that launches when the app opens
const App = () => {
  // 3. Display the Navigation screen switcher on the phone
  return (
      <Navigation/>
  );
};

// 4. Export App so Expo/React Native knows to run this file first
export default App;