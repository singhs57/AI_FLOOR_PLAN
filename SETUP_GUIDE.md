# aiFloorPlan - React Native Expo App

A React Native Expo application for creating and managing AI-powered floor plans with drawer navigation and bottom tab navigation.

## Project Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. **Navigate to the project directory:**

   ```bash
   cd d:\FLOOR_PLAN_AI\aiFloorPlan
   ```

2. **Install dependencies (already done):**
   ```bash
   npm install
   ```

### Project Structure

```
aiFloorPlan/
├── app/
│   ├── (tabs)/              # Tab navigation screens
│   │   ├── _layout.jsx      # Tab navigator configuration
│   │   ├── index.jsx        # Home screen
│   │   └── explore.jsx      # Explore screen
│   ├── _layout.jsx          # Root layout with drawer navigation
│   ├── about.jsx            # About screen
│   ├── settings.jsx         # Settings screen
│   └── modal.jsx            # Modal example
├── components/              # Reusable components
├── constants/               # App constants and themes
├── hooks/                   # Custom React hooks
├── assets/                  # Images, fonts, etc.
└── node_modules/           # Dependencies
```

## Navigation Structure

### Drawer Navigation (Side Menu)

- Home (leads to tabs)
- About
- Settings
- Modal (hidden from drawer)

### Bottom Tab Navigation

- Home (House icon)
- Explore (Paperplane icon)

## Running the App

### Development Server

```bash
npm start
```

This will start the Expo development server. You can then:

- Press `i` for iOS simulator (macOS only)
- Press `a` for Android emulator
- Press `w` for web browser
- Scan the QR code with Expo Go app on your mobile device

### Build for Android

```bash
npm run android
```

### Build for iOS (macOS only)

```bash
npm run ios
```

### Build for Web

```bash
npm run web
```

## Dependencies Installed

### Navigation Libraries

- `@react-navigation/native` - Core navigation library
- `@react-navigation/bottom-tabs` - Bottom tab navigator
- `@react-navigation/drawer` - Drawer navigator
- `react-native-screens` - Screen management
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture handling
- `react-native-reanimated` - Animation library

### Other Key Dependencies

- `expo` - React Native framework
- `expo-router` - File-based routing
- `expo-vector-icons` - Icon library
- `react-native` - React Native framework
- `react-native-web` - Web support

## Features

### Current Implementation

- ✅ Drawer Navigation (side menu)
- ✅ Bottom Tab Navigation
- ✅ Multi-screen setup
- ✅ Theme support (light/dark mode)
- ✅ TypeScript support
- ✅ Safe area handling

### Available Screens

1. **Home** - Main screen with quick actions and features overview
2. **Explore** - Additional content
3. **About** - App information and contact
4. **Settings** - App preferences and configuration
5. **Modal** - Modal screen example

## Development

### Adding New Screens

To add a new screen:

1. Create a new `.jsx` file in the `app/` directory
2. Add it to the drawer or tabs configuration in `app/_layout.jsx`

### Customizing Themes

Edit `constants/theme.js` to customize colors and themes.

### Creating Components

Add reusable components to the `components/` directory.

## Troubleshooting

### Gesture Handler Issues

If you encounter gesture-related issues, ensure `GestureHandlerRootView` is properly imported and used in the root layout.

### Navigation Not Working

Clear cache and reinstall:

```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Port Already in Use

If port 19000 is already in use, the Expo CLI will automatically use the next available port.

## Scripts

- `npm start` - Start development server
- `npm run android` - Build for Android
- `npm run ios` - Build for iOS
- `npm run web` - Build for web
- `npm run lint` - Run ESLint

## License

This project is licensed under the MIT License.

## Support

For issues or questions:

- Email: support@aifloorplan.com
- Website: www.aifloorplan.com

---

Happy coding! 🚀
