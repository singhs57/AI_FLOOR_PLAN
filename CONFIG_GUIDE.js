// Configuration and Customization Guide for aiFloorPlan

/**
 * THEME CUSTOMIZATION
 *
 * File: constants/theme.js
 * Modify colors, fonts, and styling here
 */
// Example colors:
// const Colors = {
//   light: {
//     text: '#000',
//     background: '#fff',
//     tint: '#0084FF',
//     tabIconDefault: '#ccc',
//     tabIconSelected: '#0084FF',
//   },
//   dark: {
//     text: '#fff',
//     background: '#000',
//     tint: '#0084FF',
//     tabIconDefault: '#666',
//     tabIconSelected: '#0084FF',
//   },
// };

/**
 * APP CONFIGURATION
 *
 * File: app.json
 * Configure app metadata, icons, and platform-specific settings
 */
// Key settings:
// - name: Display name for the app
// - slug: Unique identifier for Expo
// - version: App version number
// - orientation: 'portrait', 'landscape', or 'default'
// - icon: Path to app icon (192x192 or larger)
// - scheme: Deep linking scheme

/**
 * BOTTOM TAB NAVIGATION CUSTOMIZATION
 *
 * File: app/(tabs)/_layout.jsx
 *
 * To add a new tab:
 * <Tabs.Screen
 *   name="newscreen"
 *   options={{
 *     title: 'Tab Title',
 *     tabBarIcon: ({ color }) => (
 *       <IconSymbol size={28} name="icon.name" color={color} />
 *     ),
 *   }}
 * />
 *
 * Available Icon Names (SF Symbols):
 * - house.fill, paperplane.fill, gear, info.circle, magnifyingglass
 * - heart, heart.fill, star, star.fill, bookmark, bookmark.fill
 * - folder, folder.fill, doc, doc.fill, and many more
 */

/**
 * DRAWER NAVIGATION CUSTOMIZATION
 *
 * File: app/_layout.jsx
 *
 * Drawer options:
 * - drawerLabel: Text shown in drawer
 * - drawerItemStyle: Style for drawer item { display: 'none' } to hide
 * - drawerIcon: Custom icon for drawer item
 * - unmountOnBlur: Whether to unmount screen when leaving
 * - title: Header title
 */

/**
 * NAVIGATION STACK CONFIGURATION
 */
// For nested navigation in drawer:
// <Drawer.Screen
//   name="nested"
//   options={{
//     drawerLabel: 'Nested Stack',
//     title: 'Nested Navigation',
//   }}
// >
//   {/* Nested Stack Navigator */}
// </Drawer.Screen>

/**
 * NAVIGATION PARAMETERS
 *
 * Passing parameters to screens:
 *
 * import { useRouter } from 'expo-router';
 * const router = useRouter();
 *
 * router.push({
 *   pathname: '/about',
 *   params: { id: '123', name: 'John' }
 * });
 *
 * Receiving parameters:
 *
 * import { useLocalSearchParams } from 'expo-router';
 * const { id, name } = useLocalSearchParams();
 */

/**
 * STYLING BEST PRACTICES
 *
 * 1. Use ThemedView and ThemedText for consistency
 * 2. Import Colors from constants/theme.js
 * 3. Use StyleSheet.create() for performance
 * 4. Use safe area context for notch-aware layouts
 */

/**
 * SAFE AREA IMPLEMENTATION
 */
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// const insets = useSafeAreaInsets();
// <View style={{ paddingTop: insets.top }}>

/**
 * CUSTOM HOOKS TEMPLATE
 */
// Create in hooks/ directory:
//
// import { useEffect, useState } from 'react';
//
// export const useCustomHook = () => {
//   const [state, setState] = useState(null);
//
//   useEffect(() => {
//     // Logic here
//   }, []);
//
//   return { state };
// };

/**
 * TYPESCRIPT TYPES
 *
 * For navigation parameters:
 * type RootStackParamList = {
 *   home: undefined;
 *   about: { id: string };
 *   settings: { user: string };
 * };
 */

/**
 * STATE MANAGEMENT OPTIONS
 *
 * 1. React Context API (built-in)
 * 2. Redux Toolkit (complex apps)
 * 3. Zustand (lightweight)
 * 4. Recoil (Facebook)
 * 5. AsyncStorage (local persistence)
 */

/**
 * ASYNC STORAGE SETUP
 *
 * npm install @react-native-async-storage/async-storage
 *
 * Usage:
 * import AsyncStorage from '@react-native-async-storage/async-storage';
 *
 * // Save
 * await AsyncStorage.setItem('key', JSON.stringify(data));
 *
 * // Load
 * const data = await AsyncStorage.getItem('key');
 */

/**
 * PUSH NOTIFICATIONS
 *
 * npm install expo-notifications
 *
 * Set up in app.json:
 * "plugins": [
 *   ["expo-notifications", {
 *     "icon": "./assets/notification-icon.png",
 *     "color": "#ffffff",
 *     "sounds": ["./assets/sounds/notification.wav"],
 *     "modes": "production"
 *   }]
 * ]
 */

/**
 * FILE UPLOAD/DOWNLOAD
 *
 * npm install expo-file-system expo-document-picker
 *
 * Usage:
 * import * as DocumentPicker from 'expo-document-picker';
 *
 * const result = await DocumentPicker.getDocumentAsync();
 */

/**
 * CAMERA INTEGRATION
 *
 * npm install expo-camera expo-image-picker
 *
 * Request permissions in app.json:
 * "plugins": [
 *   ["expo-camera", {}],
 *   ["expo-image-picker", {}]
 * ]
 */

/**
 * PLATFORM-SPECIFIC CODE
 *
 * import { Platform } from 'react-native';
 *
 * if (Platform.OS === 'ios') {
 *   // iOS-specific code
 * } else if (Platform.OS === 'android') {
 *   // Android-specific code
 * }
 */

/**
 * DEBUGGING
 *
 * React DevTools: npm run -- --inspect
 * Console logs appear in Expo dev server
 * Use console.log(), console.warn(), console.error()
 * Network debugging available in dev menu
 */

export { };

