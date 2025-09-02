// import React from 'react';
// import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <View style={[styles.container, { backgroundColor: isDarkMode ? '#000' : '#fff' }]}>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <Text style={[styles.text, { color: isDarkMode ? '#fff' : '#000' }]}>
//         🚀 Hello Movo!
//       </Text>
//       <Text style={[styles.subText, { color: isDarkMode ? '#bbb' : '#555' }]}>
//         Your first React Native app is running successfully!
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   text: {
//     fontSize: 28,
//     fontWeight: 'bold',
//   },
//   subText: {
//     fontSize: 16,
//     marginTop: 10,
//   },
// });

// export default App;

import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar, View } from 'react-native';
import { colors } from './src/utils/theme';

export default function App() {
  return (
    <Provider store={store}>
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <StatusBar barStyle="light-content" />
        <AppNavigator />
      </View>
    </Provider>
  );
}
