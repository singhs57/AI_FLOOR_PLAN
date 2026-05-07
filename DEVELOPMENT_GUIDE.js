// Quick Reference Guide for aiFloorPlan Development

/**
 * NAVIGATION STRUCTURE
 *
 * Root Layout (app/_layout.jsx)
 * ├── Drawer Navigation
 * │   ├── (tabs) - Bottom Tab Navigation
 * │   │   ├── index.jsx - Home Screen
 * │   │   └── explore.jsx - Explore Screen
 * │   ├── about.jsx - About Screen
 * │   ├── settings.jsx - Settings Screen
 * │   └── modal.jsx - Modal Screen (hidden from drawer)
 */

/**
 * PROJECT STRUCTURE OVERVIEW
 *
 * app/                    - Main application screens and routing
 * components/             - Reusable React components
 * constants/              - App-wide constants (colors, themes, etc.)
 * hooks/                  - Custom React hooks
 * assets/                 - Images, icons, and fonts
 * scripts/                - Build and utility scripts
 * node_modules/           - npm dependencies
 */

/**
 * KEY COMPONENTS
 *
 * ThemedView      - Container component with theme support
 * ThemedText      - Text component with theme support
 * HapticTab       - Tab button with haptic feedback
 * IconSymbol      - Symbol/icon component
 * ParallaxScrollView - Scrollable view with parallax header effect
 */

/**
 * USEFUL HOOKS
 *
 * useColorScheme()  - Get current color scheme (light/dark)
 * useSegments()     - Get current route segments
 */

/**
 * COMMON TASKS
 */

// 1. Add a new drawer menu item:
// In app/_layout.jsx, add a new <Drawer.Screen> component

// 2. Add a new tab:
// In app/(tabs)/_layout.jsx, add a new <Tabs.Screen> component

// 3. Navigate between screens:
// import { useRouter } from 'expo-router';
// const router = useRouter();
// router.push('/screen-name');

// 4. Style a component with theme:
// import { useColorScheme } from '@/hooks/use-color-scheme';
// import { Colors } from '@/constants/theme';
// const colorScheme = useColorScheme();
// const tintColor = Colors[colorScheme ?? 'light'].tint;

// 5. Add icons to navigation:
// Use <IconSymbol> component with SF Symbol names
// Available symbols: 'house.fill', 'paperplane.fill', 'gear', 'info.circle', etc.

/**
 * IMPORTANT SETTINGS
 *
 * Theme Colors:     constants/theme.js
 * App Metadata:     app.json
 * TypeScript:       tsconfig.json
 * ESLint Config:    eslint.config.js
 */

/**
 * INSTALLED NAVIGATION PACKAGES
 *
 * @react-navigation/native
 * @react-navigation/bottom-tabs
 * @react-navigation/drawer
 * react-native-gesture-handler
 * react-native-reanimated
 * react-native-screens
 * react-native-safe-area-context
 * expo-router (file-based routing)
 */

/**
 * RUNNING THE APP
 *
 * npm start              - Start dev server
 * npm run android        - Run on Android emulator
 * npm run ios            - Run on iOS simulator (macOS)
 * npm run web            - Run on web browser
 */
